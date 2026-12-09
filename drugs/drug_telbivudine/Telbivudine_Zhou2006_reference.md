<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;telbivudine&quot;,&quot;href&quot;:&quot;drugs/drug_telbivudine/&quot;},{&quot;label&quot;:&quot;Zhou_2006 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# telbivudine — `Telbivudine_Zhou2006_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="telbivudine" model-id="Telbivudine_Zhou2006_reference" status="needs_review" stale="false" population="adult patients with chronic hepatitis B virus infection" measured-compound="telbivudine" parameterization="mechanistic" topology="1C"></div>

## Citation
Zhou XJ, Lim SG, Lloyd DM, Chao GC, Brown NA, Lai CL. Pharmacokinetics of telbivudine following oral administration of escalating single and multiple doses in patients with chronic hepatitis B virus infection: pharmacodynamic implications. Antimicrobial agents and chemotherapy 50(3):874–879 (2006).
  ·  DOI: [10.1128/AAC.50.3.874-879.2006](https://doi.org/10.1128/AAC.50.3.874-879.2006)

## Population and dosing

**Population:** adult patients with chronic hepatitis B virus infection · condition chronic hepatitis B virus infection · age group adult.

**Dosing:** 25, 50, 100, 200, 400, 800 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_telbivudine auct_telbivudine tmax_telbivudine t1_2z_telbivudine cmax_ratio_telbivudine auc_ratio_telbivudine ctrough_telbivudine t1_2_telbivudine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (µg/ml) Day 1 | Cmax | 0.20 | µg/ml |
| AUC0-t (µg · h/ml) Day 1 | AUCt | 0.56 | µg · h/ml |
| Tmax e (h) Day 1 | tmax | 0.8 | h |
| t1/2f (h) Day 1 | t1/2z | 3.5 | h |
| Cmax (µg/ml) Ratios | Cmax_ratio | 1.31 | µg/ml |
| AUC0-t (µg · h/ml) Ratios | AUC ratio | 1.5 | µg · h/ml |
| Ctrough d (µg/ml) SS | Ctrough | 0.15 | µg/ml |
| t1/2βg (h) | t1/2β | 41.3 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_telbivudine/Telbivudine_Zhou2006_reference/Telbivudine_Zhou2006_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.267). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. A reported unit could not be converted (Cmax_ratio and AUC ratio), so that value has no SI equivalent. Extracted — telbivudine: Cmax 0.2 µg/ml, AUCt 0.56 µg · h/ml, tmax 0.8 h, t1/2z 3.5 h, Cmax_ratio 1.31 µg/ml, AUC ratio 1.5 µg · h/ml, Ctrough 0.15 µg/ml, t1/2β 41.3 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[auc0-t (ug h/ml) day 1].value`: this record has 0.56, the second reading 9.05; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (µg/ml) Day 1 | `Q32` · Cmax | 0.20 | µg/ml | 0.0002 | kg/m3 | µg/ml | llm_confirmed (0.6) | Zhou_2006_table_2:row0:col1, Zhou_2006_table_2:row1:col1, Zhou_2006_table_2:row2:col1, Zhou_2006_table_2:row3:col1, Zhou_2006_table_2:row4:col1, Zhou_2006_table_2:row5:col1 |
| AUC0-t (µg · h/ml) Day 1 | `Q19` · AUCt | 0.56 | µg · h/ml | 2.016 | kg*s/m3 | (h·µg)/ml | llm_confirmed (0.6) | Zhou_2006_table_2:row0:col5, Zhou_2006_table_2:row1:col5, Zhou_2006_table_2:row2:col5, Zhou_2006_table_2:row3:col5, Zhou_2006_table_2:row4:col5, Zhou_2006_table_2:row5:col5 |
| Tmax e (h) Day 1 | `Q56` · tmax | 0.8 | h | 2880 | s | h | llm_confirmed (0.6) | Zhou_2006_table_2:row0:col8, Zhou_2006_table_2:row1:col8, Zhou_2006_table_2:row2:col8, Zhou_2006_table_2:row3:col8, Zhou_2006_table_2:row4:col8, Zhou_2006_table_2:row5:col8 |
| t1/2f (h) Day 1 | `Q57` · t1/2z | 3.5 | h | 1.26e+04 | s | h | llm (0.6) | Zhou_2006_table_2:row0:col10, Zhou_2006_table_2:row1:col10, Zhou_2006_table_2:row2:col10, Zhou_2006_table_2:row3:col10, Zhou_2006_table_2:row4:col10, Zhou_2006_table_2:row5:col10 |
| Cmax (µg/ml) Ratios | `Q33` · Cmax_ratio | 1.31 | µg/ml |  |  | µg/ml | llm_corrected (0.6) | Zhou_2006_table_2:row1:col3, Zhou_2006_table_2:row2:col3, Zhou_2006_table_2:row3:col3, Zhou_2006_table_2:row4:col3, Zhou_2006_table_2:row5:col3 |
| AUC0-t (µg · h/ml) Ratios | `Q21` · AUC ratio | 1.5 | µg · h/ml |  |  | (h·µg)/ml | llm_corrected (0.6) | Zhou_2006_table_2:row1:col7, Zhou_2006_table_2:row2:col7, Zhou_2006_table_2:row3:col7, Zhou_2006_table_2:row4:col7, Zhou_2006_table_2:row5:col7 |
| Ctrough d (µg/ml) SS | `Q37` · Ctrough | 0.15 | µg/ml | 0.00015 | kg/m3 | µg/ml | llm_confirmed (0.6) | Zhou_2006_table_2:row2:col4, Zhou_2006_table_2:row3:col4, Zhou_2006_table_2:row4:col4, Zhou_2006_table_2:row5:col4 |
| t1/2βg (h) | `Q60` · t1/2β | 41.3 | h | 1.487e+05 | s | h | half_life_rule (0.95) | Zhou_2006_table_2:row2:col12, Zhou_2006_table_2:row3:col12, Zhou_2006_table_2:row4:col12, Zhou_2006_table_2:row5:col12 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q32 ('Cmax (µg/ml) SS', value '0.22') — already have one for this compound
- dropped duplicate Q19 ('AUC0-t (µg · h/ml) SS', value '0.75') — already have one for this compound
- dropped duplicate Q56 ('Tmax e (h) SS', value '1.0') — already have one for this compound
- dropped duplicate Q57 ('t1/2f (h) SS', value '5.0') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=telbivudine
- base model from table(s) without population columns (Zhou_2006:discussion_prose, Zhou_2006_table_2); populations emax estimate, epk50 estimate kept as separate records
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Zhou_2006_table_3: units_need_context
- table Zhou_2006_table_2: unparsed_numeric_cell
- transposed table Zhou_2006_table_2: logical view retains original source coordinates
- companion parameter table 2 transcribed (66 record(s))
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.267 (4/15 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc0-t (ug h/ml) day 1].value` | 0.56 | 9.05 | mismatch |
| `gpt-oss-120b` | `parameters[auc0-t (ug h/ml) ratios]` | 1.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t (ug h/ml) ss]` |  | 13.42 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax (ug/ml) day 1].value` | 0.20 | 1.80 | mismatch |
| `gpt-oss-120b` | `parameters[cmax (ug/ml) ratios]` | 1.31 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ctrough d (ug/ml) ss].value` | 0.15 | 0.35 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2f (h) day 1].parameter_id` | Q57 | Q60 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2f (h) day 1].value` | 3.5 | 2.5 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2f (h) ss]` |  | 3.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2βg]` | 41.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax e (h) day 1].value` | 0.8 | 3.0 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Zhou_2006_table_2:row0:col5', 'Zhou_2006_table_2:row1:col5', 'Zhou_2006_table_2:row2:col5', 'Zhou_2006_table_2:row3:col5', 'Zhou_2006_table_2:row4:col5', 'Zhou_2006_table_2:row5:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Zhou_2006_table_2:row0:col1', 'Zhou_2006_table_2:row1:col1', 'Zhou_2006_table_2:row2:col1', 'Zhou_2006_table_2:row3:col1', 'Zhou_2006_table_2:row4:col1', 'Zhou_2006_table_2:row5:col1'] |
| C5_dimension_Q37 | pass | [mass] / [length] ** 3 |  | ['Zhou_2006_table_2:row2:col4', 'Zhou_2006_table_2:row3:col4', 'Zhou_2006_table_2:row4:col4', 'Zhou_2006_table_2:row5:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['Zhou_2006_table_2:row0:col8', 'Zhou_2006_table_2:row1:col8', 'Zhou_2006_table_2:row2:col8', 'Zhou_2006_table_2:row3:col8', 'Zhou_2006_table_2:row4:col8', 'Zhou_2006_table_2:row5:col8'] |
| C5_dimension_Q57 | pass | [time] |  | ['Zhou_2006_table_2:row0:col10', 'Zhou_2006_table_2:row1:col10', 'Zhou_2006_table_2:row2:col10', 'Zhou_2006_table_2:row3:col10', 'Zhou_2006_table_2:row4:col10', 'Zhou_2006_table_2:row5:col10'] |
| C5_dimension_Q60 | pass | [time] |  | ['Zhou_2006_table_2:row2:col12', 'Zhou_2006_table_2:row3:col12', 'Zhou_2006_table_2:row4:col12', 'Zhou_2006_table_2:row5:col12'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelbivudine%5D%20Telbivudine_Zhou2006_reference&amp;body=Drug%3A%20telbivudine%0ARecord%3A%20Telbivudine_Zhou2006_reference%0APaper%3A%20Zhou_2006%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telbivudine%2FTelbivudine_Zhou2006_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 16:04 UTC</sub>
