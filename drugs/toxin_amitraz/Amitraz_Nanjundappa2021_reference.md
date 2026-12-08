<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Amitraz&quot;,&quot;href&quot;:&quot;drugs/toxin_amitraz/&quot;},{&quot;label&quot;:&quot;Nanjundappa_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amitraz_Pass1995_reference&quot;,&quot;label&quot;:&quot;Pass_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amitraz/Amitraz_Pass1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Amitraz — `Amitraz_Nanjundappa2021_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span>

> AUC and Vss have no unit.

<div class="pk-model-meta" hidden drug="Amitraz" model-id="Amitraz_Nanjundappa2021_reference" status="needs_review" stale="false" population="lactating does" measured-compound="Amitraz" parameterization="mechanistic" topology="1C"></div>

## Citation
Nanjundappa S, Nair SN, Udayan D, Kanapadinchareveetil S, Jacob M, Ravindran R et al. Disposition Kinetics of Amitraz in Lactating Does. Molecules (Basel, Switzerland) 26(16) (2021).
  ·  DOI: [10.3390/molecules26164769](https://doi.org/10.3390/molecules26164769)

## Population and dosing

**Population:** lactating does · condition healthy · age group adult · n = 6.

> **Species: goat.** This record comes from an animal study (goat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_amitraz t1_2z_amitraz tmax_amitraz cmax_amitraz auct_amitraz auc_amitraz auc_amitraz_2 mrt_amitraz vss_amitraz cl_amitraz"></div>

| label | parameter | value | unit |
|---|---|---|---|
| λz | kel | 0.006 | 1/h |
| t1/2 λz | t1/2z | 111 | h |
| Tmax | tmax | 12 | h |
| Cmax | Cmax | 8 | μg/mL |
| AUC0–t | AUCt | 539 | μg/mL·h |
| AUC0–∞ | AUC∞ | 874 | μg/mL·h |
| AUC0–t/0–∞ | AUC | 0.62 |  |
| MRT0–inf | MRT | 168 | h |
| Vdss | Vss | 92 | mL/gm |
| Cl | CL | 0.57 | mL/kg/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_amitraz/Amitraz_Nanjundappa2021_reference/Amitraz_Nanjundappa2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.875). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUC and Vss have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (Vss), so that value has no SI equivalent. Extracted — amitraz: kel 0.006 1/h, t1/2z 111 h, tmax 12 h, Cmax 8 μg/mL, AUCt 539 μg/mL·h, AUC∞ 874 μg/mL·h, AUC 0.62, MRT 168 h, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[auc0-t/0-inf].parameter_id`: this record has Q88, the second reading Q21; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| λz | `Q47` · kel | 0.006 | 1/h | 1.667e-06 | 1/s | 1/h | exact (1) | molecules-26-04769-t001:row1:col2 |
| t1/2 λz | `Q57` · t1/2z | 111 | h | 3.996e+05 | s | h | half_life_rule (0.95) | molecules-26-04769-t001:row2:col2 |
| Tmax | `Q56` · tmax | 12 | h | 4.32e+04 | s | h | exact (1) | molecules-26-04769-t001:row3:col2 |
| Cmax | `Q32` · Cmax | 8 | μg/mL | 0.008 | kg/m3 | µg/ml | exact (1) | molecules-26-04769-t001:row4:col2 |
| AUC0–t | `Q19` · AUCt | 539 | μg/mL·h | 1940 | kg*s/m3 | µg/(h·ml) | exact (1) | molecules-26-04769-t001:row6:col2 |
| AUC0–∞ | `Q17` · AUC∞ | 874 | μg/mL·h | 3146 | kg*s/m3 | µg/(h·ml) | exact (1) | molecules-26-04769-t001:row7:col2 |
| AUC0–t/0–∞ | `Q88` · AUC | 0.62 |  |  |  |  | llm (0.6) | molecules-26-04769-t001:row8:col2 |
| MRT0–inf | `Q53` · MRT | 168 | h | 6.048e+05 | s | h | exact (1) | molecules-26-04769-t001:row10:col2 |
| Vdss | `Q65` · Vss | 92 | mL/gm |  |  | ml/(g·m) | llm (0.6) | molecules-26-04769-t001:row11:col2 |
| Cl | `Q22` · CL | 0.57 | mL/kg/h | 1.108e-08 | m3/s | ml/(h·kg) | exact (1) | molecules-26-04769-t001:row12:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'mean ± se' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Clast/Cmax' — extend the ontology if this is a real PK parameter (source ['molecules-26-04769-t001:row5:col2'])
- unit_dimension_unknown: 'mL/gm' (Vss)
- implicit units: 'Vdss' — the LLM proposed 'mL/g', whose dimension does not fit Q65; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Amitraz
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table molecules-26-04769-t001: missing_unit_binding
- table molecules-26-04769-t001: ambiguous_numeric_format
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.875 (14/16 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc0-t/0-inf].parameter_id` | Q88 | Q21 | mismatch |
| `gpt-oss-120b` | `parameters[clast/cmax]` |  | 0.26 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 111 | 111.9 | 1.008 | 0.25 | reported t½β |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['molecules-26-04769-t001:row7:col2'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['molecules-26-04769-t001:row6:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['molecules-26-04769-t001:row12:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['molecules-26-04769-t001:row4:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  |  |  | ['molecules-26-04769-t001:row1:col2'] |
| C5_dimension_Q53 | pass | [time] |  |  |  | ['molecules-26-04769-t001:row10:col2'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['molecules-26-04769-t001:row3:col2'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['molecules-26-04769-t001:row2:col2'] |
| C5_unit_missing_Q65 | fail | [length] ** 3 | mL/gm |  |  | ['molecules-26-04769-t001:row11:col2'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 |  |  |  | ['molecules-26-04769-t001:row8:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.57 |  |  | ['molecules-26-04769-t001:row12:col2'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0399 L/h |  |  | ['molecules-26-04769-t001:row12:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamitraz%5D%20Amitraz_Nanjundappa2021_reference&amp;body=Drug%3A%20amitraz%0ARecord%3A%20Amitraz_Nanjundappa2021_reference%0APaper%3A%20Nanjundappa_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_amitraz%2FAmitraz_Nanjundappa2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 05:52 UTC</sub>
