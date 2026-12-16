<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C02K&quot;,&quot;href&quot;:&quot;atc/C02K.md&quot;},{&quot;label&quot;:&quot;ambrisentan&quot;,&quot;href&quot;:&quot;drugs/drug_ambrisentan/&quot;},{&quot;label&quot;:&quot;Okour_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ambrisentan_Miura2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Miura_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ambrisentan/Ambrisentan_Miura2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ambrisentan_Okour2023_reference&quot;,&quot;label&quot;:&quot;Okour_2023_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Ambrisentan_Hill2020_reference&quot;,&quot;label&quot;:&quot;Hill_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ambrisentan/Ambrisentan_Hill2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ambrisentan_Okour2023_reference&quot;,&quot;label&quot;:&quot;Okour_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ambrisentan — `Ambrisentan_Okour2023_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; cross_check_disputed (+1 more).

<div class="pk-model-meta" hidden drug="ambrisentan" model-id="Ambrisentan_Okour2023_reference" status="needs_review" stale="false" population="pediatric patients with pulmonary arterial hypertension" measured-compound="ambrisentan" parameterization="apparent" topology="2C"></div>

## Citation
Okour M, Thapar MM, Farrell C, Lukas MA, Beghetti M, Beerahee M. Pediatric Population Pharmacokinetic Modeling and Exposure-Response Analysis of Ambrisentan in Pulmonary Arterial Hypertension and Comparison With Adult Data. Journal of clinical pharmacology 63(5):593–603 (2023).
  ·  DOI: [10.1002/jcph.2199](https://doi.org/10.1002/jcph.2199)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pediatric patients with pulmonary arterial hypertension · condition pulmonary arterial hypertension · age group child.

**Dosing:** 2.5, 5, 7.5, 10 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference.svg" alt="Ambrisentan_Okour2023_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_ambrisentan v1_f_ambrisentan q_f_ambrisentan v2_f_ambrisentan kabs_ambrisentan tlag_ambrisentan theta_q319_body_weight_ambrisentan"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F [L/hr] | CL/F | 1.17 | L/hr | 6.33 |  |
| Vc/F [L] | V1/F | 12.3 | L | 16.1 |  |
| Q/F [L/hr] | Q/F | 0.457 | L/hr | 21.1 |  |
| Vp/F [L] | V2/F | 81.3 | L | 24.5 |  |
| Ka [hr -1 ] | kabs | 2.46 | 1/h | 25.7 | 0.653 (None% RSE) |
| tlag [hr] | tlag | 0.525 | hr | 14.7 | 0.0156 (None% RSE) |
| theta_q319_body_weight | theta_q319_body_weight | 1 |  |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.882). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; cross_check_disputed (+1 more).**

The base model was simulated, not the covariate effects the record defines. Extracted — ambrisentan: CL/F 1.17 L/hr, V1/F 12.3 L, Q/F 0.457 L/hr, V2/F 81.3 L, kabs 2.46 1/h, tlag 0.525 hr.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has ambrisentan, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F [L/hr] | `Q27` · CL/F | 1.17 | L/hr | 3.25e-07 | m3/s | l/h | 6.33 | llm_confirmed (0.6) | tab_1:row1:col1, tab_1:row1:col2, tab_1:row1:col3 |  |
| Vc/F [L] | `Q290` · V1/F | 12.3 | L | 0.0123 | m3 | l | 16.1 | llm_confirmed (0.6) | tab_1:row2:col1, tab_1:row2:col2, tab_1:row2:col3 |  |
| Q/F [L/hr] | `Q69` · Q/F | 0.457 | L/hr | 1.269e-07 | m3/s | l/h | 21.1 | llm_confirmed (0.6) | tab_1:row3:col1, tab_1:row3:col2, tab_1:row3:col3 |  |
| Vp/F [L] | `Q82` · V2/F | 81.3 | L | 0.0813 | m3 | l | 24.5 | llm_confirmed (0.6) | tab_1:row4:col1, tab_1:row4:col2, tab_1:row4:col3 |  |
| Ka [hr -1 ] | `Q49` · kabs | 2.46 | 1/h | 0.0006833 | 1/s | 1/h | 25.7 | llm_confirmed (0.6) | tab_1:row5:col1, tab_1:row5:col2, tab_1:row5:col3 | 0.653 (None% RSE) |
| tlag [hr] | `Q83` · tlag | 0.525 | hr | 1890 | s | h | 14.7 | llm_confirmed (0.6) | tab_1:row6:col1, tab_1:row6:col2, tab_1:row6:col3 | 0.0156 (None% RSE) |
| theta_q319_body_weight | `Q900` · theta_q319_body_weight | 1 |  |  |  |  |  |  | tab_1:row7:col1, tab_1:row9:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'ω 2' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η CL , η Vc' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η CL , η Q' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Vc , η Q' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η CL , η Vp' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Vc , η Vp' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Q , η Vp' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η CL , η Ka' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Vc , η Ka' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Q , η Ka' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Vp , η Ka' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η CL , η tlag' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Vc , η tlag' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Q , η tlag' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Vp , η tlag' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'Covar η Ka , η tlag' routed out of structural estimates ('Interindividual Variability')
- table section residual_error: 'Proportional error' routed out of structural estimates ('Residual Variability')
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Ka [hr -1 ]' → 1/h (from the paper text: "The parameter entry explicitly lists the unit as '[hr -1 ]'.")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=ambrisentan
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.882 (15/17 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | ambrisentan | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | ambrisentan | unknown | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_1:row1:col1', 'tab_1:row1:col2', 'tab_1:row1:col3'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['tab_1:row2:col1', 'tab_1:row2:col2', 'tab_1:row2:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab_1:row5:col1', 'tab_1:row5:col2', 'tab_1:row5:col3'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['tab_1:row3:col1', 'tab_1:row3:col2', 'tab_1:row3:col3'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['tab_1:row4:col1', 'tab_1:row4:col2', 'tab_1:row4:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['tab_1:row6:col1', 'tab_1:row6:col2', 'tab_1:row6:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.17 L/h | ['tab_1:row1:col1', 'tab_1:row1:col2', 'tab_1:row1:col3'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 12.3 L | ['tab_1:row2:col1', 'tab_1:row2:col2', 'tab_1:row2:col3'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 81.3 L | ['tab_1:row4:col1', 'tab_1:row4:col2', 'tab_1:row4:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=ambrisentan) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.882 (15 of 17 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.882 | cross-check contradicted by a second reader: verdict disputed; agreement 0.882 (15 of 17 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_modelica.zip" download>Ambrisentan_Okour2023_reference_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_fmi.zip" download>Ambrisentan_Okour2023_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_matlab.zip" download>Ambrisentan_Okour2023_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_matlab_simbio.zip" download>Ambrisentan_Okour2023_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_sbml.zip" download>Ambrisentan_Okour2023_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_cellml.zip" download>Ambrisentan_Okour2023_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_nlmixr2.zip" download>Ambrisentan_Okour2023_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3784 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 1890 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7.5e-06 | kg |
| input | model | `Cl` | 3.25e-07 | m3/s |
| input | model | `VdPerKg` | 0.0001757 | m3/kg |
| input | model | `VdpPerKg` | 0.001161 | m3/kg |
| input | model | `k12` | 1.269e-07 | m3/s |
| input | model | `k21` | 1.269e-07 | m3/s |
| input | model | `ka` | 0.0006833 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Okour M, Thapar MM, Farrell C, Lukas MA, Beghetti M, Beerahee M. Pediatric Population Pharmacokinetic Modeling and Exposure-Response Analysis of Ambrisentan in Pulmonary Arterial Hypertension and Comparison With Adult Data. Journal of clinical pharmacology 63(5):593–603 (2023). [doi:10.1002/jcph.2199](https://doi.org/10.1002/jcph.2199)

**This record:** Pharmacolibrary, model `Ambrisentan_Okour2023_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference>

```bibtex
@misc{pharmacolibrary_AmbrisentanOkour2023reference,
  title  = {{Pharmacolibrary model Ambrisentan_Okour2023_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference},
  note   = {Parameters from doi:10.1002/jcph.2199},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 7.5 mg, single dose, first-order absorption (ka 2.46 /h, lag 31.5 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 7.5 mg oral (C02KX02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_ambrisentan/Ambrisentan_Okour2023_reference/Ambrisentan_Okour2023_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Ambrisentan_Okour2023_reference_params.json` · controls `Ambrisentan_Okour2023_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bambrisentan%5D%20Ambrisentan_Okour2023_reference&amp;body=Drug%3A%20ambrisentan%0ARecord%3A%20Ambrisentan_Okour2023_reference%0APaper%3A%20Okour_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ambrisentan%2FAmbrisentan_Okour2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 14:55 UTC</sub>
