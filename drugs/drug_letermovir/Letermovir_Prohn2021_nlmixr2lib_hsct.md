<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;letermovir&quot;,&quot;href&quot;:&quot;drugs/drug_letermovir/&quot;},{&quot;label&quot;:&quot;Prohn_2021 \u00b7 nlmixr2lib_hsct&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Letermovir_Prohn2021_nlmixr2lib_hsct&quot;,&quot;label&quot;:&quot;Prohn_2021_nlmixr2lib_hsct&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Letermovir_Royston2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Royston_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_letermovir/Letermovir_Royston2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# letermovir — `Letermovir_Prohn2021_nlmixr2lib_hsct`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<div class="pk-model-meta" hidden drug="letermovir" model-id="Letermovir_Prohn2021_nlmixr2lib_hsct" status="accepted_with_caveats" stale="false" population="healthy participants and allogeneic hematopoietic cell transplantation recipients" measured-compound="letermovir" parameterization="mechanistic" topology="2C"></div>

## Citation
Prohn M, Viberg A, Zhang D, Dykstra K, Davis C, Macha S et al. Population pharmacokinetics of letermovir following oral and intravenous administration in healthy participants and allogeneic hematopoietic cell transplantation recipients. CPT: pharmacometrics & systems pharmacology 10(3):255–267 (2021).
  ·  DOI: [10.1002/psp4.12593](https://doi.org/10.1002/psp4.12593)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Prohn_2021_letermovir_hsct`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Prohn_2021_letermovir_hsct.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_CSA = 0, OCC = 0, RACE_ASIAN = 0, TX_HCT = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Cytomegalovirus-seropositive allogeneic hematopoietic stem cell transplant recipients receiving letermovir prophylaxis (363 of 399 subjects, 91%), pooled with 36 healthy participants (9%) who contributed steady-state phase I data at the same dosing schedule to anchor the structural model. · condition Cytomegalovirus-seropositive allogeneic hematopoietic stem cell transplant recipients receiving letermovir prophylaxis (363 of 399 subjects, 91%), pooled with 36 healthy participants (9%) who contributed steady-state phase I data at the same dosing schedule to anchor the structural model. · n = 399.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct.svg" alt="Letermovir_Prohn2021_nlmixr2lib_hsct diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_letermovir v1_letermovir q_letermovir v2_letermovir kabs_letermovir tlag_letermovir fab_letermovir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 4.84 | L/h |
| vc | V1 | 19.7 | L |
| q | Q | 1.54 | L/h |
| vp | V2 | 25.8 | L |
| ka | kabs | 1.26 | 1/h |
| tlag | tlag | 0.674 | h |
| fdepot | Fab | 1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.759). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has letermovir, the second reading unknown; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 4.84 | L/h | 1.344e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 19.7 | L | 0.0197 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 1.54 | L/h | 4.278e-07 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 25.8 | L | 0.0258 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 1.26 | 1/h | 0.00035 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 0.674 | h | 2426 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |
| fdepot | `Q40` · Fab | 1 |  | 1 |  |  | nlmixr2lib_name (1) | nlmixr2lib:model:fdepot |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Prohn_2021_letermovir_hsct (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell psp412593-tbl-0002:row3:col1 = 'V1'
- unparsed cell psp412593-tbl-0002:row5:col5 = '−0.334 to −0.227'
- unparsed cell psp412593-tbl-0002:row9:col1 = 'Q1 max'
- unparsed cell psp412593-tbl-0002:row10:col1 = 'V2'
- unparsed cell psp412593-tbl-0002:row11:col1 = 'Q2'
- unparsed cell psp412593-tbl-0002:row12:col1 = 'V3'
- unparsed cell psp412593-tbl-0002:row13:col2 = '2.68 × 103'
- unparsed cell psp412593-tbl-0002:row13:col4 = '2.72 × 103'
- unparsed cell psp412593-tbl-0002:row13:col5 = '2.20 × 103–3.41 × 103'
- unparsed cell psp412593-tbl-0002:row14:col1 = 'KMQ1'
- unparsed cell psp412593-tbl-0002:row14:col2 = '5.63 × 103'
- unparsed cell psp412593-tbl-0002:row14:col4 = '5.35 × 103'
- unparsed cell psp412593-tbl-0002:row14:col5 = '3.81 × 103–7.32 × 103'
- unparsed cell psp412593-tbl-0002:row17:col1 = 'F1'
- unparsed cell psp412593-tbl-0002:row18:col1 = 'Q3'
- unparsed cell psp412593-tbl-0002:row19:col1 = 'V4'
- unparsed cell psp412593-tbl-0002:row21:col1 = 'IIV–V1'
- unparsed cell psp412593-tbl-0002:row23:col1 = 'IIV–Q1 max'
- unparsed cell psp412593-tbl-0002:row24:col1 = 'IIV–V2'
- unparsed cell psp412593-tbl-0002:row25:col1 = 'IIV–F1'
- companion parameter table 3 transcribed (75 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.759 (22/29 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bioavailability without csa]` | 0.346 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartment clearance vmax]` |  | 4.41 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q]` | 1.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q367_weight]` | 0.560 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q66_weight]` |  | 0.560 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | letermovir | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | letermovir | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q83 | pass | [time] |  | ['nlmixr2lib:model:tlag'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.84 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.84 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 19.7 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 25.8 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=letermovir) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 87.12 | 87.1 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 480 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 15.26 | 15.26 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 480 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_modelica.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_fmi.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_matlab.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_matlab_simbio.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_sbml.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_cellml.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_nlmixr2.zip" download>Letermovir_Prohn2021_nlmixr2lib_hsct_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-08).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5726 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 2426 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00048 | kg |
| input | model | `Cl` | 1.344e-06 | m3/s |
| input | model | `VdPerKg` | 0.0002814 | m3/kg |
| input | model | `VdpPerKg` | 0.0003686 | m3/kg |
| input | model | `k12` | 4.278e-07 | m3/s |
| input | model | `k21` | 4.278e-07 | m3/s |
| input | model | `ka` | 0.00035 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Prohn M, Viberg A, Zhang D, Dykstra K, Davis C, Macha S et al. Population pharmacokinetics of letermovir following oral and intravenous administration in healthy participants and allogeneic hematopoietic cell transplantation recipients. CPT: pharmacometrics & systems pharmacology 10(3):255–267 (2021). [doi:10.1002/psp4.12593](https://doi.org/10.1002/psp4.12593)

**This record:** Pharmacolibrary, model `Letermovir_Prohn2021_nlmixr2lib_hsct`. <https://pharmacolibrary.github.io/#/drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct>

```bibtex
@misc{pharmacolibrary_LetermovirProhn2021nlmixr2libhsct,
  title  = {{Pharmacolibrary model Letermovir_Prohn2021_nlmixr2lib_hsct}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct},
  note   = {Parameters from doi:10.1002/psp4.12593},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 480 mg, single dose, first-order absorption (ka 1.26 /h, lag 40.4 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 480 mg oral (J05AX18) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct/Letermovir_Prohn2021_nlmixr2lib_hsct_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Letermovir_Prohn2021_nlmixr2lib_hsct_params.json` · controls `Letermovir_Prohn2021_nlmixr2lib_hsct_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bletermovir%5D%20Letermovir_Prohn2021_nlmixr2lib_hsct&amp;body=Drug%3A%20letermovir%0ARecord%3A%20Letermovir_Prohn2021_nlmixr2lib_hsct%0APaper%3A%20Prohn_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_letermovir%2FLetermovir_Prohn2021_nlmixr2lib_hsct%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 13:49 UTC</sub>
