<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;recombinant human alkaline phosphatase&quot;}]"></div>

# recombinant human alkaline phosphatase

- **generic name:** recombinant human alkaline phosphatase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17672](https://go.drugbank.com/drugs/DB17672) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states peripheral3</sub> | [Peters_2016_nlmixr2lib](drugs/drug_recombinant_human_alkaline_phosphatase/RecombinantHumanAlkalinePhosphatase_Peters2016_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Peters E et al., Pharmacokinetic Modeling and Dose Selec…, Clinical pharmacokinetics (2016) | [10.1007/s40262-016-0399-y](https://doi.org/10.1007/s40262-016-0399-y) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 05:24 | 13:55 | 1/0/0 | 0/0/0 | 0/0/0 | 368,934/17,659 | einfracz / qwen3.8-27b | 11 | 0/11 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 27 returned
- **screened:** 11  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Peters_2015.pdf` | Peters E et al., Biodistribution and translational pharm…, International journal of ph… (2015) | popPK | 9 | [10.1016/j.ijpharm.2015.08.090](https://doi.org/10.1016/j.ijpharm.2015.08.090) | [26325308](https://pubmed.ncbi.nlm.nih.gov/26325308) | The paper reports a population pharmacokinetic model and quantitative PK analysis (biphasic, two-compartmental) for recombinant human alkaline phosphatase in rats and minipigs, but no specific numeric parameter values (CL, V, t1/2) are provided in the extracted evidence. |

<sub>queue written 2026-12-13 05:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acosta_2025 | irrelevant | 0 | 0 | The paper is a computational study on molecular mutation operators for drug design and contains no pharmacokinetic data for recombinant_human_alkaline_phosphatase. |
| popPK | Alqadi_2025 | irrelevant | 0 | 0 | The paper is a review of cyclosporine and does not study recombinant human alkaline phosphatase. |
| popPK | Beaulé_2009 | irrelevant | 0 | 0 | The paper describes biomechanical testing of hip resurfacing implants and cement penetration, not the pharmacokinetics of recombinant_human_alkaline_phosphatase. |
| popPK | Fessi_2023 | irrelevant | 0 | 0 | The paper describes outcomes of a home hemodialysis system and does not contain pharmacokinetic data for recombinant human alkaline phosphatase. |
| popPK | Himmelstein_2017 | irrelevant | 0 | 0 | The paper is a computational drug repurposing study (Project Rephetio) and does not contain any pharmacokinetic data for recombinant_human_alkaline_phosphatase. |
| popPK | Lax_2022 | irrelevant | 0 | 0 | The paper is a systematic review on topical corticosteroids for eczema and contains no data for recombinant human alkaline phosphatase. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the RIPK1 inhibitor RI-962, not for the drug recombinant_human_alkaline_phosphatase. |
| popPK | Ling_2025 | irrelevant | 0 | 0 | The paper describes a novel TGFβR1 inhibitor (YH395A) for breast cancer and does not involve the drug recombinant_human_alkaline_phosphatase. |
| popPK | Linh_2026 | irrelevant | 0 | 0 | The paper describes a computational fragment library for kinase inhibitors and contains no pharmacokinetic data for recombinant human alkaline phosphatase. |
| popPK | Peters_2015 | relevant | 9 | 0 | The paper reports a population pharmacokinetic model and quantitative PK analysis (biphasic, two-compartmental) for recombinant human alkaline phosphatase in rats and minipigs, but no specific numeric parameter values (CL, V, t1/2) are provided in the extracted evidence. |
| popPK | Peters_2016_2 | irrelevant | 0 | 0 | This is a study protocol for a clinical trial focusing on safety, tolerability, and efficacy (renal function), with no mention of pharmacokinetic parameter estimation or reporting. |
| popPK | Pickkers_2018 | irrelevant | 2 | 0 | The study is a clinical efficacy trial measuring creatinine clearance (kidney function) rather than the pharmacokinetic parameters (CL, V, half-life) of the alkaline phosphatase drug itself. |
| popPK | Prado-Romero_2024 | irrelevant | 0 | 0 | The paper is a cheminformatics study on the de novo design of DNA methyltransferase 1 inhibitors and does not report pharmacokinetic parameters for recombinant_human_alkaline_phosphatase. |
| popPK | Rekowski_2025 | irrelevant | 0 | 0 | The paper is a methodological guideline (CONSORT-DEFINE) regarding the reporting of early phase dose-finding trials and does not contain specific pharmacokinetic data for recombinant human alkaline phosphatase. |
| popPK | Schmulenson_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for regorafenib and capecitabine, not recombinant_human_alkaline_phosphatase. |
| popPK | Shackleford_2016 | irrelevant | 0 | 0 | The paper is a methodological note on statistical error propagation and does not contain any pharmacokinetic data or parameters for recombinant human alkaline phosphatase. |
| popPK | Sliwoski_2014 | irrelevant | 0 | 0 | This is a review of computational drug discovery methods and does not contain pharmacokinetic data for recombinant_human_alkaline_phosphatase. |
| popPK | Speed_2023 | irrelevant | 0 | 0 | The paper is a review of direct oral anticoagulants (DOACs) and contains no data or parameters for recombinant human alkaline phosphatase. |
| popPK | Yadav_2026 | irrelevant | 0 | 0 | The paper describes a computational de novo drug design tool (LigGen) and does not report pharmacokinetic parameters for recombinant_human_alkaline_phosphatase. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_human_alkaline_phosphatase%5D&amp;body=Drug%3A%20recombinant_human_alkaline_phosphatase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_human_alkaline_phosphatase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
