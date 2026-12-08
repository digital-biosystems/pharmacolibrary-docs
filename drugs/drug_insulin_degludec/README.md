<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10A&quot;,&quot;href&quot;:&quot;atc/A10A.md&quot;},{&quot;label&quot;:&quot;insulin degludec&quot;}]"></div>

# insulin degludec

- **generic name:** insulin degludec
- **ATC codes:** `A10AD06`, `A10AE06`, `A10AE56`
- **DrugBank:** [DB09564](https://go.drugbank.com/drugs/DB09564) · **PubChem:** none
- **groups:** approved, investigational

## About

Insulin degludec is an ultralong-acting insulin analogue used to treat diabetes. It is given by subcutaneous injection.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q16252338](https://www.wikidata.org/wiki/Q16252338), [Wikipedia](https://en.wikipedia.org/wiki/Insulin_degludec?oldid=1378097964) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Fancourt_2016_ACoP_reference](drugs/drug_insulin_degludec/InsulinDegludec_Fancourt2016_reference.md) | — | 1-compartment (no model) | 0 | Craig Fancourt et al., A PKPD Model-Based Meta-Analysis of Sub… (2016) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fancourt_2016_ACoP_GIR](drugs/drug_insulin_degludec/pd_Fancourt_2016_ACoP_GIR.md) | glucose infusion rate ← insulin_degludec · direct sigmoid Emax (Hill) effect | — | Craig Fancourt et al., A PKPD Model-Based Meta-Analysis of Sub… (2016) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Nosek_2014_GIR](drugs/drug_insulin_degludec/pd_Nosek_2014_GIR.md) | glucose infusion rate ← insulin degludec · delayed effect through an effect compartment | — | Nosek L et al., Glucose-lowering effect of insulin degl…, Clinical drug investigation (2014) | [10.1007/s40261-014-0218-x](https://doi.org/10.1007/s40261-014-0218-x) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Haahr_2016_GIR](drugs/drug_insulin_degludec/pd_Haahr_2016_GIR.md) | glucose infusion rate ← insulin degludec · delayed effect through an effect compartment | — | Haahr H et al., Insulin degludec/insulin aspart in Japa…, Journal of diabetes investi… (2016) | [10.1111/jdi.12461](https://doi.org/10.1111/jdi.12461) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Haahr_2016_GIR_2](drugs/drug_insulin_degludec/pd_Haahr_2016_GIR_2.md) | glucose infusion rate ← insulin aspart · delayed effect through an effect compartment | — | Haahr H et al., Insulin degludec/insulin aspart in Japa…, Journal of diabetes investi… (2016) | [10.1111/jdi.12461](https://doi.org/10.1111/jdi.12461) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Heise_2014_GIR](drugs/drug_insulin_degludec/pd_Heise_2014_GIR.md) | glucose infusion rate ← insulin degludec · delayed effect through an effect compartment | — | Heise T et al., Distinct Prandial and Basal Glucose-Low…, Diabetes therapy : research… (2014) | [10.1007/s13300-014-0070-2](https://doi.org/10.1007/s13300-014-0070-2) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Heise_2014_GIR_2](drugs/drug_insulin_degludec/pd_Heise_2014_GIR_2.md) | glucose infusion rate ← insulin aspart · delayed effect through an effect compartment | — | Heise T et al., Distinct Prandial and Basal Glucose-Low…, Diabetes therapy : research… (2014) | [10.1007/s13300-014-0070-2](https://doi.org/10.1007/s13300-014-0070-2) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=insulin_degludec).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP1A2` inducer | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: IDE (substrate), IGF1R (activator), INS (modulator), INSR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 00:51 | 1:30 | 0/1/0 | 2/4/0 | 0/0/0 | 41,694/10,598 | einfracz / qwen3.8-27b | 8 | 0/7 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 113 matched, 47 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fancourt_2016_ACoP.pdf` | Craig Fancourt et al., A PKPD Model-Based Meta-Analysis of Sub… (2016) | popPK | 9 |  |  | The paper presents a PKPD model for insulin degludec with reported absorption half-life and PD parameters (EC50), but the specific CL and V values are not explicitly listed in the text provided (though bioavailability and rate parameters are derived). |
| `Liu_2023.pdf` | Liu H et al., A phase-I randomized euglycemic clamp s…, Expert opinion on investiga… (2023) | pd | 5 | [10.1080/13543784.2023.2254690](https://doi.org/10.1080/13543784.2023.2254690) | [37665683](https://www.ncbi.nlm.nih.gov/pubmed/37665683) | metadata signals extractable PD data (PK/PD) |
| `Zhu_2026.pdf` | Zhu D et al., Pharmacokinetics and pharmacodynamics s…, Journal of pharmaceutical s… (2026) | pd | 5 | [10.1016/j.xphs.2026.104424](https://doi.org/10.1016/j.xphs.2026.104424) | [42457027](https://www.ncbi.nlm.nih.gov/pubmed/42457027) | metadata signals extractable PD data (Sigmoid) |

<sub>queue written 2026-12-08 00:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aradóttir_2021 | irrelevant | 0 | 0 | The study is a clinical feasibility trial focusing on dose titration and glycemic control, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| PD | Aradóttir_2021 | not_relevant | 0 | 0 | The paper reports on the feasibility of a dosing algorithm and compares estimated vs. actual end doses, but it does not provide a concentration-effect or dose-response model with numeric PD parameters (e.g., Emax, EC50). |
| popPK | Becker_2018 | irrelevant | 0 | 0 | The provided evidence is a citation of a response letter and does not contain any original pharmacokinetic data or numeric parameters for insulin degludec. |
| PD | Becker_2018 | not_relevant | 0 | 0 | The provided text is a citation header for a response letter and does not contain the full text, data, or numeric PD parameters of the study. |
| popPK | Biester_2016 | relevant | 8 | 2 | The study reports PK properties for insulin degludec (as part of IDegAsp) but only provides exposure ratios (AUC/Cmax) relative to adults, lacking absolute quantitative disposition parameters like clearance, volume, or half-life. |
| PD | Biester_2016 | not_relevant | 3 | 2 | The study reports PK parameters and qualitative/summary PD metrics (AUC, max excursion) but does not provide a concentration-effect model, Emax/EC50, or a derivable PD curve. |
| popPK | Chen_2025 | irrelevant | 1 | 0 | The study focuses on a novel insulin (GZR33/GZR101) with insulin degludec serving only as a comparator control, and no specific PK parameters for degludec are reported. |
| popPK | Christiansen_2016 | irrelevant | 0 | 0 | The paper is a review of the clinical efficacy and pharmacodynamic profile of IDegAsp, containing no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for insulin degludec. |
| PD | Christiansen_2016 | not_relevant | 1 | 0 | The text is a qualitative review summarizing the clinical profile and benefits of IDegAsp without providing specific numeric PD parameters, concentration-effect curves, or detailed PK/PD modeling results. |
| popPK | Del_2020 | irrelevant | 0 | 0 | This is a commentary on a clinical trial (CONCLUDE) focusing on hypoglycemia risk and statistical interpretation, not a pharmacokinetic study reporting quantitative disposition parameters for insulin degludec. |
| PD | Del_2020 | not_relevant | 1 | 0 | The paper is a commentary on the CONCLUDE trial and discusses PK/PD concepts qualitatively but does not report any numeric PD parameters, concentration-effect curves, or dose-response data for insulin degludec. |
| popPK | Gilor_2019 | irrelevant | 2 | 0 | The study reports pharmacodynamic parameters (time to peak, duration of action) rather than quantitative pharmacokinetic disposition parameters (CL, V, ka) for insulin degludec. |
| popPK | Haahr_2016 | irrelevant | 2 | 0 | The study reports pharmacodynamic parameters (GIR) for the IDegAsp combination product, and while a PK/PD model was built, the specific numeric PK parameter values (CL, V, ka) for insulin degludec are not present in the provided text. |
| popPK | Heise_2012 | relevant | 8 | 2 | The paper reports a PK/PD study for insulin degludec with a specific half-life value, but lacks other quantitative disposition parameters like clearance or volume. |
| popPK | Heise_2014 | relevant | 8 | 3 | The study reports a population PK/PD model for insulin degludec (IDeg) in humans, but specific numeric parameter values (CL, V, ka) are not listed in the text, only AUC and tmax. |
| popPK | Heise_2015 | relevant | 4 | 2 | The study reports a half-life value (25.4 h) for insulin degludec, but lacks other quantitative disposition parameters like clearance, volume, or compartmental model parameters. |
| popPK | Heise_2015_2 | irrelevant | 2 | 0 | The study focuses on pharmacodynamic dose-response (glucose lowering) rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, ka) for insulin degludec. |
| popPK | Heise_2016 | irrelevant | 2 | 0 | The study reports time to steady state (2-3 days) but does not provide quantitative disposition parameters like clearance, volume, or half-life. |
| popPK | Hemmingsen_2021 | irrelevant | 0 | 0 | This is a clinical systematic review focusing on efficacy and safety outcomes (HbA1c, hypoglycemia) rather than pharmacokinetic parameters. |
| PD | Hemmingsen_2021 | not_relevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical outcomes (HbA1c, hypoglycemia) and does not report any pharmacokinetic or pharmacodynamic modeling, exposure-response relationships, or numeric PD parameters. |
| popPK | Henao-Carrillo_2018 | irrelevant | 0 | 0 | The paper is a clinical study assessing glycemic variability and hypoglycemia, not a pharmacokinetic study, and it does not report quantitative PK parameters (CL, V, ka, etc.) for insulin degludec. |
| PD | Henao-Carrillo_2018 | not_relevant | 0 | 0 | The paper is a clinical trial assessing glycemic variability and hypoglycemia outcomes; it does not report pharmacokinetic data, concentration-effect relationships, or numeric PD parameters (e.g., Emax, EC50) for insulin degludec. |
| popPK | Hirose_2018 | irrelevant | 1 | 0 | The paper is a clinical review of the co-formulation IDegAsp and does not report original quantitative pharmacokinetic parameters (CL, V, etc.) for insulin degludec. |
| PD | Hirose_2018 | not_relevant | 2 | 0 | The text is a clinical review that qualitatively describes the pharmacodynamic profile (rapid onset, distinct peak, stable basal effect) but does not provide numeric PD parameters, concentration-effect curves, or specific model fits. |
| popPK | Hirsch_2020 | irrelevant | 0 | 0 | The paper is a clinical review discussing patient transition scenarios and provider opinions, containing no original quantitative pharmacokinetic parameter values for insulin degludec. |
| PD | Hirsch_2020 | not_relevant | 1 | 0 | The paper is a qualitative review of clinical switching scenarios and provider opinions, lacking any numeric PD parameters or exposure-response data. |
| popPK | Kapitza_2015 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| PD | Kiss_2014 | not_relevant | 0 | 0 | The study reports only pharmacokinetic parameters (AUC, Cmax, clearance) in relation to renal function and does not include any pharmacodynamic or exposure-response analysis. |
| popPK | Kumar_2016 | irrelevant | 0 | 0 | The paper is a clinical review of the co-formulation IDegAsp focusing on efficacy and safety, and it does not report quantitative pharmacokinetic parameters for insulin degludec. |
| PD | Kumar_2016 | not_relevant | 1 | 0 | The paper is a clinical review summarizing efficacy and safety outcomes (HbA1c, hypoglycemia) without reporting specific pharmacokinetic/pharmacodynamic modeling or numeric PD parameters like Emax or EC50. |
| popPK | Li_2023 | relevant | 10 | 0 | The title confirms a PK/PD study of insulin degludec, but the provided evidence contains only the title and no numeric parameter values. |
| popPK | Liu_2022 | relevant | 8 | 2 | The paper reports a population PK model for insulin degludec, but the specific numeric values for clearance (CL/F) and volume (V/F) are not present in the provided text, only the fixed absorption rate constant (ka) and relative exposure ratios. |
| popPK | Liu_2023 | irrelevant | 1 | 0 | The evidence provided contains only the study title and lacks any quantitative pharmacokinetic parameter values or model details. |
| popPK | Lucidi_2021 | irrelevant | 2 | 0 | The study reports pharmacodynamic (PD) endpoints (glucose infusion rates, suppression of glucose production) rather than quantitative pharmacokinetic (PK) disposition parameters (CL, V, ka) for insulin degludec. |
| PD | Lucidi_2021 | not_relevant | 3 | 2 | The study compares two drugs at fixed clinical doses using euglycemic clamps and reports relative differences in PD endpoints (e.g., AUC-GIR, suppression rates) but does not provide a concentration-effect model, dose-response curve, or numeric PD parameters (Emax, EC50) for insulin degludec. |
| popPK | Mathiesen_2023 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety trial (EXPECT) comparing insulin degludec and detemir in pregnancy, reporting HbA1c outcomes rather than quantitative pharmacokinetic parameters like clearance or volume. |
| PD | Mathiesen_2023 | not_relevant | 0 | 0 | The paper is a clinical trial comparing efficacy and safety outcomes (HbA1c) and does not report pharmacokinetic or pharmacodynamic modeling, concentration-effect relationships, or numeric PD parameters. |
| popPK | Muddather_2026 | irrelevant | 0 | 0 | The paper is a review of DPP-4 inhibitors in cancer and does not contain pharmacokinetic data for insulin_degludec. |
| PD | Muddather_2026 | not_relevant | 0 | 0 | The paper is a review on DPP-4 inhibitors in cancer and does not report any pharmacodynamic or exposure-response data for insulin degludec. |
| popPK | Nasrallah_2012 | irrelevant | 1 | 0 | This is a narrative review article that discusses clinical efficacy and safety but does not report original quantitative pharmacokinetic parameters (such as clearance, volume, or rate constants) for insulin degludec. |
| PD | Nasrallah_2012 | not_relevant | 1 | 0 | The paper is a narrative review summarizing clinical trial outcomes (A1c, hypoglycemia rates) and qualitative pharmacokinetic properties, but it does not report any numeric pharmacodynamic parameters (e.g., Emax, EC50) or concentration-effect curves. |
| popPK | Nasu_2025 | irrelevant | 0 | 0 | The study investigates insulin efsitora alfa as the subject drug, with insulin degludec serving only as an active comparator. |
| popPK | Nosek_2014 | relevant | 5 | 2 | The study reports non-compartmental PK parameters (AUC, Cmax) for insulin degludec, but lacks specific compartmental parameters (CL, V, Q, ka) in the provided text, which are likely in the supplementary material or figures. |
| popPK | Plum-Mörschel_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin icodec, not insulin degludec (which is only mentioned as a comparator or prior therapy). |
| popPK | Rendell_2013 | irrelevant | 2 | 0 | The paper is a review/commentary that mentions general PK properties (tmax, t1/2) but does not report quantitative compartmental parameters (CL, V, Q, ka) or a population PK model. |
| PD | Rendell_2013 | not_relevant | 2 | 1 | The text is a qualitative review discussing PK properties (tmax, t1/2) and general PD effects (glucose lowering, hypoglycemia) without providing numeric PD parameters, concentration-effect curves, or model fits. |
| popPK | Rodacki_2017 | irrelevant | 0 | 0 | The paper is a review focusing on pharmacodynamics and glycemic variability, not a pharmacokinetic study reporting quantitative disposition parameters for insulin degludec. |
| PD | Rodacki_2017 | not_relevant | 1 | 0 | The text is a review article summarizing general pharmacological properties and clinical data regarding insulin degludec's effect on glycemic variability, but it does not present specific numeric PD parameters, concentration-effect curves, or a specific PK/PD model fit in the provided text. |
| popPK | Salesov_2018 | irrelevant | 2 | 0 | The study reports pharmacodynamic parameters (onset, duration, nadir) rather than quantitative pharmacokinetic disposition parameters (CL, V, ka) for insulin degludec. |
| popPK | Scheen_2019 | irrelevant | 1 | 0 | The text is a clinical review summarizing efficacy and safety outcomes without reporting quantitative pharmacokinetic parameters (e.g., clearance, volume, half-life) for insulin degludec. |
| PD | Scheen_2019 | not_relevant | 1 | 0 | The text is a qualitative summary of clinical efficacy and safety profiles without reporting any numeric pharmacodynamic parameters, concentration-effect curves, or dose-response data. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | no_text gate: only 128 chars of text extracted (&lt; 400) |
| popPK | Vora_2014 | irrelevant | 1 | 0 | The paper is a meta-analysis of clinical efficacy endpoints (HbA1c, hypoglycemia) and does not report quantitative pharmacokinetic parameters (CL, V, ka) for insulin degludec. |
| PD | Vora_2014 | not_relevant | 1 | 0 | The paper is a clinical meta-analysis comparing treatment outcomes (HbA1c, FPG, hypoglycemia) between two insulin types; it does not report pharmacokinetic data, concentration-effect relationships, or numeric PD parameters (e.g., Emax, EC50). |
| popPK | Wong_2023 | irrelevant | 0 | 0 | The paper studies albumin-binding macrocyclic peptides and apelin-17 analogues, not insulin_degludec. |
| PD | Wong_2023 | not_relevant | 0 | 0 | The paper describes the discovery of albumin-binding macrocyclic peptides and their PK properties (half-life), but does not report any pharmacodynamic (PD) or exposure-response relationship for insulin degludec or any other drug. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a narrative review on real-world evidence, adherence, and cost-effectiveness of insulin therapy, containing no pharmacokinetic parameters or quantitative disposition data for insulin_degludec. |
| PD | Yang_2025 | not_relevant | 0 | 0 | The paper is a narrative review on real-world evidence, adherence, and cost-effectiveness of insulin and biosimilars, containing no pharmacokinetic or pharmacodynamic modeling or numeric exposure-response parameters. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| PD | Zhu_2026 | not_relevant | 0 | 0 | The paper studies insulin in a canine model and does not report pharmacokinetic or pharmacodynamic data for insulin degludec. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 83 chars of text extracted (&lt; 400) |
| PD | unknown_2018 | not_relevant | 0 | 0 | The provided text is only a conference header and contains no data, results, or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binsulin_degludec%5D&amp;body=Drug%3A%20insulin_degludec%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_insulin_degludec%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 00:50 UTC</sub>
