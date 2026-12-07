<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Emamectin benzoate&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/&quot;},{&quot;label&quot;:&quot;Sun_2023 \u00b7 administration_po_g_kg_bw_50&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EmamectinBenzoate_Pathak2026_reference&quot;,&quot;label&quot;:&quot;Pathak_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Pathak2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EmamectinBenzoate_Samuelsen2010_reference&quot;,&quot;label&quot;:&quot;Samuelsen_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Samuelsen2010_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EmamectinBenzoate_Sevatdal2005_reference&quot;,&quot;label&quot;:&quot;Sevatdal_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sevatdal2005_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EmamectinBenzoate_Sun2023_administration_iv_g_kg_bw_50&quot;,&quot;label&quot;:&quot;Sun_2023_administration_iv_g_kg_bw_50&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_iv_g_kg_bw_50.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_200&quot;,&quot;label&quot;:&quot;Sun_2023_administration_po_g_kg_bw_200&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_200.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50&quot;,&quot;label&quot;:&quot;Sun_2023_administration_po_g_kg_bw_50&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_500&quot;,&quot;label&quot;:&quot;Sun_2023_administration_po_g_kg_bw_500&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_500.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Emamectin benzoate — `EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Emamectin benzoate" model-id="EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50" status="extracted" stale="false" population="crucian carp" measured-compound="Emamectin benzoate" parameterization="mechanistic" topology="retention"></div>

## Citation
Sun R, Liu Y, Ai X, Du X, Zhang X. Effects of emamectin benzoate on pharmacokinetic profiles, bioavailability, and serum biochemical indices in crucian carp (Carassius carassius) following oral administration with multiple dosage levels. Frontiers in veterinary science 10:1127788 (2023).
  ·  DOI: [10.3389/fvets.2023.1127788](https://doi.org/10.3389/fvets.2023.1127788)

## Population and dosing

**Population:** crucian carp · condition experimental.

**Dosing:** 3.5, 14, 35 mg, oral, single.

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
<div class="pk-prov-rows" hidden data-keys="kel_emamectin_benzoate t1_2z_emamectin_benzoate tmax_emamectin_benzoate cmax_emamectin_benzoate auct_emamectin_benzoate mrt_emamectin_benzoate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| λz | kel | 0.019 | 1/h |
| T1/2z | t1/2z | 14.99 | h |
| Tmax | tmax | 8.0 | h |
| Cmax | Cmax | 9.96 | µg/L |
| AUC0–168 | AUCt | 382.01 | h·µg/L |
| MRTlast | MRT | 51.88 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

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
| λz | `Q47` · kel | 0.019 | 1/h | 5.278e-06 | 1/s | 1/h | exact (1) | Sun_2023_table_3:row0:col2 |
| T1/2z | `Q57` · t1/2z | 14.99 | h | 5.396e+04 | s | h | half_life_rule (0.95) | Sun_2023_table_3:row1:col2 |
| Tmax | `Q56` · tmax | 8.0 | h | 2.88e+04 | s | h | exact (1) | Sun_2023_table_3:row2:col2 |
| Cmax | `Q32` · Cmax | 9.96 | µg/L | 9.96e-06 | kg/m3 | µg/l | exact (1) | Sun_2023_table_3:row3:col2 |
| AUC0–168 | `Q19` · AUCt | 382.01 | h·µg/L | 1.375 | kg*s/m3 | (h·µg)/l | llm (0.6) | Sun_2023_table_3:row4:col2 |
| MRTlast | `Q53` · MRT | 51.88 | h | 1.868e+05 | s | h | exact (1) | Sun_2023_table_3:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / T1/2z (Q57)

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Emamectin benzoate
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- population split: 'administration po (µg/kg bw) 50' subgroup of Sun_2023 (paper reports 6 populations: administration iv (µg/kg bw) 50, administration po (µg/kg bw) 200, administration po (µg/kg bw) 50, administration po (µg/kg bw) 500, iv (μg/kg bw), po (μg/kg bw))
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 1 PubChem candidate(s) is 'Emamectin benzoate' (LLM) — left in mass units
- molar mass: none found for 'Emamectin benzoate' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Sun_2023_table_4: missing_label
- table Sun_2023_table_4: missing_unit_binding
- companion parameter table 4 transcribed (24 record(s))
- table Sun_2023_table_5: missing_label
- table Sun_2023_table_5: missing_unit_binding
- companion parameter table 5 transcribed (24 record(s))
- table Sun_2023_table_6: missing_label
- table Sun_2023_table_6: missing_unit_binding
- table Sun_2023_table_6: unparsed_numeric_cell
- companion parameter table 6 transcribed (23 record(s))
- LLM selected parameter table(s) 3, 4, 5, 6

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (10/10 fields) | none |

_All readers agree on the compared fields of this record._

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
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  | ['Sun_2023_table_3:row4:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Sun_2023_table_3:row3:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Sun_2023_table_3:row0:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['Sun_2023_table_3:row5:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Sun_2023_table_3:row2:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Sun_2023_table_3:row1:col2'] |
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
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_modelica.zip" download>EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_fmi.zip" download>EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_matlab.zip" download>EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_sbml.zip" download>EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_sbml.zip</a> <span class="pk-size">(3.3 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_cellml.zip" download>EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_cellml.zip</a> <span class="pk-size">(4.0 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 3.5e-06 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 5.396e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Sun R, Liu Y, Ai X, Du X, Zhang X. Effects of emamectin benzoate on pharmacokinetic profiles, bioavailability, and serum biochemical indices in crucian carp (Carassius carassius) following oral administration with multiple dosage levels. Frontiers in veterinary science 10:1127788 (2023). [doi:10.3389/fvets.2023.1127788](https://doi.org/10.3389/fvets.2023.1127788)

**This record:** Pharmacolibrary, model `EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50`. <https://pharmacolibrary.github.io/#/drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50>

```bibtex
@misc{pharmacolibrary_EmamectinBenzoateSun2023administrationpogkgbw50,
  title  = {{Pharmacolibrary model EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50},
  note   = {Parameters from doi:10.3389/fvets.2023.1127788},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_emamectin_benzoate/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50/EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_params.json` · controls `EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bemamectin_benzoate%5D%20EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50&amp;body=Drug%3A%20emamectin_benzoate%0ARecord%3A%20EmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50%0APaper%3A%20Sun_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_emamectin_benzoate%2FEmamectinBenzoate_Sun2023_administration_po_g_kg_bw_50%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 08:27 UTC</sub>
