<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Ifosfamide&quot;,&quot;href&quot;:&quot;drugs/toxin_ifosfamide/&quot;},{&quot;label&quot;:&quot;Kerbusch_2001 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ifosfamide_Boddy1995_reference&quot;,&quot;label&quot;:&quot;Boddy_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ifosfamide/Ifosfamide_Boddy1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ifosfamide_MadrigalBujaidar2019_reference&quot;,&quot;label&quot;:&quot;Madrigal-Bujaidar_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ifosfamide/Ifosfamide_MadrigalBujaidar2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Ifosfamide — `Ifosfamide_Kerbusch2001_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

<div class="pk-model-meta" hidden drug="Ifosfamide" model-id="Ifosfamide_Kerbusch2001_reference" status="not_simulated" stale="false" population="children with malignant disease" measured-compound="Ifosfamide" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Kerbusch T, de Kraker J, Mathĵt RA, Beijnen JH. Population pharmacokinetics of ifosfamide and its dechloroethylated and hydroxylated metabolites in children with malignant disease: a sparse sampling approach. Clinical pharmacokinetics 40(8):615-625 (2001).
  ·  DOI: [10.2165/00003088-200140080-00005](https://doi.org/10.2165/00003088-200140080-00005)

## Population and dosing

**Population:** children with malignant disease · condition malignant disease · age group child · n = 32.

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
> ⚠️ Status "Not simulated": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_ifosfamide v_ifosfamide kel_2_dechloroethyl_ifosfamide kel_3_dechloroethyl_ifosfamide kel_4_hydroxy_ifosfamide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| initial clearance | CL | 2.36 | L/h/m2 |
| volume of distribution of ifosfamide | V | 20.6 | L/m2 |
| elimination rate constant of 2- and 3-dechloroethyl-ifosfamide | kel | 3.64 | h(-1) |
| elimination rate constant of 3-dechloroethyl-ifosfamide | kel | 0.445 | h(-1) |
| elimination rate constant of 4-hydroxy-ifosfamide | kel | 7.67 | h(-1) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference/Ifosfamide_Kerbusch2001_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The abstract-only ifosfamide record lacks fitted elimination rate constants for all three metabolites, leaving them with no values for simulation.**

Only clearance and volume of distribution were extracted for ifosfamide, while the elimination rate constants for 2-dechloroethyl-, 3-dechloroethyl-, and 4-hydroxy-ifosfamide were neither emitted nor defaulted. Consequently, the metabolite compartments lack necessary elimination parameters, preventing model simulation. Extracted — ifosfamide: CL 2.36 L/h/m2, V 20.6 L/m2; 2-dechloroethyl-ifosfamide: kel 3.64 h(-1); 3-dechloroethyl-ifosfamide: kel 0.445 h(-1); 4-hydroxy-ifosfamide: kel 7.67 h(-1).

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| initial clearance | `Q22` · CL | 2.36 | L/h/m2 | 1.134e-06 | m3/s | l/(h·m2) | llm_confirmed (0.6) | Kerbusch_2001:abstract |
| volume of distribution of ifosfamide | `Q61` · V | 20.6 | L/m2 | 0.03564 | m3 | l/m2 | llm_confirmed (0.6) | Kerbusch_2001:abstract |
| elimination rate constant of 2- and 3-dechloroethyl-ifosfamide | `Q47` · kel | 3.64 | h(-1) | 0.001011 | 1/s | 1/h | exact (1) | Kerbusch_2001:abstract |
| elimination rate constant of 3-dechloroethyl-ifosfamide | `Q47` · kel | 0.445 | h(-1) | 0.0001236 | 1/s | 1/h | exact (1) | Kerbusch_2001:abstract |
| elimination rate constant of 4-hydroxy-ifosfamide | `Q47` · kel | 7.67 | h(-1) | 0.002131 | 1/s | 1/h | exact (1) | Kerbusch_2001:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'ratio of the fraction of ifosfamide metabolised to each metabolite to the volume of distribution of that metabolite of 2- and 3-dechloroethyl-ifosfamide' — extend the ontology if this is a real PK parameter (source ['Kerbusch_2001:abstract'])
- dropped unlinked row (NIL): 'ratio of the fraction of ifosfamide metabolised to each metabolite to the volume of distribution of that metabolite of 3-dechloroethyl-ifosfamide' — extend the ontology if this is a real PK parameter (source ['Kerbusch_2001:abstract'])
- dropped unlinked row (NIL): 'ratio of the fraction of ifosfamide metabolised to each metabolite to the volume of distribution of that metabolite of 4-hydroxy-ifosfamide' — extend the ontology if this is a real PK parameter (source ['Kerbusch_2001:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Ifosfamide
- topology: 3 first-order transfer(s) across 4 compounds → general_linear
- template fit: none — 3 metabolites — the templates hold two
- row roles (LLM): model_class=compartmental; 10/10 row label(s) assigned, 5 linked by role; re-tagged Ifosfamide→parent ×2, Ifosfamide→2-dechloroethyl-ifosfamide ×2, Ifosfamide→3-dechloroethyl-ifosfamide ×2, Ifosfamide→4-hydroxy-ifosfamide ×2
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kerbusch_2001_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model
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

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kerbusch_2001:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Kerbusch_2001:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Kerbusch_2001:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Kerbusch_2001:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Kerbusch_2001:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 2.36 | ['Kerbusch_2001:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.08 L/h | ['Kerbusch_2001:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 35.6 L | ['Kerbusch_2001:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_param_coverage | fail | 5 scholar param(s) emitted or defaulted | 2 covered | neither emitted nor in defaulted[]: ['kel', 'kel', 'kel'] |
| T3_shared_parameters | pass | 3 shared param(s) bound once | bound once | shared params must bind one value to both compartments |
| T3_topology_template | pass | general_linear → PK_General_Linear* | PK_General_Linear | engineer template must match the scholar topology |
| T6_deviations | pass |  |  | no engineer deviations to adjudicate |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference/Ifosfamide_Kerbusch2001_reference_modelica.zip" download>Ifosfamide_Kerbusch2001_reference_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference/Ifosfamide_Kerbusch2001_reference_matlab.zip" download>Ifosfamide_Kerbusch2001_reference_matlab.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −90 %, AUC −90 %</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference/Ifosfamide_Kerbusch2001_reference_matlab_simbio.zip" download>Ifosfamide_Kerbusch2001_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference/Ifosfamide_Kerbusch2001_reference_sbml.zip" download>Ifosfamide_Kerbusch2001_reference_sbml.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −90 %, AUC −90 %</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference/Ifosfamide_Kerbusch2001_reference_cellml.zip" download>Ifosfamide_Kerbusch2001_reference_cellml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Kerbusch T, de Kraker J, Mathĵt RA, Beijnen JH. Population pharmacokinetics of ifosfamide and its dechloroethylated and hydroxylated metabolites in children with malignant disease: a sparse sampling approach. Clinical pharmacokinetics 40(8):615-625 (2001). [doi:10.2165/00003088-200140080-00005](https://doi.org/10.2165/00003088-200140080-00005)

**This record:** Pharmacolibrary, model `Ifosfamide_Kerbusch2001_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference>

```bibtex
@misc{pharmacolibrary_IfosfamideKerbusch2001reference,
  title  = {{Pharmacolibrary model Ifosfamide_Kerbusch2001_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_ifosfamide/Ifosfamide_Kerbusch2001_reference},
  note   = {Parameters from doi:10.2165/00003088-200140080-00005},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bifosfamide%5D%20Ifosfamide_Kerbusch2001_reference&amp;body=Drug%3A%20ifosfamide%0ARecord%3A%20Ifosfamide_Kerbusch2001_reference%0APaper%3A%20Kerbusch_2001%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ifosfamide%2FIfosfamide_Kerbusch2001_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 00:04 UTC</sub>
