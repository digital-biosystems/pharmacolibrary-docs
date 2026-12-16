<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Usnea barbata&quot;}]"></div>

# Usnea barbata

- **generic name:** Usnea barbata
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14351](https://go.drugbank.com/drugs/DB14351) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 09:03 | 9:48 | 0/0/0 | 0/0/0 | 0/0/0 | 319,798/7,404 | einfracz / qwen3.8-27b | 18 | 14/1 | 18/0 | 0 |

## Coverage

- **PubMed hits:** 47 matched, 45 returned
- **screened:** 15  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bian_2002.pdf` | Bian X et al., [Study on the scavenging action of poly…, Zhong yao cai = Zhongyaocai… (2002) | pd | 4 |  | [12583163](https://www.ncbi.nlm.nih.gov/pubmed/12583163) | metadata signals extractable PD data (IC50) |
| `Bui_2022.pdf` | Bui VM et al., Usneaceratins A and B, two new secondar…, Natural product research (2022) | pd | 4 | [10.1080/14786419.2021.1901288](https://doi.org/10.1080/14786419.2021.1901288) | [33749458](https://www.ncbi.nlm.nih.gov/pubmed/33749458) | metadata signals extractable PD data (IC50) |
| `Ferreira_2026.pdf` | Ferreira LA et al., In vitro and in vivo evaluation of the…, Natural product research (2026) | pd | 4 | [10.1080/14786419.2025.2469307](https://doi.org/10.1080/14786419.2025.2469307) | [39980171](https://www.ncbi.nlm.nih.gov/pubmed/39980171) | metadata signals extractable PD data (IC50) |
| `Kim_2007.pdf` | Kim MS et al., Melanogenesis inhibitory effects of met…, Journal of microbiology (Se… (2007) | pd | 4 |  | [18176544](https://www.ncbi.nlm.nih.gov/pubmed/18176544) | metadata signals extractable PD data (IC50) |
| `Manojlović_2026.pdf` | Manojlović A et al., Phytochemical characterization and bioa…, Natural product research (2026) | pd | 4 | [10.1080/14786419.2025.2580437](https://doi.org/10.1080/14786419.2025.2580437) | [41167982](https://www.ncbi.nlm.nih.gov/pubmed/41167982) | metadata signals extractable PD data (IC50) |
| `Nguyen_2023.pdf` | Nguyen VK et al., Eumitrins F-H: three new xanthone dimer…, Natural product research (2023) | pd | 4 | [10.1080/14786419.2021.2023143](https://doi.org/10.1080/14786419.2021.2023143) | [34984944](https://www.ncbi.nlm.nih.gov/pubmed/34984944) | metadata signals extractable PD data (IC50) |
| `Phan_2026.pdf` | Phan HV et al., Eumitrin L: a new xanthone dimer from t…, Natural product research (2026) | pd | 4 | [10.1080/14786419.2025.2528973](https://doi.org/10.1080/14786419.2025.2528973) | [40611630](https://www.ncbi.nlm.nih.gov/pubmed/40611630) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 09:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Kováčik_2023 | not_relevant | 0 | 0 | The paper studies toxicity mechanisms of mercury and nitric oxide in lichens, not pharmacogenomics of a drug (usnea_barbata) or its PK/PD parameters. |
| popPK | Loeanurit_2023 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral efficacy study of lichen-derived compounds (diffractaic acid, barbatic acid) against dengue virus and does not contain any pharmacokinetic disposition parameters (CL, V, etc.) for usnea_barbata. |
| popPK | Phan_2025 | irrelevant | 0 | 0 | The study is an in vitro/in silico investigation of efflux pump inhibition and molecular docking for compounds from Usnea aciculifera (not U. barbata) and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for the subject drug. |
| popPK | Wang_2018 | irrelevant | 2 | 1 | The drug 'usnea_barbata' (liverwort) is distinct from the study subject 'Usnea longissima' (lichens), and no PK parameters for the specified drug are provided. |
| popPK | Wopken_2026 | irrelevant | 0 | 0 | The study is an in-vitro cardiotoxicity screening using microelectrode arrays and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | van_2025 | irrelevant | 0 | 0 | The study is an in vitro neurotoxicity assessment using microelectrode arrays to measure neuronal activity effects, not a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Busnea_barbata%5D&amp;body=Drug%3A%20usnea_barbata%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_usnea_barbata%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
