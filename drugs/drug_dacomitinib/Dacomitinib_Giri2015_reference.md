<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;dacomitinib&quot;,&quot;href&quot;:&quot;drugs/drug_dacomitinib/&quot;},{&quot;label&quot;:&quot;Giri_2015_ACoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dacomitinib_RuizGarcia2020_estimate_rse&quot;,&quot;label&quot;:&quot;Ruiz-Garcia_2020_estimate_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dacomitinib/Dacomitinib_RuizGarcia2020_estimate_rse.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dacomitinib_RuizGarcia2020_parameter_estimate&quot;,&quot;label&quot;:&quot;Ruiz-Garcia_2020_parameter_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dacomitinib/Dacomitinib_RuizGarcia2020_parameter_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dacomitinib_Giri2015_reference&quot;,&quot;label&quot;:&quot;Giri_2015_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dacomitinib/Dacomitinib_Giri2015_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# dacomitinib — `Dacomitinib_Giri2015_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> T3_output_variable; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="dacomitinib" model-id="Dacomitinib_Giri2015_reference" status="rejected" stale="false" population="healthy volunteers and patients with advanced solid tumors" measured-compound="dacomitinib" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Nagdeep Giri, Richard Upton, Diane R. Mould, Carlo L. Bello, Michael A. Amantea. Population Pharmacokinetic Model (PopPK) for Dacomitinib and its Metabolite in Healthy Volunteers (HV) and Patients with Advanced Solid Tumors (2015).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers and patients with advanced solid tumors · condition healthy and advanced solid tumors · age group adult · n = 1078.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_dacomitinib/Dacomitinib_Giri2015_reference/Dacomitinib_Giri2015_reference.svg" alt="Dacomitinib_Giri2015_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_dacomitinib v1_dacomitinib q_dacomitinib v2_dacomitinib fab_dacomitinib mtt_dacomitinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Clearance | CL | 23.7 | L/h |
| Central volume | V1 | 283 | L |
| Inter-compartment clearance | Q | 101 | L/h |
| Peripheral volume | V2 | 1630 | L |
| Bioavailability (logit) | Fab | 3.34 | 12.8 |
| Mean transit time | MTT | 10.2 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dacomitinib/Dacomitinib_Giri2015_reference/Dacomitinib_Giri2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.909). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T3_output_variable; t3_topology_template (+1 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — dacomitinib: CL 23.7 L/h, V1 283 L, Q 101 L/h, V2 1.63e+03 L, Fab 3.34 12.8, MTT 10.2 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has dacomitinib → metabolite (metabolism), the second reading dacomitinib → dacomitinib metabolite (metabolism). That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Clearance | `Q22` · CL | 23.7 | L/h | 6.583e-06 | m3/s | l/h | exact (1) | Giri_2015_ACoP:abstract, Giri_2015_ACoP:abstract |
| Central volume | `Q63` · V1 | 283 | L | 0.283 | m3 | l | exact (1) | Giri_2015_ACoP:abstract, Giri_2015_ACoP:abstract |
| Inter-compartment clearance | `Q30` · Q | 101 | L/h | 2.806e-05 | m3/s | l/h | llm_corrected (0.6) | Giri_2015_ACoP:abstract, Giri_2015_ACoP:abstract |
| Peripheral volume | `Q64` · V2 | 1630 | L | 1.63 | m3 | l | exact (1) | Giri_2015_ACoP:abstract |
| Bioavailability (logit) | `Q40` · Fab | 3.34 | 12.8 |  |  |  | exact (1) | Giri_2015_ACoP:abstract, Giri_2015_ACoP:abstract |
| Mean transit time | `Q81` · MTT | 10.2 | h | 3.672e+04 | s | h | exact (1) | Giri_2015_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- dropped unlinked row (NIL): 'Fraction of dacomitinib clearance (CL) going for metabolite formation (FMET)' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of FOOD on MTT' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of FOOD on LGT1' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of CYP2D6 on CL' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of PPI on LGT1' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of PPI MTT' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of WT on CL' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of WT on V1' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of ECOG 1 on CL' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of ECOG 2 on CL' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- dropped unlinked row (NIL): 'Effect of ECOG 3 on CL' — extend the ontology if this is a real PK parameter (source ['Giri_2015_ACoP:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=dacomitinib
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [0]
- status held at "Needs review" — not promoted
- row roles: 2 per-group rows of none residual_error but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=compartmental; 20/20 row label(s) assigned, 7 linked by role; re-tagged dacomitinib→parent ×20
- molar mass: none found for 'metabolite' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- engineer: parent → metabolite not buildable on PK_3M_9C (None) — the measured compound's 1-compartment model instead

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Giri_2015_ACoP_metadata.yaml (24 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.909 (10/11 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['dacomitinib', 'metabolite', 'metabolism']] | [['dacomitinib', 'dacomitinib metabolite', 'metabolism']] | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Giri_2015_ACoP:abstract', 'Giri_2015_ACoP:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Giri_2015_ACoP:abstract', 'Giri_2015_ACoP:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Giri_2015_ACoP:abstract', 'Giri_2015_ACoP:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Giri_2015_ACoP:abstract'] |
| C5_dimension_Q81 | pass | [time] |  | ['Giri_2015_ACoP:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 23.7 | ['Giri_2015_ACoP:abstract', 'Giri_2015_ACoP:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 23.7 L/h | ['Giri_2015_ACoP:abstract', 'Giri_2015_ACoP:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 283 L | ['Giri_2015_ACoP:abstract', 'Giri_2015_ACoP:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.63e+03 L | ['Giri_2015_ACoP:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | fail | Metabolite_C (measured=dacomitinib) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | parent_metabolite → PK_3M_9C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.909 (10 of 11 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.909 | cross-check contradicted by a second reader: verdict disputed; agreement 0.909 (10 of 11 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_dacomitinib/Dacomitinib_Giri2015_reference/Dacomitinib_Giri2015_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_dacomitinib/Dacomitinib_Giri2015_reference/Dacomitinib_Giri2015_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Dacomitinib_Giri2015_reference_params.json` · controls `Dacomitinib_Giri2015_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdacomitinib%5D%20Dacomitinib_Giri2015_reference&amp;body=Drug%3A%20dacomitinib%0ARecord%3A%20Dacomitinib_Giri2015_reference%0APaper%3A%20Giri_2015_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dacomitinib%2FDacomitinib_Giri2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 22:01 UTC</sub>
