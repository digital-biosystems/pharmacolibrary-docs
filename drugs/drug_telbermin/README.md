<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Telbermin&quot;}]"></div>

# Telbermin

- **generic name:** Telbermin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12639](https://go.drugbank.com/drugs/DB12639) · **PubChem:** none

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
| 2026-12-13 04:57 | 3:59 | 0/0/0 | 0/0/0 | 0/0/0 | 96,547/3,053 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 77 matched, 24 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yang_2014.pdf` | Yang J et al., Comparison of binding characteristics a…, Molecular pharmaceutics (2014) | pd | 5 | [10.1021/mp500160v](https://doi.org/10.1021/mp500160v) | [25162961](https://www.ncbi.nlm.nih.gov/pubmed/25162961) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 04:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Daugherty_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of rhVEGF165, not the drug telbermin. |
| popPK | Dollé_2005 | irrelevant | 0 | 0 | The paper investigates nerve growth factor effects on endothelial cell migration and does not involve telbermin or pharmacokinetics. |
| popPK | Dua_2015 | irrelevant | 0 | 0 | The paper is a tutorial on TMDD models and does not report any specific quantitative pharmacokinetic parameters for telbermin. |
| popPK | Eppler_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human vascular endothelial growth factor (rhVEGF), not telbermin. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Hou_2020 | irrelevant | 0 | 0 | The paper investigates KRAS-dependent tumor growth and microenvironmental remodeling in pancreatic cancer models and does not mention telbermin or any pharmacokinetic parameters. |
| popPK | Hua_2010 | irrelevant | 0 | 0 | The study investigates recombinant human VEGF165b in a mouse model of choroidal neovascularization and does not involve the drug telbermin or its pharmacokinetics. |
| popPK | Kjerulff_2024 | irrelevant | 0 | 0 | The study analyzes inflammatory and vascular stress biomarkers in healthy donors and does not involve the drug telbermin or pharmacokinetic modeling. |
| popPK | Kumar_2022 | irrelevant | 0 | 0 | The paper is a review focused on resveratrol as an anti-cancer agent and contains no data regarding telbermin. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study focuses on the neurotoxicity of aspartame, not the pharmacokinetics of telbermin. |
| popPK | Merk_2016 | irrelevant | 0 | 0 | The paper focuses on Cdk5 inhibition and angiogenesis in mice and is unrelated to telbermin pharmacokinetics. |
| popPK | Navid_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sorafenib, bevacizumab, and cyclophosphamide, not telbermin. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation syndrome and does not mention telbermin or report any pharmacokinetic parameters for it. |
| popPK | Pérez-Revuelta_2025 | irrelevant | 0 | 0 | The paper is a neuroscience study on VEGF-B neuroprotection in mice and does not report any pharmacokinetic parameters for telbermin. |
| popPK | Read_2020 | irrelevant | 0 | 0 | The paper studies CMF-019, an apelin agonist, and does not mention telbermin or report any pharmacokinetic parameters for it. |
| popPK | Thai_2011 | irrelevant | 0 | 0 | The study reports population PK parameters for aflibercept, not telbermin. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper describes a collagen/chitosan scaffold for skin regeneration and release of gentamicin/rhVEGF, with no mention of telbermin or its pharmacokinetics. |
| popPK | Wen_2018 | irrelevant | 0 | 0 | The paper focuses on amyloid-β clearance and dural lymphangiogenesis in Alzheimer's mouse models, with no mention of telbermin or its pharmacokinetics. |
| popPK | Xie_2009 | irrelevant | 0 | 0 | The paper investigates VEGF clearance by dendritic cells and does not involve the drug telbermin. |
| popPK | Yang_2014 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fruquintinib, not telbermin. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelbermin%5D&amp;body=Drug%3A%20telbermin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telbermin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
