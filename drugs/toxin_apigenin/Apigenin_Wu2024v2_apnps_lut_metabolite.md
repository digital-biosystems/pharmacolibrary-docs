<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Apigenin&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/&quot;},{&quot;label&quot;:&quot;Wu_2024_2 \u00b7 apnps_lut_metabolite&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Apigenin_Dai2026_reference&quot;,&quot;label&quot;:&quot;Dai_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Dai2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Apigenin_Wu2024v2_apnps_lut_metabolite&quot;,&quot;label&quot;:&quot;Wu_2024_2_apnps_lut_metabolite&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Apigenin_Wu2024v2_lutps&quot;,&quot;label&quot;:&quot;Wu_2024_2_lutps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Wu2024v2_lutps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Apigenin — `Apigenin_Wu2024v2_apnps_lut_metabolite`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model does not reproduce the paper's terminal half-life; the model does not reproduce the paper's time of the peak (tmax) (paper 0.25, model 0.0481).

<div class="pk-model-meta" hidden drug="Apigenin" model-id="Apigenin_Wu2024v2_apnps_lut_metabolite" status="needs_review" stale="false" population="rats" measured-compound="Apigenin" parameterization="mechanistic" topology="retention"></div>

## Citation
Wu S, Wang ST, Chen GY, Hsu C, Chen YH, Tsai HY et al. Monophosphate Derivatives of Luteolin and Apigenin as Efficient Precursors with Improved Oral Bioavailability in Rats. Antioxidants (Basel, Switzerland) 13(12) (2024).
  ·  DOI: [10.3390/antiox13121530](https://doi.org/10.3390/antiox13121530)

## Population and dosing

**Population:** rats.

**Dosed compound ≠ measured compound:** dosed Apigenin, apigenin 7-O-glucoside, and apigenin phosphate derivatives, measured Apigenin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_apigenin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Lut7P T1/2 | t1/2z | 17.2 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life; the model does not reproduce the paper's time of the peak (tmax) (paper 0.25, model 0.0481).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Extracted — apigenin: t1/2z 17.2 min.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Lut7P T1/2 | `Q57` · t1/2z | 17.2 | min | 1032 | s | h | boundary (0.8) | Wu_2024_2:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / Lut7P T1/2 (Q57)

**Interpretation flags:**
- table representations disagree for 'aglyconic form'; source reconciliation required
- table representations disagree for 'conjugates'; source reconciliation required
- table representations disagree for 'overall'; source reconciliation required
- dropped unlinked row (NIL): 'aglyconic form' — extend the ontology if this is a real PK parameter (source ['antioxidants-13-01530-t003:row2:col7'])
- dropped unlinked row (NIL): 'conjugates' — extend the ontology if this is a real PK parameter (source ['antioxidants-13-01530-t003:row5:col7'])
- dropped unlinked row (NIL): 'overall' — extend the ontology if this is a real PK parameter (source ['antioxidants-13-01530-t003:row8:col7'])
- salvaged Q57 ('Lut7P T1/2'=17.2) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Apigenin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 5 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'apnps / lut (metabolite)' subgroup of Wu_2024_2 (paper reports 8 populations: apn, apn / lut (metabolite), apn7g / apn, apn7g / lut (metabolite), apnps / apn, apnps / lut (metabolite), lut7g, lutps)
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 0 linked by role; re-tagged parent→Luteolin ×9, parent→Luteolin conjugates ×9
- molar mass: no plausible PubChem entry for 'Apigenin conjugates' ('Apigenin conjugates') — left in mass units
- molar mass: no plausible PubChem entry for 'Luteolin conjugates' ('Luteolin conjugates') — left in mass units
- molar mass: none found for 'Apigenin conjugates' — its concentrations stay mass-only
- molar mass: none found for 'Luteolin conjugates' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table antioxidants-13-01530-t003: ragged_grid
- table antioxidants-13-01530-t003: representations disagree; selected evidence retained, not merged
- table Wu_2024_2_table_2: ragged_grid
- companion parameter table 2 transcribed (27 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | pass | 1 |
| C0b_disposition_core | pass |  |
| C0c_disposition_complete | pass |  |
| C8_topology | pass |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Apigenin) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped | 21.5 | 0.963 |  | unresolved concentration unit (exp 'fold higher', sim 'kg/m3') |
| T1_cmax | reference | skipped | 4 | 0.963 |  | unresolved concentration unit (exp 'fold higher', sim 'kg/m3') |
| T1_cmax | reference | skipped | 60 | 0.963 |  | unresolved concentration unit (exp 'min', sim 'kg/m3') |
| T1_cmax | reference | skipped | 49.1 | 0.963 |  | unresolved concentration unit (exp 'fold higher', sim 'kg/m3') |
| T1_cmax | reference | skipped | 6.4 | 0.963 |  | unresolved concentration unit (exp 'fold higher', sim 'kg/m3') |
| T1_t_half_terminal | reference | skipped |  | 0.287 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 0.2867 | 0.287 | 1.001 | reported 17.2 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.6933 | 0.287 | 0.4139 | reported 41.6 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.4633 | 0.287 | 0.6194 | reported 27.8 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.73 | 0.287 | 0.3931 | reported 43.8 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.068 | 0.287 | 0.2686 | reported 64.1 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.665 | 0.287 | 0.1724 | reported 99.9 min→SI vs simulated h |
| T1_tmax | reference | fail | 0.25 | 0.0481 | 0.1924 | reported 0.25 h→SI vs simulated h |
| T1_tmax | reference | fail | 1 | 0.0481 | 0.0481 | reported 1.0 h→SI vs simulated h |
| T1_tmax | reference | fail | 1 | 0.0481 | 0.0481 | reported 1.0 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.25 | 0.0481 | 0.1924 | reported 0.25 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.5 | 0.0481 | 0.0962 | reported 0.5 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_modelica.zip" download>Apigenin_Wu2024v2_apnps_lut_metabolite_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_fmi.zip" download>Apigenin_Wu2024v2_apnps_lut_metabolite_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_matlab.zip" download>Apigenin_Wu2024v2_apnps_lut_metabolite_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_sbml.zip" download>Apigenin_Wu2024v2_apnps_lut_metabolite_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_cellml.zip" download>Apigenin_Wu2024v2_apnps_lut_metabolite_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.2702 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1032 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Wu S, Wang ST, Chen GY, Hsu C, Chen YH, Tsai HY et al. Monophosphate Derivatives of Luteolin and Apigenin as Efficient Precursors with Improved Oral Bioavailability in Rats. Antioxidants (Basel, Switzerland) 13(12) (2024). [doi:10.3390/antiox13121530](https://doi.org/10.3390/antiox13121530)

**This record:** Pharmacolibrary, model `Apigenin_Wu2024v2_apnps_lut_metabolite`. <https://pharmacolibrary.github.io/#/drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite>

```bibtex
@misc{pharmacolibrary_ApigeninWu2024v2apnpslutmetabolite,
  title  = {{Pharmacolibrary model Apigenin_Wu2024v2_apnps_lut_metabolite}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite},
  note   = {Parameters from doi:10.3390/antiox13121530},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite/Apigenin_Wu2024v2_apnps_lut_metabolite_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Apigenin_Wu2024v2_apnps_lut_metabolite_params.json` · controls `Apigenin_Wu2024v2_apnps_lut_metabolite_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bapigenin%5D%20Apigenin_Wu2024v2_apnps_lut_metabolite&amp;body=Drug%3A%20apigenin%0ARecord%3A%20Apigenin_Wu2024v2_apnps_lut_metabolite%0APaper%3A%20Wu_2024_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_apigenin%2FApigenin_Wu2024v2_apnps_lut_metabolite%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 13:14 UTC</sub>
