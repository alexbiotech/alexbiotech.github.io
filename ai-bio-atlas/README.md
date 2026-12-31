# AI × Bio Atlas

[Research library](https://alexbiotech.github.io/ai-bio-atlas/)

The 2026-12-28 edition contains 550 studies and resources across protein science, genomics, single-cell and spatial biology, imaging, drug discovery, clinical AI and research tools. It retains stable record IDs and previous publication versions. The 55 records dated 2026-12-28 under `coverageAddedAt` include the 14 items already published earlier that day. That date records inclusion in the library. Publication dates are separate and can refer to online-first publication.

- [Recent additions](https://alexbiotech.github.io/ai-bio-atlas/?scope=new) can be combined with category, year, affiliation, geography and evidence filters. Search accepts titles, author names, terms, DOIs and PMIDs. Use `author:Avsec` to search just the bylines or select a name in a study to see that exact spelling. A shared name does not establish researcher identity.
- [Study links](https://alexbiotech.github.io/ai-bio-atlas/#study=clinical-pcavision) and [shared comparisons](https://alexbiotech.github.io/ai-bio-atlas/#compare=clinical-pcavision,clinical-spikenet2) work without an account. Following a comparison link preserves the visitor's own selection. Favorites and notes stay in the browser.
- Export the filtered list as JSON, CSV or BibTeX. The full `bibliography.bib` uses the same keys as `data.json`.
- `explanations.js` holds the source-specific method explanations and editorial questions. The figures in `mechanism-visuals.js` illustrate concepts. They contain no study measurements.

The library is selective. The 41 additional papers and one updated publication in this revision were checked against their Europe PMC bibliographic records and abstracts. For a further 408 existing journal entries we matched DOI and title to update the PMID and citation count. Each count has its own source and snapshot date. Missing citations are distinct from measured zeros. Author affiliations can be partial. This work does not include an independent clinical review or reproduction of the reported experiments.

The bibliography includes author lists for all 459 journal articles, 37 conference papers and 44 preprints. One resource has a published byline. Nine project pages remain without a named byline. All journal and preprint entries carry publication dates. The year filter keeps the established publication year, even where an online release predates the issue. Where a preprint title changed, `citationTitle`, `citationVersion` and `citationDate` tie the exported citation to the registered version. Original titles remain searchable. `source-history.json` records the sources of newly completed fields.

The ecosystem pages at [`ecosystem/`](https://alexbiotech.github.io/ai-bio-atlas/ecosystem/) and [`/zh/ai-bio-atlas/ecosystem/`](https://alexbiotech.github.io/zh/ai-bio-atlas/ecosystem/) republish a searchable snapshot of Pacific Data’s [Bio x AI map](https://pacificdata.ai/bioxai#map), checked 31 December 2026. Rebuild that snapshot with `python3 _build/build_ecosystem.py`.

GitHub Pages serves static HTML, CSS, and JavaScript from this directory. There is no backend. From the repository root run `python3 _build/check_atlases.py --refresh` after editing the assets, then run `python3 _build/check_atlases.py` to verify both libraries, related records, bibliography keys, diagrams, registry counts, the CGT manifest and the ecosystem snapshot.
