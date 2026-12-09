<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J06B&quot;,&quot;href&quot;:&quot;atc/J06B.md&quot;},{&quot;label&quot;:&quot;Tixagevimab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tixagevimab_Clegg2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Clegg_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tixagevimab/Tixagevimab_Clegg2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Tixagevimab

- **generic name:** Tixagevimab
- **ATC codes:** `J06BD03`
- **DrugBank:** [DB16394](https://go.drugbank.com/drugs/DB16394) · **PubChem:** none
- **groups:** approved, investigational

## About

Tixagevimab is an antiviral monoclonal antibody used to treat SARS-CoV-2 infection. It is given as an injection into a muscle or a vein. It is approved but its use is restricted.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q105908740](https://www.wikidata.org/wiki/Q105908740), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Start here

> **Clegg_2024_nlmixr2lib** — <span class="pk-badge pk-badge--orange">Needs review</span> Mixed prophylaxis and treatment populations: healthy adults (three phase I studies and one Chinese phase II study), adults at increased risk of inadequate response to COVID-19 vaccination or of SARS-CoV-2 exposure (PROVENT), adults exposed to SARS-CoV-2 within 8 days (STORM CHASER), and outpatients, n = 4940. [Run it in the simulator](drugs/drug_tixagevimab/Tixagevimab_Clegg2024_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_tixagevimab/Tixagevimab_Clegg2024_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_nlmixr2lib_auc</sub> | [Clegg_2024_nlmixr2lib](drugs/drug_tixagevimab/Tixagevimab_Clegg2024_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Clegg LE et al., Accelerating therapeutics development d…, Antimicrobial agents and ch… (2024) | [10.1128/aac.01587-23](https://doi.org/10.1128/aac.01587-23) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gidari_2024_PRNT50](drugs/drug_tixagevimab/pd_Gidari_2024_PRNT50.md) | virus neutralization (plaque reduction) ← tixagevimab/cilgavimab · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Tixagevimab/Cilgavimab: Still a Valid P…, Viruses (2024) | [10.3390/v16030354](https://doi.org/10.3390/v16030354) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Edge_2025_symptomatic_COVID_19](drugs/drug_tixagevimab/pd_Edge_2025_symptomatic_COVID_19.md) | symptomatic COVID-19 ← tixagevimab-cilgavimab · time-to-event model | — | Edge R et al., A SARS-CoV-2 variant‑adjusted threshold…, Nature communications (2025) | [10.1038/s41467-025-63972-4](https://doi.org/10.1038/s41467-025-63972-4) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Stadler_2023_efficacy](drugs/drug_tixagevimab/pd_Stadler_2023_efficacy.md) | protection from symptomatic SARS-CoV-2 infection ← cilgavimab/tixagevimab · direct Emax (saturable) effect | — | Stadler E et al., Monoclonal antibody levels and protecti…, Nature communications (2023) | [10.1038/s41467-023-40204-1](https://doi.org/10.1038/s41467-023-40204-1) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tixagevimab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 07:30 | 0:00 | 1/0/0 | 2/1/0 | 0/0/0 | 1,796/78 | einfracz / qwen3.8-27b | 29 | 4/22 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 50 matched, 44 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Basoulis_2024 | not_relevant | 0 | 0 | The study assesses the real-world clinical efficacy (breakthrough infection rates) of tixagevimab/cilgavimab in immunocompromised patients and does not report pharmacogenomic effects on PK/PD parameters. |
| PGx | Beaulieu_2024 | not_relevant | 0 | 0 | The paper analyzes the antiviral efficacy of Evusheld on viral kinetics based on SARS-CoV-2 variant, not pharmacogenomic effects of human gene variants. |
| PGx | Bender_2025 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics and safety of tixagevimab in a clinical trial but does not investigate the effect of specific gene variants or genotypes on these parameters. |
| popPK | Cai_2024 | irrelevant | 2 | 0 | The study focuses on AZD3152, and while it mentions a PK model for tixagevimab (in AZD7442) for comparison, it does not report quantitative PK parameter values for tixagevimab. |
| PGx | Cai_2024 | not_relevant | 0 | 0 | The paper describes the activity and PK of AZD3152 and briefly compares it to the tixagevimab/cilgavimab combination, but it does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Clegg_2024 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic analysis of tixagevimab but examines demographic and physiological covariates (weight, race, diabetes, etc.) rather than specific gene variants or pharmacogenomic effects. |
| PGx | Clegg_2024_2 | not_relevant | 0 | 0 | The paper describes assay validation and correlation between serum concentrations and neutralizing titres for tixagevimab, but does not investigate gene variants or pharmacogenomic effects. |
| PGx | Focosi_2022 | not_relevant | 0 | 0 | The paper describes the clinical efficacy and resistance profile of tixagevimab but does not report any pharmacogenomic variants affecting its PK or PD. |
| PGx | Forte-Soto_2023 | not_relevant | 0 | 0 | The paper reports standard safety and pharmacokinetics in a general healthy adult population and does not investigate or report any pharmacogenomic associations or gene variant effects. |
| popPK | Gidari_2024 | irrelevant | 2 | 0 | The study focuses on the virological efficacy (neutralization titers and EC50) of tixagevimab/cilgavimab against SARS-CoV-2 variants, not on its pharmacokinetic disposition parameters (CL, V, t1/2). |
| PGx | Gidari_2024 | not_relevant | 0 | 0 | The paper evaluates the efficacy of tixagevimab/cilgavimab against SARS-CoV-2 variants in immunocompromised patients but does not report any gene variant, genotype, or pharmacogenomic effect on PK/PD parameters. |
| popPK | Gonzalez-Bocco_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sotrovimab, not tixagevimab (tixagevimab is mentioned only as a co-administered prophylactic agent for a subset of patients). |
| popPK | Hirsch_2022 | irrelevant | 0 | 0 | The paper is a systematic review of clinical efficacy outcomes (infection, symptoms) and does not report quantitative pharmacokinetic parameters for tixagevimab. |
| PGx | Huygens_2024 | not_relevant | 0 | 0 | The paper reports clinical and virological outcomes of monoclonal antibody therapy in immunocompromised patients but does not contain pharmacokinetic data or investigate human genetic variants affecting drug metabolism or response. |
| popPK | Jansen_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of rimteravimab (XVR011), a different antibody drug, and mentions tixagevimab only as a background comparator. |
| PGx | Jiménez_2026 | not_relevant | 0 | 0 | The paper reports on clinical outcomes and viral evolution of prolonged SARS-CoV-2 infection, noting viral mutations in tixagevimab epitopes, but does not report any pharmacokinetic or pharmacodynamic parameters (e.g., exposure levels, binding affinity, clearance) altered by a human gene variant. |
| popPK | Kekic_2024_PAGE | irrelevant | 2 | 0 | The paper is a methodology study on machine learning for covariate selection using tixagevimab data as a validation set, but it does not report quantitative PK parameter values (CL, V, etc.) for the drug. |
| popPK | Kekic_2026 | irrelevant | 2 | 0 | The paper applies a machine learning method to select covariates for tixagevimab but does not report any quantitative population PK parameter values (e.g., CL, V, ka estimates). |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of a different monoclonal antibody (HFB30132A), not tixagevimab. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The paper is a standard Phase 1 safety and PK study in a specific population (healthy Chinese adults) and does not investigate the impact of specific genetic variants or genotypes on drug pharmacokinetics or pharmacodynamics. |
| PGx | Loo_2022 | not_relevant | 0 | 0 | The paper describes preclinical and Phase 1 data for AZD7442 (tixagevimab/cilgavimab) but does not report any pharmacogenomic analysis or link genetic variants to PK/PD parameters. |
| PGx | Massonnaud_2026 | not_relevant | 0 | 0 | The study reports pharmacokinetics and immunogenicity of tixagevimab but does not analyze the impact of gene variants or genotypes on these parameters. |
| PGx | Perrotta_2024 | not_relevant | 0 | 0 | The study evaluates the clinical impact of vaccination on mAb treatment outcomes in SARS-CoV-2 patients and does not investigate any pharmacogenomic (gene variant/genotype) effects on PK or PD parameters. |
| PGx | Reindl-Schwaighofer_2024 | not_relevant | 0 | 0 | The paper reports population-level pharmacokinetics and clinical efficacy of tixagevimab but does not assess the impact of specific genetic variants or genotypes on the drug's PK or PD parameters. |
| PGx | Roe_2023 | not_relevant | 0 | 0 | The paper analyzes the in vitro neutralization potency of tixagevimab against viral variants (viral genotypes), not the effect of human host gene variants on the drug's pharmacokinetics or pharmacodynamics. |
| PGx | Rycen_2024 | not_relevant | 0 | 0 | The paper reports a pharmacokinetic effect (tacrolimus toxicity) due to a drug-drug interaction with ritonavir, but it does not report a pharmacogenomic effect (gene variant) on the PK or PD of tixagevimab. |
| popPK | Schilling_2024 | irrelevant | 0 | 0 | The paper reports viral clearance kinetics (pharmacodynamics) for COVID-19 antivirals, not the pharmacokinetic parameters (CL, V, etc.) of tixagevimab, which is only mentioned as a concurrent arm. |
| PGx | Schilling_2024 | not_relevant | 0 | 0 | The paper reports the antiviral efficacy (viral clearance) of molnupiravir and nirmatrelvir compared to no drug; tixagevimab was in a different arm not reported in the results, and no pharmacogenomic analysis is performed. |
| popPK | Stadler_2023 | irrelevant | 2 | 0 | The paper models the dose-response relationship between antibody concentration and efficacy, but does not report specific pharmacokinetic disposition parameters (CL, V) for tixagevimab. |
| PGx | Tebas_2025 | not_relevant | 0 | 0 | The paper reports the safety and pharmacokinetics of tixagevimab/cilgavimab in a general healthy adult population, but it does not report any pharmacogenomic effects or gene variant analyses that modify PK or PD parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on sotrovimab (STV) and other antivirals against SARS-CoV-2 and does not involve tixagevimab or report pharmacokinetic parameters. |
| popPK | Wongnak_2024 | irrelevant | 0 | 0 | The study analyzes SARS-CoV-2 viral clearance kinetics, not the pharmacokinetics of tixagevimab, and explicitly excludes tixagevimab/cilgavimab data from this analysis. |
| popPK | Wongnak_2024_2 | irrelevant | 0 | 0 | The paper reports viral clearance kinetics for SARS-CoV-2 in patients treated with various antivirals, but does not provide pharmacokinetic parameters (e.g., CL, V) for tixagevimab, which is only mentioned as an agent under analysis in the trial. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btixagevimab%5D&amp;body=Drug%3A%20tixagevimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tixagevimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 15:05 UTC</sub>
