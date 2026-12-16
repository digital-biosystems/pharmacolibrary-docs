<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;savolitinib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Savolitinib_Li2026_reference&quot;,&quot;label&quot;:&quot;Li_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/Savolitinib_Li2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Savolitinib_Jones2023_reference&quot;,&quot;label&quot;:&quot;Jones_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/Savolitinib_Jones2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# savolitinib

- **generic name:** savolitinib
- **ATC codes:** `L01EP03`
- **DrugBank:** [DB12048](https://go.drugbank.com/drugs/DB12048) · **PubChem:** [CID 68289010](https://pubchem.ncbi.nlm.nih.gov/compound/68289010)
- **molar mass:** 345.37 g/mol (C17H15N9) — DrugBank

## About

Savolitinib is a protein kinase inhibitor that targets the c-Met pathway and is being investigated for several types of cancer. It has received conditional approval for these indications in China.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27254463](https://www.wikidata.org/wiki/Q27254463), [Wikipedia](https://en.wikipedia.org/wiki/Savolitinib?oldid=1330499087) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| savolitinib | parent | 345.37 | C17H15N9 | DrugBank | [68289010](https://pubchem.ncbi.nlm.nih.gov/compound/68289010) | Jones_2023, Li_2026, Shahraz_2026 |
| AZ5104 | metabolite | 485.592 | C27H31N7O2 | PubChem | [71496460](https://pubchem.ncbi.nlm.nih.gov/compound/71496460) | Jones_2023 |
| M2 | metabolite | — (mass units only) | — | — | — | — |
| osimertinib | metabolite | 499.619 | C28H33N7O2 | PubChem | [71496458](https://pubchem.ncbi.nlm.nih.gov/compound/71496458) | Jones_2023 |

## Start here

> **Li_2026_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> patients with advanced solid tumours. [Run it in the simulator](drugs/drug_savolitinib/Savolitinib_Li2026_reference.md?tab=Simulation) · [record](drugs/drug_savolitinib/Savolitinib_Li2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per…</sub> | [Li_2026_reference](drugs/drug_savolitinib/Savolitinib_Li2026_reference.md) | ▶ model + simulator | parent 2-cmt + 1 metabolite (2-cmt) | 9 | Li X et al., Population Pharmacokinetics of Savoliti…, European Journal of Drug Me… (2026) | [10.1007/s13318-026-01034-w](https://doi.org/10.1007/s13318-026-01034-w) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2</sub> | [Shahraz_2026_nlmixr2lib](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Shahraz (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_orr_allcomers](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib_orr_allcomers.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_orr_highmet](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib_orr_highmet.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_orr_highmet_2l](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib_orr_highmet_2l.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_orr_lowmet](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib_orr_lowmet.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_safety_auc](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib_safety_auc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_safety_cmax](drugs/drug_savolitinib/Savolitinib_Shahraz2026_nlmixr2lib_safety_cmax.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T1_t_half_terminal</sub> | [Jones_2023_reference](drugs/drug_savolitinib/Savolitinib_Jones2023_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 (+1 cov.) | Jones RDO et al., Pharmacokinetic/Pharmacodynamic Analysi…, Molecular cancer therapeuti… (2023) | [10.1158/1535-7163.MCT-22-0193](https://doi.org/10.1158/1535-7163.MCT-22-0193) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Jones_2021_pMET](drugs/drug_savolitinib/pd_Jones_2021_pMET.md) | pMET ← savolitinib · direct sigmoid Emax (Hill) effect | — | Jones RDO et al., A pharmacokinetic-pharmacodynamic model…, British journal of pharmaco… (2021) | [10.1111/bph.15301](https://doi.org/10.1111/bph.15301) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Schalkwijk_2021_QTcF](drugs/drug_savolitinib/pd_Schalkwijk_2021_QTcF.md) | QTcF ← active moiety · direct linear effect | — | Schalkwijk S et al., Parent and Metabolite Concentration-QT…, The AAPS journal (2021) | [10.1208/s12248-021-00573-1](https://doi.org/10.1208/s12248-021-00573-1) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Jones_2023_TGI](drugs/drug_savolitinib/pd_Jones_2023_TGI.md) | Tumor Volume biomarker turnover ← pMET, pEGFR | — | Jones RDO et al., Pharmacokinetic/Pharmacodynamic Analysi…, Molecular cancer therapeuti… (2023) | [10.1158/1535-7163.MCT-22-0193](https://doi.org/10.1158/1535-7163.MCT-22-0193) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Jones_2023_pEGFR](drugs/drug_savolitinib/pd_Jones_2023_pEGFR.md) | pEGFR biomarker turnover ← osimertinib | — | Jones RDO et al., Pharmacokinetic/Pharmacodynamic Analysi…, Molecular cancer therapeuti… (2023) | [10.1158/1535-7163.MCT-22-0193](https://doi.org/10.1158/1535-7163.MCT-22-0193) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Jones_2023_pMET](drugs/drug_savolitinib/pd_Jones_2023_pMET.md) | pMET biomarker turnover ← savolitinib | — | Jones RDO et al., Pharmacokinetic/Pharmacodynamic Analysi…, Molecular cancer therapeuti… (2023) | [10.1158/1535-7163.MCT-22-0193](https://doi.org/10.1158/1535-7163.MCT-22-0193) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=savolitinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: MET (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 19:42 | 0:48 | 8/1/0 | 5/0/0 | 0/0/0 | 38,827/4,974 | einfracz / qwen3.8-27b | 2 | 1/1 | 1/1 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 9  ·  extracted 1  ·  needs review 7  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gavine_2015 | irrelevant | 0 | 0 | The study focuses on anti-tumor efficacy in PDX models and reports no population pharmacokinetic parameters (CL, V, etc.) for savolitinib. |
| PGx | Gavine_2015 | not_relevant | 0 | 0 | The paper is a preclinical study demonstrating efficacy in c-MET amplified tumor models but does not report pharmacogenomic effects of human genetic variants on the pharmacokinetics or pharmacodynamics of the drug. |
| popPK | Gu_2019 | relevant | 9 | 2 | The paper describes preclinical PK/PD modeling for savolitinib, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text, likely residing in the full text or supplementary figures. |
| PGx | Gu_2019 | not_relevant | 0 | 0 | The paper describes general preclinical PK/PD profiling in animals and humans without mentioning any genetic variants or pharmacogenomic effects. |
| popPK | Jones_2021 | relevant | 6 | 0 | The paper develops a population PK/PD model for savolitinib in mice, but the specific quantitative parameter values (CL, V, etc.) are not present in the extracted text. |
| PGx | Jones_2021 | not_relevant | 0 | 0 | The paper describes a PK/PD model for savolitinib in preclinical xenograft models but does not investigate or report any pharmacogenomic effects (gene variants/genotypes) on its PK or PD parameters. |
| PGx | Jones_2023 | not_relevant | 0 | 0 | The paper describes preclinical PK/PD in a mouse model and does not report pharmacogenomic effects (gene variants/genotypes) on savolitinib. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper analyzes population pharmacokinetics and identifies covariates such as body weight and liver/renal function markers, but does not investigate gene variants, genotypes, or pharmacogenomic phenotypes. |
| popPK | Schalkwijk_2021 | irrelevant | 5 | 2 | The study reports exposure-response (QT modeling) parameters (EC50, Emax) and hERG potencies rather than standard PK disposition parameters like clearance (CL) or volume (V) for savolitinib. |
| PGx | Schalkwijk_2021 | not_relevant | 0 | 0 | The paper describes exposure-response (PK/PD) modeling for QT prolongation but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsavolitinib%5D&amp;body=Drug%3A%20savolitinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_savolitinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 19:41 UTC</sub>
