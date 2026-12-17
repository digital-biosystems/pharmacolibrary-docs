# Third-party software and data on this site

The site's own code is under the BSD 3-Clause License and its own content under CC BY 4.0 (see
`LICENSE`). Neither licence covers the third-party material listed here.

## Data

| Material | Source | Terms |
|---|---|---|
| ATC codes, ATC class names, Defined Daily Doses (DDD) | WHO Collaborating Centre for Drug Statistics Methodology, Oslo, Norway, ATC/DDD Index, https://atcddd.fhi.no/ | https://atcddd.fhi.no/copyright_disclaimer/: use requires a reference to the Centre; no copying or distribution for commercial purposes; no changing or manipulating the material |
| ClinPGx rows and passages in `data/adme-<hash>.sqlite` (`adme_actor` with evidence `clinpgx_*`) and `data/knowledge-<hash>.sqlite` (kinds `guideline`, `clinical`); guideline recommendations (`adme_pgx_guideline`) | ClinPGx/PharmGKB, https://www.clinpgx.org/; CPIC, DPWG and the other guideline bodies named in the column `source` | CC BY-SA 4.0 (ClinPGx); CPIC: CC0 1.0 |
| Paper abstracts in `data/knowledge-<hash>.sqlite` (kind `abstract`) | The papers' publishers, through PubMed | The licence in each passage's `license` column; only Creative Commons and public-domain abstracts are included |
| Actor rows in `data/adme-<hash>.sqlite` with evidence `fda_ddi` (which drug is a substrate, inhibitor or inducer of which enzyme or transporter) | FDA, Drug Development and Drug Interactions: Table of Substrates, Inhibitors and Inducers, https://www.fda.gov/drugs/drug-interactions-labeling/drug-development-and-drug-interactions-table-substrates-inhibitors-and-inducers | Public domain (a work of the U.S. Government) |
| Actor rows in `data/adme-<hash>.sqlite` with evidence `chembl_metabolism`, `chembl_mechanism` and `chembl_activity` (a measured IC50, Ki or Kd read as an inhibitor row) | ChEMBL, EMBL-EBI, https://www.ebi.ac.uk/chembl/ | CC BY-SA 3.0 Unported, https://creativecommons.org/licenses/by-sa/3.0/ |
| Actor rows in `data/adme-<hash>.sqlite` with evidence `openfda_label` and `openfda_label_llm` (read from the prose of FDA product labels; `_llm` rows were read by a language model and name the model in `source`) | openFDA, U.S. Food and Drug Administration, https://open.fda.gov/apis/drug/label/ | CC0 1.0 Universal, https://open.fda.gov/license/ |
| Actor rows in `data/adme-<hash>.sqlite` with evidence `rxclass` (which drug is a curated inhibitor or inducer of an enzyme or transporter) | RxClass, U.S. National Library of Medicine, https://mor.nlm.nih.gov/RxClass/; the MED-RT and FDASPL mechanism-of-action classes | Public domain (a work of the U.S. Government). No licence is needed for the RxClass API; its SNOMED CT content is not used. NLM asks that this notice accompany the data: "This product uses publicly available data from the U.S. National Library of Medicine (NLM), National Institutes of Health, Department of Health and Human Services; NLM is not responsible for the product and does not endorse or recommend this or any other product." |
| DrugBank identifiers, names, synonyms; molar masses and formulas from its structures | DrugBank open data, https://go.drugbank.com/releases/latest | CC0 1.0. Nothing from DrugBank's full database is included (`LICENSE`, section 4) |
| Body outlines `assets/img/anatomogram-hs-female.svg`, `assets/img/anatomogram-hs-male.svg` (pruned) | EMBL-EBI Expression Atlas anatomogram, https://www.ebi.ac.uk/gxa/ | CC BY 4.0, https://www.ebi.ac.uk/gxa/licence.html |

The tables and passages named above are listed in `LICENSE`, section 3d.

Other third-party data (Wikipedia, EMA, T3DB, ClinPGx/PharmGKB, CPIC, DPWG, PubMed,
Crossref, published papers) is credited where it appears, with its terms; see `LICENSE`,
section 3c.

## Software

This site redistributes the third-party software listed below. Each entry names the files, the
licence, and where its notice is kept. Full licence texts are in [`licenses/`](licenses/), or
next to the vendored file.

### Web libraries

| Files | Software | Licence | Notice |
|---|---|---|---|
| `assets/docsify.js` | docsify 4.13.1 | MIT | `assets/docsify.js.LICENSE.txt` |
| `assets/docsify-sidebar-collapse.min.js` | docsify-sidebar-collapse 1.3.5 | MIT | `assets/docsify-sidebar-collapse.min.js.LICENSE.txt` |
| `assets/sqljs/sql-wasm.js`, `sql-wasm.wasm` | sql.js 1.12.0 (embeds SQLite, public domain) | MIT | `assets/sqljs/LICENSE`, `assets/sqljs/AUTHORS` |
| `assets/vendor/cytoscape/3.34.4/` | Cytoscape.js 3.34.4 | MIT | `assets/vendor/cytoscape/3.34.4/LICENSE` |
| `assets/vendor/dbs-components/<release>/` | dbs-components and the libraries bundled into them | per bundle | `*.LICENSE.txt` beside each bundle |
| inline SVG icons in pages | Tabler Icons 3.50.0 | MIT | `licenses/Tabler-Icons-MIT.txt` |

### Simulation models

| Files | Licence | Details |
|---|---|---|
| `models/fmu/*.fmu` | GPL-3.0 (OpenModelica FMI runtime) | [`models/fmu/LICENSE.md`](models/fmu/LICENSE.md) |
| `assets/fmu/*.js` | GPL-3.0 (OpenModelica FMI runtime, Bodylight.js-FMU-Compiler glue) | [`assets/fmu/LICENSE.md`](assets/fmu/LICENSE.md) |

The two GPL-3.0 rows are GPL-3.0 because a few OpenModelica runtime files (GPL-3.0 or
OSMC-PL) and the Bodylight.js-FMU-Compiler glue (GPL-3.0) are compiled into them. Most of the
OpenModelica runtime also allows BSD-3-Clause, and the other components are permissively
licensed: SUNDIALS CVODE, the FMI headers, ModelicaExternalC, LAPACK/BLAS, libf2c, MINPACK and
others. Each file is listed with its licence and copyright holder in `assets/fmu/LICENSE.md`.

This product includes software developed by the University of Chicago, as Operator of Argonne
National Laboratory.
