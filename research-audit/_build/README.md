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
