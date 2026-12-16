<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;raltegravir&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/&quot;},{&quot;label&quot;:&quot;Narongchartsopon_2024_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Raltegravir_ArabAlameddine2012_nlmixr2lib&quot;,&quot;label&quot;:&quot;ArabAlameddine_2012_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_ArabAlameddine2012_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Gurjar2023_reference&quot;,&quot;label&quot;:&quot;Gurjar_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Gurjar2023_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Gurjar2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Gurjar_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Lommerse2019_reference&quot;,&quot;label&quot;:&quot;Lommerse_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Narongchartsopon2024_reference&quot;,&quot;label&quot;:&quot;Narongchartsopon_2024_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# raltegravir — `Raltegravir_Narongchartsopon2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="raltegravir" model-id="Raltegravir_Narongchartsopon2024_reference" status="needs_review" stale="false" population="pregnant and post-partum women" measured-compound="raltegravir" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Supichaya Narongchartsopon, Tiago Antunes Paz, Alessandro Di Deo, Salvatore D’Agate, Geraldo Duarte, Vera Lucia Lanchote et al. Implications of the changes in the pharmacokinetics of raltegravir in pregnant and post-partum women undergoing antiretroviral therapy against HIV infection. PAGE 32 (2024) (2024).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pregnant and post-partum women · condition HIV infection · age group adult.

## Model

**Structure:** parent–metabolite model: parent with 2 compartment(s); metabolite raltegravir glucuronide: 2 compartment(s); formed from the central compartment; oral dose — template `PK_3M_9C`.  
**Parameterization:** mechanistic.  
**Parameters:** 11 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference.svg" alt="Raltegravir_Narongchartsopon2024_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_raltegravir cl_raltegravir v1_raltegravir q_raltegravir v2_raltegravir v1_raltegravir_glucuronide fm_raltegravir_glucuronide cl_raltegravir_glucuronide v2_raltegravir_glucuronide q_raltegravir_glucuronide frel_raltegravir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ka | kabs | 0.9 | h-1 |
| CLT | CL | 40.2 | L h-1 |
| V2 | V1 | 66.0 | L |
| Q | Q | 10.0 | L h-1 |
| V3 | V2 | 100.0 | L |
| V4 | V1 | 0.338 | L |
| fraction metabolised | fm | 0.01 |  |
| CLM | CL | 0.788 | L h-1 |
| V5 | V2 | 0.447 | L |
| QM | Q | 5.25 | L h-1 |
| relative oral bioavailability | Frel | 18 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.824). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — raltegravir: kabs 0.9 h-1, CL 40.2 L h-1, V1 66 L, Q 10 L h-1, V2 100 L, Frel 18; raltegravir glucuronide: V1 0.338 L, fm 0.01, CL 0.788 L h-1, V2 0.447 L, Q 5.25 L h-1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on bioavailability: this record has 18, the second reading none; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ka | `Q49` · kabs | 0.9 | h-1 | 0.00025 | 1/s | 1/h | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| CLT | `Q22` · CL | 40.2 | L h-1 | 1.117e-05 | m3/s | l/h | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| V2 | `Q63` · V1 | 66.0 | L | 0.066 | m3 | l | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| Q | `Q30` · Q | 10.0 | L h-1 | 2.778e-06 | m3/s | l/h | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| V3 | `Q64` · V2 | 100.0 | L | 0.1 | m3 | l | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| V4 | `Q63` · V1 | 0.338 | L | 0.000338 | m3 | l | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| fraction metabolised | `Q45` · fm | 0.01 |  | 0.01 |  |  | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| CLM | `Q22` · CL | 0.788 | L h-1 | 2.189e-07 | m3/s | l/h | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| V5 | `Q64` · V2 | 0.447 | L | 0.000447 | m3 | l | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| QM | `Q30` · Q | 5.25 | L h-1 | 1.458e-06 | m3/s | l/h | exact (1) | Narongchartsopon_2024_PAGE:abstract |
| relative oral bioavailability | `Q87` · Frel | 18 |  |  |  |  | exact (1) | Narongchartsopon_2024_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']

**Interpretation flags:**
- dropped unlinked row (NIL): 'mean' — extend the ontology if this is a real PK parameter (source ['Narongchartsopon_2024_PAGE:abstract', 'Narongchartsopon_2024_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=raltegravir
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [2]
- row roles (LLM): model_class=compartmental; 12/12 row label(s) assigned, 10 linked by role; re-tagged raltegravir→parent ×6, raltegravir→raltegravir glucuronide ×5
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Narongchartsopon_2024_PAGE_metadata.yaml (13 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.824 (14/17 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` | 18 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qm].parameter_id` | Q30 | Q99 | mismatch |
| `gpt-oss-120b` | `parameters[relative oral bioavailability]` | 18 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 11 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Narongchartsopon_2024_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 40.2 | ['Narongchartsopon_2024_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 40.2 L/h | ['Narongchartsopon_2024_PAGE:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.788 L/h | ['Narongchartsopon_2024_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 66 L | ['Narongchartsopon_2024_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 0.338 L | ['Narongchartsopon_2024_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 100 L | ['Narongchartsopon_2024_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.447 L | ['Narongchartsopon_2024_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_metabolite_built[raltegravir glucuronide] | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.00033800000000000003, 'CL': 2.188888888888889e-07, 'formation': 1.116666666666667e-07} |  | raltegravir glucuronide = compartment M1 with its own numbers |
| T3_metabolite_output[raltegravir glucuronide] | pass |  | 0.04833 |  | C_M1 (raltegravir glucuronide) must rise above 0 when the parent is dosed |
| T3_molar_mass[raltegravir glucuronide] | pass |  | {'MW': 0.4444163, 'MW_m1': 0.6205470000000001} |  | formation is molecule-for-molecule |
| T3_output_variable | pass | C_central (measured=raltegravir) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 9 scholar param(s) emitted or defaulted | 9 covered |  | all structural parameters accounted for |
| T3_shared_parameters | skipped |  |  |  | parent–metabolite template: every compound has its own slot |
| T3_topology_template | pass | parent_metabolite_central → PK_3M_9C* | PK_3M_9C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.824 (14 of 17 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.824 | cross-check contradicted by a second reader: verdict disputed; agreement 0.824 (14 of 17 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_modelica.zip" download>Raltegravir_Narongchartsopon2024_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_fmi.zip" download>Raltegravir_Narongchartsopon2024_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3M_9C.fmu" download>PK_3M_9C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_matlab.zip" download>Raltegravir_Narongchartsopon2024_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_sbml.zip" download>Raltegravir_Narongchartsopon2024_reference_sbml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_cellml.zip" download>Raltegravir_Narongchartsopon2024_reference_cellml.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_nlmixr2.zip" download>Raltegravir_Narongchartsopon2024_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; rxode2: Execution halted">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_9C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 18 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0008 | kg |
| input | model | `CL1` | 1.106e-05 | m3/s |
| input | model | `CLm1` | 2.189e-07 | m3/s |
| input | model | `MW` | 0.4444 |  |
| input | model | `MW_m1` | 0.6205 |  |
| input | model | `Vd1` | 0.066 |  |
| input | model | `Vd1m1` | 0.000338 | m3 |
| input | model | `Vd2` | 0.1 |  |
| input | model | `Vd2m1` | 0.000447 |  |
| input | model | `ka` | 0.00025 | 1/s |
| input | model | `q12` | 2.778e-06 |  |
| input | model | `q1_m11` | 1.117e-07 | m3/s |
| input | model | `q21` | 2.778e-06 |  |
| input | model | `qm11_m12` | 1.458e-06 |  |
| input | model | `qm12_m11` | 1.458e-06 |  |
| output | concentration | `C_central` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_9C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Supichaya Narongchartsopon, Tiago Antunes Paz, Alessandro Di Deo, Salvatore D’Agate, Geraldo Duarte, Vera Lucia Lanchote et al. Implications of the changes in the pharmacokinetics of raltegravir in pregnant and post-partum women undergoing antiretroviral therapy against HIV infection. PAGE 32 (2024) (2024).

**This record:** Pharmacolibrary, model `Raltegravir_Narongchartsopon2024_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference>

```bibtex
@misc{pharmacolibrary_RaltegravirNarongchartsopon2024reference,
  title  = {{Pharmacolibrary model Raltegravir_Narongchartsopon2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 800 mg, single dose, first-order absorption (ka 0.9 /h, F 18). _The paper's dose was not captured; the default is the WHO ATC DDD 800 mg oral (J05AJ01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_params.json" metaurl="assets/fmu/PK_3M_9C.vr.json" wasmurl="assets/fmu/PK_3M_9C.js" controlsurl="drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference/Raltegravir_Narongchartsopon2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_9C` · parameters `Raltegravir_Narongchartsopon2024_reference_params.json` · controls `Raltegravir_Narongchartsopon2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Braltegravir%5D%20Raltegravir_Narongchartsopon2024_reference&amp;body=Drug%3A%20raltegravir%0ARecord%3A%20Raltegravir_Narongchartsopon2024_reference%0APaper%3A%20Narongchartsopon_2024_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_raltegravir%2FRaltegravir_Narongchartsopon2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 06:54 UTC</sub>
