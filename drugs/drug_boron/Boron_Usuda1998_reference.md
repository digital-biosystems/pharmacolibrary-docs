<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Boron&quot;,&quot;href&quot;:&quot;drugs/drug_boron/&quot;},{&quot;label&quot;:&quot;Usuda_1998 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Boron_Buchar1992_reference&quot;,&quot;label&quot;:&quot;Buchar_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_boron/Boron_Buchar1992_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Boron_Kiger2003_reference&quot;,&quot;label&quot;:&quot;Kiger_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_boron/Boron_Kiger2003_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Boron_Usuda1998_reference&quot;,&quot;label&quot;:&quot;Usuda_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_boron/Boron_Usuda1998_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Boron — `Boron_Usuda1998_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Boron" model-id="Boron_Usuda1998_reference" status="extracted" stale="false" population="rats" measured-compound="boron" parameterization="mechanistic" topology="1C"></div>

## Citation
Usuda K, Kono K, Orita Y, Dote T, Iguchi K, Nishiura H et al. Serum and urinary boron levels in rats after single administration of sodium tetraborate. Archives of toxicology 72(8):468–474 (1998).
  ·  DOI: [10.1007/s002040050530](https://doi.org/10.1007/s002040050530)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** rats · condition healthy · n = 30.

**Dosed compound ≠ measured compound:** dosed sodium tetraborate, measured boron.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference.svg" alt="Boron_Usuda1998_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="t1_2_boron t1_2z_boron v_boron cl_boron cmax_boron tmax_boron"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2a | t1/2α | 0.608 | h |
| t1/2 | t1/2z | 4.64 | h |
| Vd | V | 142.0 | L |
| Ctot | CL | 0.359 | L/h |
| Cmax | Cmax | 2.13 | mg/l |
| Tmax | tmax | 1.76 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.25). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of absorption half-life, t1/2a: this record has none, the second reading 0.608; it also differs on 11 more fields. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2a | `Q59` · t1/2α | 0.608 | h | 2189 | s | h | llm_corrected (0.6) | Usuda_1998:abstract |
| t1/2 | `Q57` · t1/2z | 4.64 | h | 1.67e+04 | s | h | half_life_rule (0.95) | Usuda_1998:abstract |
| Vd | `Q61` · V | 142.0 | L | 0.142 | m3 | L | exact (1) | Usuda_1998:abstract |
| Ctot | `Q22` · CL | 0.359 | L/h | 9.972e-08 | m3/s | L/h | llm (0.6) | Usuda_1998:abstract |
| Cmax | `Q32` · Cmax | 2.13 | mg/l | 0.00213 | kg/m3 | mg/l | exact (1) | Usuda_1998:abstract |
| Tmax | `Q56` · tmax | 1.76 | h | 6336 | s | h | exact (1) | Usuda_1998:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'r' — extend the ontology if this is a real PK parameter (source ['Usuda_1998:abstract'])
- dropped unlinked row (NIL): 'regression coefficient' — extend the ontology if this is a real PK parameter (source ['Usuda_1998:abstract'])
- unit_dimension_unknown: 'ml/100 g body wt.' (V)
- unit_dimension_unknown: 'ml/min per 100 g body wt.' (CL)
- implicit units: 'Vd' → L (from the popPK convention: 'Volume of distribution (Vd) is standardly expressed in liters (L) in population pharmacokinetics, consistent with the va')
- implicit units: 'Ctot' → L/h (from the popPK convention: 'Total clearance (Ctot) is standardly expressed in liters per hour (L/h) in population pharmacokinetics, consistent with ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=boron
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Usuda_1998_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.25 (4/16 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption half-life, t1/2a]` |  | 0.608 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 2.13 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ctot]` | 0.359 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination half-life, t1/2]` |  | 4.64 | only_one_extracted |
| `gpt-oss-120b` | `parameters[maximum boron concentration in serum after administration]` |  | 2.13 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` | 4.64 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2a]` | 0.608 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[time needed to reach this maximum concentration]` |  | 1.76 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax]` | 1.76 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[total clearance, ctot]` |  | 0.359 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd]` | 142.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution, vd]` |  | 142.0 | only_one_extracted |

</details>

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Usuda_1998:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Usuda_1998:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Usuda_1998:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Usuda_1998:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Usuda_1998:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Usuda_1998:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.359 | ['Usuda_1998:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.359 L/h | ['Usuda_1998:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 142 L | ['Usuda_1998:abstract'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_modelica.zip" download>Boron_Usuda1998_reference_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_fmi.zip" download>Boron_Usuda1998_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_matlab.zip" download>Boron_Usuda1998_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_matlab_simbio.zip" download>Boron_Usuda1998_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_sbml.zip" download>Boron_Usuda1998_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_cellml.zip" download>Boron_Usuda1998_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_nlmixr2.zip" download>Boron_Usuda1998_reference_nlmixr2.zip</a> <span class="pk-size">(2.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.01081 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 9.972e-08 | m3/s |
| input | model | `VdPerKg` | 0.002029 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Usuda K, Kono K, Orita Y, Dote T, Iguchi K, Nishiura H et al. Serum and urinary boron levels in rats after single administration of sodium tetraborate. Archives of toxicology 72(8):468–474 (1998). [doi:10.1007/s002040050530](https://doi.org/10.1007/s002040050530)

**This record:** Pharmacolibrary, model `Boron_Usuda1998_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_boron/Boron_Usuda1998_reference>

```bibtex
@misc{pharmacolibrary_BoronUsuda1998reference,
  title  = {{Pharmacolibrary model Boron_Usuda1998_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_boron/Boron_Usuda1998_reference},
  note   = {Parameters from doi:10.1007/s002040050530},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_boron/Boron_Usuda1998_reference/Boron_Usuda1998_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Boron_Usuda1998_reference_params.json` · controls `Boron_Usuda1998_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bboron%5D%20Boron_Usuda1998_reference&amp;body=Drug%3A%20boron%0ARecord%3A%20Boron_Usuda1998_reference%0APaper%3A%20Usuda_1998%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_boron%2FBoron_Usuda1998_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 03:48 UTC</sub>
