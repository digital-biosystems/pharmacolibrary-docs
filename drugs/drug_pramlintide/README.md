<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;pramlintide&quot;}]"></div>

# pramlintide

- **generic name:** pramlintide
- **ATC codes:** `A10BX05`
- **DrugBank:** [DB01278](https://go.drugbank.com/drugs/DB01278) · **PubChem:** none
- **molar mass:** 3949.44 g/mol (C171H267N51O53S2) — DrugBank
- **groups:** approved, investigational

## About

Pramlintide is an injectable amylin analogue used to treat type 1 diabetes and maturity-onset diabetes of the young type 2. The drug is administered as a subcutaneous injection. It is an approved medication available in the market.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2062094](https://www.wikidata.org/wiki/Q2062094), [Wikipedia](https://en.wikipedia.org/wiki/Pramlintide?oldid=1357844855) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pramlintide | parent | 3949.44 | C171H267N51O53S2 | DrugBank | — | Fang_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states intestine, glucose, glucose_per</sub> | [Fang_2013_nlmixr2lib](drugs/drug_pramlintide/Pramlintide_Fang2013_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Fang J et al., Study reanalysis using a mechanism-base…, The AAPS journal (2013) | [10.1208/s12248-012-9409-7](https://doi.org/10.1208/s12248-012-9409-7) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ramkissoon_2014_glucose](drugs/drug_pramlintide/pd_Ramkissoon_2014_glucose.md) | glucose ← pramlintide · inhibition effect | — | Ramkissoon CM et al., A model of glucose-insulin-pramlintide…, Journal of diabetes science… (2014) | [10.1177/1932296813517323](https://doi.org/10.1177/1932296813517323) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fang_2013_EGP](drugs/drug_pramlintide/pd_Fang_2013_EGP.md) | endogenous glucose production ← pramlintide · direct sigmoid Emax (Hill) effect | — | Fang J et al., Study reanalysis using a mechanism-base…, The AAPS journal (2013) | [10.1208/s12248-012-9409-7](https://doi.org/10.1208/s12248-012-9409-7) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Furió-Novejarque_2024_Ra](drugs/drug_pramlintide/pd_Furi_Novejarque_2024_Ra.md) | glucose rate of appearance ← pramlintide · direct sigmoid Emax (Hill) effect | — | Furió-Novejarque C et al., A model of subcutaneous pramlintide pha…, Computer methods and progra… (2024) | [10.1016/j.cmpb.2023.107968](https://doi.org/10.1016/j.cmpb.2023.107968) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Pons_2025_k_empt](drugs/drug_pramlintide/pd_Pons_2025_k_empt.md) | gastric emptying rate ← pramlintide · direct sigmoid Emax (Hill) effect | — | Pons Torres B et al., In silico evaluation of pramlintide dos…, Computers in biology and me… (2025) | [10.1016/j.compbiomed.2025.110447](https://doi.org/10.1016/j.compbiomed.2025.110447) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pramlintide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CALCR (target), GLP1R (target), RAMP1 (target), RAMP2 (target), RAMP3 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-05 03:02 | 2:14 | 1/0/0 | 3/1/0 | 0/0/0 | 83,522/2,441 | ollama / qwen3.8:27b-mtp-q8_0 | 4 | 3/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 35 matched, 32 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fang_2013.pdf` | Fang J et al., Study reanalysis using a mechanism-base…, The AAPS journal (2013) | popPK | 10 | [10.1208/s12248-012-9409-7](https://doi.org/10.1208/s12248-012-9409-7) | [23054970](https://pubmed.ncbi.nlm.nih.gov/23054970) | The study describes a population PK model for pramlintide in humans, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided evidence, only PD parameters (IC50, Imax). |

<sub>queue written 2026-10-05 03:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Keilani_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of pramlintide's antineoplastic effects and does not report pharmacokinetic disposition parameters. |
| popPK | Almeida_2025 | irrelevant | 0 | 0 | The study evaluates pharmacodynamic effects (food intake, gastric emptying) and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for pramlintide. |
| popPK | Andersen_2021 | irrelevant | 2 | 0 | The study reports pharmacokinetic endpoints for pramlintide but the provided evidence contains only pharmacodynamic results (blood glucose) and no quantitative PK parameter values (CL, V, t1/2, etc.). |
| PD | Andersen_2021 | not_relevant | 2 | 1 | The paper reports comparative pharmacodynamic endpoints (blood glucose, gastric emptying) and pharmacokinetics, but does not provide a concentration-effect or dose-response model with numeric PD parameters (e.g., Emax, EC50) for pramlintide. |
| popPK | Andersen_2023 | irrelevant | 2 | 0 | The study investigates a co-formulation (ADO09) and reports efficacy/safety outcomes, but the provided evidence contains no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for pramlintide. |
| PD | Andersen_2023 | not_relevant | 2 | 1 | The paper reports clinical efficacy and PK/PD profiles but does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative concentration-effect model in the provided text. |
| popPK | Arrigoni_2021 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (body weight and food intake) of amylin receptor agonists NN1213 and salmon calcitonin in mice, and does not report any pharmacokinetic parameters for pramlintide. |
| PD | Arrigoni_2021 | not_relevant | 3 | 2 | The paper investigates the role of RAMPs in the efficacy of NN1213 (an amylin agonist) and salmon calcitonin, not pramlintide, and lacks numeric PD parameters or exposure-response modeling. |
| popPK | Chase_2009 | irrelevant | 4 | 2 | The study reports only basic non-compartmental PK parameters (Cmax, Tmax) and lacks the quantitative disposition parameters (CL, V, ka) or compartmental models required for population PK extraction. |
| popPK | Fang_2013 | relevant | 10 | 2 | The study describes a population PK model for pramlintide in humans, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided evidence, only PD parameters (IC50, Imax). |
| popPK | Furió-Novejarque_2024 | relevant | 10 | 2 | The paper develops a compartmental PK model for pramlintide and reports a bioavailability value, but the specific clearance, volume, and rate constant values are likely in the appendix or figures not fully provided in the text. |
| popPK | George_2013 | irrelevant | 0 | 0 | This is a clinical review of non-insulin adjunct therapies for Type 1 diabetes that discusses pramlintide's efficacy but does not report any quantitative pharmacokinetic parameters. |
| PD | George_2013 | not_relevant | 1 | 0 | The text is a review article summarizing clinical trial outcomes (HbA1c, weight) without providing specific numeric pharmacodynamic parameters (Emax, EC50) or concentration-effect curves for pramlintide. |
| popPK | Kong_1998 | irrelevant | 2 | 1 | The study is a pharmacodynamic trial of gastric emptying that reports sparse plasma concentration time-points but does not derive or report quantitative PK parameters (CL, V, ka, t1/2) or a compartmental model. |
| PD | Kong_1998 | not_relevant | 0 | 0 | The provided text is a truncated introduction discussing the background of amylin and pramlintide, containing no methods, results, or numeric PD parameters. |
| PGx | Kowalczyk_2014 | not_relevant | 0 | 0 | The paper reports on the synthesis of chemical analogues and their receptor binding properties, not on the effect of human genetic variants on pramlintide pharmacokinetics or pharmacodynamics. |
| popPK | Lo_2018 | irrelevant | 0 | 0 | This is a systematic review of clinical efficacy and safety for diabetes in CKD, not a pharmacokinetic study, and pramlintide is not mentioned. |
| PD | Lo_2018 | not_relevant | 0 | 0 | The paper is a systematic review of clinical trials in CKD and does not report any pharmacokinetic or pharmacodynamic modeling, nor does it mention pramlintide. |
| popPK | Nyholm_2001 | irrelevant | 1 | 0 | This is a review article describing the physiological actions and clinical trial results of pramlintide, but it does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided text. |
| PD | Nyholm_2001 | not_relevant | 1 | 0 | The text is a review article describing the physiological background and clinical trial results of pramlintide, but it does not present specific numeric pharmacodynamic parameters (e.g., Emax, EC50) or exposure-response curves. |
| popPK | Parkinson_2019 | irrelevant | 0 | 0 | The study focuses on the exposure-response relationship of dapagliflozin, not pramlintide. |
| popPK | Pons_2025 | irrelevant | 2 | 0 | The paper is an in silico control study that implements a pramlintide PK/PD model from a previous reference [22] but does not report the numeric parameter values (CL, V, ka, etc.) in the provided text or tables. |
| popPK | Ramkissoon_2014 | relevant | 9 | 2 | The paper describes a pharmacokinetic model for pramlintide in humans, but the specific numeric parameter values (CL, V, ka, etc.) are not listed in the provided abstract, only RMSE values. |
| popPK | Riddle_2018 | irrelevant | 0 | 0 | The study reports pharmacodynamic outcomes (glucose levels) rather than quantitative pharmacokinetic parameters (CL, V, ka) for pramlintide. |
| PD | Riddle_2018 | not_relevant | 2 | 1 | The study reports qualitative and mean differences in glucose levels between fixed-dose treatments but does not provide a concentration-effect or dose-response model with numeric PD parameters (e.g., Emax, EC50). |
| popPK | Ryan_2005 | irrelevant | 2 | 0 | This is a clinical review focusing on efficacy and safety, and while it mentions pharmacokinetics, it does not provide quantitative disposition parameters (CL, V, t1/2) in the text. |
| PD | Ryan_2005 | not_relevant | 2 | 1 | The paper is a narrative review summarizing clinical trial outcomes (dose ranges and mean effect reductions) but does not report a specific pharmacodynamic model, concentration-effect curve, or derived PD parameters like Emax or EC50. |
| popPK | Samsom_2000 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of pramlintide on gastric emptying and does not report pharmacokinetic parameters such as clearance, volume, or half-life of the drug itself. |
| popPK | Schmitz_2004 | irrelevant | 1 | 0 | This is a review article that discusses pramlintide's clinical efficacy and general properties but does not report original quantitative pharmacokinetic parameter values (CL, V, etc.). |
| PD | Schmitz_2004 | not_relevant | 1 | 0 | The text is a review abstract describing the mechanism and clinical trial history of pramlintide but does not report specific numeric PD parameters or exposure-response data. |
| popPK | Sicat_2007 | irrelevant | 1 | 0 | This is a narrative review of new diabetes therapies that discusses pramlintide but does not report original quantitative pharmacokinetic parameter values. |
| PD | Sicat_2007 | not_relevant | 1 | 0 | The text is a narrative review of new diabetes therapies and does not report specific numeric pharmacodynamic parameters or exposure-response relationships for pramlintide. |
| popPK | Singh-Franco_2007 | irrelevant | 2 | 2 | This is a clinical review article that reports only basic PK descriptors (Cmax time, t1/2) without quantitative disposition parameters like clearance, volume, or compartmental model parameters. |
| PD | Singh-Franco_2007 | not_relevant | 2 | 1 | The paper is a narrative review that summarizes clinical trial outcomes (HbA1c, weight) and qualitative pharmacodynamic effects (glucagon, gastric emptying) but does not report specific numeric PD parameters (e.g., Emax, EC50) or concentration-effect curves. |
| popPK | Stein_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of ZP5461 in rats, with pramlintide mentioned only as a comparator for half-life without providing quantitative PK parameters. |
| popPK | Vatsia_2025 | irrelevant | 0 | 0 | The study is a retrospective analysis of surgical outcomes (pseudarthrosis rates) and does not report any pharmacokinetic parameters for pramlintide. |
| PD | Vatsia_2025 | not_relevant | 0 | 0 | The paper is a retrospective clinical outcomes study comparing pseudarthrosis rates between patients on GLP-1 agonists (including pramlintide) and controls; it does not report any pharmacokinetic data, concentration-effect relationships, or numeric PD parameters (e.g., Emax, EC50) for pramlintide. |
| popPK | Weyer_2005 | relevant | 8 | 2 | The study reports pramlintide pharmacokinetics (AUC, Cmax) in humans, but specific numeric values are not provided in the text evidence. |
| PD | Weyer_2005 | not_relevant | 1 | 0 | The paper is a bioequivalence study comparing mixed vs. separate injections, reporting only PK parameters (AUC, Cmax) and qualitative safety/PD outcomes without numeric PD parameters or concentration-effect modeling. |
| popPK | Young_2005 | irrelevant | 0 | 0 | The text describes the physiological mechanism of glucagon inhibition by amylin/pramlintide and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| PD | Young_2005 | not_relevant | 3 | 2 | The text is a physiological review that cites an EC50 value for amylin (not pramlintide) but does not report a PK/PD model, dose-response curve, or numeric PD parameters for pramlintide. |
| popPK | Younk_2011 | irrelevant | 2 | 0 | This is a narrative review of pramlintide's clinical and preclinical data, and the provided evidence contains no original quantitative pharmacokinetic parameter values (e.g., CL, V, t1/2). |
| PD | Younk_2011 | not_relevant | 2 | 1 | The paper is a narrative review summarizing clinical efficacy and general PK/PD properties without presenting original data, specific numeric PD parameters, or extractable concentration-effect curves. |
| PGx | Yule_2016 | not_relevant | 0 | 0 | The paper reports the synthesis and receptor activity of chemical analogues of pramlintide, not the effect of human gene variants on pramlintide pharmacokinetics or pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpramlintide%5D&amp;body=Drug%3A%20pramlintide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pramlintide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-05 03:00 UTC</sub>
