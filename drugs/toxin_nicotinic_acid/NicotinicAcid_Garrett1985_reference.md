<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Nicotinic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotinic_acid/&quot;},{&quot;label&quot;:&quot;Garrett_1985 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;NicotinicAcid_Stack2014_reference&quot;,&quot;label&quot;:&quot;Stack_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotinic_acid/NicotinicAcid_Stack2014_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;NicotinicAcid_Garrett1985_reference&quot;,&quot;label&quot;:&quot;Garrett_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nicotinic acid — `NicotinicAcid_Garrett1985_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

> This paper's disposition core is incomplete.

<div class="pk-model-meta" hidden drug="Nicotinic acid" model-id="NicotinicAcid_Garrett1985_reference" status="needs_review" stale="false" population="dogs" measured-compound="Nicotinic acid" parameterization="apparent" topology="1C"></div>

## Citation
Garrett ER, Altmayer P. Disposition of etofibrate, clofibric and nicotinic acid esters, and their products in dogs. Journal of pharmaceutical sciences 74(3):295–299 (1985).
  ·  DOI: [10.1002/jps.2600740314](https://doi.org/10.1002/jps.2600740314)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** dogs · condition healthy.

**Dosed compound ≠ measured compound:** dosed Etofibrate, measured Nicotinic acid.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, CLm/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference.svg" alt="NicotinicAcid_Garrett1985_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_nicotinic_acid fe_nicotinic_acid clm_f_nicotinic_acid cl_f_nicotinic_acid v_f_nicotinic_acid kabs_nicotinic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| terminal half-life | t1/2z | 2 | min |
| Nicotinic acid is excreted ... unchanged | fe | 30 |  |
| renal clearance | CLm/F | 70 | mL/min |
| Vitamin B 6 Patients with UC in remission | CL/F | 60.77 | ml/min |
| Vt | V/F | 0.172 | (L kg−1) |
| ka (h-1) | kabs | 4.27 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Andersson_2017, Iwakawa_2019, Tapani_2014) cannot stand in for this paper's evidence. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — nicotinic acid: t1/2z 2 min, fe 30, CLm/F 70 mL/min, CL/F 60.8 ml/min, V/F 0.172 (L kg−1), kabs 4.27 h-1.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| terminal half-life | `Q57` · t1/2z | 2 | min | 120 | s | min | half_life_rule (0.95) | Garrett_1985:abstract, Garrett_1985:abstract, Garrett_1985:abstract |
| Nicotinic acid is excreted ... unchanged | `Q44` · fe | 30 |  | 0.3 |  |  | llm (0.6) | Garrett_1985:abstract |
| renal clearance | `Q351` · CLm/F | 70 | mL/min | 1.167e-06 | m3/s | ml/min | exact (1) | Garrett_1985:abstract |
| Vitamin B 6 Patients with UC in remission | `Q27` · CL/F | 60.77 | ml/min | 1.013e-06 | m3/s | L/h | review_gapfill (0.7) | Iwakawa_2019:review |
| Vt | `Q76` · V/F | 0.172 | (L kg−1) | 0.01204 | m3 | L | review_gapfill (0.7) | Tapani_2014:review |
| ka (h-1) | `Q49` · kabs | 4.27 | h-1 | 0.001186 | 1/s | 1/h | review_gapfill (0.7) | Andersson_2017:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped duplicate Q57 ('terminal half-lives', value 4.6) — already have one for this compound
- dropped unlinked row (NIL): 'concentrations' — extend the ontology if this is a real PK parameter (source ['Garrett_1985:abstract'])
- 'Nicotinic acid is excreted ... unchanged' → Q44: printed without a unit and above 1 — read as a percentage
- metabolite nicotinic acid: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Nicotinic acid
- toxin: 5 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 5/5 row label(s) assigned, 1 linked by role; re-tagged Nicotinic acid→parent ×6
- molar mass: no plausible PubChem entry for 'Nicotinate intermediate half-ester' ('Nicotinate intermediate half-ester') — left in mass units
- molar mass: no plausible PubChem entry for 'Clofibrate intermediate half-ester' ('Clofibrate intermediate half-ester') — left in mass units
- molar mass: none found for 'Nicotinate intermediate half-ester' — its concentrations stay mass-only
- molar mass: none found for 'Clofibrate intermediate half-ester' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q27 (CL/F) from Iwakawa_2019's review values (primary lacked it)
- gap-filled Q76 (V/F) from Tapani_2014's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Andersson_2017's review values (primary lacked it)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (disposition incomplete — clearance/elimination from this paper; review-gap-filled from other paper(s): Andersson_2017, Iwakawa_2019, Tapani_2014 — borrowed values do not complete its disposition core)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Garrett_1985_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Iwakawa_2019:review'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Garrett_1985:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Andersson_2017:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['Garrett_1985:abstract', 'Garrett_1985:abstract', 'Garrett_1985:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tapani_2014:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 3.65 L/h | ['Iwakawa_2019:review'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 12 L | ['Tapani_2014:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_modelica.zip" download>NicotinicAcid_Garrett1985_reference_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_fmi.zip" download>NicotinicAcid_Garrett1985_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_matlab.zip" download>NicotinicAcid_Garrett1985_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_matlab_simbio.zip" download>NicotinicAcid_Garrett1985_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_sbml.zip" download>NicotinicAcid_Garrett1985_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_cellml.zip" download>NicotinicAcid_Garrett1985_reference_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.1231 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.167e-06 | m3/s |
| input | model | `VdPerKg` | 0.000172 | m3/kg |
| input | model | `ka` | 0.001186 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Garrett ER, Altmayer P. Disposition of etofibrate, clofibric and nicotinic acid esters, and their products in dogs. Journal of pharmaceutical sciences 74(3):295–299 (1985). [doi:10.1002/jps.2600740314](https://doi.org/10.1002/jps.2600740314)

**This record:** Pharmacolibrary, model `NicotinicAcid_Garrett1985_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference>

```bibtex
@misc{pharmacolibrary_NicotinicAcidGarrett1985reference,
  title  = {{Pharmacolibrary model NicotinicAcid_Garrett1985_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference},
  note   = {Parameters from doi:10.1002/jps.2600740314},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 4.27 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_nicotinic_acid/NicotinicAcid_Garrett1985_reference/NicotinicAcid_Garrett1985_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `NicotinicAcid_Garrett1985_reference_params.json` · controls `NicotinicAcid_Garrett1985_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnicotinic_acid%5D%20NicotinicAcid_Garrett1985_reference&amp;body=Drug%3A%20nicotinic_acid%0ARecord%3A%20NicotinicAcid_Garrett1985_reference%0APaper%3A%20Garrett_1985%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nicotinic_acid%2FNicotinicAcid_Garrett1985_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-16 00:22 UTC</sub>
