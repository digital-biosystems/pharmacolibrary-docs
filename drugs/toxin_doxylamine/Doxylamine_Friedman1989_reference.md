<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Doxylamine&quot;,&quot;href&quot;:&quot;drugs/toxin_doxylamine/&quot;},{&quot;label&quot;:&quot;Friedman_1989 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Doxylamine_Balan2013_reference&quot;,&quot;label&quot;:&quot;Balan_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_doxylamine/Doxylamine_Balan2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxylamine_Friedman1989_reference&quot;,&quot;label&quot;:&quot;Friedman_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Doxylamine_Videla2012_mean_cv_fasting&quot;,&quot;label&quot;:&quot;Videla_2012_mean_cv_fasting&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_doxylamine/Doxylamine_Videla2012_mean_cv_fasting.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxylamine_Videla2012_mean_cv_fed&quot;,&quot;label&quot;:&quot;Videla_2012_mean_cv_fed&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_doxylamine/Doxylamine_Videla2012_mean_cv_fed.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Doxylamine — `Doxylamine_Friedman1989_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="Doxylamine" model-id="Doxylamine_Friedman1989_reference" status="needs_review" stale="false" population="young and elderly healthy volunteers" measured-compound="doxylamine" parameterization="mechanistic" topology="1C"></div>

## Citation
Friedman H, Greenblatt DJ, Scavone JM, Burstein ES, Ochs HR, Harmatz JS et al. Clearance of the antihistamine doxylamine. Reduced in elderly men but not in elderly women. Clinical pharmacokinetics 16(5):312–316 (1989).
  ·  DOI: [10.2165/00003088-198916050-00003](https://doi.org/10.2165/00003088-198916050-00003)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** young and elderly healthy volunteers · condition healthy · age group mixed · n = 43.

**Dosed compound ≠ measured compound:** dosed doxylamine succinate, measured doxylamine.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference.svg" alt="Doxylamine_Friedman1989_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_doxylamine cmax_doxylamine tmax_doxylamine t1_2z_doxylamine v_doxylamine cl_doxylamine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| doxylamine succinate | equation variable | 25 | mg |
| Cmax [elderly women] | Cmax | 116 | micrograms/L |
| tmax [elderly women] | tmax | 2.4 | h |
| elimination half-life [elderly women] | t1/2z | 12.2 | h |
| volume of distribution [elderly women] | V | 179 | L |
| clearance [elderly women] | CL | 191 | ml/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss:120b (partly confirmed, agreement 0.267). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — doxylamine: Cmax 116 micrograms/L, tmax 2.4 h, t1/2z 12.2 h, V 179 L, CL 191 ml/min.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of clearance: this record has none, the second reading 191; it also differs on 10 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| doxylamine succinate | `Q900` · equation variable | 25 | mg |  |  | mg | llm (0.6) | Friedman_1989:abstract |
| Cmax [elderly women] | `Q32` · Cmax | 116 | micrograms/L | 0.000116 | kg/m3 | µg/l | llm_confirmed (0.6) | Friedman_1989:abstract |
| tmax [elderly women] | `Q56` · tmax | 2.4 | h | 8640 | s | h | llm_confirmed (0.6) | Friedman_1989:abstract |
| elimination half-life [elderly women] | `Q57` · t1/2z | 12.2 | h | 4.392e+04 | s | h | llm (0.6) | Friedman_1989:abstract |
| volume of distribution [elderly women] | `Q61` · V | 179 | L | 0.179 | m3 | l | llm_confirmed (0.6) | Friedman_1989:abstract |
| clearance [elderly women] | `Q22` · CL | 191 | ml/min | 3.183e-06 | m3/s | ml/min | llm_confirmed (0.6) | Friedman_1989:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'young' — extend the ontology if this is a real PK parameter (source ['Friedman_1989:abstract'])
- dropped unlinked row (NIL): 'elderly' — extend the ontology if this is a real PK parameter (source ['Friedman_1989:abstract'])
- dropped duplicate Q32 ('Cmax [young women]', value 103) — already have one for this compound
- dropped duplicate Q56 ('tmax [young women]', value 2.4) — already have one for this compound
- dropped duplicate Q57 ('elimination half-life [young women]', value 10.1) — already have one for this compound
- dropped duplicate Q61 ('volume of distribution [young women]', value 176) — already have one for this compound
- dropped duplicate Q22 ('clearance [young women]', value 218) — already have one for this compound
- dropped duplicate Q22 ('clearance [elderly men]', value 174) — already have one for this compound
- dropped duplicate Q22 ('clearance [young men]', value 240) — already have one for this compound
- dropped duplicate Q57 ('half-life [elderly men]', value 15.5) — already have one for this compound
- dropped duplicate Q57 ('half-life [young men]', value 10.2) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=doxylamine
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (C6_cl_magnitude failed (ratio None))

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Friedman_1989_metadata.yaml (19 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | partly confirmed | 0.267 (4/15 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[clearance [elderly women]]` | 191 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clearance]` |  | 191 | only_one_extracted |
| `gpt-oss:120b` | `parameters[cmax [elderly women]]` | 116 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[cmax]` |  | 116 | only_one_extracted |
| `gpt-oss:120b` | `parameters[doxylamine succinate]` | 25 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[elimination half-life [elderly women]]` | 12.2 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[elimination half-life]` |  | 12.2 | only_one_extracted |
| `gpt-oss:120b` | `parameters[tmax [elderly women]]` | 2.4 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[tmax]` |  | 2.4 | only_one_extracted |
| `gpt-oss:120b` | `parameters[volume of distribution [elderly women]]` | 179 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[volume of distribution]` |  | 179 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Friedman_1989:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Friedman_1989:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Friedman_1989:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Friedman_1989:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Friedman_1989:abstract'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 191 | ['Friedman_1989:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 11.5 L/h | ['Friedman_1989:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 179 L | ['Friedman_1989:abstract'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_modelica.zip" download>Doxylamine_Friedman1989_reference_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_fmi.zip" download>Doxylamine_Friedman1989_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_matlab.zip" download>Doxylamine_Friedman1989_reference_matlab.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_matlab_simbio.zip" download>Doxylamine_Friedman1989_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_sbml.zip" download>Doxylamine_Friedman1989_reference_sbml.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_cellml.zip" download>Doxylamine_Friedman1989_reference_cellml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2704 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 3.183e-06 | m3/s |
| input | model | `VdPerKg` | 0.002557 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Friedman H, Greenblatt DJ, Scavone JM, Burstein ES, Ochs HR, Harmatz JS et al. Clearance of the antihistamine doxylamine. Reduced in elderly men but not in elderly women. Clinical pharmacokinetics 16(5):312–316 (1989). [doi:10.2165/00003088-198916050-00003](https://doi.org/10.2165/00003088-198916050-00003)

**This record:** Pharmacolibrary, model `Doxylamine_Friedman1989_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference>

```bibtex
@misc{pharmacolibrary_DoxylamineFriedman1989reference,
  title  = {{Pharmacolibrary model Doxylamine_Friedman1989_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference},
  note   = {Parameters from doi:10.2165/00003088-198916050-00003},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_doxylamine/Doxylamine_Friedman1989_reference/Doxylamine_Friedman1989_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Doxylamine_Friedman1989_reference_params.json` · controls `Doxylamine_Friedman1989_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdoxylamine%5D%20Doxylamine_Friedman1989_reference&amp;body=Drug%3A%20doxylamine%0ARecord%3A%20Doxylamine_Friedman1989_reference%0APaper%3A%20Friedman_1989%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_doxylamine%2FDoxylamine_Friedman1989_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 04:10 UTC</sub>
