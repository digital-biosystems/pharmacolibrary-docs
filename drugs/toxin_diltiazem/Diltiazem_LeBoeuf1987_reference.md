<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Diltiazem&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/&quot;},{&quot;label&quot;:&quot;LeBoeuf_1987 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Diltiazem_Deb2021_reference&quot;,&quot;label&quot;:&quot;Deb_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/Diltiazem_Deb2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Diltiazem_Ferner1989_reference&quot;,&quot;label&quot;:&quot;Ferner_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/Diltiazem_Ferner1989_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Diltiazem_GrechBlanger1988_reference&quot;,&quot;label&quot;:&quot;Grech-B\u00e9langer_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/Diltiazem_GrechBlanger1988_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Diltiazem_Guan2018_reference&quot;,&quot;label&quot;:&quot;Guan_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/Diltiazem_Guan2018_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Diltiazem_Hikal1992_reference&quot;,&quot;label&quot;:&quot;Hikal_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/Diltiazem_Hikal1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Diltiazem_LeBoeuf1987_reference&quot;,&quot;label&quot;:&quot;LeBoeuf_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Diltiazem — `Diltiazem_LeBoeuf1987_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Deacetyldiltiazem's clearance, volume, and absorption rate were borrowed from other studies to fill gaps in the abstract-only diltiazem record, rendering the disposition incomplete.

<div class="pk-model-meta" hidden drug="Diltiazem" model-id="Diltiazem_LeBoeuf1987_reference" status="needs_review" stale="false" population="rat liver microsomes" measured-compound="Deacetyldiltiazem" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
LeBoeuf E, Grech-Bélanger O. Deacetylation of diltiazem by rat liver. Drug metabolism and disposition: the biological fate of chemicals 15(1):122–126 (1987).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** rat liver microsomes · condition in vitro metabolism characterization.

**Dosed compound ≠ measured compound:** dosed Diltiazem, measured Deacetyldiltiazem.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference.svg" alt="Diltiazem_LeBoeuf1987_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_deacetyldiltiazem vmax_deacetyldiltiazem cl_deacetyldiltiazem v_deacetyldiltiazem kabs_deacetyldiltiazem"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Apparent Km | Km | 0.17 | mg/L |
| Vmax | Vmax | 0.013 | mg/h |
| CLsys | CL | 53.363 | L/h |
| Vd | V | 80.0 | L |
| Ka | kabs | 4.48 | h -1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Deacetyldiltiazem's clearance, volume, and absorption rate were borrowed from other studies to fill gaps in the abstract-only diltiazem record, rendering the disposition incomplete.**

The record relied on an abstract alone, causing reported summary statistics to stand in for fitted parameters. Key pharmacokinetic parameters for the metabolite Deacetyldiltiazem, specifically its clearance of 53.363 L/h, volume of 80.0 L, and absorption rate of 4.48 per hour, were sourced from separate papers rather than the current study. This external substitution failed to provide a self-contained disposition core for the model. Extracted — diltiazem: Km 0.17 mg/L, Vmax 0.013 mg/h; Deacetyldiltiazem: CL 53.4 L/h, V 80 L, kabs 4.48 h -1.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Apparent Km | `Q1` · Km | 0.17 | mg/L |  |  | mg/L | llm_confirmed (0.6) | LeBoeuf_1987:abstract |
| Vmax | `Q66` · Vmax | 0.013 | mg/h |  |  | mg/h | special_case (0.95) | LeBoeuf_1987:abstract |
| CLsys | `Q22` · CL | 53.363 | L/h | 1.482e-05 | m3/s | L/h | review_gapfill (0.7) | Deb_2021:review |
| Vd | `Q61` · V | 80.0 | L | 0.08 | m3 | L | review_gapfill (0.7) | Shaikh_2024:review |
| Ka | `Q49` · kabs | 4.48 | h -1 | 0.001244 | 1/s | 1/h | review_gapfill (0.7) | Huang_2020:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- unit_dimension_unknown: 'X 10(-3) M' (Km)
- unit_dimension_unknown: 'mumol/mg of protein/min' (Vmax)
- implicit units: 'Apparent Km' → mg/L (from the popPK convention: 'Michaelis-Menten parameter Km represents substrate concentration. In population PK modeling, concentration parameters ar')
- implicit units: 'Vmax' → mg/h (from the popPK convention: 'Michaelis-Menten parameter Vmax represents the maximum rate of metabolism (mass per time). It is typically paired with K')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Deacetyldiltiazem
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 2/2 row label(s) assigned, 0 linked by role; re-tagged Deacetyldiltiazem→parent ×2
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q22 (CL) from Deb_2021's review values (primary lacked it)
- gap-filled Q61 (V) from Shaikh_2024's review values (primary lacked it)
- skipped review gap-fill of V2: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Huang_2020's review values (primary lacked it)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (disposition incomplete — clearance/elimination from this paper; review-gap-filled from other paper(s): Deb_2021, Huang_2020, Shaikh_2024 — borrowed values do not complete its disposition core; nonlinear topology)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in LeBoeuf_1987_metadata.yaml (2 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['LeBoeuf_1987:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Deb_2021:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Huang_2020:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Shaikh_2024:review'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['LeBoeuf_1987:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 53.36 | ['Deb_2021:review'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 53.4 L/h | ['Deb_2021:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 80 L | ['Shaikh_2024:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_modelica.zip" download>Diltiazem_LeBoeuf1987_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_fmi.zip" download>Diltiazem_LeBoeuf1987_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_matlab.zip" download>Diltiazem_LeBoeuf1987_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_matlab_simbio.zip" download>Diltiazem_LeBoeuf1987_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_sbml.zip" download>Diltiazem_LeBoeuf1987_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_cellml.zip" download>Diltiazem_LeBoeuf1987_reference_cellml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3725 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00024 | kg |
| input | model | `Cl` | 1.482e-05 | m3/s |
| input | model | `VdPerKg` | 0.001143 | m3/kg |
| input | model | `ka` | 0.001244 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): LeBoeuf E, Grech-Bélanger O. Deacetylation of diltiazem by rat liver. Drug metabolism and disposition: the biological fate of chemicals 15(1):122–126 (1987).

**This record:** Pharmacolibrary, model `Diltiazem_LeBoeuf1987_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference>

```bibtex
@misc{pharmacolibrary_DiltiazemLeBoeuf1987reference,
  title  = {{Pharmacolibrary model Diltiazem_LeBoeuf1987_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: oral** — 240 mg, single dose, first-order absorption (ka 4.48 /h, F 0.9). _The paper's dose was not captured; the default is the WHO ATC DDD 240 mg oral (C08DB01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_diltiazem/Diltiazem_LeBoeuf1987_reference/Diltiazem_LeBoeuf1987_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Diltiazem_LeBoeuf1987_reference_params.json` · controls `Diltiazem_LeBoeuf1987_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiltiazem%5D%20Diltiazem_LeBoeuf1987_reference&amp;body=Drug%3A%20diltiazem%0ARecord%3A%20Diltiazem_LeBoeuf1987_reference%0APaper%3A%20LeBoeuf_1987%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_diltiazem%2FDiltiazem_LeBoeuf1987_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 18:35 UTC</sub>
