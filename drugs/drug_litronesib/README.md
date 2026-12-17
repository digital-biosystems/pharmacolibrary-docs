<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Litronesib&quot;}]"></div>

# Litronesib

- **generic name:** Litronesib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11861](https://go.drugbank.com/drugs/DB11861) · **PubChem:** [CID 25167017](https://pubchem.ncbi.nlm.nih.gov/compound/25167017)
- **molar mass:** 511.7 g/mol (C23H37N5O4S2) — DrugBank

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=litronesib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: KIF11 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 14:04 | 4:28 | 0/0/0 | 0/0/0 | 0/0/0 | 58,774/2,487 | einfracz / qwen4.0-35b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wakui_2014.pdf` | Wakui H et al., A phase 1 and dose-finding study of LY2…, Cancer chemotherapy and pha… (2014) | popPK | 5 | [10.1007/s00280-014-2467-z](https://doi.org/10.1007/s00280-014-2467-z) | [24752449](https://pubmed.ncbi.nlm.nih.gov/24752449) | The abstract mentions PK analysis and dose-dependent exposure but provides no actual numeric PK parameter values (CL, V, t½, Cmax, AUC) in the extracted evidence; values are likely in tables/figures not included. |

<sub>queue written 2026-12-16 14:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Azaro_2021 | irrelevant | 0 | 0 | The paper is about crenigacestat (LY3039478), a Notch inhibitor, not litronesib; litronesib is not mentioned anywhere in the evidence. |
| popPK | Bendell_2018 | irrelevant | 0 | 0 | The paper studies LY3023414, a PI3K/mTOR inhibitor, not litronesib; litronesib is not mentioned anywhere in the evidence. |
| popPK | Calvo_2014 | irrelevant | 0 | 0 | The paper studies LY2603618 (a CHK1 inhibitor), not litronesib; litronesib is not mentioned anywhere in the evidence. |
| popPK | Calvo_2016 | irrelevant | 0 | 0 | The paper studies LY2603618 (a CHK1 inhibitor), not litronesib; litronesib is not mentioned anywhere in the evidence. |
| popPK | Chiorean_2023 | irrelevant | 0 | 0 | The study evaluates abemaciclib, LY3023414, and galunisertib in pancreatic cancer; litronesib is not mentioned or studied anywhere in the paper. |
| popPK | Doi_2015 | irrelevant | 0 | 0 | This paper studies LY2603618 (a CHK1 inhibitor) combined with gemcitabine; litronesib is not mentioned or studied in any capacity. |
| popPK | Hynes_2015 | irrelevant | 0 | 0 | The study concerns LY2603618 (a CHK1 inhibitor) and its interaction with desipramine via CYP2D6; litronesib is not mentioned or studied at all. |
| popPK | Kondo_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetics of LY3023414 (a PI3K/mTOR inhibitor), not litronesib; litronesib is not mentioned anywhere in the paper. |
| popPK | Laquente_2017 | irrelevant | 0 | 0 | The paper studies LY2603618 (a CHK1 inhibitor), not litronesib; litronesib is not mentioned anywhere in the text. |
| popPK | Scagliotti_2016 | irrelevant | 0 | 0 | The paper studies LY2603618 (a CHK1 inhibitor), not litronesib; litronesib is not mentioned anywhere in the evidence. |
| popPK | Sweeney_2022 | irrelevant | 0 | 0 | The study is about samotolisib (LY3023414) with enzalutamide, not litronesib; no PK parameters for litronesib are reported. |
| popPK | Tolaney_2025 | irrelevant | 0 | 0 | The study is about abemaciclib, not litronesib; litronesib is not mentioned anywhere in the paper. |
| popPK | Wakui_2014 | relevant | 5 | 1 | The abstract mentions PK analysis and dose-dependent exposure but provides no actual numeric PK parameter values (CL, V, t½, Cmax, AUC) in the extracted evidence; values are likely in tables/figures not included. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of ABCB1-mediated drug resistance to litronesib, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| PGx | Wang_2026 | not_relevant | 3 | 2 | Reports ABCB1 overexpression-mediated resistance (a transporter interaction/DDI mechanism) rather than a pharmacogenomic effect of a specific gene variant/genotype on a PK or PD parameter of litronesib. |
| popPK | Wickremsinhe_2014 | irrelevant | 0 | 0 | The paper studies LY2603618, a Chk-1 inhibitor, which is a completely different drug from litronesib; no litronesib data are present. |
| popPK | Zauderer_2021 | irrelevant | 0 | 0 | The paper studies LY3023414, a PI3K/mTOR inhibitor, not litronesib; no litronesib PK data are present. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blitronesib%5D&amp;body=Drug%3A%20litronesib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_litronesib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
