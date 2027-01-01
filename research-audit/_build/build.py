#!/usr/bin/env python3
"""Build an inspectable static review record from explicitly public input.

No network calls, API execution, receipt inference, or deployment. Positive
completion counts require completed, validated response receipts with unit IDs.
Only allow-listed public fields are emitted; raw responses and local paths are
never copied. See research-audit-input.md for the input contract.
"""
from __future__ import annotations
import argparse
import hashlib
import html
import ipaddress
import json
import re
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit
from audit_extensions import normalise_extensions, render_extensions

MODEL = 'gpt-6.2-sol-healthcare'
EFFORT = 'max'
CANONICAL_URL = 'https://alexbiotech.github.io/research-audit/'
NOTICE = '模型辅助证据复核不是医学认证、监管认可，也不能替代专业医疗判断。'
ROOT = Path(__file__).resolve().parents[1]
LOCAL_TEMPLATES = Path(__file__).resolve().parent / 'templates'
TEMPLATES = LOCAL_TEMPLATES if LOCAL_TEMPLATES.is_dir() else ROOT / 'templates' / 'research-audit'


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'), allow_nan=False).encode()


def digest(value):
    return hashlib.sha256(canonical(value)).hexdigest()


def public_text(value, field='', limit=20000):
    if value is None:
        return ''
    if not isinstance(value, str) or len(value) > limit:
        raise ValueError(f'{field}: expected a public text string (maximum {limit} characters)')
    if re.search(r'\bsk-[A-Za-z0-9_-]{12,}|(?i:Bearer)\s+[A-Za-z0-9._~+/=-]{12,}|/(?:workspace|home|root|tmp|mnt)/|file://|[A-Za-z]:\\Users\\', value):
        raise ValueError(f'{field}: possible credential or private local path; refused')
    return value.strip()


def public_url(value, field='url'):
    value = public_text(value, field, 3000)
    if not value:
        return ''
    u = urlsplit(value)
    if u.scheme not in ('https', 'http') or not u.hostname or u.username or u.password:
        raise ValueError(f'{field}: public HTTP(S) URL required')
    host = u.hostname.lower()
    if host == 'localhost' or host.endswith(('.localhost', '.local', '.internal')):
        raise ValueError(f'{field}: private preview URL is not a public evidence URL')
    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        address = None
    if address is not None and not address.is_global:
        raise ValueError(f'{field}: private network URL is not public')
    if any(k in u.query.lower() for k in ('api_key=', 'apikey=', 'access_token=', 'token=', 'signature=')):
        raise ValueError(f'{field}: credential-like query parameter; refused')
    return value


def integer(value, field, nullable=False):
    if value is None and nullable:
        return None
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise ValueError(f'{field}: nonnegative integer required')
    return value


def strings(value, field):
    if not isinstance(value, list):
        raise ValueError(f'{field}: array required')
    return [public_text(v, field) for v in value]


def url_list(value, field):
    if not isinstance(value, list):
        raise ValueError(f'{field}: URL array required')
    return list(dict.fromkeys(public_url(v, field) for v in value if v))


def normalise(raw):
    if not isinstance(raw, dict):
        raise ValueError('Input must be a JSON object')
    as_of = public_text(raw.get('asOf', ''), 'asOf')
    date.fromisoformat(as_of)
    ready = raw.get('publicationReady') is True
    result = {
        'schemaVersion': '1.0',
        'asOf': as_of,
        'publicationReady': ready,
        'revision': public_text(raw.get('revision', ''), 'revision', 160),
        'snapshotAt': public_text(raw.get('snapshotAt', ''), 'snapshotAt', 80),
        'reviewStatus': public_text(raw.get('reviewStatus', 'in-progress'), 'reviewStatus', 80),
        'auditProvenance': {k: public_text(raw.get('auditProvenance', {}).get(k, ''), 'auditProvenance.'+k, 128) for k in ['unitsSnapshotSha256','summarySnapshotSha256','generatedAt']},
        'summary': public_text(raw.get('summary', ''), 'summary'),
        'model': MODEL,
        'reasoningEffort': EFFORT,
        'notice': NOTICE,
        'coverage': [],
        'decisions': [],
        'skills': [],
        'browserChecks': [],
        'limitations': strings(raw.get('limitations', []), 'limitations'),
    }
    ids = set()
    any_valid_response = False
    for row in raw.get('coverage', []):
        rid = public_text(row.get('id', ''), 'coverage.id', 160)
        if not rid or rid in ids:
            raise ValueError('Coverage IDs must be nonempty and unique')
        ids.add(rid)
        total = integer(row.get('total'), 'coverage.total', nullable=not ready)
        unit_ids = row.get('unitIds')
        if unit_ids is not None:
            unit_ids = strings(unit_ids, 'coverage.unitIds')
            if len(set(unit_ids)) != len(unit_ids) or (total is not None and len(unit_ids) != total):
                raise ValueError(f'{rid}: unitIds must be unique and match total')
        # Optional direct rows from healthcare-adjudication/units.json. The
        # received axis is independent of source-provenance adjudication.
        received_by_response = {}
        strict_by_response = {}
        derived_unit_evidence = []
        manual_ids = set()
        excluded_review_units = 0
        for u in row.get('reviewUnits', []):
            review = u.get('review', {})
            expected = u.get('unit_sha256', '')
            returned = review.get('unit_sha256', '')
            uid = u.get('unit_id', '')
            response_id = u.get('actual_response_id', '')
            eligible = (u.get('review_received') is True and u.get('api_status') == 'completed'
                        and bool(response_id) and u.get('actual_model') == MODEL
                        and u.get('actual_reasoning_effort') == EFFORT
                        and isinstance(expected, str) and re.fullmatch('[0-9a-f]{64}', expected)
                        and expected == returned and uid == review.get('unit_id') and bool(uid))
            binding = u.get('manual_binding', {})
            manual = (not eligible and u.get('editorConfirmedUnitBinding') is True
                      and u.get('review_received_with_editor_binding') is True
                      and u.get('api_status') == 'completed' and bool(response_id)
                      and u.get('actual_model') == MODEL and u.get('actual_reasoning_effort') == EFFORT
                      and binding.get('editorConfirmedUnitBinding') is True
                      and binding.get('unit_id') == uid and binding.get('actual_response_id') == response_id
                      and binding.get('expected_unit_sha256') == expected
                      and isinstance(expected, str) and re.fullmatch('[0-9a-f]{64}', expected)
                      and bool(u.get('original_returned_unit_sha256'))
                      and u.get('original_returned_unit_sha256') != expected
                      and binding.get('original_returned_unit_sha256') == u.get('original_returned_unit_sha256')
                      and bool(binding.get('reason')) and review.get('unit_id') == uid)
            if not eligible and not manual:
                excluded_review_units += 1
                continue
            uid = public_text(uid, 'reviewUnit.unit_id', 300)
            response_id = public_text(response_id, 'reviewUnit.actual_response_id', 300)
            if unit_ids is not None and uid not in unit_ids:
                raise ValueError(f'{rid}: received unit outside the declared corpus')
            if manual:
                manual_ids.add(uid)
            else:
                received_by_response.setdefault(response_id, set()).add(uid)
            checked = u.get('source_provenance_checked') is True
            if checked:
                strict_by_response.setdefault(response_id, set()).add(uid)
            derived_unit_evidence.append({'unitId': uid, 'unitSha256': expected,
                'responseIdSha256': hashlib.sha256(response_id.encode()).hexdigest(),
                'reviewReceived': bool(eligible), 'editorConfirmedUnitBinding': bool(manual),
                'originalReturnedUnitSha256': public_text(u.get('original_returned_unit_sha256', ''), 'originalReturnedUnitSha256', 128) if manual else '',
                'manualBindingNote': '该项返回哈希字符有误；编辑依据唯一单元、响应及内容核对后关联，未将原始哈希视为正确。' if manual else '',
                'sourceProvenanceChecked': checked})
        strict_receipts = list(row.get('receipts', [])) + [
            {'responseId': response, 'status': 'completed', 'validated': True,
             'model': MODEL, 'effort': EFFORT, 'unitIds': sorted(ids)}
            for response, ids in strict_by_response.items()]
        completed = set()
        receipt_hashes = {}
        receipts = []
        excluded = 0
        for receipt in strict_receipts:
            # Missing response ID, timeout, partial/incomplete or invalid schema
            # never counts as completed, even if the request was sent.
            response_id = public_text(receipt.get('responseId', ''), 'receipt.responseId', 300)
            eligible = (bool(response_id) and receipt.get('status') == 'completed'
                        and receipt.get('validated') is True and receipt.get('model') == MODEL
                        and receipt.get('effort') == EFFORT)
            if not eligible:
                excluded += 1
                continue
            completed_ids = strings(receipt.get('unitIds', []), 'receipt.unitIds')
            if not completed_ids:
                raise ValueError(f'{rid}: an eligible receipt must identify reviewed units')
            if unit_ids is not None and not set(completed_ids).issubset(unit_ids):
                raise ValueError(f'{rid}: receipt contains units outside the declared corpus')
            # Publish a digest and public unit IDs, never the raw API response ID.
            receipt_hash = hashlib.sha256(response_id.encode()).hexdigest()
            if receipt_hash in receipt_hashes and receipt_hashes[receipt_hash] != set(completed_ids):
                raise ValueError(f'{rid}: duplicate response ID has inconsistent unit lists')
            completed.update(completed_ids)
            if receipt_hash not in receipt_hashes:
                receipts.append({'responseIdSha256': receipt_hash,
                                 'unitIds': sorted(set(completed_ids)),
                                 'model': MODEL, 'effort': EFFORT})
                receipt_hashes[receipt_hash] = set(completed_ids)
            any_valid_response = True
        received = set(completed) - manual_ids
        for reviewed_ids in received_by_response.values():
            received.update(reviewed_ids)
        all_received = received | manual_ids
        if all_received:
            any_valid_response = True
        if total is not None and len(all_received) > total:
            raise ValueError(f'{rid}: received units exceed declared total')
        if 'received' in row and row['received'] != len(received):
            raise ValueError(f'{rid}: received count differs from actual ID/hash-matched responses')
        if total is not None and len(completed) > total:
            raise ValueError(f'{rid}: completed units exceed declared total')
        if 'completed' in row and row['completed'] != len(completed):
            raise ValueError(f'{rid}: completed count differs from validated receipt unit IDs')
        if ready and total is None:
            raise ValueError(f'{rid}: publication requires a known denominator')
        corpus = row.get('corpus', {})
        if not row.get('site') or not row.get('unit'):
            raise ValueError(f'{rid}: site and review unit labels are required')
        if ready and (corpus.get('total') is None or not corpus.get('unit')):
            raise ValueError(f'{rid}: publication requires a separately labelled corpus size')
        result['coverage'].append({
            'id': rid, 'site': public_text(row.get('site', ''), 'coverage.site', 160),
            'url': public_url(row.get('url', ''), 'coverage.url'),
            'scope': public_text(row.get('scope', ''), 'coverage.scope', 300),
            'total': total, 'received': len(received), 'completed': len(completed),
            'sourceChecked': len(completed), 'sourceGap': len(all_received - completed),
            'editorBoundReceived': len(manual_ids), 'editorBoundUnitIds': sorted(manual_ids),
            'notReceived': total - len(all_received) if total is not None else None,
            'unit': public_text(row.get('unit', ''), 'coverage.unit', 300),
            'corpus': {'total': integer(corpus.get('total'), 'corpus.total', nullable=True),
                       'unit': public_text(corpus.get('unit', ''), 'corpus.unit', 160)},
            'note': public_text(row.get('note', ''), 'coverage.note'),
            'queueEvidence': [{k: public_text(q.get(k, ''), 'queueEvidence.'+k, 300) for k in ['name','sha256','manifestSha256']} for q in row.get('queueEvidence',[])],
            'receivedUnitIds': sorted(received),
            'completedUnitIds': sorted(completed),
            'derivedUnitEvidence': derived_unit_evidence,
            'excludedReviewUnitCount': excluded_review_units,
            'validatedResponseCount': len(receipts),
            'excludedAttemptCount': excluded,
            'receiptEvidence': receipts,
        })
    if ready and (not result['coverage'] or not any_valid_response):
        raise ValueError('Publication requires known coverage and at least one actual completed, ID/hash-matched response')
    statuses = {'changed', 'removed', 'retained', 'unresolved'}
    for record in raw.get('decisions', []):
        status = record.get('status', 'unresolved')
        if status not in statuses:
            raise ValueError('decision.status must be changed, removed, retained or unresolved')
        decision = {k: public_text(record.get(k, ''), 'decision.' + k) for k in ['id', 'site', 'title', 'action']}
        if not decision['title'] or not decision['action']:
            raise ValueError('Each editorial decision requires a title and concrete action')
        decision.update(status=status, sourceURLs=url_list(record.get('sourceURLs', []), 'decision.sourceURLs'),
                        unitIds=strings(record.get('unitIds', []), 'decision.unitIds'))
        result['decisions'].append(decision)
    for skill in raw.get('skills', []):
        item = {k: public_text(skill.get(k, ''), 'skill.' + k) for k in ['name', 'version', 'commit', 'license', 'scope']}
        item['sourceURL'] = public_url(skill.get('sourceURL', ''), 'skill.sourceURL')
        item['files'] = []
        for file in skill.get('files', []):
            sha = public_text(file.get('sha256', ''), 'skill.sha256', 64)
            if not re.fullmatch('[0-9a-f]{64}', sha):
                raise ValueError('Skill file hashes must be SHA-256 hex values')
            item['files'].append({'name': public_text(file.get('name', ''), 'skill.file.name', 160),
                                  'sha256': sha, 'sourceURL': public_url(file.get('sourceURL', ''), 'skill.file.sourceURL')})
        result['skills'].append(item)
    for check in raw.get('browserChecks', []):
        item = {k: public_text(check.get(k, ''), 'browser.' + k) for k in ['site', 'date', 'browser', 'summary']}
        date.fromisoformat(item['date'])
        item.update(viewports=strings(check.get('viewports', []), 'browser.viewports'),
                    checks=strings(check.get('checks', []), 'browser.checks'),
                    failedChecks=strings(check.get('failedChecks', []), 'browser.failedChecks'),
                    evidenceURLs=url_list(check.get('evidenceURLs', []), 'browser.evidenceURLs'))
        result['browserChecks'].append(item)
    result.update(normalise_extensions(raw, public_text, integer))
    # Parent-reference evidence is prepared from immutable source queues offline.
    # Require exact content-only hashes; full-input and provenance hashes are
    # distinct. Historical parents need not themselves be current version rows.
    version_coverage = result['versionCoverage']
    parent_proof = set()
    for parent in version_coverage.get('parentInputEvidence', []):
        if not parent['unitId'] or any(not re.fullmatch('[0-9a-f]{64}', parent[k])
                for k in ['contentSHA256', 'inputSHA256', 'sourceQueueSHA256']):
            raise ValueError('Parent input evidence requires an ID and three SHA-256 hashes')
        parent_proof.add((parent['unitId'], parent['contentSHA256']))
    for version in version_coverage.get('links', []):
        if any(not re.fullmatch('[0-9a-f]{64}', version[k])
               for k in ['contentSHA256', 'inputSHA256']):
            raise ValueError('Version input/content hash is invalid: '+version['unitId'])
        for parent in version.get('baseRefs', []):
            if (parent['unitId'], parent['contentSHA256']) not in parent_proof:
                raise ValueError('Parent reference has no matching content-only queue evidence: '
                                 +version['unitId']+' -> '+parent['unitId'])
    # Public version booleans must be backed by the same ID/hash-matched receipts
    # used by the primary coverage rows; do not trust aggregate assertions alone.
    proof = {}
    for row in result['coverage']:
        for u in row['derivedUnitEvidence']:
            proof[(u['unitId'], u['unitSha256'])] = u
    for v in result['versionCoverage'].get('links', []):
        u = proof.get((v['unitId'], v['inputSHA256']), {})
        for field, evidence in [('reviewReceived','reviewReceived'),('editorBoundReceived','editorConfirmedUnitBinding'),('sourceTraceChecked','sourceProvenanceChecked')]:
            if v[field] and not u.get(evidence):
                raise ValueError('Version receipt flag has no matching public coverage proof: '+v['unitId'])
    p = result.get('reviewProgress', {})
    for field, flag in [('received_units','reviewReceived'),('editor_bound_units','editorConfirmedUnitBinding'),('source_trace_checked_units','sourceProvenanceChecked')]:
        if field in p and p[field] != sum(bool(u.get(flag)) for u in proof.values()):
            raise ValueError('Aggregate count does not match deduplicated receipt proofs: '+field)
    return result


E = lambda value: html.escape(str(value), quote=True)


def link(url, label):
    return f'<a href="{E(url)}" rel="noopener noreferrer">{E(label)}</a>' if url else E(label)


def number(value):
    return '待汇总' if value is None else f'{value:,}'


def render_coverage(rows):
    if not rows:
        return '<p class="empty-note">尚未收到完整的覆盖分母和有效返回凭据，暂不展示复核完成量。</p>'
    out = []
    for row in rows:
        known = row['total'] is not None
        received = f"{row['received']:,} / {row['total']:,}" if known else '待汇总'
        completion = f"{row['completed']:,} / {row['total']:,}" if known else '待汇总'
        manual_note = f'<small>另 {row["editorBoundReceived"]} 项人工关联*</small>' if row['editorBoundReceived'] else ''
        pending_note = f'<small>尚未收到 {row["notReceived"]:,}</small>' if known else ''
        gap_note = f'<small>来源缺口 {row["sourceGap"]:,}</small>' if known else ''
        corpus = row['corpus']
        scale = f"{number(corpus['total'])} {E(corpus['unit'])}" if corpus['total'] is not None else '待汇总'
        out.append(f'''<tr><th scope="row" data-label="网站">{link(row['url'], row['site'])}<span>{E(row['scope'])}</span></th>
<td data-label="资料规模">{scale}</td><td class="count" data-label="收到模型复核稿">{received}{manual_note}{pending_note}</td><td class="count" data-label="来源追溯检查">{completion}{gap_note}</td>
<td data-label="复核单位">{E(row['unit'])}</td><td data-label="说明">{E(row['note'])}</td></tr>''')
    table = '<div class="table-wrap"><table><caption>各网站资料与复核单位分别计数</caption><thead><tr><th scope="col">网站与范围</th><th scope="col">资料规模</th><th scope="col">收到模型复核稿</th><th scope="col">来源追溯检查</th><th scope="col">复核单位</th><th scope="col">说明</th></tr></thead><tbody>' + ''.join(out) + '</tbody></table></div>'
    return f'<details class="coverage-details"><summary>查看 {len(rows)} 个明确资料范围的分母与回执</summary>'+table+'</details>' if len(rows)>16 else table


def render_decisions(decisions, unresolved=False):
    records = [d for d in decisions if (d['status'] == 'unresolved') == unresolved]
    if not records:
        return '<p class="empty-note">尚未汇总到可公开的记录；这里留空不代表没有问题。</p>'
    labels = {'changed': '已修订', 'removed': '已移除', 'retained': '核对后保留', 'unresolved': '待解决'}
    blocks = []
    for d in records:
        refs = ''.join(f'<li>{link(url, urlsplit(url).netloc + urlsplit(url).path)}</li>' for url in d['sourceURLs'])
        source = '<details><summary>查看判断来源</summary><ul class="source-list">' + refs + '</ul></details>' if refs else '<p class="source-gap">尚无可公开的直接来源，不能视为已证实。</p>'
        blocks.append(f'<article class="decision"><p class="decision-meta">{E(d["site"])} · {labels[d["status"]]}</p><h3>{E(d["title"])}</h3><p>{E(d["action"])}</p>{source}</article>')
    if not unresolved and len(blocks) > 8:
        return ''.join(blocks[:8]) + f'<details class="more-decisions"><summary>另 {len(blocks)-8} 条编辑记录</summary>' + ''.join(blocks[8:]) + '</details>'
    return ''.join(blocks)


def render_skills(skills):
    if not skills:
        return '<p class="empty-note">固定版本记录尚未汇总。</p>'
    out = []
    for skill in skills:
        files = ''.join(f'<li>{link(f["sourceURL"], f["name"])}<code>{E(f["sha256"])}</code></li>' for f in skill['files'])
        out.append(f'<article class="skill"><h3>{link(skill["sourceURL"], skill["name"])}</h3><p class="small">{E(skill["version"])} · {E(skill["license"])}</p><p>{E(skill["scope"])}</p><details><summary>固定提交与文件哈希</summary><p>提交 <code>{E(skill["commit"])}</code></p><ul class="hash-list">{files}</ul></details></article>')
    return '<div class="skills-grid">' + ''.join(out) + '</div>'


def render_checks(checks):
    if not checks:
        return '<p class="empty-note">浏览器验证记录尚未汇总。</p>'
    out = []
    for check in checks:
        items = ''.join('<li>' + E(c) + '</li>' for c in check['checks'])
        failed = '<p>尚未通过：</p><ul>' + ''.join('<li>' + E(c) + '</li>' for c in check['failedChecks']) + '</ul>' if check['failedChecks'] else ''
        refs = '<p class="small">' + ' · '.join(link(u, '验证附件 ' + str(i + 1)) for i, u in enumerate(check['evidenceURLs'])) + '</p>' if check['evidenceURLs'] else ''
        out.append(f'<article class="browser-check"><h3>{E(check["site"])}</h3><p class="small">{E(check["date"])} · {E(check["browser"])}</p><p>{E(check["summary"])}</p><p class="small">视口：{E("、".join(check["viewports"]))}</p><details><summary>检查项目</summary><ul>{items}</ul>{failed}</details>{refs}</article>')
    return ''.join(out)


def render(report):
    template = (TEMPLATES / 'index.html').read_text()
    pending = '' if report['publicationReady'] else '<aside class="draft-note"><strong>待汇总草稿，尚未发布。</strong><p>当前缺少可发布的完整覆盖记录，不代表研究内容已经完成复核。</p></aside>'
    values = {
        'ROBOTS': 'noindex,follow' if report['publicationReady'] else 'noindex,nofollow',
        'AS_OF': E(report['asOf']), 'REVISION': E(report['revision'] or '版本待汇总'),
        'SUMMARY': E(report['summary'] or '这里记录资料实际被复核到什么程度、编辑据此改了什么，以及哪些问题仍未解决。'),
        'DRAFT': pending, 'COVERAGE': render_coverage(report['coverage']),
        'EXTENDED_COVERAGE': render_extensions(report, E, number),
        'DECISIONS': render_decisions(report['decisions']),
        'UNRESOLVED': render_decisions(report['decisions'], True),
        'SKILLS': render_skills(report['skills']), 'CHECKS': render_checks(report['browserChecks']),
        'LIMITATIONS': ''.join('<li>' + E(v) + '</li>' for v in report['limitations']),
        'REPORT_HASH': digest(report), 'MODEL': MODEL, 'EFFORT': EFFORT,
        'STYLE_VERSION': hashlib.sha256((TEMPLATES / 'style.css').read_bytes()).hexdigest()[:12],
    }
    for key, value in values.items():
        template = template.replace('{{' + key + '}}', value)
    if re.search(r'\{\{[A-Z_]+\}\}', template):
        raise ValueError('Unresolved template variable')
    return template


def build(input_path, output_dir):
    raw = json.loads(Path(input_path).read_text())
    report = normalise(raw)
    output = Path(output_dir)
    output.mkdir(parents=True, exist_ok=True)
    (output / 'review.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    (output / 'index.html').write_text(render(report))
    (output / 'style.css').write_text((TEMPLATES / 'style.css').read_text())
    return {'publicationReady': report['publicationReady'], 'coverageRows': len(report['coverage']),
            'decisions': len(report['decisions']), 'reportSha256': digest(report),
            'networkRequests': 0, 'deployed': False}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input', required=True, help='public publication-review.json')
    parser.add_argument('--outdir', required=True, help='static research-audit directory')
    args = parser.parse_args()
    try:
        print(json.dumps(build(args.input, args.outdir), ensure_ascii=False, indent=2))
    except (ValueError, TypeError, KeyError) as error:
        parser.exit(2, f'Refused to build: {error}\n')
