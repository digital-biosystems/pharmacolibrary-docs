<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sarracenia Purpurea&quot;}]"></div>

# Sarracenia Purpurea

- **generic name:** Sarracenia Purpurea
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13965](https://go.drugbank.com/drugs/DB13965) · **PubChem:** none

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
| 2026-12-13 03:52 | 4:42 | 0/0/0 | 0/0/0 | 0/0/0 | 188,121/5,207 | einfracz / qwen3.8-27b | 6 | 0/6 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 42 matched, 16 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Morrison_2016.pdf` | Morrison SA et al., Antimycobacterial triterpenes from the…, Journal of ethnopharmacology (2016) | pd | 4 | [10.1016/j.jep.2016.04.052](https://doi.org/10.1016/j.jep.2016.04.052) | [27174081](https://www.ncbi.nlm.nih.gov/pubmed/27174081) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 03:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Branson_2011 | irrelevant | 0 | 0 | no_text gate: only 39 chars of text extracted (&lt; 400) |
| popPK | Chang_2025 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and mechanistic assay (apoptosis, migration, RPA32 binding) with no pharmacokinetic parameters reported. |
| popPK | Himstedt_2020 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of salmeterol, fluticasone propionate, linezolid, and indomethacin in rats, not sarracenia_purpurea. |
| popPK | Hrvat_2020 | irrelevant | 0 | 0 | The paper is a review of chemical warfare nerve agent poisoning and cholinesterase inhibition, not a pharmacokinetic study of the plant sarracenia_purpurea. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The study investigates the in-vitro antioxidant, antibacterial, and anticancer activities of Sarracenia purpurea extracts, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Jackson_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of piperacillin/tazobactam, not sarracenia_purpurea. |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper focuses on spatial proteomics and drug efficacy in breast cancer tumoroids, not the pharmacokinetics of sarracenia_purpurea. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper investigates in vitro antimicrobial and cytotoxic activities, not pharmacokinetics. |
| popPK | Morrison_2016 | irrelevant | 0 | 0 | The study focuses on the isolation of antimycobacterial triterpenes and their in-vitro activity against M. tuberculosis, with no pharmacokinetic data. |
| popPK | Muhammad_2012 | irrelevant | 0 | 0 | The paper reports in-vitro antidiabetic mechanisms (glucose uptake, hepatic glucose production) and isolated compounds, but contains no pharmacokinetic parameters (CL, V, t1/2) for Sarracenia purpurea. |
| popPK | Navid_2017 | irrelevant | 0 | 0 | The paper is a clinical trial about bevacizumab in osteosarcoma and does not report any pharmacokinetic parameters for sarracenia_purpurea. |
| PGx | Tam_2011 | not_relevant | 0 | 0 | The paper studies CYP3A4 inhibition by Sarracenia purpurea but does not report any pharmacogenomic effects of gene variants on PK or PD parameters. |
| popPK | Trzcinski_2008 | irrelevant | 0 | 0 | The paper studies the population dynamics of the protist Bodo in Sarracenia purpurea leaves, not the pharmacokinetics of the plant or any drug. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsarracenia_purpurea%5D&amp;body=Drug%3A%20sarracenia_purpurea%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sarracenia_purpurea%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
