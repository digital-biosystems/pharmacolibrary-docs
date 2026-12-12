<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;atrasentan&quot;,&quot;href&quot;:&quot;drugs/drug_atrasentan/&quot;},{&quot;label&quot;:&quot;Koomen_2018 \u00b7 mean_95_cl_change_in_uacr_per_2_fold_increase_in_atrasentan&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# atrasentan — `Atrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="atrasentan" model-id="Atrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i" status="needs_review" stale="false" population="patients with type 2 diabetes and kidney disease" measured-compound="atrasentan" parameterization="mechanistic" topology="1C"></div>

## Citation
Koomen JV, Stevens J, Mostafa NM, Parving HH, de Zeeuw D, Heerspink HJL. Determining the optimal dose of atrasentan by evaluating the exposure-response relationships of albuminuria and bodyweight. Diabetes, obesity & metabolism 20(8):2019–2022 (2018).
  ·  DOI: [10.1111/dom.13312](https://doi.org/10.1111/dom.13312)

## Population and dosing

**Population:** patients with type 2 diabetes and kidney disease · condition type 2 diabetes and kidney disease · age group adult · n = 161.

**Dosing:** 0.75, 1.25 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ctrough_atrasentan css_atrasentan cmax_atrasentan auc_ext_atrasentan cl_atrasentan"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ctrough | Ctrough | -9.8 | ng/mL |
| Css | Css | -10.2 | ng/mL |
| Cmax | Cmax | -10.3 | ng/mL |
| 24-hour AUCd14 | AUC%ext | -9.9 | 95% Cl |
| estimated creatinine clearance | CL | 80 | mL/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_atrasentan/Atrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i/Atrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.8). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[24-hour aucd14].parameter_id`: this record has Q84, the second reading Q88; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ctrough | `Q37` · Ctrough | -9.8 | ng/mL |  |  | ng/mL | exact (1) | Koomen_2018_table_1:row0:col1 |
| Css | `Q34` · Css | -10.2 | ng/mL |  |  | ng/mL | exact (1) | Koomen_2018_table_1:row1:col1 |
| Cmax | `Q32` · Cmax | -10.3 | ng/mL |  |  | ng/mL | exact (1) | Koomen_2018_table_1:row2:col1 |
| 24-hour AUCd14 | `Q84` · AUC%ext | -9.9 | 95% Cl |  |  | 95%cl | llm (0.6) | Koomen_2018_table_1:row3:col1 |
| estimated creatinine clearance | `Q22` · CL | 80 | mL/min | 1.333e-06 | m3/s | L/h | boundary (0.8) | Koomen_2018:discussion_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Ctrough'; source reconciliation required
- table representations disagree for 'Css'; source reconciliation required
- table representations disagree for 'Cmax'; source reconciliation required
- table representations disagree for '24-hour AUCd14'; source reconciliation required
- unit_dimension_unknown: '95% Cl' (Ctrough)
- unit_dimension_unknown: '95% Cl' (Css)
- unit_dimension_unknown: '95% Cl' (Cmax)
- unit_dimension_unknown: '95% Cl' (AUC%ext)
- salvaged Q22 ('estimated creatinine clearance'=80) from results prose — parameter table was unreadable
- implicit units: 'Ctrough' → ng/mL (from the paper text: 'The paper text states: "The mean Ctrough (2.5th to 97.5th Percentile [P]) of atrasentan at week 2 was 1.7 ng/mL ... and ')
- implicit units: 'Css' → ng/mL (from the popPK convention: 'Css is a plasma concentration parameter. In the context of atrasentan PK in this paper, Ctrough is reported in ng/mL. As')
- implicit units: 'Cmax' → ng/mL (from the popPK convention: 'Cmax is a plasma concentration parameter. In the context of atrasentan PK in this paper, Ctrough is reported in ng/mL. A')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=atrasentan
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'mean (95% cl) % change in uacr per 2-fold increase in atrasentan concentration' subgroup of Koomen_2018 (paper reports 2 populations: mean (95% cl) % change in uacr per 2-fold increase in atrasentan concentration, mean (95% cl) change in bodyweight in kg per 2-fold increase in atrasentan concentration)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table dom13312-tbl-0001: representations disagree; selected evidence retained, not merged

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.8 (8/10 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[24-hour aucd14].parameter_id` | Q84 | Q88 | mismatch |
| `gpt-oss-120b` | `parameters[estimated creatinine clearance]` | 80 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Koomen_2018_table_1:row2:col1'] |
| C5_dimension_Q34 | pass | [mass] / [length] ** 3 |  | ['Koomen_2018_table_1:row1:col1'] |
| C5_dimension_Q37 | pass | [mass] / [length] ** 3 |  | ['Koomen_2018_table_1:row0:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 80 | ['Koomen_2018:discussion_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.8 L/h | ['Koomen_2018:discussion_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batrasentan%5D%20Atrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i&amp;body=Drug%3A%20atrasentan%0ARecord%3A%20Atrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i%0APaper%3A%20Koomen_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atrasentan%2FAtrasentan_Koomen2018_mean_95_cl_change_in_uacr_per_2_fold_i%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 18:22 UTC</sub>
