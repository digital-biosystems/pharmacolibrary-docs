<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Biochanin A&quot;,&quot;href&quot;:&quot;drugs/toxin_biochanin_a/&quot;},{&quot;label&quot;:&quot;Wu_2017 \u00b7 formulations_bca_fs&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BiochaninA_He2023_bca_cse&quot;,&quot;label&quot;:&quot;He_2023_bca_cse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_biochanin_a/BiochaninA_He2023_bca_cse.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BiochaninA_He2023_bca_inclusion_complex&quot;,&quot;label&quot;:&quot;He_2023_bca_inclusion_complex&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_biochanin_a/BiochaninA_He2023_bca_inclusion_complex.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BiochaninA_Wu2017_formulations_bca&quot;,&quot;label&quot;:&quot;Wu_2017_formulations_bca&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BiochaninA_Wu2017_formulations_bca_fs&quot;,&quot;label&quot;:&quot;Wu_2017_formulations_bca_fs&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Biochanin A — `BiochaninA_Wu2017_formulations_bca_fs`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.000171, model 0.99); the model does not reproduce the paper's time of the peak (tmax) (paper 0.458, model 0.0481).

<div class="pk-model-meta" hidden drug="Biochanin A" model-id="BiochaninA_Wu2017_formulations_bca_fs" status="needs_review" stale="false" population="rats" measured-compound="Biochanin A" parameterization="mechanistic" topology="retention"></div>

## Citation
Wu X, Ge W, Shao T, Wu W, Hou J, Cui L et al. Enhancing the oral bioavailability of biochanin A by encapsulation in mixed micelles containing Pluronic F127 and Plasdone S630. International journal of nanomedicine 12:1475–1483 (2017).
  ·  DOI: [10.2147/IJN.S125041](https://doi.org/10.2147/IJN.S125041)

## Population and dosing

**Population:** rats · n = 6.

**Dosing:** 3500 mg, oral, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_biochanin_a mrt_biochanin_a t1_2z_biochanin_a cmax_biochanin_a tmax_biochanin_a"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0–t (mg/L×h) | AUCt | 1.133 | mg/L×h |
| MRT (h) | MRT | 3.688 | h |
| t1/2 (h) | t1/2z | 1.078 | h |
| Cmax (mg/L) | Cmax | 0.785 | mg/L |
| Tmax (h) | tmax | 0.458 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.000171, model 0.99); the model does not reproduce the paper's time of the peak (tmax) (paper 0.458, model 0.0481).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Extracted — biochanin a: AUCt 1.13 mg/L×h, MRT 3.69 h, t1/2z 1.08 h, Cmax 0.785 mg/L, tmax 0.458 h.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0–t (mg/L×h) | `Q19` · AUCt | 1.133 | mg/L×h | 4.079 | m3/s | mg/(h·l) | exact (1) | t2-ijn-12-1475:row2:col2 |
| MRT (h) | `Q53` · MRT | 3.688 | h | 1.328e+04 | s | h | exact (1) | t2-ijn-12-1475:row3:col2 |
| t1/2 (h) | `Q57` · t1/2z | 1.078 | h | 3881 | s | h | half_life_rule (0.95) | t2-ijn-12-1475:row4:col2 |
| Cmax (mg/L) | `Q32` · Cmax | 0.785 | mg/L | 0.000785 | kg/m3 | mg/l | exact (1) | t2-ijn-12-1475:row5:col2 |
| Tmax (h) | `Q56` · tmax | 0.458 | h | 1649 | s | h | exact (1) | t2-ijn-12-1475:row6:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (h) (Q57)

**Interpretation flags:**
- unit_dimension_unknown: 'mg/L×h' (AUCt)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Biochanin A
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'formulations / bca-fs' subgroup of Wu_2017 (paper reports 2 populations: formulations / bca, formulations / bca-fs)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['t2-ijn-12-1475:row5:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['t2-ijn-12-1475:row3:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['t2-ijn-12-1475:row6:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['t2-ijn-12-1475:row4:col2'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Biochanin A) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.000171 | 0.99 | 5789 | reported 0.171 mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000785 | 0.99 | 1261 | reported 0.785 mg/L→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | pass | 0.987 | 1.079 | 1.093 | reported 0.987 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 1.078 | 1.079 | 1.001 | reported 1.078 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.458 | 0.0481 | 0.105 | reported 0.458 h→SI vs simulated h |
| T1_tmax | reference | fail | 2.4 | 0.0481 | 0.02 | reported 2.4 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_modelica.zip" download>BiochaninA_Wu2017_formulations_bca_fs_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_fmi.zip" download>BiochaninA_Wu2017_formulations_bca_fs_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_matlab.zip" download>BiochaninA_Wu2017_formulations_bca_fs_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_sbml.zip" download>BiochaninA_Wu2017_formulations_bca_fs_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_cellml.zip" download>BiochaninA_Wu2017_formulations_bca_fs_cellml.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.2843 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0035 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 3881 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Wu X, Ge W, Shao T, Wu W, Hou J, Cui L et al. Enhancing the oral bioavailability of biochanin A by encapsulation in mixed micelles containing Pluronic F127 and Plasdone S630. International journal of nanomedicine 12:1475–1483 (2017). [doi:10.2147/IJN.S125041](https://doi.org/10.2147/IJN.S125041)

**This record:** Pharmacolibrary, model `BiochaninA_Wu2017_formulations_bca_fs`. <https://pharmacolibrary.github.io/#/drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs>

```bibtex
@misc{pharmacolibrary_BiochaninAWu2017formulationsbcafs,
  title  = {{Pharmacolibrary model BiochaninA_Wu2017_formulations_bca_fs}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs},
  note   = {Parameters from doi:10.2147/IJN.S125041},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_biochanin_a/BiochaninA_Wu2017_formulations_bca_fs/BiochaninA_Wu2017_formulations_bca_fs_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `BiochaninA_Wu2017_formulations_bca_fs_params.json` · controls `BiochaninA_Wu2017_formulations_bca_fs_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbiochanin_a%5D%20BiochaninA_Wu2017_formulations_bca_fs&amp;body=Drug%3A%20biochanin_a%0ARecord%3A%20BiochaninA_Wu2017_formulations_bca_fs%0APaper%3A%20Wu_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_biochanin_a%2FBiochaninA_Wu2017_formulations_bca_fs%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 17:12 UTC</sub>
