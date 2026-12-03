# Build the research review record

Run with Python 3.10 or later from any directory:

```bash
python3 _build/build.py --input publication-review.json --outdir .
```

The input is editorially prepared public information. The command makes no API or network calls and does not publish. It writes static index.html, style.css and review.json. Do not commit private input or raw API responses.

Required top-level values: asOf (YYYY-MM-DD), publicationReady (boolean), coverage, decisions, skills, browserChecks and limitations. Missing optional collections default to empty. publicationReady=false produces a noindex draft.

Each coverage row needs id, site, url, scope, total (review units), unit (review-unit label), corpus {total,unit}, note and receipts. Receipt summaries need responseId, status=completed, validated=true, model=gpt-6.2-sol-healthcare, effort=max and unitIds. Only qualifying receipt unit IDs contribute to completion; duplicates are deduplicated and inconsistent duplicates are rejected. Optional row.unitIds lists the full corpus; optional row.completed must match the derived count. Publication-ready builds require known review and source denominators and at least one eligible response.

Editorial decisions need id, site, title, status (changed/removed/retained/unresolved), action, sourceURLs and optional unitIds. Skills use name, version, commit, license, scope, sourceURL and files [{name,sha256,sourceURL}]. Browser checks use site, date, browser, summary, viewports, checks, failedChecks and evidenceURLs.

The builder emits allow-listed public fields, escapes HTML, rejects common secrets/private paths and credential-bearing or private URLs, and publishes response-ID hashes rather than response IDs. It does not authenticate source receipts or certify scientific claims. Review the emitted JSON before publication. Tables keep papers, therapy records, web sections and registry batches separate. Brainstorm scope is mechanism descriptions, generation rules and representative outputs, not all future inputs or combinations.

## Independent coverage axes

Coverage rows may supply actual adjudicated reviewUnits. Received drafts require completed API status, exact actual model/max, response ID, review_received=true and matching unit_id/unit_sha256 against review.unit_id/review.unit_sha256. Source-checked counts additionally require source_provenance_checked=true. The output exposes received, sourceChecked (completed alias) and sourceGap separately. Incomplete, timeout and ID/hash mismatch count on neither axis. Raw review text and attempt paths are not emitted. See the builder for the allow-list.

### Explicit editor binding

An exact editorConfirmedUnitBinding record can separately associate a completed response whose echoed hash is incorrect. It requires matching response/unit/expected hash and an explicit manual binding reason. Such units are listed as editorBoundReceived, never silently added to the normally ID/hash-matched received count. Original returned hashes remain visible in derived proof metadata. Source-checked counts may include these explicitly bound units.

## Scoped versions and registry fields

Optional `versionCoverage`, `registryCoverage`, `sourceTraceGaps` and `reviewProgress` contain public summaries. Version receipt flags must match the same exact unit ID and input hash proved by a coverage row. Aggregate received, editor-bound and source-checked counts must equal deduplicated receipt proofs; a mismatch stops the build. Historical entity merges retain old input relationships without adding distinct products. Local paths, raw response bodies, response IDs, usage and billing details are not emitted.

`audit_extensions.py` keeps a strict public allow-list. Registry batch input counts, rows with an explicit field result, and rows with at least one source-traced field are separate measures. No one of them certifies the full trial record. The detailed scope tables are expandable on narrow screens.

## Parent-reference evidence

Version links with baseRefs require parentInputEvidence entries containing unitId, contentSHA256, inputSHA256 and sourceQueueSHA256. Prepare these by parsing the immutable parent queue and hashing canonical JSON of the content field separately from the complete input. The builder rejects missing parents, mismatched content hashes and malformed hashes; historical parents need not be current version rows. The offline evidence generator must verify the actual source files. These references never inherit a parent review status or increase receipt counts. Public historical snapshots and correction logs are preserved separately.

## Response counts versus input versions

API terminal response counts are derived exclusively from reviewProgress.actual_terminal_response_statuses and displayed separately from received input-version counts, with the progress generation timestamp. Their sum must equal actual_response_count. The builder rejects nonterminal statuses and inconsistent totals; batch_states and unit_version_states never feed this display. Response completion alone does not establish ID/hash-matched receipt eligibility.
