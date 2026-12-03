# CGT coverage report

Run `build_coverage.py` with `--audit`, `--corpus`, `--biomed-baseline`, `--templates`, and `--out`. Templates are in `coverage-templates/`. The biomed baseline directory contains its two data files and a `baseline-provenance.json` manifest naming their published commits and hashes.

The builder requires source hashes to match the current therapy and regulatory catalog files. Duplicate IDs, missing mappings, unknown therapy references, unsupported classification codes, missing original example identities and incorrect structural cells stop the build. Structural membership is recomputed from the actual therapy fields. Display names come from current therapy records. Only explicitly selected fields are exported; local source paths and reviewer responses are omitted.

Product-region catalog rows, original example appearances and structural classification cells are separate denominators. Editorial association does not establish scientific validity. Empty cells do not prove absence of research. Regulatory listing, authorization and supply status require separate sources.
