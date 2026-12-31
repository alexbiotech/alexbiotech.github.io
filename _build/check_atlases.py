"""Check published data relations and local assets. Run with --refresh to update asset digests."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
AI, CGT = ROOT / "ai-bio-atlas", ROOT / "cgt-atlas"


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def keyed(rows):
    result = {r["id"]: r for r in rows}
    assert len(result) == len(rows) and all(result), "Repeated or empty identifier"
    return result


def counts(rows, key):
    values = (row[key] for row in rows)
    return Counter(str(item) for value in values for item in
                   (value if isinstance(value, list) else (value,)))


def check_assets(folder, refresh):
    # Only fingerprint assets local to these projects. Shared navigation is versioned separately.
    pattern = re.compile(r'((?:href|src)=")([\w.-]+\.(?:css|js))(?:\?v=[^"]+)?(")')
    for html in folder.glob("*.html"):
        original = html.read_text(encoding="utf-8")
        revised = pattern.sub(lambda v: v[1] + v[2] + "?v=" + digest(folder / v[2])[:12] + v[3], original)
        if refresh and original != revised:
            html.write_text(revised, encoding="utf-8")
        else:
            assert original == revised, f"{html} needs refreshed asset versions"
    if folder != CGT:
        return
    manifest = folder / "manifest.json"
    previous = read(manifest)
    assert {p.name for p in folder.iterdir() if p.is_file() and p != manifest} == set(previous)
    current = {k: {"bytes": (folder / k).stat().st_size, "sha256": digest(folder / k)} for k in previous}
    if refresh:
        manifest.write_text(json.dumps(current, indent=2) + "\n", encoding="utf-8")
    else:
        assert previous == current, "CGT manifest is stale"


def check_ai():
    data = keyed(read(AI / "data.json"))
    entries = data.values()
    summary, audit = read(AI / "coverage.json"), read(AI / "coverage-audit.json")
    assert summary["records"] == len(data) == audit["currentRecords"]
    assert summary["featured"] == sum(bool(r.get("featured")) for r in entries)
    assert summary["withoutInstitutions"] == sum(not r["institutions"] for r in entries)
    assert summary["latestRecords"] == sum(r.get("coverageAddedAt") == summary["updatedAt"] for r in entries)
    for attr, key in (("category","categories"), ("countries","countries"), ("institutions","institutions"),
                      ("year","years"), ("evidence","evidence")):
        assert summary[key] == counts(entries, attr), key
    assert audit["addedRecords"] == len(data) - audit["baselineRecords"]
    assert audit["addedRecords"] == sum(row["added"] for row in audit["sourceFamilies"])
    for group in audit["sourceFamilies"]:
        assert group["added"] == len(group["recordIds"])
        assert set(group["recordIds"]) <= data.keys()
    assert audit["existingPublicationUpgrades"] == len(audit["publicationUpgrades"])
    bib = (AI / "bibliography.bib").read_text(encoding="utf-8")
    ids = re.findall(r"^@\w+\{([^,]+),", bib, re.M)
    assert len(ids) == len(data) and set(ids) == data.keys(), "BibTeX keys differ from library IDs"
    references = dict(zip(ids, re.split(r"(?=^@)", bib, flags=re.M)[1:]))
    for row in entries:
        reference = references[row["id"]]
        if row["evidence"] in {"journal", "preprint", "conference"}:
            assert row.get("authors"), row["id"]
        if row["evidence"] in {"journal", "preprint"}:
            assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", row.get("publicationDate", "")), row["id"]
        if row.get("authors"):
            line = re.search(r"^  author = \{(.*)\},$", reference, re.M)
            assert line and len(line[1].split(" and ")) == len(row["authors"]), row["id"]
        for key in ("pmid", "doi"):
            if row.get(key):
                assert f"{key} = {{{row[key]}}}".lower() in reference.lower(), row["id"]
        if row.get("citationTitle"):
            assert row["citationTitle"] in reference and row["citationVersion"] and row["citationDate"]
    for item in read(AI / "source-history.json").get("bibliographyUpdates", {}).get("records", []):
        assert item["id"] in data and all(data[item["id"]].get(f) for f in item["fields"])
        assert item["sources"] and all(u.startswith("https://") for u in item["sources"])
    for field in ("doi", "pmid"):
        ids = [str(r[field]).lower() for r in entries if r.get(field)]
        assert len(ids) == len(set(ids)), f"Duplicate {field}"
    for row in entries:
        assert all(row[k] for k in ("title","url","input","output","pros","cons","summary")), row["id"]
        assert set(row.get("relatedRecordIds", []) + row.get("relatedStudyIds", [])) <= data.keys(), row["id"]
    js = (AI / "explanations.js").read_text(encoding="utf-8")
    catalog = json.loads(js[js.index("{"):js.rindex("}")+1])
    visuals = (AI / "mechanism-visuals.js").read_text(encoding="utf-8")
    for uid, p in catalog["profiles"].items():
        assert uid in data and p["validation"] in catalog["validationQuestions"], uid
        if p.get("diagram"):
            kind = re.escape(p["diagram"])
            assert re.search(r"['\"]"+kind+r"['\"]\s*:", visuals), uid
            assert re.search(r"case\s+['\"]"+kind+r"['\"]", visuals), uid
    assert f"{len(data)} 项" in (AI / "index.html").read_text(encoding="utf-8")
    print(f"AI × Bio   {len(data)} records / {len(catalog['profiles'])} explanations / {len(ids)} PMIDs")


def check_cgt():
    therapies = keyed(read(CGT / "therapies.json"))
    trials = keyed(read(CGT / "trials.json"))
    extra = keyed(read(CGT / "trials-supplemental.json"))
    product = keyed(read(CGT / "approved-catalog.json"))
    sources = read(CGT / "sources.json")
    urls = {s["url"] for s in sources}
    release, summary = read(CGT / "release.json"), read(CGT / "coverage.json")
    info, reg = read(CGT / "registry-coverage.json"), read(CGT / "regulatory-coverage.json")
    assert len(therapies) == release["curatedRecords"] == summary["curatedRecords"]
    assert summary["snapshot"] == release["snapshot"] == info["snapshotDate"] == reg["snapshot"]
    for attr, key in (("modality","modalities"),("stage","stages"),("area","areas")):
        assert summary[key] == counts(therapies.values(), attr), key
    assert len(urls) == len(sources) == release["curatedSourceURLs"]
    assert urls == {s["url"] for t in therapies.values() for s in t["sources"]}
    assert reg["records"] == release["regulatorSourceRecords"] == len(product)
    assert reg["regions"] == counts(product.values(), "region")
    assert len(trials) == release["clinicalRegistryStudies"] == info["combinedStudies"]
    assert len(extra) == release["linkedSupplementStudies"] == info["supplementalStudies"]
    assert extra == {k:v for k,v in trials.items() if v["classification"] == "curated-linked-registry"}
    system = [r for r in trials.values() if r["classification"] == "registry-keyword-screened"]
    assert len(system) == release["systematicRegistryStudies"] == info["includedStudies"]
    assert len(extra) + len(system) == len(trials)
    assert info["queryCount"] == info["queriesCompleted"] == len(info["queries"])
    for q in info["queries"]:
        assert q["fullyPaginated"] and q["countMatches"]
        assert q["retrievedUnique"] == q["reportedTotal"] == sum(p["records"] for p in q["pages"])
    assert info["rawResultRows"] == sum(q["reportedTotal"] for q in info["queries"])
    assert info["uniqueCandidates"] == len(system) + info["excludedStudies"]
    assert info["incrementalRefresh"]["trialFileSHA256"] == digest(CGT / "trials.json")
    assert all(r["hasResults"] == bool(r["resultsFirstPosted"]) for r in trials.values())
    assert release["registryWithResults"] == info["combinedWithResults"] == sum(r["hasResults"] for r in trials.values())
    for attr, label in (("modalities","modality"),("areas","area"),("status","status")):
        assert info[label+"Counts"] == counts(system, attr)
        assert info["combined"+label.capitalize()+"Counts"] == counts(trials.values(), attr)
    delta = info["incrementalRefresh"]
    assert {r["id"] for r in trials.values() if r.get("addedAt")==release["snapshot"]} == set(delta["newKeywordStudies"]+delta["newLinkedStudies"])
    assert {r["id"]: (r["from"], r["to"]) for r in delta["statusChanges"]} == {
        r["id"]: (r["previousStatus"],r["status"]) for r in trials.values() if r.get("previousStatus")}
    linked = info["supplementalCuratedLinks"]
    outside = keyed(linked["rejections"])
    lookup = defaultdict(set)
    assert set(release["newTherapyIds"]) == {t["id"] for t in therapies.values() if t.get("addedAt")==release["snapshot"]}
    for t in therapies.values():
        assert all(t[k] for k in ("name","summary","pros","cons","sources")), t["id"]
        local = {s["url"] for s in t["sources"]}
        assert all(o["source"] in local and o["scope"] and o["value"] for o in t.get("outcomes",[])), t["id"]
        assert [ref["id"] for ref in t.get("registryLinks",[])] == t["trialIds"], t["id"]
        for ref in t.get("registryLinks", []):
            nid = ref["id"]
            lookup[nid].add(t["id"])
            if ref["studyType"] == "INTERVENTIONAL":
                assert all(ref[key] == trials[nid][key] for key in ("status","phases","lastUpdate","hasResults")), nid
            else:
                assert nid in outside and nid not in trials, nid
    assert len(lookup) == linked["distinctCuratedNCTIds"] == summary["trialIdsLinked"]
    assert lookup.keys() - trials.keys() == outside.keys()
    assert len(lookup.keys() & trials.keys() - extra.keys()) == linked["alreadyInSystematicCorpus"]
    for nid, r in extra.items():
        assert set(r["curatedRecordIds"]) == lookup[nid] and lookup[nid], nid
    audit = read(CGT / "coverage-audit.json")
    assert audit["curatedRecords"] == len(therapies) and keyed(audit["catalog"]).keys() == product.keys()
    assert all(digest(ROOT / k)==v for k,v in audit["sourceSnapshots"].items())
    assert all(r["recordId"] in therapies for r in read(CGT / "mechanism-rationales.json"))
    html = (CGT / "index.html").read_text(encoding="utf-8")
    assert f"{len(therapies)} 条" in html and f"{len(trials):,} 项" in html
    print(f"CGT        {len(therapies)} therapies / {len(trials)} trials / {len(lookup)} linked IDs / {len(product)} regulatory entries")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="Write cache tags and the CGT manifest")
    options = parser.parse_args()
    if not __debug__:
        parser.error("Run with assertions enabled")
    check_ai()
    check_cgt()
    for directory in (AI, CGT):
        check_assets(directory, options.refresh)
    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from build_ecosystem import check as check_ecosystem, refresh_assets as refresh_ecosystem
    if options.refresh:
        refresh_ecosystem()
    check_ecosystem()
