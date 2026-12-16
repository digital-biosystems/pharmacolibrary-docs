<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;siponimod&quot;,&quot;href&quot;:&quot;drugs/drug_siponimod/&quot;},{&quot;label&quot;:&quot;Chaoyang_2022_2 \u00b7 weighted_geometric_mean_weighted_geometric_coefficient_of_variation&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Siponimod_Huth2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Huth_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_siponimod/Siponimod_Huth2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Siponimod_Chaoyang2022v2_estimates_rse&quot;,&quot;label&quot;:&quot;Chaoyang_2022_2_estimates_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_siponimod/Siponimod_Chaoyang2022v2_estimates_rse.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge&quot;,&quot;label&quot;:&quot;Chaoyang_2022_2_weighted_geometric_mean_weighted_geometric_coefficient_of_variation&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# siponimod — `Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="siponimod" model-id="Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge" status="needs_review" stale="false" population="healthy volunteers and patients with multiple sclerosis" measured-compound="siponimod" parameterization="apparent" topology="1C"></div>

## Citation
Chaoyang C, Xiu D, Ran W, Lingyun M, Simiao Z, Ruoming L et al. Pharmacokinetic Characteristics of Siponimod in Healthy Volunteers and Patients With Multiple Sclerosis: Analyses of Published Clinical Trials. Frontiers in pharmacology 13:824232 (2022).
  ·  DOI: [10.3389/fphar.2022.824232](https://doi.org/10.3389/fphar.2022.824232)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers and patients with multiple sclerosis · condition healthy and multiple sclerosis · age group adult.

**Dosing:** 0.25, 0.5, 10, 20 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge.svg" alt="Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_siponimod v_f_siponimod kabs_siponimod"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F | CL/F | 3.17 | L/h |
| V/F | V/F | 112.7 | L |
| Ka | kabs | 0.38 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — siponimod: CL/F 3.17 L/h, V/F 113 L, kabs 0.38 h−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has siponimod, the second reading unknown; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F | `Q27` · CL/F | 3.17 | L/h | 8.806e-07 | m3/s | L/h | exact (1) | Chaoyang_2022_2:results_prose |
| V/F | `Q76` · V/F | 112.7 | L | 0.1127 | m3 | L | exact (1) | Chaoyang_2022_2:results_prose |
| Ka | `Q49` · kabs | 0.38 | h−1 | 0.0001056 | 1/s | 1/h | exact (1) | Chaoyang_2022_2:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped unlinked row (NIL): 'Healthy volunteers' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row2:col4', 'Chaoyang_2022_2_table_4:row2:col5'])
- dropped unlinked row (NIL): 'MS patients' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row3:col4', 'Chaoyang_2022_2_table_4:row3:col5'])
- dropped unlinked row (NIL): 'Single dose' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row5:col2', 'Chaoyang_2022_2_table_4:row5:col3', 'Chaoyang_2022_2_table_4:row5:col4', 'Chaoyang_2022_2_table_4:row5:col5'])
- dropped unlinked row (NIL): 'Multiple doses' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row6:col2', 'Chaoyang_2022_2_table_4:row6:col3', 'Chaoyang_2022_2_table_4:row6:col4', 'Chaoyang_2022_2_table_4:row6:col5'])
- dropped unlinked row (NIL): 'BMI (kg/m2) c' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row7:col2', 'Chaoyang_2022_2_table_4:row7:col3', 'Chaoyang_2022_2_table_4:row7:col4', 'Chaoyang_2022_2_table_4:row7:col5'])
- dropped unlinked row (NIL): 'BMI &lt; 28' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row8:col2', 'Chaoyang_2022_2_table_4:row8:col3', 'Chaoyang_2022_2_table_4:row8:col4', 'Chaoyang_2022_2_table_4:row8:col5'])
- dropped unlinked row (NIL): 'BMI ≥ 28' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row9:col2', 'Chaoyang_2022_2_table_4:row9:col3', 'Chaoyang_2022_2_table_4:row9:col4', 'Chaoyang_2022_2_table_4:row9:col5'])
- dropped unlinked row (NIL): 'CYP2C9*1/*1 or *1/*2 or *2/*2 d' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row11:col2', 'Chaoyang_2022_2_table_4:row11:col3', 'Chaoyang_2022_2_table_4:row11:col4', 'Chaoyang_2022_2_table_4:row11:col5'])
- dropped unlinked row (NIL): 'CYP2C9*2/*3 or *1/*3' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row12:col2', 'Chaoyang_2022_2_table_4:row12:col3', 'Chaoyang_2022_2_table_4:row12:col4', 'Chaoyang_2022_2_table_4:row12:col5'])
- dropped unlinked row (NIL): 'CYP2C9*3/*3' — extend the ontology if this is a real PK parameter (source ['Chaoyang_2022_2_table_4:row13:col2', 'Chaoyang_2022_2_table_4:row13:col3', 'Chaoyang_2022_2_table_4:row13:col4', 'Chaoyang_2022_2_table_4:row13:col5'])
- dropped diagnostic row 'Yes' → Q318 (shrinkage) — reported statistic, not a parameter
- routed 'No' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- table mostly unlinked (10/12 table-cell rows NIL) — likely the wrong table was located, not 2 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q27 ('CL/F'=3.17) from results prose — parameter table was unreadable
- salvaged Q76 ('V/F'=112.7) from results prose — parameter table was unreadable
- salvaged Q49 ('Ka'=0.38) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=siponimod
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'weighted geometric mean (weighted geometric coefficient of variation, %)' subgroup of Chaoyang_2022_2 (paper reports 2 populations: estimates (rse%), weighted geometric mean (weighted geometric coefficient of variation, %))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell T3:row2:col2 = '3.19 (2.83–3.51)'
- unparsed cell T3:row3:col2 = '113.00 (102.00–125.00)'
- unparsed cell T3:row4:col2 = '0.38 (0.31–0.44)'
- unparsed cell T3:row6:col2 = '27.20 (7.34–43.00)'
- unparsed cell T3:row7:col2 = '22.00 (5.80–32.60)'
- unparsed cell T3:row8:col2 = '24.30 (6.16–38.90)'
- unparsed cell T3:row10:col2 = '23.40 (10.70–33.10)'
- unparsed cell T3:row11:col2 = '0.13 (0.09–0.22)'
- companion parameter table 4 transcribed (57 record(s))
- LLM selected parameter table(s) 4
- dropped sensitivity-analysis table(s) 3 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.2 (2/10 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f]` | 3.17 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 3.17 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 0.38 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 0.38 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f]` | 112.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f]` |  | 112.7 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | siponimod | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | siponimod | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 3.17 L/h | ['Chaoyang_2022_2:results_prose'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 113 L | ['Chaoyang_2022_2:results_prose'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=siponimod) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.2 (2 of 10 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.2 | cross-check contradicted by a second reader: verdict disputed; agreement 0.2 (2 of 10 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 2.04 | 1.802e-06 |  | unresolved concentration unit (exp 'times', sim 'kg/m3') |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_modelica.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_modelica.zip</a> <span class="pk-size">(5.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_fmi.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_matlab.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_matlab_simbio.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_matlab_simbio.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_sbml.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_cellml.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_nlmixr2.zip" download>Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5166 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2.5e-07 | kg |
| input | model | `Cl` | 8.806e-07 | m3/s |
| input | model | `VdPerKg` | 0.00161 | m3/kg |
| input | model | `ka` | 0.0001056 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Chaoyang C, Xiu D, Ran W, Lingyun M, Simiao Z, Ruoming L et al. Pharmacokinetic Characteristics of Siponimod in Healthy Volunteers and Patients With Multiple Sclerosis: Analyses of Published Clinical Trials. Frontiers in pharmacology 13:824232 (2022). [doi:10.3389/fphar.2022.824232](https://doi.org/10.3389/fphar.2022.824232)

**This record:** Pharmacolibrary, model `Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge`. <https://pharmacolibrary.github.io/#/drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge>

```bibtex
@misc{pharmacolibrary_SiponimodChaoyang2022v2weightedgeometricmeanweightedge,
  title  = {{Pharmacolibrary model Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge},
  note   = {Parameters from doi:10.3389/fphar.2022.824232},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 0.25 mg, single dose, first-order absorption (ka 0.38 /h, F 1). Doses in the paper: 0.25, 0.5, 10, 20 mg.

<dbs-fmusim paramsurl="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_siponimod/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge/Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_params.json` · controls `Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsiponimod%5D%20Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge&amp;body=Drug%3A%20siponimod%0ARecord%3A%20Siponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge%0APaper%3A%20Chaoyang_2022_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_siponimod%2FSiponimod_Chaoyang2022v2_weighted_geometric_mean_weighted_ge%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 00:33 UTC</sub>
