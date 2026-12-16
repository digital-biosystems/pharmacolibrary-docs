<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kiwi fruit&quot;,&quot;href&quot;:&quot;drugs/drug_kiwi_fruit/&quot;},{&quot;label&quot;:&quot;Fiedler-Kelly_2019 \u00b7 final_final_parameter_estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;KiwiFruit_FiedlerKelly2019_reference&quot;,&quot;label&quot;:&quot;Fiedler-Kelly_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Kiwi fruit — `KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Kiwi fruit" model-id="KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate" status="needs_review" stale="false" population="unknown" measured-compound="kiwi fruit" parameterization="mechanistic" topology="1C"></div>

## Citation
Fiedler-Kelly JB, Cohen-Barak O, Morris DN, Ludwig E, Rasamoelisolo M, Shen H et al. Population pharmacokinetic modelling and simulation of fremanezumab in healthy subjects and patients with migraine. British journal of clinical pharmacology 85(12):2721-2733 (2019).
  ·  DOI: [10.1111/bcp.14096](https://doi.org/10.1111/bcp.14096)

## Population and dosing

**Population:** unknown · age group adult.

**Dosing:** 225, 675, 900 mg, subcutaneous, multiple, every 168 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted, plus 4 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_kiwi_fruit q_kiwi_fruit fab_kiwi_fruit theta_q319_weight_power_kiwi_fruit theta_q319_weight_power_kiwi_fruit_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| V c,iv : Central volume of | V | 2.98 | L |
| Q: Intercompartmental | Q | 0.262 | L/h |
| F1: Bioavailability | Fab | 0.658 | L |
| theta_q319_weight_power | theta_q319_weight_power | 1.05 |  |
| theta_q319_weight_power | theta_q319_weight_power | 1.53 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate/KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

Independently confirmed by `gpt-oss-120b`.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| V c,iv : Central volume of | `Q61` · V | 2.98 | L | 0.00298 | m3 | L | llm_confirmed (0.6) | tab_2:row7:col1 |
| Q: Intercompartmental | `Q30` · Q | 0.262 | L/h | 7.278e-08 | m3/s | L/h | llm (0.6) | tab_2:row15:col1 |
| F1: Bioavailability | `Q40` · Fab | 0.658 | L |  |  |  | llm_confirmed (0.6) | tab_2:row19:col1 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 1.05 |  |  |  |  |  | tab_2:row5:col1 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 1.53 |  |  |  |  |  | tab_2:row11:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code |
|---|---|
| theta_v1_weight_power | Q900 |
| theta_v1_weight_power | Q900 |

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'CL: Allometric exponent for'; source reconciliation required
- table representations disagree for 'V c,iv : Central volume of'; source reconciliation required
- table representations disagree for 'V c,SC : Central volume of'; source reconciliation required
- table representations disagree for 'V c : Allometric exponent for'; source reconciliation required
- table representations disagree for 'k a : Absorption rate constant'; source reconciliation required
- table representations disagree for 'Q: Intercompartmental'; source reconciliation required
- table representations disagree for 'V p : Peripheral volume of'; source reconciliation required
- table representations disagree for 'F1: Bioavailability'; source reconciliation required
- table representations disagree for 'Residual variability SC'; source reconciliation required
- table representations disagree for 'd Typical Value for Vc,iv = 2.98 × (Weight/71) 1.53'; source reconciliation required
- table representations disagree for 'e Typical Value for Vc,sc = 1.88 × (Weight/71) 1.53'; source reconciliation required
- dropped duplicate Q63 ('V c,SC : Central volume of', value '1.88') — already have one for this compound
- unit_dimension_mismatch: 'k a : Absorption rate constant' → Q49 (unit '[current] * [time]' vs ontology '1 / [time]') — route to review
- 'k a : Absorption rate constant' left out of the parameters: its unit 'e' cannot be Q49 (kabs) — see dimension_conflicts
- unit_dimension_mismatch: 'V p : Peripheral volume of' → Q64 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3') — route to review
- 'V p : Peripheral volume of' left out of the parameters: its unit 'L/d' cannot be Q64 (V2) — see dimension_conflicts
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'V c,iv : Central volume of' → L (from the paper text: 'The abstract explicitly states the typical value for the central distribution volume is in liters: "Typical values for f')
- implicit units: 'Q: Intercompartmental' → L/h (from the popPK convention: 'The paper does not explicitly state the unit for Q in the text or table footnotes provided. However, Q is defined as the')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=kiwi fruit
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'V c,iv : Central volume of' is the general volume)
- status held at "Needs review" — not promoted
- model-stage split: 'final parameter / estimate' is the final model of Fiedler-Kelly_2019 (paper reports 2 stages: final parameter, final parameter / estimate); same population, different model-building step
- molar mass: none found for 'kiwi_fruit' — its concentrations stay mass-only
- molar mass: none found for 'kiwi fruit' — its concentrations stay mass-only

**Extraction notes:**
- table tab_2: unparsed_numeric_cell
- table tab_2: representations disagree; selected evidence retained, not merged
- table Fiedler-Kelly_2019_table_4: missing_label
- table Fiedler-Kelly_2019_table_4: units_need_context
- table Fiedler-Kelly_2019_table_4: ragged_grid
- table Fiedler-Kelly_2019_table_4: unparsed_numeric_cell
- companion parameter table 4 transcribed (4 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (11/11 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_2:row15:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['tab_2:row7:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.98 L | ['tab_2:row7:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkiwi_fruit%5D%20KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate&amp;body=Drug%3A%20kiwi_fruit%0ARecord%3A%20KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate%0APaper%3A%20Fiedler-Kelly_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kiwi_fruit%2FKiwiFruit_FiedlerKelly2019_final_final_parameter_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 08:57 UTC</sub>
