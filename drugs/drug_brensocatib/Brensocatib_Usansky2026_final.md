<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Brensocatib&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/&quot;},{&quot;label&quot;:&quot;Usansky_2026 \u00b7 final&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brensocatib_Chalmers2022_phase_ii_10_mg&quot;,&quot;label&quot;:&quot;Chalmers_2022_phase_ii_10_mg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brensocatib_Chalmers2022_phase_ii_25_mg&quot;,&quot;label&quot;:&quot;Chalmers_2022_phase_ii_25_mg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_25_mg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brensocatib_Usansky2026v2_reference&quot;,&quot;label&quot;:&quot;Usansky_2026_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Usansky2026v2_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brensocatib_Yeung2025_reference&quot;,&quot;label&quot;:&quot;Yeung_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Yeung2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Brensocatib — `Brensocatib_Usansky2026_final`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Brensocatib" model-id="Brensocatib_Usansky2026_final" status="needs_review" stale="false" population="adult and adolescent patients with non-cystic fibrosis bronchiectasis and healthy participants" measured-compound="brensocatib" parameterization="apparent" topology="1C"></div>

## Citation
Usansky H, Cammarata A, Li C, Au Yeung S, Rubino CM, Wang L et al. Population Pharmacokinetic Analysis of Brensocatib in Adult and Adolescent Patients With Non-Cystic Fibrosis Bronchiectasis. CPT: pharmacometrics & systems pharmacology 15(9):e70340 (2026).
  ·  DOI: [10.1002/psp4.70340](https://doi.org/10.1002/psp4.70340)

## Population and dosing

**Population:** adult and adolescent patients with non-cystic fibrosis bronchiectasis and healthy participants · condition non-cystic fibrosis bronchiectasis · age group mixed.

**Dosing:** 5, 10, 40, 120 mg, oral, multiple.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted, plus 5 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_brensocatib frel_brensocatib equation_variable_brensocatib theta_cl_f_hepatic_cl_f_impairment_b_brensocatib theta_q290_age_power_brensocatib theta_q49_fasted_ka_1_h_brensocatib theta_q49_fed_ka_1_h_brensocatib theta_q49_formulation_ka_oral_solution_brensocatib v_f_brensocatib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F-rifampin c | CL/F | 0.383 | L/h |
| relF-clarithromycin d | Frel | 0.388 |  |
| relF-verapamil e | equation variable | 0.657 |  |
| theta_cl_f_hepatic_cl_f_impairment_b | theta_cl_f_hepatic_cl_f_impairment_b | 0.187 |  |
| theta_q290_age_power | theta_q290_age_power | 0.314 |  |
| theta_q49_fasted_ka_1_h | theta_q49_fasted_ka_1_h | 7.61 |  |
| theta_q49_fed_ka_1_h | theta_q49_fed_ka_1_h | 5.8 |  |
| theta_q49_formulation_ka_oral_solution | theta_q49_formulation_ka_oral_solution | 0.809 |  |
| Mean Vz/F | V/F | 515.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_brensocatib/Brensocatib_Usansky2026_final/Brensocatib_Usansky2026_final_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.923). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of relf-verapamil e: this record has 0.657, the second reading none. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F-rifampin c | `Q27` · CL/F | 0.383 | L/h | 1.064e-07 | m3/s | L/h | llm_confirmed (0.6) | tab_1:row4:col1 |
| relF-clarithromycin d | `Q87` · Frel | 0.388 |  | 0.388 |  |  | llm (0.6) | tab_1:row21:col1 |
| relF-verapamil e | `Q900` · equation variable | 0.657 |  | 0.657 |  |  | llm (0.6) | tab_1:row22:col1 |
| theta_cl_f_hepatic_cl_f_impairment_b | `Q900` · theta_cl_f_hepatic_cl_f_impairment_b | 0.187 |  |  |  |  |  | tab_1:row3:col1 |
| theta_q290_age_power | `Q900` · theta_q290_age_power | 0.314 |  |  |  |  |  | tab_1:row11:col1 |
| theta_q49_fasted_ka_1_h | `Q900` · theta_q49_fasted_ka_1_h | 7.61 |  |  |  |  |  | tab_1:row14:col1 |
| theta_q49_fed_ka_1_h | `Q900` · theta_q49_fed_ka_1_h | 5.8 |  |  |  |  |  | tab_1:row15:col1 |
| theta_q49_formulation_ka_oral_solution | `Q900` · theta_q49_formulation_ka_oral_solution | 0.809 |  |  |  |  |  | tab_1:row16:col1 |
| Mean Vz/F | `Q76` · V/F | 515.0 | L | 0.515 | m3 | L | review_gapfill (0.7) | Usansky_2026_2:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- 'CL/F, L/h a': column 'final estimate % sem shrinkage' names a statistic — its '2.58' is not the estimate (kept '3.25')
- 'CL/F-female': column 'final estimate % sem shrinkage' names a statistic — its '24.5' is not the estimate (kept '-0.0957')
- 'CL/F-Black': column 'final estimate % sem shrinkage' names a statistic — its '16.1' is not the estimate (kept '0.492')
- 'CL/F-Asian': column 'final estimate % sem shrinkage' names a statistic — its '19.3' is not the estimate (kept '0.229')
- 'Vc/F, L a': column 'final estimate % sem shrinkage' names a statistic — its '1.84' is not the estimate (kept '78.8')
- 'Vc/F-age': column 'final estimate % sem shrinkage' names a statistic — its '9.94' is not the estimate (kept '0.314')
- 'Q/F, L/h a': column 'final estimate % sem shrinkage' names a statistic — its '2.8' is not the estimate (kept '5.97')
- 'Vp/F, L a': column 'final estimate % sem shrinkage' names a statistic — its '1.72' is not the estimate (kept '50.4')
- 'Ka-fasted, 1/h': column 'final estimate % sem shrinkage' names a statistic — its '3.1' is not the estimate (kept '7.61')
- 'Ka-fed, 1/h': column 'final estimate % sem shrinkage' names a statistic — its '7.16' is not the estimate (kept '5.8')
- 'Ka-oral solution formulation': column 'final estimate % sem shrinkage' names a statistic — its '24.6' is not the estimate (kept '0.809')
- 'E0': column 'final estimate % sem shrinkage' names a statistic — its '3.8' is not the estimate (kept '0.29')
- 'E max': column 'final estimate % sem shrinkage' names a statistic — its '6.39' is not the estimate (kept '0.346')
- 'EC50, mg': column 'final estimate % sem shrinkage' names a statistic — its '6.29' is not the estimate (kept '21.6')
- 'H': column 'final estimate % sem shrinkage' names a statistic — its '6.03' is not the estimate (kept '1.54')
- unit_dimension_mismatch: 'CL/F, L/h a' → Q27 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'CL/F, L/h a' left out of the parameters: its unit 'L/h a' cannot be Q27 (CL/F) — see dimension_conflicts
- dropped 'CL/F-clarithromycin d' → Q27 = -0.0779: a clearance of -0.0779 is not a parameter value (source ['tab_1:row5:col1'])
- dropped duplicate Q27 ('CL/F-verapamil e', value '0.212') — already have one for this compound
- dropped 'CL/F-female' → Q27 = -0.0957: a clearance of -0.0957 is not a parameter value (source ['tab_1:row7:col1'])
- dropped duplicate Q27 ('CL/F-Black', value '0.492') — already have one for this compound
- dropped duplicate Q27 ('CL/F-Asian', value '0.229') — already have one for this compound
- unit_dimension_mismatch: 'Vc/F, L a' → Q290 (unit '[length] ** 3 * [time]' vs ontology '[length] ** 3') — route to review
- 'Vc/F, L a' left out of the parameters: its unit 'L a' cannot be Q290 (V1/F) — see dimension_conflicts
- unit_dimension_mismatch: 'Q/F, L/h a' → Q69 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'Q/F, L/h a' left out of the parameters: its unit 'L/h a' cannot be Q69 (Q/F) — see dimension_conflicts
- unit_dimension_mismatch: 'Vp/F, L a' → Q82 (unit '[length] ** 3 * [time]' vs ontology '[length] ** 3') — route to review
- 'Vp/F, L a' left out of the parameters: its unit 'L a' cannot be Q82 (V2/F) — see dimension_conflicts
- dropped PD-category row 'E0' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['tab_1:row17:col1'])
- dropped PD-category row 'E max' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['tab_1:row18:col1'])
- dropped PD-category row 'EC50, mg' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['tab_1:row19:col1'])
- dropped unlinked row (NIL): 'H' — extend the ontology if this is a real PK parameter (source ['tab_1:row20:col1'])
- covariate effect for Q290 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q49 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'CL/F-rifampin c' → L/h (from the popPK convention: "The text describes the model using allometric scaling with a coefficient of 0.75 on 'total and intercompartment clearanc")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=brensocatib
- model-stage split: 'final estimate % sem shrinkage' is the final model of Usansky_2026 (paper reports 2 stages: final estimate % sem shrinkage, final model / final estimate % sem shrinkage); same population, different model-building step
- gap-filled Q76 (V/F) from Usansky_2026_2's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.923 (12/13 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[relf-verapamil e]` | 0.657 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_1:row4:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Usansky_2026_2:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.383 L/h | ['tab_1:row4:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 515 L | ['Usansky_2026_2:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrensocatib%5D%20Brensocatib_Usansky2026_final&amp;body=Drug%3A%20brensocatib%0ARecord%3A%20Brensocatib_Usansky2026_final%0APaper%3A%20Usansky_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brensocatib%2FBrensocatib_Usansky2026_final%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 19:33 UTC</sub>
