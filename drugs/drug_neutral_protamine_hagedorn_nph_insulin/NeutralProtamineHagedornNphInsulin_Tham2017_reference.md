<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Neutral Protamine Hagedorn (NPH) insulin&quot;,&quot;href&quot;:&quot;drugs/drug_neutral_protamine_hagedorn_nph_insulin/&quot;},{&quot;label&quot;:&quot;Tham_2017 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Neutral Protamine Hagedorn (NPH) insulin — `NeutralProtamineHagedornNphInsulin_Tham2017_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Neutral Protamine Hagedorn (NPH) insulin" model-id="NeutralProtamineHagedornNphInsulin_Tham2017_reference" status="needs_review" stale="false" population="healthy adults and adults with diabetes" measured-compound="neutral protamine Hagedorn (NPH)" parameterization="apparent" topology="1C"></div>

## Citation
Tham LS, Schneck K, Ertekin A, Reviriego J. Modeling Pharmacokinetic Profiles of Insulin Regimens to Enhance Understanding of Subcutaneous Insulin Regimens. Journal of clinical pharmacology 57(9):1126–1137 (2017).
  ·  DOI: [10.1002/jcph.899](https://doi.org/10.1002/jcph.899)

## Population and dosing

**Population:** healthy adults and adults with diabetes · condition healthy, diabetes · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_neutral_protamine_hagedorn_nph fe_neutral_protamine_hagedorn_nph kabs_neutral_protamine_hagedorn_nph tlag_neutral_protamine_hagedorn_nph v_f_neutral_protamine_hagedorn_nph covariate_effect_of_body_weight_on_volume_of_distribution_neutral_protamine_hagedorn_nph cl_f_neutral_protamine_hagedorn_nph covariate_of_body_weight_on_baseline_endogenous_insulin_neutral_protamine_hagedorn_nph"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Bioavailability, FGlar | Fab | 1 |  |
| Covariate effect of dose on bioavailability, θ1 | fe | -0.300 |  |
| Absorption rate constant, Ka (1/h) | kabs | 0.0830 | 1/h |
| Absorption lag, ALag (h) | tlag | 0.378 | h |
| Apparent volume of distribution (L) | V/F | 768 | L |
| covariate_effect_of_body_weight_on_volume_of_distribution | covariate_effect_of_body_weight_on_volume_of_distribution | 0.00728 |  |
| Apparent clearance (L/h) | CL/F | 74.5 | L/h |
| covariate_of_body_weight_on_baseline_endogenous_insulin | covariate_of_body_weight_on_baseline_endogenous_insulin | 0.739 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_neutral_protamine_hagedorn_nph_insulin/NeutralProtamineHagedornNphInsulin_Tham2017_reference/NeutralProtamineHagedornNphInsulin_Tham2017_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.444). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has neutral protamine Hagedorn (NPH), the second reading neutral protamine Hagedorn NPH insulin; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Bioavailability, FGlar | `Q40` · Fab | 1 |  |  |  |  | llm_confirmed (0.6) | jcph899-tbl-0002:row3:col1 |
| Covariate effect of dose on bioavailability, θ1 | `Q44` · fe | -0.300 |  |  |  |  | llm_corrected (0.6) | jcph899-tbl-0002:row4:col1 |
| Absorption rate constant, Ka (1/h) | `Q49` · kabs | 0.0830 | 1/h | 2.306e-05 | 1/s | 1/h | llm_confirmed (0.6) | jcph899-tbl-0002:row6:col1, jcph899-tbl-0002:row6:col2, jcph899-tbl-0002:row6:col3, jcph899-tbl-0002:row6:col4, jcph899-tbl-0002:row6:col5, jcph899-tbl-0002:row6:col6 |
| Absorption lag, ALag (h) | `Q83` · tlag | 0.378 | h | 1361 | s | h | llm_confirmed (0.6) | jcph899-tbl-0002:row7:col4, jcph899-tbl-0002:row7:col5 |
| Apparent volume of distribution (L) | `Q76` · V/F | 768 | L | 0.768 | m3 | l | exact (1) | jcph899-tbl-0002:row12:col1, jcph899-tbl-0002:row12:col2, jcph899-tbl-0002:row12:col3, jcph899-tbl-0002:row12:col4, jcph899-tbl-0002:row12:col5, jcph899-tbl-0002:row12:col6 |
| covariate_effect_of_body_weight_on_volume_of_distribution | `Q900` · covariate_effect_of_body_weight_on_volume_of_distribution | 0.00728 |  |  |  |  |  | jcph899-tbl-0002:row13:col1, jcph899-tbl-0002:row13:col2, jcph899-tbl-0002:row13:col5, jcph899-tbl-0002:row13:col6 |
| Apparent clearance (L/h) | `Q27` · CL/F | 74.5 | L/h | 2.069e-05 | m3/s | l/h | exact (1) | jcph899-tbl-0002:row15:col1, jcph899-tbl-0002:row15:col2, jcph899-tbl-0002:row15:col3, jcph899-tbl-0002:row15:col4, jcph899-tbl-0002:row15:col5, jcph899-tbl-0002:row15:col6 |
| covariate_of_body_weight_on_baseline_endogenous_insulin | `Q900` · covariate_of_body_weight_on_baseline_endogenous_insulin | 0.739 |  |  |  |  |  | jcph899-tbl-0002:row22:col1, jcph899-tbl-0002:row22:col2, jcph899-tbl-0002:row22:col3, jcph899-tbl-0002:row22:col4, jcph899-tbl-0002:row22:col5, jcph899-tbl-0002:row22:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section covariance: 'Clearance and volume of distribution' routed out of structural estimates ('Covariances')
- table section covariance: 'Clearance and absorption rate constant' routed out of structural estimates ('Covariances')
- table section residual_error: 'Proportional (%)' routed out of structural estimates ('Residual error')
- table representations disagree for 'Bioavailability, FGlar'; source reconciliation required
- table representations disagree for 'Covariate effect of dose on bioavailability, θ1'; source reconciliation required
- table representations disagree for 'Absorption rate constant, Ka (1/h)'; source reconciliation required
- table representations disagree for 'Absorption lag, ALag (h)'; source reconciliation required
- table representations disagree for 'Fraction of dose undergoing first‐order absorption'; source reconciliation required
- table representations disagree for 'Duration of 0‐order absorption (h)'; source reconciliation required
- table representations disagree for 'Covariate effect of dose on absorption rate constant'; source reconciliation required
- table representations disagree for 'Apparent volume of distribution (L)'; source reconciliation required
- table representations disagree for 'Covariate effect of body weight on volume of distribution'; source reconciliation required
- table representations disagree for 'Apparent clearance (L/h)'; source reconciliation required
- table representations disagree for 'Covariate effect of dose on clearance'; source reconciliation required
- table representations disagree for 'Baseline endogenous insulin concentration (pmol/L)'; source reconciliation required
- table representations disagree for 'Covariate of body weight on baseline endogenous insulin'; source reconciliation required
- dropped duplicate Q40 ('Fraction of dose undergoing first‐order absorption', value '0.822') — already have one for this compound
- dropped unlinked row (NIL): 'Duration of 0‐order absorption (h)' — extend the ontology if this is a real PK parameter (source ['jcph899-tbl-0002:row9:col1', 'jcph899-tbl-0002:row9:col5'])
- dropped unlinked row (NIL): 'Covariate effect of dose on absorption rate constant' — extend the ontology if this is a real PK parameter (source ['jcph899-tbl-0002:row10:col2'])
- covariate level 'Covariate effect of body weight on volume of distribution' → Q900:covariate_effect_of_body_weight_on_volume_of_distribution = 0.00728 (linear_fractional on Q44)
- dropped unlinked row (NIL): 'Covariate effect of dose on clearance' — extend the ontology if this is a real PK parameter (source ['jcph899-tbl-0002:row16:col2', 'jcph899-tbl-0002:row16:col3', 'jcph899-tbl-0002:row16:col4'])
- unit_dimension_mismatch: 'Baseline endogenous insulin concentration (pmol/L)' → Q86 (unit '[substance] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'Baseline endogenous insulin concentration (pmol/L)' left out of the parameters: its unit 'pmol/L' cannot be Q86 (C0) — see dimension_conflicts
- covariate level 'Covariate of body weight on baseline endogenous insulin' → Q900:covariate_of_body_weight_on_baseline_endogenous_insulin = 0.739 (linear_fractional on Q44)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=neutral protamine Hagedorn (NPH)
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'neutral protamine Hagedorn (NPH)' ('neutral protamine Hagedorn (NPH) insulin') — left in mass units
- molar mass: none found for 'neutral_protamine_hagedorn_nph_insulin' — its concentrations stay mass-only
- molar mass: none found for 'neutral protamine Hagedorn (NPH)' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'neutral protamine Hagedorn (NPH)', not neutral_protamine_hagedorn_nph_insulin — the review values are the parent's

**Extraction notes:**
- table jcph899-tbl-0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.444 (8/18 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['premixed insulin mix 70/30', 'nph', 'interconversion'], ['premixed insulin mix 70/30', 'regular insulin', 'interconversion'], ['premixed insulin mix 75/25', 'nph', 'interconversion'], ['premixed insulin mix 75/25', 'insulin lispro', 'interconversion']] | mismatch |
| `gpt-oss-120b` | `parameters[bioavailability, fglar].parameter_id` | Q40 | Q41 | mismatch |
| `gpt-oss-120b` | `parameters[covariate effect of dose on bioavailability, θ1].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[covariate effect of dose on bioavailability, θ1].parameter_id` | Q44 | Q40 | mismatch |
| `gpt-oss-120b` | `parameters[covariate_effect_of_body_weight_on_volume_of_distribution]` | 0.00728 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[covariate_of_body_weight_on_baseline_endogenous_insulin]` | 0.739 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q324_body_weight]` |  | 0.739 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_body_weight]` |  | 0.00728 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | neutral protamine Hagedorn (NPH) | neutral protamine Hagedorn NPH insulin | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | neutral protamine Hagedorn (NPH) | neutral protamine Hagedorn NPH insulin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | fail |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['jcph899-tbl-0002:row15:col1', 'jcph899-tbl-0002:row15:col2', 'jcph899-tbl-0002:row15:col3', 'jcph899-tbl-0002:row15:col4', 'jcph899-tbl-0002:row15:col5', 'jcph899-tbl-0002:row15:col6'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['jcph899-tbl-0002:row6:col1', 'jcph899-tbl-0002:row6:col2', 'jcph899-tbl-0002:row6:col3', 'jcph899-tbl-0002:row6:col4', 'jcph899-tbl-0002:row6:col5', 'jcph899-tbl-0002:row6:col6'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['jcph899-tbl-0002:row12:col1', 'jcph899-tbl-0002:row12:col2', 'jcph899-tbl-0002:row12:col3', 'jcph899-tbl-0002:row12:col4', 'jcph899-tbl-0002:row12:col5', 'jcph899-tbl-0002:row12:col6'] |
| C5_dimension_Q83 | pass | [time] |  | ['jcph899-tbl-0002:row7:col4', 'jcph899-tbl-0002:row7:col5'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 74.5 L/h | ['jcph899-tbl-0002:row15:col1', 'jcph899-tbl-0002:row15:col2', 'jcph899-tbl-0002:row15:col3', 'jcph899-tbl-0002:row15:col4', 'jcph899-tbl-0002:row15:col5', 'jcph899-tbl-0002:row15:col6'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 768 L | ['jcph899-tbl-0002:row12:col1', 'jcph899-tbl-0002:row12:col2', 'jcph899-tbl-0002:row12:col3', 'jcph899-tbl-0002:row12:col4', 'jcph899-tbl-0002:row12:col5', 'jcph899-tbl-0002:row12:col6'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bneutral_protamine_hagedorn_nph_insulin%5D%20NeutralProtamineHagedornNphInsulin_Tham2017_reference&amp;body=Drug%3A%20neutral_protamine_hagedorn_nph_insulin%0ARecord%3A%20NeutralProtamineHagedornNphInsulin_Tham2017_reference%0APaper%3A%20Tham_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_neutral_protamine_hagedorn_nph_insulin%2FNeutralProtamineHagedornNphInsulin_Tham2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 22:31 UTC</sub>
