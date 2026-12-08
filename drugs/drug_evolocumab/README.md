<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;evolocumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter&quot;,&quot;label&quot;:&quot;Gibbs_2017_fixed_effects_population_mean_parameter&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Evolocumab_Wang2019_reference&quot;,&quot;label&quot;:&quot;Wang_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/Evolocumab_Wang2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kuchimanchi_2018_LDL_C&quot;,&quot;label&quot;:&quot;Kuchimanchi_2018 \u00b7 LDL-C&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/pd_Kuchimanchi_2018_LDL_C.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# evolocumab

- **generic name:** evolocumab
- **ATC codes:** `C10AX13`
- **DrugBank:** [DB09303](https://go.drugbank.com/drugs/DB09303) · **PubChem:** none
- **groups:** approved, investigational

## About

Evolocumab is a monoclonal antibody and lipid-modifying agent that treats dyslipidemia, hypercholesterolemia, and other forms of heart and arterial disease. It is given as a subcutaneous injection. It is authorised in the European Union and is a common prescription in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15623825](https://www.wikidata.org/wiki/Q15623825), [Wikipedia](https://en.wikipedia.org/wiki/Evolocumab?oldid=1366853288) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Gibbs_2017_fixed_effects_population_mean_parameter** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy subjects and statin-treated hypercholesterolemic patients. [Run it in the simulator](drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter.md?tab=Simulation) · [record](drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Wang_2019 · CL</text><circle cx="190.0" cy="30.0" r="4" fill="#ef6c00"><title>Wang_2019 · CL: 0.01 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Gibbs_2017 · CL</text><circle cx="199.8" cy="46.0" r="4" fill="#ef6c00"><title>Gibbs_2017 · CL: 0.01067 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Gibbs_2017 · V</text><circle cx="338.7" cy="30.0" r="4" fill="#ef6c00"><title>Gibbs_2017 · V: 2.66 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Wang_2019 · V</text><circle cx="343.8" cy="46.0" r="4" fill="#ef6c00"><title>Wang_2019 · V: 2.75 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_t_half_beta</sub><br><sub>blocking: unreported model parameter default(s): F</sub> | [Gibbs_2017_fixed_effects_population_mean_parameter](drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter.md) | ▶ model + simulator | 1-compartment, oral | 4 | Gibbs JP et al., Impact of Target-Mediated Elimination o…, Journal of clinical pharmac… (2017) | [10.1002/jcph.840](https://doi.org/10.1002/jcph.840) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, ldl</sub> | [↳ nlmixr2lib](drugs/drug_evolocumab/Evolocumab_Gibbs2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [↳ random_effects_intersubject_residual_variance](drugs/drug_evolocumab/Evolocumab_Gibbs2017_random_effects_intersubject_residual_va.md) | — | 1-compartment (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: Michaelis-Menten elimination</sub> | [Kuchimanchi_2018_nlmixr2lib](drugs/drug_evolocumab/Evolocumab_Kuchimanchi2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Kuchimanchi M et al., Population pharmacokinetics and exposur…, Journal of pharmacokinetics… (2018) | [10.1007/s10928-018-9592-y](https://doi.org/10.1007/s10928-018-9592-y) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states auc_wk8_12</sub> | [↳ nlmixr2lib_ldlc](drugs/drug_evolocumab/Evolocumab_Kuchimanchi2018_nlmixr2lib_ldlc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): F</sub> | [Wang_2019_reference](drugs/drug_evolocumab/Evolocumab_Wang2019_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | Wang C et al., Lack of ethnic differences in the pharm…, British journal of clinical… (2019) | [10.1111/bcp.13767](https://doi.org/10.1111/bcp.13767) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Scherer_2017_LDLc](drugs/drug_evolocumab/pd_Scherer_2017_LDLc.md) | low-density lipoprotein cholesterol ← evolocumab · indirect response — drug inhibits the production of low-density lipoprotein cholesterol | — | Scherer N et al., Alternative Treatment Regimens With the…, Journal of clinical pharmac… (2017) | [10.1002/jcph.866](https://doi.org/10.1002/jcph.866) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Kuchimanchi_2018_LDL_C](drugs/drug_evolocumab/pd_Kuchimanchi_2018_LDL_C.md) | LDL-C ← evolocumab · direct Emax (saturable) effect | ▶ model + simulator | Kuchimanchi M et al., Population pharmacokinetics and exposur…, Journal of pharmacokinetics… (2018) | [10.1007/s10928-018-9592-y](https://doi.org/10.1007/s10928-018-9592-y) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=evolocumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PCSK9 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:59 | 0:02 | 5/1/0 | 2/0/0 | 0/0/0 | 2,658/34 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 6  ·  extracted 0  ·  needs review 5  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Scherer_2016_PAGE.pdf` | Nina Scherer et al., Pharmacokinetic and Pharmacodynamic Mod…, PAGE (2016) | popPK | 9 |  |  | The paper reports the structure of a PK model (2-compartment, saturable elimination) for evolocumab in humans but does not provide the numeric parameter values in the extracted evidence, which consist only of the abstract text. |

<sub>queue written 2026-12-07 18:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Peng_2024 | irrelevant | 1 | 0 | The study focuses on the PK/PD of a novel antibody (SAL003), using evolocumab only as a comparator for qualitative comparison without reporting evolocumab's specific quantitative parameters. |
| popPK | Revaiah_2026 | irrelevant | 0 | 0 | The study is a clinical trial assessing plaque morphology and transcriptomics, not a pharmacokinetic study, and contains no PK parameters for evolocumab. |
| popPK | Scherer_2016_PAGE | relevant | 9 | 0 | The paper reports the structure of a PK model (2-compartment, saturable elimination) for evolocumab in humans but does not provide the numeric parameter values in the extracted evidence, which consist only of the abstract text. |
| popPK | Scherer_2017 | relevant | 10 | 0 | The paper describes a population PK/PD model for evolocumab, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Stader_2025_PAGE | relevant | 8 | 2 | The paper uses a PBPK model to predict evolocumab PK in hepatic impairment and reports quantitative changes in exposure (AUC/Cmax ratios), but the specific numeric disposition parameters (CL, V, ka) are not listed, only the prediction/observation ratios and percent decreases. |
| popPK | Watts_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the substrate Lp(a), not for the drug evolocumab itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bevolocumab%5D&amp;body=Drug%3A%20evolocumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_evolocumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 10:10 UTC</sub>
