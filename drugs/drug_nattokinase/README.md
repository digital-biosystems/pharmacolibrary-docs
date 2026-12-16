<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nattokinase&quot;}]"></div>

# Nattokinase

- **generic name:** Nattokinase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15329](https://go.drugbank.com/drugs/DB15329) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Nattokinase">Wikipedia</a></small></p>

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
| 2026-12-13 16:23 | 5:08 | 0/0/0 | 0/0/0 | 0/0/0 | 81,579/3,222 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 23 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ero_2013.pdf` | Ero MP et al., A pilot study on the serum pharmacokine…, Alternative therapies in he… (2013) | popPK | 8 |  | [23709455](https://pubmed.ncbi.nlm.nih.gov/23709455) | The study reports a pharmacokinetic profile for nattokinase in humans, but specific quantitative disposition parameters (CL, V, ka) are not provided in the text, only peak time and qualitative trends. |
| `Keziah_2021.pdf` | Keziah SM et al., Fibrinolytic and ACE Inhibitory Activit…, The protein journal (2021) | pd | 4 | [10.1007/s10930-021-10023-8](https://doi.org/10.1007/s10930-021-10023-8) | [34611797](https://www.ncbi.nlm.nih.gov/pubmed/34611797) | metadata signals extractable PD data (IC50) |
| `Peng_2026.pdf` | Peng S et al., Identification and mechanistic characte…, Food chemistry (2026) | pd | 4 | [10.1016/j.foodchem.2026.148875](https://doi.org/10.1016/j.foodchem.2026.148875) | [41844106](https://www.ncbi.nlm.nih.gov/pubmed/41844106) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 16:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2018 | irrelevant | 0 | 0 | The paper is a review of pharmacologic effects and does not report original quantitative pharmacokinetic parameters for nattokinase. |
| PGx | Chen_2024 | not_relevant | 0 | 0 | The paper reports protein engineering of nattokinase itself (enzyme variants), not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of nattokinase. |
| popPK | Dobre_2025 | irrelevant | 0 | 0 | The paper is a narrative review discussing the general cardiovascular effects and safety of nutraceuticals, including nattokinase, but it does not report any quantitative pharmacokinetic parameters or disposition data. |
| popPK | Ero_2013 | relevant | 8 | 2 | The study reports a pharmacokinetic profile for nattokinase in humans, but specific quantitative disposition parameters (CL, V, ka) are not provided in the text, only peak time and qualitative trends. |
| popPK | Feng_2018 | irrelevant | 0 | 0 | The study focuses on the preparation and toxicity evaluation of a nattokinase complex, reporting no quantitative pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Fujita_2011 | irrelevant | 0 | 0 | The study investigates the antihypertensive mechanism of nattokinase (blood pressure, fibrinogen, renin-angiotensin system) in rats but does not report pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PGx | Guo_2025 | not_relevant | 0 | 0 | The paper focuses on the production of nattokinase by a mutant bacterial strain, not on the pharmacokinetics or pharmacodynamics of nattokinase in humans or animals. |
| popPK | Hsu_2009 | irrelevant | 0 | 0 | The study investigates the in vitro amyloid-degrading ability of nattokinase and does not report any pharmacokinetic parameters. |
| popPK | Keziah_2021 | irrelevant | 0 | 0 | The study focuses on the production, purification, and in vitro enzymatic activity (fibrinolytic/ACE inhibitory) of nattokinase, not on its pharmacokinetic disposition parameters. |
| popPK | Kou_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a drug carrier (DOX-SAL) and the efficacy of nattokinase as a delivery agent, not the quantitative disposition parameters of nattokinase itself. |
| popPK | Kyriakopoulos_2024 | irrelevant | 0 | 0 | The paper discusses lutein supplementation and has no relation to nattokinase pharmacokinetics. |
| popPK | Li_2023 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of clinical efficacy (cardiovascular risk factors) and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The paper describes protein engineering of the enzyme nattokinase itself, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of nattokinase as a drug. |
| PGx | Ma_2026 | not_relevant | 1 | 0 | The paper is a review that mentions "genotype-guided dosing" as a future research priority but does not report any specific pharmacogenomic effects on nattokinase PK/PD parameters. |
| popPK | Metkar_2017 | irrelevant | 0 | 0 | The study focuses on the amyloid degradation activity of Serratiopeptidase, using nattokinase only as a comparator enzyme, and does not report pharmacokinetic parameters for nattokinase. |
| popPK | Metkar_2024 | irrelevant | 0 | 0 | The study is an in vitro/in silico investigation of enzyme activity on amyloid peptides, not a pharmacokinetic study of nattokinase. |
| popPK | Peng_2026 | irrelevant | 0 | 0 | no_text gate: only 105 chars of text extracted (&lt; 400) |
| popPK | Song_2020 | irrelevant | 2 | 8 | The study reports PK parameters for Subtilisin QK-2, a homolog of nattokinase, but not for nattokinase itself. |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The paper focuses on a nanomaterial drug delivery system for liver fibrosis where nattokinase is used only as a co-administered therapeutic agent, with no pharmacokinetic parameters reported for it. |
| popPK | Tian_2023 | irrelevant | 0 | 0 | The paper is a fermentation study optimizing nattokinase production and characterizing the product's composition and enzymatic activity, not a pharmacokinetic study. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study investigates the effect of nattokinase on poly(γ-glutamic acid) production in bacteria, not the pharmacokinetics of nattokinase. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnattokinase%5D&amp;body=Drug%3A%20nattokinase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nattokinase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
