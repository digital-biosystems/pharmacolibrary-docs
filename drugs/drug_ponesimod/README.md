<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;ponesimod&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ponesimod_Valenzuela2021_reference&quot;,&quot;label&quot;:&quot;Valenzuela_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ponesimod/Ponesimod_Valenzuela2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Hoch_2015_QTcI&quot;,&quot;label&quot;:&quot;Hoch_2015 \u00b7 QTcI&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ponesimod/pd_Hoch_2015_QTcI.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Valenzuela_2021_TLC&quot;,&quot;label&quot;:&quot;Valenzuela_2021 \u00b7 TLC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ponesimod/pd_Valenzuela_2021_TLC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# ponesimod

- **generic name:** ponesimod
- **ATC codes:** `L04AE04`
- **DrugBank:** [DB12016](https://go.drugbank.com/drugs/DB12016) · **PubChem:** [CID 11363176](https://pubchem.ncbi.nlm.nih.gov/compound/11363176)
- **molar mass:** 460.97 g/mol (C23H25ClN2O4S) — DrugBank
- **groups:** approved, investigational

## About

Ponesimod is a sphingosine-1-phosphate receptor modulator used to treat relapsing-remitting multiple sclerosis. It is given orally as a tablet. It is authorised for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q18604129](https://www.wikidata.org/wiki/Q18604129), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ponesimod | parent | 460.97 | C23H25ClN2O4S | DrugBank | [11363176](https://pubchem.ncbi.nlm.nih.gov/compound/11363176) | Lott_2016_PAGE, Valenzuela_2021 |

## Start here

> **Valenzuela_2021_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> patients with multiple sclerosis. [Run it in the simulator](drugs/drug_ponesimod/Ponesimod_Valenzuela2021_reference.md?tab=Simulation) · [record](drugs/drug_ponesimod/Ponesimod_Valenzuela2021_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Valenzuela_2021 · CL/F</text><circle cx="449.7" cy="30.0" r="4" fill="#ef6c00"><title>Valenzuela_2021 · CL/F: 5.52 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Lott_2016_PAGE · CL/F</text><circle cx="476.8" cy="46.0" r="4" fill="#ef6c00"><title>Lott_2016_PAGE · CL/F: 6.6 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Lott_2016_PAGE_reference](drugs/drug_ponesimod/Ponesimod_Lott2016_reference.md) | — | 1-compartment (no model) | 2 | Dominik Lott et al., Population pharmacokinetics of the sele…, PAGE (2016) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Valenzuela_2021_reference](drugs/drug_ponesimod/Ponesimod_Valenzuela2021_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Valenzuela B et al., Effect of Ponesimod Exposure on Total L…, Clinical pharmacokinetics (2021) | [10.1007/s40262-021-01019-9](https://doi.org/10.1007/s40262-021-01019-9) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Brossard_2013_total_lymphocyte_count](drugs/drug_ponesimod/pd_Brossard_2013_total_lymphocyte_count.md) | total lymphocyte count ← ponesimod · inhibition effect | — | Brossard P et al., Pharmacokinetics and pharmacodynamics o…, British journal of clinical… (2013) | [10.1111/bcp.12129](https://doi.org/10.1111/bcp.12129) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Krause_2018_PASI](drugs/drug_ponesimod/pd_Krause_2018_PASI.md) | PASI score ← ponesimod · delayed effect through transit (transduction) compartments | — | Krause A et al., Modeling clinical efficacy of the S1P r…, Journal of dermatological s… (2018) | [10.1016/j.jdermsci.2017.11.003](https://doi.org/10.1016/j.jdermsci.2017.11.003) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kümmel_2018_total_lymphocyte_count_reduction_relative_to_baseline_levels](drugs/drug_ponesimod/pd_K_mmel_2018_total_lymphocyte_count_reduction_relative_to_bas.md) | total lymphocyte count reduction relative to baseline levels ← ponesimod · direct sigmoid Emax (Hill) effect | — | Kümmel A et al., Confidence and Prediction Intervals for…, CPT: pharmacometrics & syst… (2018) | [10.1002/psp4.12286](https://doi.org/10.1002/psp4.12286) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lott_2017_2_B_cells](drugs/drug_ponesimod/pd_Lott_2017_2_B_cells.md) | B cells ← ponesimod · indirect response — drug inhibits the loss of B cells | — | Lott D et al., Modeling the Effect of the Selective S1…, Pharmaceutical research (2017) | [10.1007/s11095-016-2087-x](https://doi.org/10.1007/s11095-016-2087-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lott_2017_2_T_cytotoxic_cells](drugs/drug_ponesimod/pd_Lott_2017_2_T_cytotoxic_cells.md) | T cytotoxic cells ← ponesimod · indirect response — drug inhibits the loss of T cytotoxic cells | — | Lott D et al., Modeling the Effect of the Selective S1…, Pharmaceutical research (2017) | [10.1007/s11095-016-2087-x](https://doi.org/10.1007/s11095-016-2087-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lott_2017_2_T_helper_cells](drugs/drug_ponesimod/pd_Lott_2017_2_T_helper_cells.md) | T helper cells ← ponesimod · indirect response — drug inhibits the loss of T helper cells | — | Lott D et al., Modeling the Effect of the Selective S1…, Pharmaceutical research (2017) | [10.1007/s11095-016-2087-x](https://doi.org/10.1007/s11095-016-2087-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lott_2017_PAGE_HR](drugs/drug_ponesimod/pd_Lott_2017_PAGE_HR.md) | heart rate ← ponesimod · inhibition effect | — | Dominik Lott et al., Tolerance modeling: effects of the sele…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Valenzuela_2023_HR](drugs/drug_ponesimod/pd_Valenzuela_2023_HR.md) | heart rate ← ponesimod · inhibition effect | — | Valenzuela B et al., Pharmacokinetic-Pharmacodynamic Modelin…, Clinical pharmacology and t… (2023) | [10.1002/cpt.2827](https://doi.org/10.1002/cpt.2827) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hoch_2015_QTcI](drugs/drug_ponesimod/pd_Hoch_2015_QTcI.md) | QTcI ← ponesimod · direct linear effect | ▶ model + simulator | Hoch M et al., Effect of ponesimod, a selective S1P1 r…, Basic & clinical pharmacolo… (2015) | [10.1111/bcpt.12336](https://doi.org/10.1111/bcpt.12336) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Valenzuela_2021_TLC](drugs/drug_ponesimod/pd_Valenzuela_2021_TLC.md) | total lymphocyte counts ← ponesimod · indirect response — drug inhibits the production of total lymphocyte counts | ▶ model + simulator | Valenzuela B et al., Effect of Ponesimod Exposure on Total L…, Clinical pharmacokinetics (2021) | [10.1007/s40262-021-01019-9](https://doi.org/10.1007/s40262-021-01019-9) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Valenzuela_2022_CUAL](drugs/drug_ponesimod/pd_Valenzuela_2022_CUAL.md) | Combined unique active lesions ← Ponesimod · direct log-linear effect | model (no simulator) | Valenzuela B et al., An exposure-response analysis of ponesi…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12778](https://doi.org/10.1002/psp4.12778) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ponesimod).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | heart | `CYP2J2` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate, `CYP3A5` substrate, `UGT1A1` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP2J2` substrate, `CYP3A4` substrate, `CYP3A5` substrate, `UGT1A1` substrate, `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CYP4F12 (substrate), CYP4F3 (substrate), S1PR1 (modulator), S1PR1 (regulator), S1PR1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 21:29 | 0:01 | 2/0/0 | 11/0/0 | 0/0/0 | 1,223/68 | einfracz / qwen3.8-27b | 12 | 0/7 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 56 matched, 55 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lott_2015_PAGE.pdf` | Dominik Lott et al., Population pharmacokinetics of the sele…, PAGE (2015) | popPK | 9 |  |  | The paper describes a population PK model for ponesimod, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |

<sub>queue written 2026-12-07 21:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aledavood_2025 | irrelevant | 0 | 0 | The paper is a computational study on CHI3L1 inhibition using molecular docking and dynamics, not a pharmacokinetic study of ponesimod. |
| popPK | Birker-Robaczewska_2018 | irrelevant | 1 | 0 | This is a mechanistic pharmacology study focusing on receptor signaling pathways (Gαi/β-arrestin) and lymphocyte counts, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, Ka) for ponesimod. |
| popPK | Brossard_2013 | relevant | 5 | 4 | The abstract reports qualitative PK findings and summary ranges for Tmax and half-life, but specific numeric parameters for clearance, volume, or intercompartmental clearance are not explicitly detailed in the text provided. |
| popPK | Dash_2018 | irrelevant | 3 | 0 | This is a review article that summarizes pharmacokinetic parameters but does not report the specific quantitative values for clearance, volume, or intercompartmental clearance required for extraction, referencing primary studies instead. |
| popPK | Gisleskog_2021 | irrelevant | 2 | 0 | This is an exposure-response analysis focused on efficacy (MRI lesions/relapse rates) and does not report quantitative pharmacokinetic parameters (CL, V, ka) for ponesimod. |
| popPK | Gu_2024 | irrelevant | 0 | 0 | This study reports the PET pharmacokinetics of the radiotracer [18F]TZ4877 in nonhuman primates, using ponesimod only as a non-radiolabeled reference blocker to assess target occupancy. |
| popPK | Gu_2025 | irrelevant | 0 | 0 | The study evaluates the PET radiotracer [18F]TZ4877 in nonhuman primates, using ponesimod only as a reference blocker to assess radiotracer occupancy, without reporting ponesimod's own pharmacokinetic parameters. |
| popPK | Huntjens_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of mocravimod, not ponesimod. |
| popPK | Krause_2014 | relevant | 10 | 0 | The paper describes a population PK/PD model for ponesimod with specific structural details (absorption lag, sequential zero/first-order absorption, two compartments), but the extracted evidence provided contains no numeric parameter values (CL, V, Q, ka, t1/2). |
| popPK | Kruger_2023 | irrelevant | 4 | 0 | The paper is a clinical review that summarizes PK parameters (half-life, bioavailability) but does not provide the specific numeric values for clearance (CL), volume of distribution (V), or intercompartmental clearance (Q) required for population PK extraction. |
| popPK | Kümmel_2018 | irrelevant | 0 | 0 | The paper is a general methodological tutorial on confidence and prediction intervals for pharmacometric models and does not report any specific pharmacokinetic parameters for ponesimod. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a Cochrane review on the efficacy and safety of Natalizumab for multiple sclerosis and does not mention ponesimod or report any pharmacokinetic parameters. |
| popPK | Lott_2015_PAGE | relevant | 9 | 2 | The paper describes a population PK model for ponesimod, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Lott_2016 | relevant | 10 | 0 | The paper describes a population PK model for ponesimod, but the evidence contains only qualitative descriptions (e.g., "2 compartments", "9-fold higher exposure") and no specific numeric parameter values (CL, V, etc.). |
| popPK | Lott_2017 | relevant | 9 | 0 | The paper describes a population PK model for ponesimod, but the specific numeric parameter values (CL, V, Q, ka, etc.) are not present in the provided evidence text. |
| popPK | Lott_2017_2 | irrelevant | 0 | 0 | The paper describes pharmacodynamic modeling of lymphocyte subsets, not the pharmacokinetic disposition parameters of ponesimod. |
| popPK | Lott_2017_PAGE | irrelevant | 1 | 0 | The paper focuses on pharmacodynamic modeling of heart rate and tolerance, with no quantitative disposition parameters (CL, V, ka) reported for ponesimod in the evidence. |
| popPK | Lott_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cenerimod, not ponesimod. |
| popPK | Piali_2011 | irrelevant | 2 | 0 | The paper reports pharmacodynamic data (lymphocyte count) and in vitro potency (EC50), but does not provide quantitative population pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Reyes_2014 | irrelevant | 0 | 0 | The study evaluates ponesimod only as an interacting drug affecting the PK of contraceptives (NET and EE), not as the subject drug. |
| popPK | Valenzuela_2022 | irrelevant | 2 | 1 | The paper is an exposure-response (efficacy) analysis that uses AUC as a covariate but does not report the quantitative population PK parameters (CL, V, etc.) for ponesimod, which are derived from a separate referenced study. |
| popPK | Valenzuela_2023 | relevant | 10 | 2 | The study describes a population PK/PD model for ponesimod, but the evidence text reports only PK/PD effect parameters and qualitative PK findings, not the specific quantitative PK parameter values (CL, V, Q, etc.) which are likely in supplementary material or figures. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bponesimod%5D&amp;body=Drug%3A%20ponesimod%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ponesimod%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 19:39 UTC</sub>
