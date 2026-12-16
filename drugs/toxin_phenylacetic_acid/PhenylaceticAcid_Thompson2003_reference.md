<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Phenylacetic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/&quot;},{&quot;label&quot;:&quot;Thompson_2003 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m&quot;,&quot;label&quot;:&quot;Wang_2021_steady_state_paa_concentration_g_ml_child_pugh_a&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m&quot;,&quot;label&quot;:&quot;Wang_2021_steady_state_paa_concentration_g_ml_child_pugh_b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PhenylaceticAcid_van2017_reference&quot;,&quot;label&quot;:&quot;van_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Phenylacetic acid — `PhenylaceticAcid_Thompson2003_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

<div class="pk-model-meta" hidden drug="Phenylacetic acid" model-id="PhenylaceticAcid_Thompson2003_reference" status="not_simulated" stale="false" population="children with refractory cancer" measured-compound="Phenylacetic acid" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Thompson P, Balis F, Serabe BM, Berg S, Adamson P, Klenke R et al. Pharmacokinetics of phenylacetate administered as a 30-min infusion in children with refractory cancer. Cancer chemotherapy and pharmacology 52(5):417–423 (2003).
  ·  DOI: [10.1007/s00280-003-0674-0](https://doi.org/10.1007/s00280-003-0674-0)

## Population and dosing

**Population:** children with refractory cancer · condition refractory cancer · age group child · n = 27.

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
> ⚠️ Status "Not simulated": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_phenylacetic_acid t1_2z_phenylacetylglutamine cl_phenylacetic_acid vmax_phenylacetic_acid km_phenylacetic_acid v_phenylacetic_acid v_phenylacetylglutamine kel_phenylacetylglutamine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| The half-life of PAA | t1/2z | 55 | min |
| The half-life of PAG | t1/2z | 112 | min |
| The clearance of PAA | CL | 66 | ml/min per m2 |
| Vm | Vmax | 18.4 | mg/m2 per min |
| Km | Km | 152 | microg/ml |
| V(d-PAA) | V | 7.9 | l/m2 |
| V(d-PAG) | V | 34.4 | l/m2 |
| k(e-PAG) | kel | 0.0091 | min(-1) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for phenylacetic acid was refused because it was built from the abstract alone, with missing parameters and contradictory second-reader data.**

The model structure was inferred solely from the paper's abstract, meaning summary statistics were used in place of fitted parameters. The elimination rate constant for the metabolite phenylacetylglutamine was not covered by any extracted value or default. A second reader disagreed with the primary analyte identity and several parameter values, resulting in a low agreement ratio of 0.25. Extracted — phenylacetic acid: t1/2z 55 min, CL 66 ml/min per m2, Vmax 18.4 mg/m2 per min, Km 152 microg/ml, V 7.9 l/m2; Phenylacetylglutamine: t1/2z 112 min, V 34.4 l/m2, kel 0.0091 min(-1).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Phenylacetic acid, the second reading Phenylacetate; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| The half-life of PAA | `Q57` · t1/2z | 55 | min | 3300 | s | min | llm (0.6) | Thompson_2003:abstract, Thompson_2003:abstract |
| The half-life of PAG | `Q57` · t1/2z | 112 | min | 6720 | s | min | llm (0.6) | Thompson_2003:abstract, Thompson_2003:abstract |
| The clearance of PAA | `Q22` · CL | 66 | ml/min per m2 | 1.903e-06 | m3/s | ml/(min·m2) | llm_confirmed (0.6) | Thompson_2003:abstract, Thompson_2003:abstract |
| Vm | `Q66` · Vmax | 18.4 | mg/m2 per min | 5.305e-07 | kg/s | mg/(min·m2) | special_case (0.95) | Thompson_2003:abstract |
| Km | `Q1` · Km | 152 | microg/ml | 0.152 | kg/m3 | µg/ml | exact (1) | Thompson_2003:abstract |
| V(d-PAA) | `Q61` · V | 7.9 | l/m2 | 0.01367 | m3 | l/m2 | exact (1) | Thompson_2003:abstract |
| V(d-PAG) | `Q61` · V | 34.4 | l/m2 | 0.05951 | m3 | l/m2 | exact (1) | Thompson_2003:abstract |
| k(e-PAG) | `Q47` · kel | 0.0091 | min(-1) | 0.0001517 | 1/s | 1/min | exact (1) | Thompson_2003:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- metabolite volume: 'V(d-PAG)' Q63→Q61 for Phenylacetylglutamine — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Phenylacetic acid
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [1]
- row roles (LLM): model_class=compartmental; 8/8 row label(s) assigned, 5 linked by role; re-tagged Phenylacetic acid→parent ×7, Phenylacetic acid→Phenylacetylglutamine ×4
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Thompson_2003_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model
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

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (4/16 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['phenylacetic acid', 'phenylacetylglutamine', 'conversion']] | [['phenylacetate', 'phenylacetylglutamine', 'conversion']] | mismatch |
| `gpt-oss-120b` | `parameters[clearance of paa]` |  | 66 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life of paa]` |  | 55 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life of pag]` |  | 112 | only_one_extracted |
| `gpt-oss-120b` | `parameters[km]` | 152 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[michaelis-menten constant km]` |  | 152 | only_one_extracted |
| `gpt-oss-120b` | `parameters[the clearance of paa]` | 66 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the half-life of paa]` | 55 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the half-life of pag]` | 112 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vm]` | 18.4 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Phenylacetic acid | Phenylacetate | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Phenylacetic acid | Phenylacetate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Thompson_2003:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Thompson_2003:abstract', 'Thompson_2003:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Thompson_2003:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Thompson_2003:abstract', 'Thompson_2003:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Thompson_2003:abstract', 'Thompson_2003:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Thompson_2003:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Thompson_2003:abstract'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Thompson_2003:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 66 | ['Thompson_2003:abstract', 'Thompson_2003:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 6.85 L/h | ['Thompson_2003:abstract', 'Thompson_2003:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 13.7 L | ['Thompson_2003:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 59.5 L | ['Thompson_2003:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_param_coverage | fail | 4 scholar param(s) emitted or defaulted | 3 covered |  | neither emitted nor in defaulted[]: ['kel'] |
| T3_topology_template | pass | general_linear → PK_General_Linear* | PK_General_Linear |  | engineer template must match the scholar topology |
| T6_deviations | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.25 (4 of 16 compared fields agree, 9 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.25 | cross-check contradicted by a second reader: verdict disputed; agreement 0.25 (4 of 16 compared fields agree, 9 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_modelica.zip" download>PhenylaceticAcid_Thompson2003_reference_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_matlab.zip" download>PhenylaceticAcid_Thompson2003_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_matlab_simbio.zip" download>PhenylaceticAcid_Thompson2003_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_sbml.zip" download>PhenylaceticAcid_Thompson2003_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_cellml.zip" download>PhenylaceticAcid_Thompson2003_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference/PhenylaceticAcid_Thompson2003_reference_nlmixr2.zip" download>PhenylaceticAcid_Thompson2003_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Thompson P, Balis F, Serabe BM, Berg S, Adamson P, Klenke R et al. Pharmacokinetics of phenylacetate administered as a 30-min infusion in children with refractory cancer. Cancer chemotherapy and pharmacology 52(5):417–423 (2003). [doi:10.1007/s00280-003-0674-0](https://doi.org/10.1007/s00280-003-0674-0)

**This record:** Pharmacolibrary, model `PhenylaceticAcid_Thompson2003_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference>

```bibtex
@misc{pharmacolibrary_PhenylaceticAcidThompson2003reference,
  title  = {{Pharmacolibrary model PhenylaceticAcid_Thompson2003_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Thompson2003_reference},
  note   = {Parameters from doi:10.1007/s00280-003-0674-0},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenylacetic_acid%5D%20PhenylaceticAcid_Thompson2003_reference&amp;body=Drug%3A%20phenylacetic_acid%0ARecord%3A%20PhenylaceticAcid_Thompson2003_reference%0APaper%3A%20Thompson_2003%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phenylacetic_acid%2FPhenylaceticAcid_Thompson2003_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 17:31 UTC</sub>
