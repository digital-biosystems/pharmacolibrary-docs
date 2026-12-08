<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Rosuvastatin&quot;,&quot;href&quot;:&quot;drugs/toxin_rosuvastatin/&quot;},{&quot;label&quot;:&quot;Piscitelli_2024 \u00b7 rosuvastatin_encorafenib_single_dose&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_at_stea&quot;,&quot;label&quot;:&quot;Piscitelli_2024_rosuvastatin_encorafenib_at_steady_state&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_at_stea.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single&quot;,&quot;label&quot;:&quot;Piscitelli_2024_rosuvastatin_encorafenib_single_dose&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Rosuvastatin_Silveira2021_reference&quot;,&quot;label&quot;:&quot;Silveira_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_rosuvastatin/Rosuvastatin_Silveira2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Rosuvastatin — `Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The record was held back because rosuvastatin's absorption rate constant is recorded as 2.09 h⁻¹, which is the midpoint of a range rather than a precise fitted estimate.

<div class="pk-model-meta" hidden drug="Rosuvastatin" model-id="Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single" status="needs_review" stale="false" population="evaluable PK population (N=12)" measured-compound="Rosuvastatin" parameterization="mechanistic" topology="retention"></div>

## Citation
Piscitelli J, Reddy MB, Wollenberg L, Del Frari L, Gong J, Wood L et al. Clinical Evaluation of the Effect of Encorafenib on Bupropion, Rosuvastatin, and Coproporphyrin I and Considerations for Statin Coadministration. Clinical pharmacokinetics 63(4):483-496 (2024).
  ·  DOI: [10.1007/s40262-024-01352-9](https://doi.org/10.1007/s40262-024-01352-9)

## Population and dosing

**Population:** evaluable PK population (N=12) · condition healthy · n = 12.

**Dosing:** 450 mg, oral, multiple, every 24 h.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_rosuvastatin cl_rosuvastatin v_rosuvastatin kabs_rosuvastatin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| half-life | t1/2z | 2.5 | h |
| RIF CL (L/h) Population | CL | 3.97 | L/h |
| RIF V (L) Population | V | 24.7 | L |
| RIF ka (h−1) Population | kabs | 2.09 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was held back because rosuvastatin's absorption rate constant is recorded as 2.09 h⁻¹, which is the midpoint of a range rather than a precise fitted estimate.**

The paper reported the absorption rate constant for rosuvastatin as a range, and the model builder substituted the midpoint value of 2.09 h⁻¹ for this parameter. Using an averaged value from a summary interval instead of a specific parameter estimate reduces the precision of the pharmacokinetic model. The record remains under review because this substitution does not reflect the full uncertainty or the specific fitted value from the original analysis. Extracted — rosuvastatin: t1/2z 2.5 h, CL 3.97 L/h, V 24.7 L, kabs 2.09 h−1.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| half-life | `Q57` · t1/2z | 2.5 | h | 9000 | s | h | half_life_rule (0.95) | Piscitelli_2024:prose |
| RIF CL (L/h) Population | `Q22` · CL | 3.97 | L/h | 1.103e-06 | m3/s | L/h | review_gapfill (0.7) | Barnett_2018:review |
| RIF V (L) Population | `Q61` · V | 24.7 | L | 0.0247 | m3 | L | review_gapfill (0.7) | Barnett_2018:review |
| RIF ka (h−1) Population | `Q49` · kabs | 2.09 | h−1 | 0.0005806 | 1/s | 1/h | review_gapfill (0.7) | Barnett_2018:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / half-life (Q57)

**Interpretation flags:**
- table representations disagree for 'GM (CV%)'; source reconciliation required
- table representations disagree for 'Median (range)'; source reconciliation required
- dropped unlinked row (NIL): 'GM (CV%)' — extend the ontology if this is a real PK parameter (source ['Tab2:row4:col2', 'Tab2:row8:col2', 'Tab2:row15:col2'])
- dropped unlinked row (NIL): 'Median (range)' — extend the ontology if this is a real PK parameter (source ['Tab2:row5:col2', 'Tab2:row9:col2', 'Tab2:row12:col2', 'Tab2:row16:col2'])
- salvaged Q57 ('half-life'=2.5) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Rosuvastatin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- toxin: half-life printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- population split: 'rosuvastatin / encorafenib single dose (n = 10)' subgroup of Piscitelli_2024 (paper reports 2 populations: rosuvastatin / encorafenib at steady state (n = 10), rosuvastatin / encorafenib single dose (n = 10))
- row roles (LLM): model_class=noncompartmental; 2/2 row label(s) assigned, 0 linked by role; re-tagged Rosuvastatin→Coproporphyrin I ×21, Encorafenib→Coproporphyrin I ×62
- gap-filled Q22 (CL) from Barnett_2018's review values (primary lacked it)
- gap-filled Q61 (V) from Barnett_2018's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Barnett_2018's review values (primary lacked it)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (a value printed only as a range — the record carries its midpoint)

**Extraction notes:**
- table Tab2: representations disagree; selected evidence retained, not merged
- table Piscitelli_2024_table_S1: ragged_grid
- companion parameter table S1 transcribed (22 record(s))
- LLM selected parameter table(s) S1
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model
- toxin: the located table(s) gave no kinetic value — 10 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Barnett_2018:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Barnett_2018:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Barnett_2018:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 3.97 | ['Barnett_2018:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 3.97 L/h | ['Barnett_2018:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 24.7 L | ['Barnett_2018:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_modelica.zip" download>Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_fmi.zip" download>Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_matlab.zip" download>Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −2.71 %, AUC −2.23 %</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_sbml.zip" download>Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −2.49 %, AUC −2.23 %</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_cellml.zip" download>Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4815 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00045 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 9000 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Piscitelli J, Reddy MB, Wollenberg L, Del Frari L, Gong J, Wood L et al. Clinical Evaluation of the Effect of Encorafenib on Bupropion, Rosuvastatin, and Coproporphyrin I and Considerations for Statin Coadministration. Clinical pharmacokinetics 63(4):483-496 (2024). [doi:10.1007/s40262-024-01352-9](https://doi.org/10.1007/s40262-024-01352-9)

**This record:** Pharmacolibrary, model `Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single`. <https://pharmacolibrary.github.io/#/drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single>

```bibtex
@misc{pharmacolibrary_RosuvastatinPiscitelli2024rosuvastatinencorafenibsingle,
  title  = {{Pharmacolibrary model Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single},
  note   = {Parameters from doi:10.1007/s40262-024-01352-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

<dbs-fmusim paramsurl="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_rosuvastatin/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single/Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_params.json` · controls `Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brosuvastatin%5D%20Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single&amp;body=Drug%3A%20rosuvastatin%0ARecord%3A%20Rosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single%0APaper%3A%20Piscitelli_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_rosuvastatin%2FRosuvastatin_Piscitelli2024_rosuvastatin_encorafenib_single%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 17:40 UTC</sub>
