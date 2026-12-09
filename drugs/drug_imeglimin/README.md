<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;imeglimin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Imeglimin_Tomita2022_reference&quot;,&quot;label&quot;:&quot;Tomita_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imeglimin/Imeglimin_Tomita2022_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# imeglimin

- **generic name:** imeglimin
- **ATC codes:** `A10BX15`
- **DrugBank:** [DB12509](https://go.drugbank.com/drugs/DB12509) · **PubChem:** [CID 24812808](https://pubchem.ncbi.nlm.nih.gov/compound/24812808)
- **molar mass:** 155.205 g/mol (C6H13N5) — DrugBank
- **groups:** investigational

## About

Imeglimin is an oral anti-diabetic medication used to treat diabetes mellitus. It is administered orally. Imeglimin is currently investigational.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6003719](https://www.wikidata.org/wiki/Q6003719), [Wikipedia](https://en.wikipedia.org/wiki/Imeglimin?oldid=1330314171) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| imeglimin | parent | 155.205 | C6H13N5 | DrugBank | [24812808](https://pubchem.ncbi.nlm.nih.gov/compound/24812808) | Huang_2026, Tomita_2022 |

## Start here

> **Tomita_2022_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> Japanese and Western patients with type 2 diabetes, n = 867. [Run it in the simulator](drugs/drug_imeglimin/Imeglimin_Tomita2022_reference.md?tab=Simulation) · [record](drugs/drug_imeglimin/Imeglimin_Tomita2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Tomita_2022 · CL</text><circle cx="503.7" cy="30.0" r="4" fill="#ef6c00"><title>Tomita_2022 · CL: 78.73 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Tomita_2022 · CL/F</text><circle cx="478.9" cy="46.0" r="4" fill="#78909c"><title>Tomita_2022 · CL/F: 66.9 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Tomita_2022 · V1</text><circle cx="243.3" cy="30.0" r="4" fill="#78909c"><title>Tomita_2022 · V1: 142 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Tomita_2022 · V1</text><circle cx="243.3" cy="46.0" r="4" fill="#ef6c00"><title>Tomita_2022 · V1: 142 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Tomita_2022_reference](drugs/drug_imeglimin/Imeglimin_Tomita2022_reference.md) | ▶ model + simulator | 2-compartment, oral | 7 | Tomita Y et al., Imeglimin population pharmacokinetics a…, Clinical and translational… (2022) | [10.1111/cts.13221](https://doi.org/10.1111/cts.13221) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: ka (ka), F (fdepot)</sub> | [↳ nlmixr2lib](drugs/drug_imeglimin/Imeglimin_Tomita2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 7 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_metformin, central_metformin, pe…</sub> | [Huang_2026_nlmixr2lib_metformin](drugs/drug_imeglimin/Imeglimin_Huang2026_nlmixr2lib_metformin.md) | — | nonlinear / manual (no model) | 0 | Huang H et al., Coupled pharmacokinetic model unveils d…, PloS one (2026) | [10.1371/journal.pone.0339052](https://doi.org/10.1371/journal.pone.0339052) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Falcoz_2013_PAGE_FPG](drugs/drug_imeglimin/pd_Falcoz_2013_PAGE_FPG.md) | fasting plasma glucose ← imeglimin · indirect response — drug inhibits the production of fasting plasma glucose | — | C. Falcoz et al., PKPD Modeling of Imeglimin Phase IIa Mo…, PAGE (2013) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=imeglimin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PRKAA1 (modulator), PRKAB1 (modulator), PRKAG1 (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 23:33 | 0:11 | 3/0/0 | 1/0/0 | 0/0/0 | 6,583/1,748 | einfracz / qwen3.8-27b | 13 | 2/14 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 56 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Falcoz_2013_PAGE.pdf` | C. Falcoz et al., PKPD Modeling of Imeglimin Phase IIa Mo…, PAGE (2013) | popPK | 5 |  |  | The study reports a population PK model for imeglimin, but the specific numeric parameter values are not included in the provided abstract evidence. |

<sub>queue written 2026-12-07 23:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alamer_2023 | irrelevant | 1 | 0 | The study focuses on formulation and release characterization of imeglimin nanofibers in vitro/physicochemically, without reporting quantitative PK parameters like CL, V, or ka in living subjects. |
| PD | Alamer_2023 | not_relevant | 0 | 0 | The paper focuses on the formulation and in vitro characterization of imeglimin nanofibers, reporting no pharmacodynamic or exposure-response data. |
| popPK | Aoyagi_2024 | irrelevant | 0 | 0 | The study is a mechanistic investigation of mitochondrial quality control and insulin secretion in db/db mice, reporting no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for imeglimin. |
| popPK | Barseem_2025 | irrelevant | 0 | 0 | The paper describes an analytical method for quantifying imeglimin in pharmaceutical formulations, not a pharmacokinetic study. |
| PD | Barseem_2025 | not_relevant | 0 | 0 | The paper describes a smartphone-based colorimetric analytical method for quantifying imeglimin concentration, not a pharmacodynamic or exposure-response study. |
| popPK | Chevalier_2020 | irrelevant | 2 | 0 | The study is a drug-drug interaction study that reports only relative changes (1.3-fold) in Cmax and AUC, lacking absolute quantitative PK parameters like clearance (CL), volume of distribution (V), or half-life (t1/2). |
| popPK | Chevalier_2021 | irrelevant | 1 | 0 | The abstract reports only relative changes (fold-increases) in Cmax and AUC between groups but does not provide absolute quantitative disposition parameters like clearance, volume, or half-life. |
| popPK | Chevalier_2023 | irrelevant | 1 | 0 | This is a review article without original quantitative parameter values (CL, V, ka) for imeglimin. |
| PD | Chevalier_2023 | not_relevant | 1 | 0 | The text is a clinical pharmacology review focusing exclusively on pharmacokinetics, absorption mechanisms, and drug-drug interactions, with no mention of pharmacodynamic models, exposure-response relationships, or numeric PD parameters. |
| popPK | Clémence_2020 | relevant | 5 | 2 | The paper is a comprehensive PK/dosimetry study of imeglimin, but the provided evidence (abstract) only contains qualitative descriptions (e.g., "absorption was good 50%-80%") and lacks specific numeric PK parameters like CL, V, or ka. |
| popPK | Dubourg_2022 | irrelevant | 0 | 0 | This is a Phase 3 clinical trial focusing on safety and efficacy (HbA1c) with no reporting of pharmacokinetic parameters. |
| popPK | Falcoz_2013_PAGE | relevant | 5 | 1 | The study reports a population PK model for imeglimin, but the specific numeric parameter values are not included in the provided abstract evidence. |
| popPK | Fouqueray_2020 | relevant | 6 | 0 | The study is a DDI study for imeglimin in humans, but the abstract only reports comparative changes and PK parameters for the co-administered drugs (metformin/sitagliptin), with no numeric imeglimin parameter values provided in the evidence. |
| popPK | Fujisawa_2025 | irrelevant | 0 | 0 | This is a retrospective clinical efficacy and safety study reporting HbA1c and adverse events, containing no pharmacokinetic parameters. |
| popPK | Giruzzi_2021 | irrelevant | 0 | 0 | no_text gate: only 9 chars of text extracted (&lt; 400) |
| popPK | Gupta_2023 | irrelevant | 0 | 0 | The paper focuses on the discovery of novel DPP-4 inhibitors inspired by imeglimin, not on the pharmacokinetics of imeglimin itself. |
| PD | Gupta_2023 | not_relevant | 3 | 2 | The paper reports in vitro IC50 values and qualitative in vivo dose-dependent effects, but lacks a formal PK/PD model or quantitative exposure-response analysis for imeglimin. |
| popPK | Hagi_2026 | irrelevant | 0 | 0 | The paper is a machine learning analysis of clinical trial outcomes (HbA1c predictors) and does not report any pharmacokinetic parameters for imeglimin. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper proposes a general methodological framework for modeling drug-drug interactions and does not mention imeglimin or report specific PK parameters for this drug. |
| PD | Huang_2026 | not_relevant | 0 | 0 | The paper focuses on a coupled pharmacokinetic (PK) model for drug-drug interactions (metoprolol and captopril) and does not report any pharmacodynamic (PD) or exposure-response relationships for imeglimin. |
| popPK | Inoue_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of action (metabolic effects on beta-cells) rather than pharmacokinetic parameters. |
| popPK | Ishiguro_2025 | irrelevant | 0 | 0 | The study focuses on mechanistic effects on mitochondrial function and gene expression, not pharmacokinetic parameters. |
| popPK | Kaji_2024 | irrelevant | 0 | 0 | The study is a mechanistic investigation of imeglimin's effects on mitochondrial dysfunction and liver pathophysiology in mice and in vitro, containing no pharmacokinetic disposition parameters (CL, V, ka, t1/2). |
| popPK | Kitamura_2023 | relevant | 8 | 2 | The paper reports PK data for imeglimin, but specific numeric parameter values (Cmax, AUC, Clearance) are only described qualitatively (e.g., "higher," "decreased") without the actual figures provided in the evidence. |
| popPK | Kogame_2019 | irrelevant | 0 | 0 | The study investigates fasiglifam, not imeglimin. |
| popPK | Kuznetsov_2022 | irrelevant | 1 | 1 | The paper is a review of the mechanism of action and does not report quantitative population pharmacokinetic parameters (CL, V, Q, ka) for imeglimin. |
| popPK | Lachaux_2020 | irrelevant | 0 | 0 | The study is a mechanistic/physiological investigation of cardiovascular and renal effects in rats, not a pharmacokinetic study, and reports no PK parameters (CL, V, ka, etc.). |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper studies the hepatotoxicity mechanisms of fasiglifam (TAK-875) and does not report pharmacokinetic parameters for imeglimin. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper describes the discovery of FFA1 agonists (compound 11) and uses a different drug (TAK-875) as a PK comparator; imeglimin is not the subject drug and no imeglimin PK parameters are reported. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of imeglimin's therapeutic effects in a MASLD model and does not report any pharmacokinetic disposition parameters. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of HWL-066 (a FFA1 agonist), not imeglimin. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The paper is a neuroscience study on traumatic brain injury in mice where imeglimin is used as a mechanistic probe (ELF1 inhibitor), and no pharmacokinetic parameters (CL, V, t1/2) are reported. |
| popPK | Mansour_2026 | irrelevant | 0 | 0 | The paper describes an analytical HPLC method for quantifying imeglimin and its degradation products, not a pharmacokinetic study reporting disposition parameters. |
| PD | Mansour_2026 | not_relevant | 0 | 0 | The paper describes a stability-indicating HPLC method for quantifying imeglimin in tablets and does not contain any pharmacodynamic, exposure-response, or dose-response data. |
| popPK | Mezzalana_2021_PAGE | relevant | 10 | 3 | The paper describes a population PK model for imeglimin in humans but does not provide the specific numeric parameter estimates (CL, V, Q, ka) in the text, likely presenting them as visualized in figures or tables not included in the evidence. |
| popPK | Mima_2023 | irrelevant | 2 | 0 | This is a small case series focusing on safety and efficacy (glycemic control) in dialysis patients, reporting no quantitative pharmacokinetic parameters (CL, V, etc.) for imeglimin. |
| popPK | Molloy_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Fasiglifam (TAK-875), not imeglimin. |
| popPK | Nihei_2026 | irrelevant | 1 | 0 | The paper is a preclinical efficacy study evaluating the neuroprotective effects of imeglimin in diabetic rats, and it does not report pharmacokinetic disposition parameters such as clearance, volume of distribution, or half-life. |
| popPK | Nowak_2022 | irrelevant | 2 | 1 | This is a review article that cites external sources for pharmacokinetic parameters (half-life, bioavailability) but does not report original quantitative disposition parameters (CL, V, ka) or population PK model values. |
| popPK | Pacini_2015 | irrelevant | 0 | 0 | The study assesses insulin secretion and beta-cell function using a clamp technique, rather than reporting pharmacokinetic parameters (CL, V, ka, etc.) for imeglimin. |
| popPK | Paskeviciene_2025 | irrelevant | 0 | 0 | The study investigates mitochondrial mechanisms and ischemic brain damage in rats, not population pharmacokinetic parameters (CL, V, ka, etc.) of imeglimin. |
| popPK | Permana_2024 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical efficacy (HbA1c reduction) and safety, containing no pharmacokinetic parameters or disposition data for imeglimin. |
| PD | Permana_2024 | not_relevant | 3 | 2 | The paper is a meta-analysis of clinical trials reporting dose-response trends (HbA1c reduction vs. dose) but does not provide a pharmacodynamic model, concentration-effect relationship, or specific numeric PD parameters like Emax or EC50. |
| popPK | Qiang_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TAK-875, not imeglimin. |
| popPK | Saboo_2026 | irrelevant | 0 | 0 | The study is a clinical outcomes cohort reporting efficacy (HbA1c) and safety, containing no pharmacokinetic data. |
| popPK | Sanada_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on the anti-atherosclerotic effects of imeglimin in mice and does not report pharmacokinetic parameters (CL, V, t1/2, etc.) for the drug. |
| popPK | Shi_2026 | irrelevant | 0 | 0 | The study investigates the effects of imeglimin on circadian clock gene expression in mice and does not report pharmacokinetic parameters. |
| popPK | Siam_2024 | irrelevant | 0 | 0 | This is a review article discussing the epidemiology and pathophysiology of diabetes and cardiovascular disease; it does not report any quantitative pharmacokinetic parameters for imeglimin. |
| popPK | Sugawara_2025 | irrelevant | 0 | 0 | The study focuses on intestinal mechanisms and microbiota, not on pharmacokinetic parameters like clearance or volume. |
| PD | Sugawara_2025 | not_relevant | 0 | 0 | The paper investigates intestinal mechanisms (RNA-seq, microbiome, glucose dynamics) using fixed doses or concentrations without modeling a concentration-effect relationship or reporting PD parameters. |
| popPK | Tajima_2026 | irrelevant | 0 | 0 | The study investigates insulin secretion and sensitivity mechanisms via clamps and tracers, not the pharmacokinetic disposition parameters (CL, V, ka) of imeglimin. |
| PD | Tomita_2022 | not_relevant | 0 | 0 | The paper focuses exclusively on population pharmacokinetics (PK) and dose adjustment based on renal function, with no pharmacodynamic (PD) or exposure-response analysis reported. |
| popPK | Tsuno_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on alpha-cell biology and does not report any pharmacokinetic parameters. |
| popPK | Usui_2025 | irrelevant | 0 | 0 | The study focuses on insulin and incretin secretion (pharmacodynamics) rather than quantitative pharmacokinetic parameters like clearance or volume. |
| popPK | Wadie_2026 | relevant | 4 | 1 | The paper describes a bioequivalence study with PK parameters (Cmax, AUC) calculated for imeglimin, but the specific numeric values for these parameters are not present in the provided text (likely in Tables/Figures not included). |
| popPK | Ye_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of skeletal muscle atrophy and transcriptomic profiles in mice, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Yendapally_2020 | irrelevant | 1 | 0 | This is a review paper comparing the synthesis and properties of metformin and imeglimin, and the provided evidence contains no quantitative PK parameters for imeglimin. |
| popPK | unknown_2026 | irrelevant | 0 | 0 | no_text gate: only 101 chars of text extracted (&lt; 400) |
| PD | unknown_2026 | not_relevant | 0 | 0 | The provided text is only a conference header and contains no pharmacodynamic data, models, or parameters for imeglimin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bimeglimin%5D&amp;body=Drug%3A%20imeglimin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_imeglimin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 21:18 UTC</sub>
