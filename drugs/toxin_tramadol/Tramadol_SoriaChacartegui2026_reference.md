<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Tramadol&quot;,&quot;href&quot;:&quot;drugs/toxin_tramadol/&quot;},{&quot;label&quot;:&quot;Soria-Chacartegui_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tramadol_Bressolle2009_reference&quot;,&quot;label&quot;:&quot;Bressolle_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tramadol/Tramadol_Bressolle2009_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tramadol_Nordmeier2021_tramadol_estimate&quot;,&quot;label&quot;:&quot;Nordmeier_2021_tramadol_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tramadol/Tramadol_Nordmeier2021_tramadol_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tramadol_SoriaChacartegui2026_reference&quot;,&quot;label&quot;:&quot;Soria-Chacartegui_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Chun_2025_VAS&quot;,&quot;label&quot;:&quot;Chun_2025 \u00b7 VAS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_tramadol/pd_Chun_2025_VAS.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Tramadol — `Tramadol_SoriaChacartegui2026_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's time of the peak (tmax) (paper 0.81, model 0.594); the model does not reproduce the paper's peak concentration (Cmax) (paper 0.000136, model 0.000133) (+3 more).

<div class="pk-model-meta" hidden drug="Tramadol" model-id="Tramadol_SoriaChacartegui2026_reference" status="needs_review" stale="false" population="European healthy volunteers" measured-compound="Tramadol" parameterization="mechanistic" topology="2C"></div>

## Citation
Soria-Chacartegui P, Würthwein G, Zubiaur P, Almenara S, Ochoa D, Abad-Santos F et al. Role of Pharmacogenetics on Tramadol Pharmacokinetics: A Population Pharmacokinetic Model. European journal of drug metabolism and pharmacokinetics 51(2):205-216 (2026).
  ·  DOI: [10.1007/s13318-026-00986-3](https://doi.org/10.1007/s13318-026-00986-3)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** European healthy volunteers · condition healthy · age group adult · n = 24.

**Dosing:** 37.5 mg, oral, single.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference.svg" alt="Tramadol_SoriaChacartegui2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_tramadol v1_tramadol kabs_tramadol mtt_tramadol q_tramadol v2_tramadol theta_cl_cyp2d6_tramadol theta_v1_weight_tramadol"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL (L/h) | CL | 51.1 | L/h | 6.5 | 30.5 (13.7% RSE) |
| Vc (L) | V1 | 126 | L | 14.3 | 68.4 (20.1% RSE) |
| Ka (h−1) | kabs | 3.09 | h−1 | 20 | 108 (27.3% RSE) |
| MTT (h) | MTT | 0.24 | h | 5.4 | 20.7 (20.9% RSE) |
| Q (L/h) | Q | 175 | L/h | 14.3 |  |
| Vp (L) | V2 | 171 | L | 8.2 |  |
| theta_cl_cyp2d6 | theta_cl_cyp2d6 | -0.198 | L/h | 30.7 |  |
| theta_v1_weight | theta_v1_weight | 0.0311 | L | 31.3 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax) (paper 0.81, model 0.594); the model does not reproduce the paper's peak concentration (Cmax) (paper 0.000136, model 0.000133) (+3 more).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (theta_cl_cyp2d6 and theta_v1_weight), so that value has no SI equivalent. Extracted — tramadol: CL 51.1 L/h, V1 126 L, kabs 3.09 h−1, MTT 0.24 h, Q 175 L/h, V2 171 L.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 51.1 | L/h | 1.419e-05 | m3/s | l/h | 6.5 | exact (1) | Tab2:row2:col1 | 30.5 (13.7% RSE) |
| Vc (L) | `Q63` · V1 | 126 | L | 0.126 | m3 | l | 14.3 | exact (1) | Tab2:row3:col1 | 68.4 (20.1% RSE) |
| Ka (h−1) | `Q49` · kabs | 3.09 | h−1 | 0.0008583 | 1/s | 1/h | 20 | exact (1) | Tab2:row4:col1 | 108 (27.3% RSE) |
| MTT (h) | `Q81` · MTT | 0.24 | h | 864 | s | h | 5.4 | exact (1) | Tab2:row5:col1 | 20.7 (20.9% RSE) |
| Q (L/h) | `Q30` · Q | 175 | L/h | 4.861e-05 | m3/s | l/h | 14.3 | exact (1) | Tab2:row7:col1 |  |
| Vp (L) | `Q64` · V2 | 171 | L | 0.171 | m3 | l | 8.2 | exact (1) | Tab2:row8:col1 |  |
| theta_cl_cyp2d6 | `Q900` · theta_cl_cyp2d6 | -0.198 | L/h |  |  |  | 30.7 |  | Tab2:row10:col1 |  |
| theta_v1_weight | `Q900` · theta_v1_weight | 0.0311 | L |  |  |  | 31.3 |  | Tab2:row11:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- dropped unlinked row (NIL): 'NCMT' — extend the ontology if this is a real PK parameter (source ['Tab2:row6:col1'])
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL (L/h)); Q63 (Vc (L)); Q30 (Q (L/h)); Q64 (Vp (L))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Tramadol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- pharmacogenetic covariate 'theta_cl_cyp2d6' (cyp2d6) — PGx domain
- status held at "Needs review" — not promoted
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- companion parameter table 3 transcribed (28 record(s))
- LLM selected parameter table(s) 3
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 4.5 | 4.446 | 0.988 | 0.25 | reported t½β |
| C2_reference | pass |  |  |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row7:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['Tab2:row4:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['Tab2:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['Tab2:row8:col1'] |
| C5_dimension_Q81 | pass | [time] |  |  |  | ['Tab2:row5:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 51.1 |  |  | ['Tab2:row2:col1'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 51.1 L/h |  |  | ['Tab2:row2:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 126 L |  |  | ['Tab2:row3:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 171 L |  |  | ['Tab2:row8:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=Tramadol) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | pass | 0.000136 | 0.0001334 | 0.9809 | reported 136.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.000139 | 0.0001334 | 0.9597 | reported 139.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.00014 | 0.0001334 | 0.9528 | reported 140.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000185 | 0.0001334 | 0.7211 | reported 185.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000203 | 0.0001334 | 0.6571 | reported 203.0 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | pass | 4.5 | 4.445 | 0.9878 | reported 4.5 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 4.2 | 4.445 | 1.058 | reported 4.2 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 5.3 | 4.445 | 0.8387 | reported 5.3 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 4.2 | 4.445 | 1.058 | reported 4.2 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 5.3 | 4.445 | 0.8387 | reported 5.3 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.81 | 0.5938 | 0.7331 | reported 0.81 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.71 | 0.5938 | 0.8364 | reported 0.71 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.75 | 0.5938 | 0.7918 | reported 0.75 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.7 | 0.5938 | 0.8483 | reported 0.7 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.73 | 0.5938 | 0.8135 | reported 0.73 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_modelica.zip" download>Tramadol_SoriaChacartegui2026_reference_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_fmi.zip" download>Tramadol_SoriaChacartegui2026_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_matlab.zip" download>Tramadol_SoriaChacartegui2026_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_matlab_simbio.zip" download>Tramadol_SoriaChacartegui2026_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_sbml.zip" download>Tramadol_SoriaChacartegui2026_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_cellml.zip" download>Tramadol_SoriaChacartegui2026_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_nlmixr2.zip" download>Tramadol_SoriaChacartegui2026_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2634 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 3.75e-05 | kg |
| input | model | `Cl` | 1.419e-05 | m3/s |
| input | model | `VdPerKg` | 0.0018 | m3/kg |
| input | model | `VdpPerKg` | 0.002443 | m3/kg |
| input | model | `k12` | 4.861e-05 | m3/s |
| input | model | `k21` | 4.861e-05 | m3/s |
| input | model | `ka` | 0.0008583 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Soria-Chacartegui P, Würthwein G, Zubiaur P, Almenara S, Ochoa D, Abad-Santos F et al. Role of Pharmacogenetics on Tramadol Pharmacokinetics: A Population Pharmacokinetic Model. European journal of drug metabolism and pharmacokinetics 51(2):205-216 (2026). [doi:10.1007/s13318-026-00986-3](https://doi.org/10.1007/s13318-026-00986-3)

**This record:** Pharmacolibrary, model `Tramadol_SoriaChacartegui2026_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference>

```bibtex
@misc{pharmacolibrary_TramadolSoriaChacartegui2026reference,
  title  = {{Pharmacolibrary model Tramadol_SoriaChacartegui2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference},
  note   = {Parameters from doi:10.1007/s13318-026-00986-3},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 37.5 mg, single dose, first-order absorption (ka 3.09 /h, F 0.9). Dose in the paper: 37.5 mg.

<dbs-fmusim paramsurl="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/toxin_tramadol/Tramadol_SoriaChacartegui2026_reference/Tramadol_SoriaChacartegui2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Tramadol_SoriaChacartegui2026_reference_params.json` · controls `Tramadol_SoriaChacartegui2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btramadol%5D%20Tramadol_SoriaChacartegui2026_reference&amp;body=Drug%3A%20tramadol%0ARecord%3A%20Tramadol_SoriaChacartegui2026_reference%0APaper%3A%20Soria-Chacartegui_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tramadol%2FTramadol_SoriaChacartegui2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 04:52 UTC</sub>
