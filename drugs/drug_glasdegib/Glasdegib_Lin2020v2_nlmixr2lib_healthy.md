<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;glasdegib&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/&quot;},{&quot;label&quot;:&quot;Lin_2020_2 \u00b7 nlmixr2lib_healthy&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Glasdegib_Lin2020v2_nlmixr2lib&quot;,&quot;label&quot;:&quot;Lin_2020_2_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Glasdegib_Lin2020v2_nlmixr2lib_healthy&quot;,&quot;label&quot;:&quot;Lin_2020_2_nlmixr2lib_healthy&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Glasdegib_Lin2020v2_estimate&quot;,&quot;label&quot;:&quot;Lin_2020_2_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/Glasdegib_Lin2020v2_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Glasdegib_Lin2020v2_final_model&quot;,&quot;label&quot;:&quot;Lin_2020_2_final_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/Glasdegib_Lin2020v2_final_model.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Glasdegib_Shaik2021_reference&quot;,&quot;label&quot;:&quot;Shaik_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/Glasdegib_Shaik2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2018_ACoP_QTcF&quot;,&quot;label&quot;:&quot;Masters_2018_ACoP \u00b7 QTcF&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_glasdegib/pd_Masters_2018_ACoP_QTcF.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# glasdegib — `Glasdegib_Lin2020v2_nlmixr2lib_healthy`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<div class="pk-model-meta" hidden drug="glasdegib" model-id="Glasdegib_Lin2020v2_nlmixr2lib_healthy" status="accepted_with_caveats" stale="false" population="patients with advanced hematologic malignancies and solid tumors" measured-compound="glasdegib" parameterization="apparent" topology="2C"></div>

## Citation
Lin S, Shaik N, Martinelli G, Wagner AJ, Cortes J, Ruiz-Garcia A. Population Pharmacokinetics of Glasdegib in Patients With Advanced Hematologic Malignancies and Solid Tumors. Journal of clinical pharmacology 60(5):605–616 (2020).
  ·  DOI: [10.1002/jcph.1556](https://doi.org/10.1002/jcph.1556)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Lin_2020_glasdegib_healthy`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Lin_2020_glasdegib_healthy.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Healthy adult volunteers (noncancer subjects) · condition Healthy adult volunteers (noncancer subjects) · n = 49.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy.svg" alt="Glasdegib_Lin2020v2_nlmixr2lib_healthy diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_glasdegib v1_f_glasdegib q_f_glasdegib v2_f_glasdegib kabs_glasdegib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 10.1 | L/h |
| vc | V1/F | 112 | L |
| q | Q/F | 1.92 | L/h |
| vp | V2/F | 53.5 | L |
| ka | kabs | 0.79 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_provenance.json" list="off"></dbs-provenance></details>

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

The base model was simulated, not the covariate effects the record defines.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 10.1 | L/h | 2.806e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 112 | L | 0.112 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 1.92 | L/h | 5.333e-07 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 53.5 | L | 0.0535 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 0.79 | 1/h | 0.0002194 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Lin_2020_glasdegib_healthy (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell jcph1556-tbl-0003:row3:col5 = '5.56 to 6.81'
- unparsed cell jcph1556-tbl-0003:row3:col6 = '10.1 (4.1%)'
- unparsed cell jcph1556-tbl-0003:row4:col5 = '–0.37 to 0.09'
- unparsed cell jcph1556-tbl-0003:row5:col5 = '–0.53 to –0.06'
- unparsed cell jcph1556-tbl-0003:row6:col5 = '0.22 to 0.60'
- unparsed cell jcph1556-tbl-0003:row7:col5 = '–0.006 to –0.001'
- unparsed cell jcph1556-tbl-0003:row8:col5 = '1.87 to 5.55'
- unparsed cell jcph1556-tbl-0003:row8:col6 = '112 (4.1%)'
- unparsed cell jcph1556-tbl-0003:row9:col5 = '80.09 to 1090.45'
- unparsed cell jcph1556-tbl-0003:row9:col6 = '53.5 (6.9%)'
- unparsed cell jcph1556-tbl-0003:row10:col5 = '–0.95 to –0.30'
- unparsed cell jcph1556-tbl-0003:row11:col5 = '0.90 to 2.57'
- unparsed cell jcph1556-tbl-0003:row11:col6 = '1.92 (11.4%)'
- unparsed cell jcph1556-tbl-0003:row12:col5 = '–0.91 to –0.27'
- unparsed cell jcph1556-tbl-0003:row13:col5 = '0.06 to 0.07'
- unparsed cell jcph1556-tbl-0003:row13:col6 = '0.79 (8.9%)'
- unparsed cell jcph1556-tbl-0003:row15:col1 = '43.0%'
- unparsed cell jcph1556-tbl-0003:row15:col4 = '42.3%'
- unparsed cell jcph1556-tbl-0003:row15:col5 = '36.8% to 49.4%'
- unparsed cell jcph1556-tbl-0003:row15:col6 = '19.6% (5.8%)'
- unparsed cell jcph1556-tbl-0003:row16:col1 = '215.3%'
- unparsed cell jcph1556-tbl-0003:row16:col4 = '215.2%'
- unparsed cell jcph1556-tbl-0003:row16:col5 = '170.3% to 267.6%'
- unparsed cell jcph1556-tbl-0003:row16:col6 = '11.0% (52.0%)'
- unparsed cell jcph1556-tbl-0003:row17:col1 = '112.8%'
- unparsed cell jcph1556-tbl-0003:row17:col4 = '126.8%'
- unparsed cell jcph1556-tbl-0003:row17:col5 = '42.4% to 212.8%'
- unparsed cell jcph1556-tbl-0003:row17:col6 = '3.2% FIXED'
- unparsed cell jcph1556-tbl-0003:row18:col1 = '65.8%'
- unparsed cell jcph1556-tbl-0003:row18:col4 = '59.7%'
- unparsed cell jcph1556-tbl-0003:row18:col5 = '18.0% to 85.8%'
- unparsed cell jcph1556-tbl-0003:row18:col6 = '3.2% FIXED'
- unparsed cell jcph1556-tbl-0003:row19:col1 = '13.5%'
- unparsed cell jcph1556-tbl-0003:row19:col4 = '11.0%'
- unparsed cell jcph1556-tbl-0003:row19:col5 = '4.1% to 21.1%'
- unparsed cell jcph1556-tbl-0003:row19:col6 = '53.4% (10.6%)'
- unparsed cell jcph1556-tbl-0003:row21:col1 = '65.8%'
- unparsed cell jcph1556-tbl-0003:row21:col4 = '65.7%'
- unparsed cell jcph1556-tbl-0003:row21:col5 = '59.2 to 73.3'
- unparsed cell jcph1556-tbl-0003:row21:col6 = '58.6%'
- unparsed cell jcph1556-tbl-0003:row22:col1 = '59.5%'
- unparsed cell jcph1556-tbl-0003:row22:col4 = '59.3%'
- unparsed cell jcph1556-tbl-0003:row22:col5 = '51.4 to 67.9'
- unparsed cell Lin_2020_2_table_4:row0:col1 = 'Typical 70‐kg hematologic patient with 38.2% BMB and no concomitant use of CYP3A inhibitor'
- unparsed cell Lin_2020_2_table_4:row4:col1 = '61.24 kg (10th)'
- unparsed cell Lin_2020_2_table_4:row4:col4 = '↓ 10%'
- unparsed cell Lin_2020_2_table_4:row8:col1 = '15% (10th)'
- unparsed cell Lin_2020_2_table_4:row8:col4 = '↑ 9%'
- unparsed cell Lin_2020_2_table_4:row10:col4 = '↓ 17%'
- unparsed cell Lin_2020_2_table_4:row16:col4 = '↓ 83%'
- companion parameter table 4 transcribed (7 record(s))
- LLM selected parameter table(s) 4
- dropped sensitivity-analysis table(s) 3 from the LLM selection — perturbations of a model, not a model

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 10.1 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 112 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 53.5 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=glasdegib) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 8.963 | 8.961 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.6532 | 0.6532 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_modelica.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_fmi.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_matlab.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_matlab_simbio.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_sbml.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_cellml.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_nlmixr2.zip" download>Glasdegib_Lin2020v2_nlmixr2lib_healthy_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3744 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 2.806e-06 | m3/s |
| input | model | `VdPerKg` | 0.0016 | m3/kg |
| input | model | `VdpPerKg` | 0.0007643 | m3/kg |
| input | model | `k12` | 5.333e-07 | m3/s |
| input | model | `k21` | 5.333e-07 | m3/s |
| input | model | `ka` | 0.0002194 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Lin S, Shaik N, Martinelli G, Wagner AJ, Cortes J, Ruiz-Garcia A. Population Pharmacokinetics of Glasdegib in Patients With Advanced Hematologic Malignancies and Solid Tumors. Journal of clinical pharmacology 60(5):605–616 (2020). [doi:10.1002/jcph.1556](https://doi.org/10.1002/jcph.1556)

**This record:** Pharmacolibrary, model `Glasdegib_Lin2020v2_nlmixr2lib_healthy`. <https://pharmacolibrary.github.io/#/drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy>

```bibtex
@misc{pharmacolibrary_GlasdegibLin2020v2nlmixr2libhealthy,
  title  = {{Pharmacolibrary model Glasdegib_Lin2020v2_nlmixr2lib_healthy}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy},
  note   = {Parameters from doi:10.1002/jcph.1556},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.79 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_glasdegib/Glasdegib_Lin2020v2_nlmixr2lib_healthy/Glasdegib_Lin2020v2_nlmixr2lib_healthy_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Glasdegib_Lin2020v2_nlmixr2lib_healthy_params.json` · controls `Glasdegib_Lin2020v2_nlmixr2lib_healthy_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglasdegib%5D%20Glasdegib_Lin2020v2_nlmixr2lib_healthy&amp;body=Drug%3A%20glasdegib%0ARecord%3A%20Glasdegib_Lin2020v2_nlmixr2lib_healthy%0APaper%3A%20Lin_2020_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glasdegib%2FGlasdegib_Lin2020v2_nlmixr2lib_healthy%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 20:43 UTC</sub>
