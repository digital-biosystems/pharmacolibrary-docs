<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;remdesivir&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/&quot;},{&quot;label&quot;:&quot;Zhang_2025 \u00b7 parameters_for_a_renal_impaired_patient_with_egfr_0_s_rgel&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Remdesivir_Morrisette2020_reference&quot;,&quot;label&quot;:&quot;Morrisette_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Morrisette2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Remdesivir_Roberts2025_reference&quot;,&quot;label&quot;:&quot;Roberts_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Roberts2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Remdesivir_Sukeishi2022_estimates&quot;,&quot;label&quot;:&quot;Sukeishi_2022_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Sukeishi2022_estimates.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Remdesivir_Sukeishi2022_final_model_1485&quot;,&quot;label&quot;:&quot;Sukeishi_2022_final_model_1485&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Sukeishi2022_final_model_1485.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# remdesivir — `Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q30 unit /h (1 / [time]) vs [length] ** 3 / [time]; Q30 unit /h (1 / [time]) vs [length] ** 3 / [time]; Q370 unit /h (1 / [time]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="remdesivir" model-id="Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient" status="rejected" stale="false" population="healthy subjects and patients with renal impairment" measured-compound="remdesivir" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Zhang S, Jeong S, Jiang B, Ho H. Pharmacokinetic simulations for remdesivir and its metabolites in healthy subjects and patients with renal impairment. Frontiers in pharmacology 16:1488961 (2025).
  ·  DOI: [10.3389/fphar.2025.1488961](https://doi.org/10.3389/fphar.2025.1488961)

## Population and dosing

**Population:** healthy subjects and patients with renal impairment · condition renal impairment · age group adult.

**Dosing:** 20, 40, 100 mg, iv, single.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_remdesivir q_intermediate_metabolites_im q_nucleoside_monophosphate_nuc clfm_nucleoside_monophosphate_nuc kic_remdesivir q_remdesivir theta_q370_im_intermediate_metabolites_im theta_q370_im_intermediate_metabolites_im_2 cl_remdesivir v_remdesivir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| QRDV | equation variable | 0.31 | /h |
| QIM | Q | 83.8 | /h |
| QNUC | Q | 50.02 | /h |
| KP,NUC | CLfm | 0.15 | /h |
| KP,NTP | kic | 0.037 | /h |
| CLC,RDV | Q | 2.3 | /h |
| theta_q370_im | theta_q370_im | 0.22 |  |
| theta_q370_im | theta_q370_im | 0 |  |
| Total body clearance (L/h) Remdesivir | CL | 18.1 | L/h |
| V | V | 90.3 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_remdesivir/Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient/Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.533). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q30 unit /h (1 / [time]) vs [length] ** 3 / [time]; Q30 unit /h (1 / [time]) vs [length] ** 3 / [time]; Q370 unit /h (1 / [time]) vs [length] ** 3 / [time].**

A reported unit could not be converted (equation variable, Q, Q and CLfm), so that value has no SI equivalent. Extracted — intermediate metabolites (IM): Q 83.8 /h; nucleoside monophosphate (NUC): Q 50 /h, CLfm 0.15 /h; remdesivir: kic 0.037 /h, Q 2.3 /h, CL 18.1 L/h, V 90.3 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has remdesivir → intermediate metabolites (im) (metabolism); intermediate metabolites (im) → nucleoside monophosphate (nuc) (metabolism), the second reading remdesivir → intermediate metabolite (im) (metabolism); intermediate metabolite (im) → nucleoside monophosphate (nuc) (metabolism); it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| QRDV | `Q900` · equation variable | 0.31 | /h |  |  | 1/h | llm (0.6) | T1:row1:col4 |
| QIM | `Q30` · Q | 83.8 | /h |  |  | 1/h | exact (1) | T1:row2:col4 |
| QNUC | `Q30` · Q | 50.02 | /h |  |  | 1/h | exact (1) | T1:row3:col4 |
| KP,NUC | `Q370` · CLfm | 0.15 | /h |  |  | 1/h | exact (1) | T1:row5:col4 |
| KP,NTP | `Q350` · kic | 0.037 | /h | 1.028e-05 | 1/s | 1/h | exact (1) | T1:row6:col4 |
| CLC,RDV | `Q30` · Q | 2.3 | /h |  |  | 1/h | llm (0.6) | T1:row9:col4 |
| theta_q370_im | `Q900` · theta_q370_im | 0.22 |  |  |  |  |  | T1:row4:col4 |
| theta_q370_im | `Q900` · theta_q370_im | 0 |  |  |  |  |  | T1:row8:col4 |
| Total body clearance (L/h) Remdesivir | `Q22` · CL | 18.1 | L/h | 5.028e-06 | m3/s | L/h | review_gapfill (0.7) | Abouellil_2023:review |
| V | `Q61` · V | 90.3 | L | 0.0903 | m3 | L | review_gapfill (0.7) | Roberts_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'QIM' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'QNUC' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'KP,NUC' → Q370 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'KC,NUC' → Q370 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q370 ('KC,NUC', value '6.27') — already have one for this compound
- conflicting Q370 for nucleoside monophosphate (NUC): 'KC,NUC' = '6.27' vs 'KP,NUC' = '0.15' — route to review
- unit_dimension_mismatch: 'CLC,RDV' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- covariate effect for Q370 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=remdesivir
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 2 first-order transfer(s) across 3 compounds → general_linear
- template fit: none — only the metabolite is modelled — no parent compartment
- pharmacogenetic covariate 'theta_q370_im' (im) — PGx domain
- status held at "Needs review" — not promoted
- population split: 'parameters for a renal-impaired patient with egfr = 0 (sörgel et al., 2021)' subgroup of Zhang_2025 (paper reports 3 populations: parameters for a renal-impaired patient with egfr = 0 (sörgel et al., 2021), parameters for healthy control (zhang et al., 2020), parameters for severe renal-impaired patients (zhang et al., 2020))
- row roles (LLM): model_class=compartmental; 9/9 row label(s) assigned, 24 linked by role; re-tagged parent→intermediate metabolites (IM) ×9, parent→nucleoside monophosphate (NUC) ×9
- molar mass: no plausible PubChem entry for 'intermediate metabolites (IM)' ('Remdesivir Alanine Metabolite (Ala-Met; GS-704277)') — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'nucleoside monophosphate (NUC)' (LLM) — left in mass units
- molar mass: none found for 'intermediate metabolites (IM)' — its concentrations stay mass-only
- molar mass: none found for 'nucleoside monophosphate (NUC)' — its concentrations stay mass-only
- gap-filled Q22 (CL) from Abouellil_2023's review values (primary lacked it)
- gap-filled Q61 (V) from Roberts_2025's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.533 (8/15 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['remdesivir', 'intermediate metabolites (im)', 'metabolism'], ['intermediate metabolites (im)', 'nucleoside monophosphate (nuc)', 'metabolism']] | [['remdesivir', 'intermediate metabolite (im)', 'metabolism'], ['intermediate metabolite (im)', 'nucleoside monophosphate (nuc)', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[clc,rdv].parameter_id` | Q30 | Q26 | mismatch |
| `gpt-oss-120b` | `parameters[qim]` |  | 83.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[qim]` | 83.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qrdv].parameter_id` | Q900 | Q47 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q370_im]` |  | 0.22 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q370_im]` | 0.22 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Abouellil_2023:review'] |
| C5_dimension_Q30 | fail | [length] ** 3 / [time] | /h (1 / [time]) | ['T1:row2:col4'] |
| C5_dimension_Q30 | fail | [length] ** 3 / [time] | /h (1 / [time]) | ['T1:row3:col4'] |
| C5_dimension_Q30 | fail | [length] ** 3 / [time] | /h (1 / [time]) | ['T1:row9:col4'] |
| C5_dimension_Q350 | pass | 1 / [time] |  | ['T1:row6:col4'] |
| C5_dimension_Q370 | fail | [length] ** 3 / [time] | /h (1 / [time]) | ['T1:row5:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Roberts_2025:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 18.1 | ['Abouellil_2023:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 18.1 L/h | ['Abouellil_2023:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 90.3 L | ['Roberts_2025:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bremdesivir%5D%20Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient&body=Drug%3A%20remdesivir%0ARecord%3A%20Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient%0APaper%3A%20Zhang_2025%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_remdesivir/Remdesivir_Zhang2025_parameters_for_a_renal_impaired_patient%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 06:05 UTC</sub>
