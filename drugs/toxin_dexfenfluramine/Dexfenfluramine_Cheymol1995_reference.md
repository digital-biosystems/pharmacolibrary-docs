<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Dexfenfluramine&quot;,&quot;href&quot;:&quot;drugs/toxin_dexfenfluramine/&quot;},{&quot;label&quot;:&quot;Cheymol_1995 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dexfenfluramine_Boyd2019_reference&quot;,&quot;label&quot;:&quot;Boyd_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexfenfluramine/Dexfenfluramine_Boyd2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dexfenfluramine_Fracasso1988_reference&quot;,&quot;label&quot;:&quot;Fracasso_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexfenfluramine/Dexfenfluramine_Fracasso1988_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dexfenfluramine_Richards1989_reference&quot;,&quot;label&quot;:&quot;Richards_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexfenfluramine/Dexfenfluramine_Richards1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dexfenfluramine — `Dexfenfluramine_Cheymol1995_reference`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<div class="pk-model-meta" hidden drug="Dexfenfluramine" model-id="Dexfenfluramine_Cheymol1995_reference" status="accepted_with_caveats" stale="false" population="obese and non-obese healthy volunteers" measured-compound="Dexfenfluramine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Cheymol G, Weissenburger J, Poirier JM, Gellee C. The pharmacokinetics of dexfenfluramine in obese and non-obese subjects. British journal of clinical pharmacology 39(6):684–687 (1995).

## Population and dosing

**Population:** obese and non-obese healthy volunteers · condition healthy · age group adult · n = 20.

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
<div class="pk-prov-rows" hidden data-keys="vss_dexfenfluramine cl_dexfenfluramine t1_2z_dexfenfluramine cmax_dexfenfluramine tmax_dexfenfluramine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| volume of distribution (Vss) of d-F | Vss | 969.7 | l |
| Clearance | CL | 43.9 | l h-1 |
| terminal half-life | t1/2z | 17.8 | h |
| Cmax | Cmax | 20.1 | micrograms l-1 |
| tmax | tmax | 3.5 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines. Only the abstract was available, so reported summary statistics stand in for a fitted model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| volume of distribution (Vss) of d-F | `Q65` · Vss | 969.7 | l | 0.9697 | m3 | l | llm_corrected (0.6) | Cheymol_1995:abstract, Cheymol_1995:abstract |
| Clearance | `Q22` · CL | 43.9 | l h-1 | 1.219e-05 | m3/s | l/h | exact (1) | Cheymol_1995:abstract, Cheymol_1995:abstract |
| terminal half-life | `Q57` · t1/2z | 17.8 | h | 6.408e+04 | s | h | half_life_rule (0.95) | Cheymol_1995:abstract, Cheymol_1995:abstract |
| Cmax | `Q32` · Cmax | 20.1 | micrograms l-1 | 2.01e-05 | kg/m3 | µg/l | exact (1) | Cheymol_1995:abstract, Cheymol_1995:abstract |
| tmax | `Q56` · tmax | 3.5 | h | 1.26e+04 | s | h | exact (1) | Cheymol_1995:abstract, Cheymol_1995:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `vss_as_v`: Vss (Q65) used as the distribution volume — no Vc/V reported

**Interpretation flags:**
- dropped unlinked row (NIL): 'aged' — extend the ontology if this is a real PK parameter (source ['Cheymol_1995:abstract'])
- dropped unlinked row (NIL): 'infused over' — extend the ontology if this is a real PK parameter (source ['Cheymol_1995:abstract'])
- relinked 't1/2,z' Q47 → Q57: a half-life by its label (the unit decides, not the label)
- dropped duplicate Q57 ('t1/2,z', value 16.5) — already have one for this compound
- covariate category for AUC ratio from footnote/prose kept as documentation only (['Cheymol_1995:abstract', 'Cheymol_1995:abstract', 'Cheymol_1995:abstract', 'Cheymol_1995:abstract'])
- implicit units: 'tmax' → h (from the popPK convention: 'No unit provided in text. tmax is a time-to-peak concentration parameter. The value 3.5 is consistent with hours (h) in ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Dexfenfluramine
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 9/9 row label(s) assigned, 8 linked by role; re-tagged Dexfenfluramine→parent ×12
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Cheymol_1995_metadata.yaml (18 record(s)); values are summary statistics, not a fitted model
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

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 43.9 | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 43.9 L/h | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 970 L | ['Cheymol_1995:abstract', 'Cheymol_1995:abstract'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=Dexfenfluramine) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 scholar param(s) emitted or defaulted | 1 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | general_linear → PK_General_Linear* | PK_General_Linear |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_t_half_terminal | reference | pass | 17.8 | 15.3 | 0.8596 | reported 17.8 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_modelica.zip" download>Dexfenfluramine_Cheymol1995_reference_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_matlab.zip" download>Dexfenfluramine_Cheymol1995_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_matlab_simbio.zip" download>Dexfenfluramine_Cheymol1995_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_sbml.zip" download>Dexfenfluramine_Cheymol1995_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_cellml.zip" download>Dexfenfluramine_Cheymol1995_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference/Dexfenfluramine_Cheymol1995_reference_nlmixr2.zip" download>Dexfenfluramine_Cheymol1995_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Cheymol G, Weissenburger J, Poirier JM, Gellee C. The pharmacokinetics of dexfenfluramine in obese and non-obese subjects. British journal of clinical pharmacology 39(6):684–687 (1995).

**This record:** Pharmacolibrary, model `Dexfenfluramine_Cheymol1995_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference>

```bibtex
@misc{pharmacolibrary_DexfenfluramineCheymol1995reference,
  title  = {{Pharmacolibrary model Dexfenfluramine_Cheymol1995_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_dexfenfluramine/Dexfenfluramine_Cheymol1995_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdexfenfluramine%5D%20Dexfenfluramine_Cheymol1995_reference&amp;body=Drug%3A%20dexfenfluramine%0ARecord%3A%20Dexfenfluramine_Cheymol1995_reference%0APaper%3A%20Cheymol_1995%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_dexfenfluramine%2FDexfenfluramine_Cheymol1995_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-17 21:07 UTC</sub>
