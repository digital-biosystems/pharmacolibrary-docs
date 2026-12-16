<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Dexrazoxane&quot;,&quot;href&quot;:&quot;drugs/toxin_dexrazoxane/&quot;},{&quot;label&quot;:&quot;Mody_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dexrazoxane_Baldwin1996_reference&quot;,&quot;label&quot;:&quot;Baldwin_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexrazoxane/Dexrazoxane_Baldwin1996_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dexrazoxane_Hochster1992_reference&quot;,&quot;label&quot;:&quot;Hochster_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexrazoxane/Dexrazoxane_Hochster1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dexrazoxane_Schroeder2003_reference&quot;,&quot;label&quot;:&quot;Schroeder_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexrazoxane/Dexrazoxane_Schroeder2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dexrazoxane_Vogel1987_reference&quot;,&quot;label&quot;:&quot;Vogel_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexrazoxane/Dexrazoxane_Vogel1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dexrazoxane — `Dexrazoxane_Mody2023_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CL, V, Q, V2, Q3 and V3 have no unit.

<div class="pk-model-meta" hidden drug="Dexrazoxane" model-id="Dexrazoxane_Mody2023_reference" status="needs_review" stale="false" population="clinical subjects (inferred from literature data used for simulation)" measured-compound="Dexrazoxane" parameterization="mechanistic" topology="2C"></div>

## Citation
Mody H, Vaidya TR, Ait-Oudhia S. In vitro to clinical translational pharmacokinetic/pharmacodynamic modeling of doxorubicin (DOX) and dexrazoxane (DEX) interactions: Safety assessment and optimization. Scientific reports 13(1):3100 (2023).
  ·  DOI: [10.1038/s41598-023-29964-4](https://doi.org/10.1038/s41598-023-29964-4)

## Population and dosing

**Population:** clinical subjects (inferred from literature data used for simulation) · condition cancer treatment · age group adult.

**Dosing:** 20, 30, 40, 50, 60 mg/m2, iv, multiple, every 504 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_dexrazoxane v_dexrazoxane q_dexrazoxane v2_dexrazoxane q3_dexrazoxane v3_dexrazoxane kel_dexrazoxane k12_dexrazoxane k21_dexrazoxane"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL (L/h/1.8m2) | CL | 53.3 | L/h/1.8m2 | 4 |
| V (L/1.8m2) | V | 17.7 | L/1.8m2 | 8 |
| Q2 (L/h/1.8m2) | Q | 58.7 | L/h/1.8m2 | 8 |
| V2 (L/1.8m2) | V2 | 1830 | L/1.8m2 | 7 |
| Q3 (L/h/1.8m2) | Q3 | 21.8 | L/h/1.8m2 | 13 |
| V3 (L/1.8m2) | V3 | 71.6 | L/1.8m2 | 15 |
| kel (h−1) | kel | 1 | h−1 | 4 |
| k12 (h−1) | k12 | 1 | h−1 | 3 |
| k21 (h−1) | k21 | 1 | h−1 | 8 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_dexrazoxane/Dexrazoxane_Mody2023_reference/Dexrazoxane_Mody2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CL, V, Q, V2, Q3 and V3 have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (CL, V, Q and V2), so that value has no SI equivalent. Extracted — dexrazoxane: CL 53.3 L/h/1.8m2, V 17.7 L/1.8m2, Q 58.7 L/h/1.8m2, V2 1.83e+03 L/1.8m2, Q3 21.8 L/h/1.8m2, V3 71.6 L/1.8m2, kel 1 h−1, k12 1 h−1, … (+1).

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL (L/h/1.8m2) | `Q22` · CL | 53.3 | L/h/1.8m2 |  |  | l/(h·1.8m2) | 4 | exact (1) | Tab2:row2:col2 |
| V (L/1.8m2) | `Q61` · V | 17.7 | L/1.8m2 |  |  | l/1.8m2 | 8 | exact (1) | Tab2:row3:col2 |
| Q2 (L/h/1.8m2) | `Q30` · Q | 58.7 | L/h/1.8m2 |  |  | l/(h·1.8m2) | 8 | special_case (0.95) | Tab2:row4:col2 |
| V2 (L/1.8m2) | `Q64` · V2 | 1830 | L/1.8m2 |  |  | l/1.8m2 | 7 | exact (1) | Tab2:row5:col2 |
| Q3 (L/h/1.8m2) | `Q308` · Q3 | 21.8 | L/h/1.8m2 |  |  | l/(h·1.8m2) | 13 | exact (1) | Tab2:row6:col2 |
| V3 (L/1.8m2) | `Q77` · V3 | 71.6 | L/1.8m2 |  |  | l/1.8m2 | 15 | exact (1) | Tab2:row7:col2 |
| kel (h−1) | `Q47` · kel | 1 | h−1 | 0.0002778 | 1/s | 1/h | 4 | exact (1) | Tab2:row9:col2 |
| k12 (h−1) | `Q301` · k12 | 1 | h−1 | 0.0002778 | 1/s | 1/h | 3 | exact (1) | Tab2:row10:col2 |
| k21 (h−1) | `Q302` · k21 | 1 | h−1 | 0.0002778 | 1/s | 1/h | 8 | exact (1) | Tab2:row11:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'estimate (% rse)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'L/h/1.8m2' (CL)
- unit_dimension_unknown: 'L/1.8m2' (V)
- unit_dimension_unknown: 'L/h/1.8m2' (Q)
- unit_dimension_unknown: 'L/1.8m2' (V2)
- unit_dimension_unknown: 'L/h/1.8m2' (Q3)
- unit_dimension_unknown: 'L/1.8m2' (V3)
- dropped duplicate Q61 ('V (L)', value '14.6') — already have one for this compound
- implicit units: 'CL (L/h/1.8m2)' — the LLM proposed 'L/h/1.8m2', whose dimension does not fit Q22; left unset
- implicit units: 'V (L/1.8m2)' — the LLM proposed 'L/1.8m2', whose dimension does not fit Q61; left unset
- implicit units: 'Q2 (L/h/1.8m2)' — the LLM proposed 'L/h/1.8m2', whose dimension does not fit Q30; left unset
- implicit units: 'V2 (L/1.8m2)' — the LLM proposed 'L/1.8m2', whose dimension does not fit Q64; left unset
- implicit units: 'Q3 (L/h/1.8m2)' — the LLM proposed 'L/h/1.8m2', whose dimension does not fit Q308; left unset
- implicit units: 'V3 (L/1.8m2)' — the LLM proposed 'L/1.8m2', whose dimension does not fit Q77; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Dexrazoxane
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Tab2:row10:col2'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Tab2:row11:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Tab2:row9:col2'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | L/h/1.8m2 | ['Tab2:row2:col2'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] | L/h/1.8m2 | ['Tab2:row4:col2'] |
| C5_unit_missing_Q308 | fail | [length] ** 3 / [time] | L/h/1.8m2 | ['Tab2:row6:col2'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 | L/1.8m2 | ['Tab2:row3:col2'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 | L/1.8m2 | ['Tab2:row5:col2'] |
| C5_unit_missing_Q77 | fail | [length] ** 3 | L/1.8m2 | ['Tab2:row7:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 53.3 | ['Tab2:row2:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdexrazoxane%5D%20Dexrazoxane_Mody2023_reference&amp;body=Drug%3A%20dexrazoxane%0ARecord%3A%20Dexrazoxane_Mody2023_reference%0APaper%3A%20Mody_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_dexrazoxane%2FDexrazoxane_Mody2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-17 21:22 UTC</sub>
