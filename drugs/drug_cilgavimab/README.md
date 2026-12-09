<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J06B&quot;,&quot;href&quot;:&quot;atc/J06B.md&quot;},{&quot;label&quot;:&quot;Cilgavimab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cilgavimab_Clegg2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Clegg_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilgavimab/Cilgavimab_Clegg2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cilgavimab_Li2025_reference&quot;,&quot;label&quot;:&quot;Li_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilgavimab/Cilgavimab_Li2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Cilgavimab

- **generic name:** Cilgavimab
- **ATC codes:** `J06BD03`
- **DrugBank:** [DB16393](https://go.drugbank.com/drugs/DB16393) · **PubChem:** none
- **groups:** approved, investigational

## About

Cilgavimab is an antiviral monoclonal antibody used to treat certain viral infections. The drug is currently under investigation for clinical use.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification; not checked by a person.</small>

## Start here

> **Clegg_2024_nlmixr2lib** — <span class="pk-badge pk-badge--orange">Needs review</span> Mixed prophylaxis and treatment populations: healthy adults (three phase I studies and one Chinese phase II study), adults at increased risk of inadequate response to COVID-19 vaccination or of SARS-CoV-2 exposure (PROVENT), adults exposed to SARS-CoV-2 within 8 days (STORM CHASER), and outpatients, n = 4940. [Run it in the simulator](drugs/drug_cilgavimab/Cilgavimab_Clegg2024_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_cilgavimab/Cilgavimab_Clegg2024_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.001</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.01</text><text x="184" y="34.0" font-size="11" text-anchor="end">Clegg_2024 · CL</text><circle cx="306.4" cy="30.0" r="4" fill="#ef6c00"><title>Clegg_2024 · CL: 0.00215 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Li_2025 · CL/F</text><circle cx="304.3" cy="46.0" r="4" fill="#ef6c00"><title>Li_2025 · CL/F: 0.002121 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Li_2025 · V</text><circle cx="418.6" cy="30.0" r="4" fill="#ef6c00"><title>Li_2025 · V: 4.5 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Clegg_2024 · V1</text><circle cx="381.3" cy="46.0" r="4" fill="#ef6c00"><title>Clegg_2024 · V1: 3.52 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_nlmixr2lib_auc</sub> | [Clegg_2024_nlmixr2lib](drugs/drug_cilgavimab/Cilgavimab_Clegg2024_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Clegg LE et al., Accelerating therapeutics development d…, Antimicrobial agents and ch… (2024) | [10.1128/aac.01587-23](https://doi.org/10.1128/aac.01587-23) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ azd7442](drugs/drug_cilgavimab/Cilgavimab_Clegg2024_azd7442.md) | — | 1-compartment (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ cilgavimab](drugs/drug_cilgavimab/Cilgavimab_Clegg2024_cilgavimab.md) | — | 1-compartment (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Li_2025_reference](drugs/drug_cilgavimab/Cilgavimab_Li2025_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Li N et al., Safety, Tolerability, and Pharmacokinet…, Clinical pharmacology in dr… (2025) | [10.1002/cpdd.1583](https://doi.org/10.1002/cpdd.1583) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Bender_2025_tixagevimab_cilgavimab_im_placebo](drugs/drug_cilgavimab/Cilgavimab_Bender2025_tixagevimab_cilgavimab_im_placebo.md) | — | general linear (no model) | 3 | Bender Ignacio RA et al., Tixagevimab/cilgavimab or placebo for C…, iScience (2025) | [10.1016/j.isci.2025.111938](https://doi.org/10.1016/j.isci.2025.111938) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ tixagevimab_cilgavimab_im_t_c_im](drugs/drug_cilgavimab/Cilgavimab_Bender2025_tixagevimab_cilgavimab_im_t_c_im.md) | — | general linear (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ tixagevimab_cilgavimab_im_total](drugs/drug_cilgavimab/Cilgavimab_Bender2025_tixagevimab_cilgavimab_im_total.md) | — | general linear (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ tixagevimab_cilgavimab_iv_placebo](drugs/drug_cilgavimab/Cilgavimab_Bender2025_tixagevimab_cilgavimab_iv_placebo.md) | — | general linear (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ tixagevimab_cilgavimab_iv_t_c_iv](drugs/drug_cilgavimab/Cilgavimab_Bender2025_tixagevimab_cilgavimab_iv_t_c_iv.md) | — | general linear (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ tixagevimab_cilgavimab_iv_total](drugs/drug_cilgavimab/Cilgavimab_Bender2025_tixagevimab_cilgavimab_iv_total.md) | — | general linear (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gidari_2024_inhibition_20A_EU1](drugs/drug_cilgavimab/pd_Gidari_2024_inhibition_20A_EU1.md) | viral inhibition (plaque reduction, % of inhibition) — 20A.EU1 strain ← tixagevimab/cilgavimab · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Tixagevimab/Cilgavimab: Still a Valid P…, Viruses (2024) | [10.3390/v16030354](https://doi.org/10.3390/v16030354) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gidari_2024_inhibition_EG_5](drugs/drug_cilgavimab/pd_Gidari_2024_inhibition_EG_5.md) | viral inhibition (plaque reduction, % of inhibition) — EG.5 strain ← tixagevimab/cilgavimab · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Tixagevimab/Cilgavimab: Still a Valid P…, Viruses (2024) | [10.3390/v16030354](https://doi.org/10.3390/v16030354) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Stadler_2023_efficacy](drugs/drug_cilgavimab/pd_Stadler_2023_efficacy.md) | Protection from symptomatic COVID-19 infection ← cilgavimab/tixagevimab (total antibody concentration as fold of in vitro IC50) · direct sigmoid Emax (Hill) effect | — | Stadler E et al., Monoclonal antibody levels and protecti…, Nature communications (2023) | [10.1038/s41467-023-40204-1](https://doi.org/10.1038/s41467-023-40204-1) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cilgavimab).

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
| 2026-12-07 05:54 | 0:01 | 2/8/0 | 2/1/0 | 0/0/0 | 3,580/30 | einfracz / qwen3.8-27b | 29 | 4/22 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 51 matched, 44 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 10  ·  extracted 0  ·  needs review 2  ·  rejected 8  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Basoulis_2024 | not_relevant | 0 | 0 | Clinical efficacy study of tixagevimab/cilgavimab in immunocompromised patients; no gene variant/genotype effects on PK or PD parameters reported. |
| PGx | Beaulieu_2024 | not_relevant | 0 | 0 | The paper examines variant-dependent antiviral efficacy of Evusheld (viral variant, not host gene variant) with no pharmacogenomic effect on PK/PD parameters. |
| PGx | Bender_2025 | not_relevant | 0 | 0 | The paper reports general population pharmacokinetics and safety of cilgavimab but does not link any genetic variant, genotype, or phenotype to changes in PK or PD parameters. |
| popPK | Cai_2024 | irrelevant | 1 | 0 | Cilgavimab is only a component of a combination used for comparison; the paper reports PK for AZD3152, and cilgavimab values are not provided numerically. |
| PGx | Cai_2024 | not_relevant | 0 | 0 | The paper describes the efficacy, safety, and population PK of the antibody AZD3152/cilgavimab combination in general adult populations, but does not report any pharmacogenomic effects (gene variants altering PK/PD). |
| PGx | Clegg_2024 | not_relevant | 0 | 0 | Covariates are demographic/clinical (weight, sex, diabetes, race, injection site, TEADA); no gene variant/genotype/phenotype effects on cilgavimab PK/PD are reported. |
| PGx | Clegg_2024_2 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on cilgavimab PK/PD are reported; only serum concentrations and IC50 correlations. |
| PGx | Focosi_2022 | not_relevant | 3 | 5 | Reports viral Spike mutations affecting in vitro neutralization (PD efficacy), not host gene variants altering cilgavimab PK/PD parameters. |
| popPK | Forte-Soto_2023 | relevant | 8 | 4 | The study reports half-life and Cmax values for cilgavimab in humans, but lacks specific clearance (CL) or volume (V) parameters which are likely detailed in the referenced Table 2 or Supplementary Appendix not provided. |
| PGx | Forte-Soto_2023 | not_relevant | 0 | 0 | The paper reports standard PK/PD safety and efficacy data for AZD7442 in healthy adults but does not analyze the impact of any gene variants, genotypes, or genetic phenotypes on drug pharmacokinetics or pharmacodynamics. |
| popPK | Gidari_2024 | irrelevant | 1 | 2 | This is an efficacy/neutralization study; Cmax is taken from literature and EC50 values are pharmacodynamics, not PK disposition parameters (no CL, V, or half-life model for cilgavimab). |
| PGx | Gidari_2024 | not_relevant | 0 | 0 | The paper evaluates viral variant effects on Evusheld neutralization, not host gene variant/genotype effects on PK/PD parameters. |
| popPK | Gonzalez-Bocco_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sotrovimab, not cilgavimab (cilgavimab is mentioned only as a prophylactic agent received by some participants). |
| PGx | Gonzalez-Bocco_2025 | not_relevant | 0 | 0 | The paper studies sotrovimab, not cilgavimab, and evaluates standard covariates (weight, renal function) rather than pharmacogenomic variants. |
| popPK | Hirsch_2022 | irrelevant | 0 | 0 | The paper is a systematic review of clinical efficacy for preventing infection and reports no pharmacokinetic parameters. |
| PGx | Hirsch_2022 | not_relevant | 0 | 0 | The paper is a systematic review of clinical trial efficacy and safety for monoclonal antibodies; it contains no pharmacokinetic data, pharmacodynamic modeling, or analysis of genetic variants affecting drug exposure or response. |
| popPK | Huygens_2024 | irrelevant | 0 | 0 | The study reports clinical outcomes and viral clearance kinetics, not pharmacokinetic parameters (CL, V, ka) for cilgavimab. |
| PGx | Huygens_2024 | not_relevant | 0 | 0 | The paper reports clinical and virological outcomes of mAbs in immunocompromised patients but does not investigate pharmacogenomic variants or their effects on cilgavimab PK/PD. |
| popPK | Jansen_2026 | irrelevant | 0 | 0 | The paper reports PK of rimteravimab (XVR011), a different drug; cilgavimab is only mentioned as a comparator therapeutic antibody with no PK values for it. |
| PGx | Jiménez_2026 | not_relevant | 3 | 2 | Reports viral spike mutations under cilgavimab selection pressure, not a host gene variant effect on cilgavimab PK/PD parameters. |
| popPK | Kekic_2024_PAGE | irrelevant | 0 | 0 | The paper describes a machine learning methodology for covariate selection and cites a tixagevimab/cilgavimab dataset only as a test case, without reporting any specific quantitative PK parameter values (CL, V, etc.) for cilgavimab. |
| popPK | Kekic_2026 | irrelevant | 3 | 1 | This is a covariate-selection methodology paper using cilgavimab popPK data as an example; no numeric PK parameter values (CL, V, ka) for cilgavimab are reported, and details are deferred to original publications/supplementary figures. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper reports PK (CL, Vd, t½, population PK model) for HFB30132A, a different anti-SARS-CoV-2 mAb; cilgavimab is only mentioned as a comparator/EUA context, so no cilgavimab parameters are present. |
| PGx | Li_2025 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on cilgavimab PK or PD are reported; only dose, safety, and PK/PD data in healthy Chinese adults. |
| PGx | Loo_2022 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on cilgavimab PK/PD are reported; PK data are from healthy participants without pharmacogenomic stratification. |
| PGx | Massonnaud_2026 | not_relevant | 0 | 0 | No pharmacogenomic/genotype effects on cilgavimab PK or PD parameters are reported; the paper covers clinical efficacy, safety, PK, immunogenicity without gene-variant associations. |
| PGx | Okada_2023 | not_relevant | 0 | 0 | The paper reports general pharmacokinetics in healthy Japanese adults but does not report any genetic variants or genotypes associated with the drug's PK or PD parameters. |
| PGx | Perrotta_2024 | not_relevant | 1 | 3 | No gene variant/genotype/phenotype is studied; only vaccination status and mAb treatment effects on virological clearance are reported. |
| PGx | Reindl-Schwaighofer_2024 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype is examined; PK (half-life) and PD outcomes are reported without any pharmacogenomic stratification. |
| PGx | Roe_2023 | not_relevant | 2 | 5 | Describes SARS-CoV-2 viral spike mutations affecting in vitro neutralization (IC50) of cilgavimab, not host gene variants altering PK/PD parameters. |
| PGx | Rycen_2024 | not_relevant | 0 | 0 | Cilgavimab is only mentioned as prior prophylaxis; no gene variant effect on its PK/PD is reported. |
| popPK | Schilling_2024 | irrelevant | 0 | 0 | This is a viral clearance study of molnupiravir vs nirmatrelvir; cilgavimab is only a mentioned treatment arm with no PK parameters reported. |
| PGx | Schilling_2024 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on cilgavimab PK/PD are reported; tixagevimab–cilgavimab is only a listed treatment arm. |
| popPK | Stadler_2023 | irrelevant | 3 | 4 | This is an efficacy/immunocorrelate modeling study, not a PK study; only a half-life (95 days) for the cilgavimab/tixagevimab combination is cited, with no CL/V/compartmental parameters, and detailed values live in supplementary tables not provided. |
| popPK | Tebas_2025 | irrelevant | 2 | 1 | The study reports pharmacokinetics for DNA-encoded monoclonal antibodies (AZD5396/AZD8076) which are modified versions of the cilgavimab/tixagevimab cocktail, but does not report disposition parameters for cilgavimab itself, and no numeric clearance or volume values are present. |
| PGx | Tebas_2025 | not_relevant | 0 | 0 | The paper is a Phase 1 PK/safety trial of a DNA-encoded antibody but does not report any pharmacogenomic analysis or gene variant stratification. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | In vitro drug-combination efficacy study of sotrovimab with antivirals; cilgavimab is not the subject and no PK disposition parameters are reported. |
| popPK | Wongnak_2024 | irrelevant | 0 | 0 | This is a viral clearance (SARS-CoV-2) pharmacodynamic study, not a PK study of cilgavimab; the tixagevimab/cilgavimab arm's data are explicitly not included in this manuscript. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | In vitro S-RBD binding/entry-inhibition screening study; cilgavimab is only mentioned as a comparator antibody, with no PK parameters for it. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcilgavimab%5D&amp;body=Drug%3A%20cilgavimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cilgavimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 12:08 UTC</sub>
