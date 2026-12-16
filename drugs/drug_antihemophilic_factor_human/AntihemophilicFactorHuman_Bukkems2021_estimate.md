<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Antihemophilic factor human&quot;,&quot;href&quot;:&quot;drugs/drug_antihemophilic_factor_human/&quot;},{&quot;label&quot;:&quot;Bukkems_2021 \u00b7 estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AntihemophilicFactorHuman_Kosloski2013_reference&quot;,&quot;label&quot;:&quot;Kosloski_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_antihemophilic_factor_human/AntihemophilicFactorHuman_Kosloski2013_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;AntihemophilicFactorHuman_Wong2025_reference&quot;,&quot;label&quot;:&quot;Wong_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_antihemophilic_factor_human/AntihemophilicFactorHuman_Wong2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Antihemophilic factor human — `AntihemophilicFactorHuman_Bukkems2021_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Antihemophilic factor human" model-id="AntihemophilicFactorHuman_Bukkems2021_estimate" status="needs_review" stale="false" population="patients with von Willebrand disease" measured-compound="FVIII" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Bukkems LH, Heijdra JM, de Jager NCB, Hazendonk HCAM, Fijnvandraat K, Meijer K et al. Population pharmacokinetics of the von Willebrand factor-factor VIII interaction in patients with von Willebrand disease. Blood advances 5(5):1513–1522 (2021).
  ·  DOI: [10.1182/bloodadvances.2020003891](https://doi.org/10.1182/bloodadvances.2020003891)

## Population and dosing

**Population:** patients with von Willebrand disease · condition von Willebrand disease · age group mixed.

**Dosing:** 25, 50 IU/kg, iv, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed VWF/FVIII concentrate, measured FVIII.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_fviii cl_fviii"></div>

| label | parameter | value | unit |
|---|---|---|---|
| V FVIII, mL/70 kg | V | 4440 | mL/70 kg |
| the population CL and V were | CL | 0.433 | dL/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_antihemophilic_factor_human/AntihemophilicFactorHuman_Bukkems2021_estimate/AntihemophilicFactorHuman_Bukkems2021_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has VWF/FVIII concentrate, the second reading FVIII; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| V FVIII, mL/70 kg | `Q61` · V | 4440 | mL/70 kg | 0.00444 | m3 | ml/70kg | llm (0.6) | tab_1:row3:col3, tab_1:row3:col5 |
| the population CL and V were | `Q22` · CL | 0.433 | dL/h | 1.203e-08 | m3/s | L/h | review_gapfill (0.7) | Wong_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'IIV on CL VWF' routed out of structural estimates ('IIV, CV%')
- table section iiv: 'IIV on V VWF' routed out of structural estimates ('IIV, CV%')
- table section iiv: 'IIV on CL FVIII' routed out of structural estimates ('IIV, CV%')
- table section iiv: 'IIV on base FVIII' routed out of structural estimates ('IIV, CV%')
- table section iiv: 'IIV on base VWF' routed out of structural estimates ('IIV, CV%')
- table section iiv: 'Correlation IIV base FVIII and base VWF' routed out of structural estimates ('IIV, CV%')
- table section residual_error: 'Proportional error FVIII, %' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error FVIII, IU/mL' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error VWF:RCo, %' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error VWF:Ab and VWF:Gp1bM, %' routed out of structural estimates ('Residual variability')
- unit_dimension_mismatch: 'CL FVIII, mL/70 kg/h' → Q22 (unit '[mass] / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'CL FVIII, mL/70 kg/h' left out of the parameters: its unit 'kg/h' cannot be Q22 (CL) — see dimension_conflicts
- dropped unlinked row (NIL): 'Baseline FVIII, IU/mL' — extend the ontology if this is a real PK parameter (source ['tab_1:row4:col3', 'tab_1:row4:col5'])
- unit_dimension_mismatch: 'CL VWF, mL/70 kg/h' → Q22 (unit '[mass] / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'CL VWF, mL/70 kg/h' left out of the parameters: its unit 'kg/h' cannot be Q22 (CL) — see dimension_conflicts
- dropped duplicate Q61 ('V VWF, mL/70 kg', value '5060') — already have one for this compound
- dropped unlinked row (NIL): 'Baseline VWF, IU/mL' — extend the ontology if this is a real PK parameter (source ['tab_1:row7:col3', 'tab_1:row7:col5'])
- dropped PD-category row 'IC 50 , IU/mL' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['tab_1:row8:col3', 'tab_1:row8:col5'])
- dropped PD-category row 'I max' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['tab_1:row9:col3', 'tab_1:row9:col5'])
- dropped unlinked row (NIL): 'Duration of surgery on CL VWF' — extend the ontology if this is a real PK parameter (source ['tab_1:row23:col3', 'tab_1:row23:col5'])
- dropped unlinked row (NIL): 'VWD type 2 on baseline VWF' — extend the ontology if this is a real PK parameter (source ['tab_1:row24:col3', 'tab_1:row24:col5'])
- dropped unlinked row (NIL): 'VWD type 3 on baseline VWF' — extend the ontology if this is a real PK parameter (source ['tab_1:row25:col3', 'tab_1:row25:col5'])
- dropped unlinked row (NIL): 'ASA score III/IV on baseline VWF' — extend the ontology if this is a real PK parameter (source ['tab_1:row26:col3', 'tab_1:row26:col5'])
- dropped unlinked row (NIL): 'VWD type 2 on CL FVIII' — extend the ontology if this is a real PK parameter (source ['tab_1:row27:col3', 'tab_1:row27:col5'])
- dropped unlinked row (NIL): 'VWD type 3 on CL FVIII' — extend the ontology if this is a real PK parameter (source ['tab_1:row28:col3', 'tab_1:row28:col5'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=FVIII
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- population split: 'estimate' subgroup of Bukkems_2021 (paper reports 2 populations: estimate, structural model / estimate)
- molar mass: none found for 'antihemophilic_factor_human' — its concentrations stay mass-only
- molar mass: none found for 'FVIII' — its concentrations stay mass-only
- gap-filled Q22 (CL) from Wong_2025's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_1: unbound_uncertainty
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (3/6 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['vwf', 'fviii', 'interconversion']] | [['vwf', 'fviii', 'inhibition']] | mismatch |
| `gpt-oss-120b` | `parameters[duration of surgery on cl vwf]` |  | 20.29 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | VWF/FVIII concentrate | FVIII | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Wong_2025:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['tab_1:row3:col3', 'tab_1:row3:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.433 | ['Wong_2025:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0433 L/h | ['Wong_2025:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 4.44 L | ['tab_1:row3:col3', 'tab_1:row3:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bantihemophilic_factor_human%5D%20AntihemophilicFactorHuman_Bukkems2021_estimate&amp;body=Drug%3A%20antihemophilic_factor_human%0ARecord%3A%20AntihemophilicFactorHuman_Bukkems2021_estimate%0APaper%3A%20Bukkems_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_antihemophilic_factor_human%2FAntihemophilicFactorHuman_Bukkems2021_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 14:42 UTC</sub>
