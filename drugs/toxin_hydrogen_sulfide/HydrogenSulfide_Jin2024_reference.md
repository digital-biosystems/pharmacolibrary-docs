<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Bacterial toxins&quot;,&quot;href&quot;:&quot;toxins/BACT.md&quot;},{&quot;label&quot;:&quot;Hydrogen sulfide&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_sulfide/&quot;},{&quot;label&quot;:&quot;Jin_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;HydrogenSulfide_Jin2024_reference&quot;,&quot;label&quot;:&quot;Jin_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Hydrogen sulfide — `HydrogenSulfide_Jin2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">mouse</span>

> The model does not reproduce the paper's terminal half-life (paper 1.03, model 1.03); t6_deviations (+1 more).

<div class="pk-model-meta" hidden drug="Hydrogen sulfide" model-id="HydrogenSulfide_Jin2024_reference" status="needs_review" stale="false" population="mice dosed orally with JZ-HND" measured-compound="hydrogen sulfide (H2S) / hydronidone (HND)" parameterization="mechanistic" topology="retention"></div>

## Citation
Jin H, Ma J, Xu B, Xu S, Hu T, Jin X et al. Thio-ProTide strategy: A novel H2S donor-drug conjugate (DDC) alleviates hepatic injury via innate lysosomal targeting. Acta pharmaceutica Sinica. B 14(12):5341–5356 (2024).
  ·  DOI: [10.1016/j.apsb.2024.10.017](https://doi.org/10.1016/j.apsb.2024.10.017)

## Population and dosing

**Population:** mice dosed orally with JZ-HND · condition healthy (CCl4-induced liver injury model) · age group adult · n = 3 (kinetic subgroups); 6 in efficacy study.

**Dosed compound ≠ measured compound:** dosed JZ-HND (H2S donor–drug conjugate), measured hydrogen sulfide (H2S) / hydronidone (HND).

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 0.90).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_hydrogen_sulfide_h2s_hydronidone_hnd t1_2z_hydrogen_sulfide_h2s_hydronidone_hnd"></div>

| label | parameter | value | unit |
|---|---|---|---|
| H2S release from JZ-6: k | kel | 0.0113 | min−1 |
| H2S release from JZ-6: t1/2 | t1/2z | 61.6 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 1.03, model 1.03); t6_deviations (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. None of the extracted parameters is hydrogen sulfide's own; they describe hydrogen sulfide (H2S) / hydronidone (HND). Extracted — hydrogen sulfide (H2S) / hydronidone (HND): kel 0.0113 min−1, t1/2z 61.6 min.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has JZ-HND (H2S donor–drug conjugate), the second reading JZ-HND; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| H2S release from JZ-6: k | `Q47` · kel | 0.0113 | min−1 | 0.0001883 | 1/s | 1/h | toxin_unit_relink (0.85) | Jin_2024:results_prose |
| H2S release from JZ-6: t1/2 | `Q57` · t1/2z | 61.6 | min | 3696 | s | h | boundary (0.8) | Jin_2024:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / H2S release from JZ-6: t1/2 (Q57)

**Interpretation flags:**
- salvaged Q47 ('H2S release from JZ-6: k'=0.0113) from results prose — parameter table was unreadable
- salvaged Q57 ('H2S release from JZ-6: t1/2'=61.6) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=hydrogen sulfide (H2S) / hydronidone (HND)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 4 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'JZ-HND' — its concentrations stay mass-only
- molar mass: none found for 'hydrogen sulfide (H2S)' — its concentrations stay mass-only
- molar mass: none found for 'compound 3' — its concentrations stay mass-only
- molar mass: none found for 'hydrogen sulfide (H2S) / hydronidone (HND)' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1
- table Jin_2024_table_1: unbound_uncertainty

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[h2s release from jz-6: k]` | 0.0113 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[h2s release from jz-6: t1/2]` | 61.6 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[k]` |  | 0.0113 | only_one_extracted |
| `gpt-oss:120b` | `parameters[t1/2]` |  | 61.6 | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | JZ-HND (H2S donor–drug conjugate) | JZ-HND | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | hydrogen sulfide (H2S) / hydronidone (HND) | H2S | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | pass | 2 |
| C0b_disposition_core | pass |  |
| C0c_disposition_complete | pass |  |
| C8_topology | pass |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=hydrogen sulfide (H2S) / hydronidone (HND)) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.25 (2 of 8 compared fields agree, 4 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.25 | cross-check contradicted by a second reader: verdict disputed; agreement 0.25 (2 of 8 compared fields agree, 4 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_terminal | reference | pass | 1.027 | 1.027 | 1.001 | reported 61.6 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.6483 | 1.027 | 1.585 | reported 38.9 min→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 0.87 | 1.027 | 1.181 | reported 52.2 min→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 1.045 | 1.027 | 0.9831 | reported 62.7 min→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 1.027 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | fail | 0.6483 | 1.027 | 1.585 | reported 38.9 min→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 1.052 | 1.027 | 0.9768 | reported 63.1 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.6383 | 1.027 | 1.609 | reported 38.3 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.6367 | 1.027 | 1.614 | reported 38.2 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 2.212 | 1.027 | 0.4645 | reported 132.7 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.848 | 1.027 | 0.5558 | reported 110.9 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 2.2 | 1.027 | 0.467 | reported 2.2 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 2.3 | 1.027 | 0.4467 | reported 2.3 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_modelica.zip" download>HydrogenSulfide_Jin2024_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_fmi.zip" download>HydrogenSulfide_Jin2024_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_matlab.zip" download>HydrogenSulfide_Jin2024_reference_matlab.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_sbml.zip" download>HydrogenSulfide_Jin2024_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_cellml.zip" download>HydrogenSulfide_Jin2024_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 3696 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Jin H, Ma J, Xu B, Xu S, Hu T, Jin X et al. Thio-ProTide strategy: A novel H2S donor-drug conjugate (DDC) alleviates hepatic injury via innate lysosomal targeting. Acta pharmaceutica Sinica. B 14(12):5341–5356 (2024). [doi:10.1016/j.apsb.2024.10.017](https://doi.org/10.1016/j.apsb.2024.10.017)

**This record:** Pharmacolibrary, model `HydrogenSulfide_Jin2024_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference>

```bibtex
@misc{pharmacolibrary_HydrogenSulfideJin2024reference,
  title  = {{Pharmacolibrary model HydrogenSulfide_Jin2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference},
  note   = {Parameters from doi:10.1016/j.apsb.2024.10.017},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_hydrogen_sulfide/HydrogenSulfide_Jin2024_reference/HydrogenSulfide_Jin2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `HydrogenSulfide_Jin2024_reference_params.json` · controls `HydrogenSulfide_Jin2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydrogen_sulfide%5D%20HydrogenSulfide_Jin2024_reference&amp;body=Drug%3A%20hydrogen_sulfide%0ARecord%3A%20HydrogenSulfide_Jin2024_reference%0APaper%3A%20Jin_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hydrogen_sulfide%2FHydrogenSulfide_Jin2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-11 06:11 UTC</sub>
