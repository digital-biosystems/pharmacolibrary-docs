<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Capsaicin&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/&quot;},{&quot;label&quot;:&quot;Kim_2018 \u00b7 capsaicin_5_mg_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Capsaicin_Robinson2021_po_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_po_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_po_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Capsaicin_Robinson2021_top_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_top_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_top_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Capsaicin — `Capsaicin_Kim2018_capsaicin_5_mg_kg`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> Capsaicin’s clearance and distribution volume were left at defaults; its only explicit estimate was a 1-min absorption lag.

<div class="pk-model-meta" hidden drug="Capsaicin" model-id="Capsaicin_Kim2018_capsaicin_5_mg_kg" status="model_quarantined" stale="false" population="Mice" measured-compound="Capsaicin" parameterization="apparent" topology="1C"></div>

## Citation
Kim TH, Shin S, Yoo SD, Shin BS. Effects of Phytochemical P-Glycoprotein Modulators on the Pharmacokinetics and Tissue Distribution of Doxorubicin in Mice. Molecules (Basel, Switzerland) 23(2) (2018).
  ·  DOI: [10.3390/molecules23020349](https://doi.org/10.3390/molecules23020349)

## Population and dosing

**Population:** Mice.

**Dosing:** 70 mg, iv, single.

**Dosed compound ≠ measured compound:** dosed Capsaicin (intraperitoneal pretreatment), measured Capsaicin.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_doxorubicin tmax_doxorubicin cmax_doxorubicin auc_doxorubicin cl_f_doxorubicin v_f_doxorubicin tlag_capsaicin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 (h) | t1/2z | 0.33 | h |
| Tmax (h) | tmax | 0.17 | h |
| Cmax (ng/mL) | Cmax | 118.90 | ng/mL |
| AUCinf (ng·h/mL) | AUC∞ | 66.83 | ng·h/mL |
| CL/F (mL/min/kg) | CL/F | 1247.02 | mL/min/kg |
| Vz/F (L/kg) | V/F | 35.66 | L/kg |
| Tfirst (20 mg) | tlag | 1.0 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_capsaicin/Capsaicin_Kim2018_capsaicin_5_mg_kg/Capsaicin_Kim2018_capsaicin_5_mg_kg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Capsaicin’s clearance and distribution volume were left at defaults; its only explicit estimate was a 1-min absorption lag.**

The record assigns the reported half-life, peak concentration, exposure, clearance, and volume values to doxorubicin, not capsaicin. For capsaicin, only a 1-min absorption lag is reported; clearance, distribution volume, and the absorption rate constant were defaulted, and the model was held back. The builder also assumed bioavailability and metabolite fraction were 1, with no molar correction, and used first-order depot input. Extracted — Doxorubicin: t1/2z 0.33 h, tmax 0.17 h, Cmax 119 ng/mL, AUC∞ 66.8 ng·h/mL, CL/F 1.25e+03 mL/min/kg, V/F 35.7 L/kg; capsaicin: tlag 1 min.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 (h) | `Q57` · t1/2z | 0.33 | h | 1188 | s | h | half_life_rule (0.95) | Kim_2018_table_2:row0:col2 |
| Tmax (h) | `Q56` · tmax | 0.17 | h | 612 | s | h | exact (1) | Kim_2018_table_2:row1:col2 |
| Cmax (ng/mL) | `Q32` · Cmax | 118.90 | ng/mL | 0.0001189 | kg/m3 | ng/ml | exact (1) | Kim_2018_table_2:row2:col2 |
| AUCinf (ng·h/mL) | `Q17` · AUC∞ | 66.83 | ng·h/mL | 0.2406 | kg*s/m3 | (h·ng)/ml | exact (1) | Kim_2018_table_2:row3:col2 |
| CL/F (mL/min/kg) | `Q27` · CL/F | 1247.02 | mL/min/kg | 0.001455 | m3/s | ml/(min·kg) | exact (1) | Kim_2018_table_2:row4:col2 |
| Vz/F (L/kg) | `Q76` · V/F | 35.66 | L/kg | 2.496 | m3 | l/kg | exact (1) | Kim_2018_table_2:row5:col2 |
| Tfirst (20 mg) | `Q83` · tlag | 1.0 | min | 60 | s | h | review_gapfill (0.7) | Hutson_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Capsaicin
- population split: 'capsaicin (5 mg/kg)' subgroup of Kim_2018 (paper reports 12 populations: 2 h, 24 h, 8 h, brain, capsaicin (5 mg/kg), heart, kidney, liver, lung, pretreatment / capsaicin, pretreatment / control, testis)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Hutson_2022's review values (primary lacked it)

**Extraction notes:**
- companion parameter table 2 transcribed (18 record(s))
- table Kim_2018_table_4: missing_label
- table Kim_2018_table_4: ragged_grid
- transposed table Kim_2018_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (124 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Kim_2018_table_2:row3:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Kim_2018_table_2:row4:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Kim_2018_table_2:row2:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Kim_2018_table_2:row1:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kim_2018_table_2:row0:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Kim_2018_table_2:row5:col2'] |
| C5_dimension_Q83 | pass | [time] |  | ['Hutson_2022:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 5.24e+03 L/h | ['Kim_2018_table_2:row4:col2'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 2.5e+03 L | ['Kim_2018_table_2:row5:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_beta | reference | skipped |  |  | no simulated metric for this quantity (single reference sim) |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcapsaicin%5D%20Capsaicin_Kim2018_capsaicin_5_mg_kg&amp;body=Drug%3A%20capsaicin%0ARecord%3A%20Capsaicin_Kim2018_capsaicin_5_mg_kg%0APaper%3A%20Kim_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_capsaicin%2FCapsaicin_Kim2018_capsaicin_5_mg_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:37 UTC</sub>
