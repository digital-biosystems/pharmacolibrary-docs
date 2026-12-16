<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Levomethadyl Acetate&quot;,&quot;href&quot;:&quot;drugs/toxin_levomethadyl_acetate/&quot;},{&quot;label&quot;:&quot;Ingabire_2024 \u00b7 no_laam_solution&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;LevomethadylAcetate_Ingabire2024_no_laam_solution&quot;,&quot;label&quot;:&quot;Ingabire_2024_no_laam_solution&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;LevomethadylAcetate_Ingabire2024_nor_laam_mps&quot;,&quot;label&quot;:&quot;Ingabire_2024_nor_laam_mps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_mps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Levomethadyl Acetate — `LevomethadylAcetate_Ingabire2024_no_laam_solution`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 3.7e-05, model 0.997); the model does not reproduce the paper's terminal half-life (paper 3.3, model 13.7) (+1 more).

<div class="pk-model-meta" hidden drug="Levomethadyl Acetate" model-id="LevomethadylAcetate_Ingabire2024_no_laam_solution" status="needs_review" stale="false" population="rabbits" measured-compound="Nor-Levo-α-acetylmethadol (nor-LAAM)" parameterization="mechanistic" topology="retention"></div>

## Citation
Ingabire D, Qin C, Meng T, Raynold AAM, Sudarjat H, Townsend EA et al. Nor-LAAM loaded PLGA microparticles for treating opioid use disorder. Journal of controlled release : official journal of the Controlled Release Society 373:93–104 (2024).
  ·  DOI: [10.1016/j.jconrel.2024.06.071](https://doi.org/10.1016/j.jconrel.2024.06.071)

## Population and dosing

**Population:** rabbits · condition healthy · n = 3.

**Dosing:** 7, 70, 350 mg, multiple, single.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_nor_levo_acetylmethadol auct_nor_levo_acetylmethadol cmax_nor_levo_acetylmethadol tmax_nor_levo_acetylmethadol t1_2z_nor_levo_acetylmethadol fab_nor_levo_acetylmethadol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUCinf (h×ng/mL) | AUC∞ | 343.8 | h×ng/mL |
| AUC0→t (h×ng/mL) | AUCt | 299.7 | h×ng/mL |
| Cmax or C0 (ng/mL) | Cmax | 37.0 | ng/mL |
| tmax (h) | tmax | 0.25 | h |
| t1/2 (h) | t1/2z | 13.7 | h |
| F (%) | Fab | 27.6 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 3.7e-05, model 0.997); the model does not reproduce the paper's terminal half-life (paper 3.3, model 13.7) (+1 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Fab), so that value has no SI equivalent. None of the extracted parameters is levomethadyl acetate's own; they describe Nor-Levo-α-acetylmethadol. Extracted — Nor-Levo-α-acetylmethadol: AUC∞ 344 h×ng/mL, AUCt 300 h×ng/mL, Cmax 37 ng/mL, tmax 0.25 h, t1/2z 13.7 h, Fab 27.6 %.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUCinf (h×ng/mL) | `Q17` · AUC∞ | 343.8 | h×ng/mL | 1.238 | m3/s | (h·ng)/ml | exact (1) | T2:row2:col2 |
| AUC0→t (h×ng/mL) | `Q19` · AUCt | 299.7 | h×ng/mL | 1.079 | m3/s | (h·ng)/ml | exact (1) | T2:row3:col2 |
| Cmax or C0 (ng/mL) | `Q32` · Cmax | 37.0 | ng/mL | 3.7e-05 | kg/m3 | ng/ml | llm_confirmed (0.6) | T2:row4:col2 |
| tmax (h) | `Q56` · tmax | 0.25 | h | 900 | s | h | exact (1) | T2:row5:col2 |
| t1/2 (h) | `Q57` · t1/2z | 13.7 | h | 4.932e+04 | s | h | half_life_rule (0.95) | T2:row6:col2 |
| F (%) | `Q40` · Fab | 27.6 | % |  |  |  | exact (1) | T2:row9:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (h) (Q57)

**Interpretation flags:**
- dropped unlinked row (NIL): 'Route of administration' — extend the ontology if this is a real PK parameter (source ['T2:row1:col2'])
- unit_dimension_unknown: 'h×ng/mL' (AUC∞)
- unit_dimension_unknown: 'h×ng/mL' (AUCt)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nor-Levo-α-acetylmethadol (nor-LAAM)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'no-laam solution' subgroup of Ingabire_2024 (paper reports 3 populations: no-laam solution, nor-laam solution, nor-laam-mps)
- molar mass: no plausible PubChem entry for 'Nor-Levo-α-acetylmethadol (nor-LAAM)' ('Nor-Levo-α-acetylmethadol') — left in mass units
- molar mass: none found for 'Nor-Levo-α-acetylmethadol (nor-LAAM)' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['T2:row4:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['T2:row5:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['T2:row6:col2'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Nor-Levo-α-acetylmethadol (nor-LAAM)) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 3.7e-05 | 0.9968 | 2.694e+04 | reported 37.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 6.45e-05 | 0.9968 | 1.545e+04 | reported 64.5 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 0.25 | 0.9968 |  | unresolved concentration unit (exp 'h', sim 'kg/m3') |
| T1_cmax | reference | skipped | 8 | 0.9968 |  | unresolved concentration unit (exp 'h', sim 'kg/m3') |
| T1_t_half_beta | reference | fail | 3.3 | 13.7 | 4.152 | reported 3.3 hours→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_modelica.zip" download>LevomethadylAcetate_Ingabire2024_no_laam_solution_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_fmi.zip" download>LevomethadylAcetate_Ingabire2024_no_laam_solution_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_matlab.zip" download>LevomethadylAcetate_Ingabire2024_no_laam_solution_matlab.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_sbml.zip" download>LevomethadylAcetate_Ingabire2024_no_laam_solution_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_cellml.zip" download>LevomethadylAcetate_Ingabire2024_no_laam_solution_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-06 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 4.932e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ingabire D, Qin C, Meng T, Raynold AAM, Sudarjat H, Townsend EA et al. Nor-LAAM loaded PLGA microparticles for treating opioid use disorder. Journal of controlled release : official journal of the Controlled Release Society 373:93–104 (2024). [doi:10.1016/j.jconrel.2024.06.071](https://doi.org/10.1016/j.jconrel.2024.06.071)

**This record:** Pharmacolibrary, model `LevomethadylAcetate_Ingabire2024_no_laam_solution`. <https://pharmacolibrary.github.io/#/drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution>

```bibtex
@misc{pharmacolibrary_LevomethadylAcetateIngabire2024nolaamsolution,
  title  = {{Pharmacolibrary model LevomethadylAcetate_Ingabire2024_no_laam_solution}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution},
  note   = {Parameters from doi:10.1016/j.jconrel.2024.06.071},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution/LevomethadylAcetate_Ingabire2024_no_laam_solution_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `LevomethadylAcetate_Ingabire2024_no_laam_solution_params.json` · controls `LevomethadylAcetate_Ingabire2024_no_laam_solution_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevomethadyl_acetate%5D%20LevomethadylAcetate_Ingabire2024_no_laam_solution&amp;body=Drug%3A%20levomethadyl_acetate%0ARecord%3A%20LevomethadylAcetate_Ingabire2024_no_laam_solution%0APaper%3A%20Ingabire_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_levomethadyl_acetate%2FLevomethadylAcetate_Ingabire2024_no_laam_solution%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 08:13 UTC</sub>
