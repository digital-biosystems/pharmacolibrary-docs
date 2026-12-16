<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;tenofovir alafenamide&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir_alafenamide/&quot;},{&quot;label&quot;:&quot;Kawakatsu_2026_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TenofovirAlafenamide_Ackaert2021_reference&quot;,&quot;label&quot;:&quot;Ackaert_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TenofovirAlafenamide_Kawakatsu2026_reference&quot;,&quot;label&quot;:&quot;Kawakatsu_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Kawakatsu2026_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tenofovir alafenamide — `TenofovirAlafenamide_Kawakatsu2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Ka use library defaults, not estimates from this paper; t3_output_variable (+3 more).

<div class="pk-model-meta" hidden drug="tenofovir alafenamide" model-id="TenofovirAlafenamide_Kawakatsu2026_reference" status="rejected" stale="false" population="children and adolescents with HIV-1" measured-compound="tenofovir_alafenamide" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Sonoko Kawakatsu, Curtis Johnston, Jing Niu, Anita Wen, Vinicius Vieira, Xiaoning Wang. Population pharmacokinetic (popPK) analysis of tenofovir alafenamide (TAF) and tenofovir (TFV) in children with HIV-1 ≥1 month of age. PAGE 34 (2026) (2026).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** children and adolescents with HIV-1 · condition HIV-1 · age group mixed · n = 430.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Kawakatsu2026_reference/TenofovirAlafenamide_Kawakatsu2026_reference.svg" alt="TenofovirAlafenamide_Kawakatsu2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_tenofovir_alafenamide v1_tenofovir_alafenamide allometric_exponent_tenofovir_alafenamide cl_f_tenofovir v2_f_tenofovir q_f_tenofovir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| apparent clearance | CL/F | 76.7 | L/h |
| central volume (V/F) | V1 | 11.7 | L |
| allometric scaling with fixed coefficients | allometric_exponent | 0.75 | for clearances |
| apparent TFV clearance | CL/F | 37.1 | L/h |
| apparent peripheral volume | V2/F | 1580 | L |
| apparent intercompartmental clearance | Q/F | 3480 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Kawakatsu2026_reference/TenofovirAlafenamide_Kawakatsu2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.417). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Ka use library defaults, not estimates from this paper; t3_output_variable (+3 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — tenofovir alafenamide: CL/F 76.7 L/h, V1 11.7 L, allometric_exponent 0.75 for clearances; tenofovir: CL/F 37.1 L/h, V2/F 1.58e+03 L, Q/F 3.48e+03 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has tenofovir_alafenamide, the second reading tenofovir alafenamide; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| apparent clearance | `Q27` · CL/F | 76.7 | L/h | 2.131e-05 | m3/s | l/h | exact (1) | Kawakatsu_2026_PAGE:abstract |
| central volume (V/F) | `Q63` · V1 | 11.7 | L | 0.0117 | m3 | l | exact (1) | Kawakatsu_2026_PAGE:abstract |
| allometric scaling with fixed coefficients | `Q319` · allometric_exponent | 0.75 | for clearances |  |  | clearances·for | llm (0.6) | Kawakatsu_2026_PAGE:abstract |
| apparent TFV clearance | `Q27` · CL/F | 37.1 | L/h | 1.031e-05 | m3/s | l/h | exact (1) | Kawakatsu_2026_PAGE:abstract |
| apparent peripheral volume | `Q82` · V2/F | 1580 | L | 1.58 | m3 | l | exact (1) | Kawakatsu_2026_PAGE:abstract |
| apparent intercompartmental clearance | `Q69` · Q/F | 3480 | L/h | 0.0009667 | m3/s | l/h | exact (1) | Kawakatsu_2026_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| TFV apparent central volume | Q290 | exact |

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- unit_dimension_unknown: 'for clearances' (allometric_exponent)
- dropped unlinked row (NIL): 'TFV PK analysis dataset' — extend the ontology if this is a real PK parameter (source ['Kawakatsu_2026_PAGE:abstract'])
- unit_dimension_unknown: 'fixed' (V1/F)
- dropped PD-category row 'half-maximal maturity of clearance' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Kawakatsu_2026_PAGE:abstract'])
- dropped PD-category row 'Hill coefficient' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Kawakatsu_2026_PAGE:abstract'])
- dropped unlinked row (NIL): 'tablet for oral suspension' — extend the ontology if this is a real PK parameter (source ['Kawakatsu_2026_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=tenofovir_alafenamide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 11/11 row label(s) assigned, 6 linked by role; re-tagged tenofovir_alafenamide→tenofovir ×7, tenofovir_alafenamide→parent ×1
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- engineer: parent → metabolite not buildable on PK_3M_9C (None) — the measured compound's 1-compartment model instead

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kawakatsu_2026_PAGE_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.417 (5/12 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['tenofovir_alafenamide', 'tenofovir', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[allometric scaling with fixed coefficients]` | 0.75 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent intercompartmental clearance].parameter_id` | Q69 | Q30 | mismatch |
| `gpt-oss-120b` | `parameters[apparent tfv clearance]` | 37.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tfv apparent central volume]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | tenofovir_alafenamide | tenofovir alafenamide | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | tenofovir_alafenamide | tenofovir alafenamide | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Kawakatsu_2026_PAGE:abstract'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Kawakatsu_2026_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Kawakatsu_2026_PAGE:abstract'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Kawakatsu_2026_PAGE:abstract'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Kawakatsu_2026_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 76.7 L/h | ['Kawakatsu_2026_PAGE:abstract'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 37.1 L/h | ['Kawakatsu_2026_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 11.7 L | ['Kawakatsu_2026_PAGE:abstract'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 1.58e+03 L | ['Kawakatsu_2026_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | fail | Metabolite_C (measured=tenofovir_alafenamide) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_shared_parameters | pass | 3 shared param(s) bound once | bound once |  | shared params must bind one value to both compartments |
| T3_topology_template | fail | parent_metabolite → PK_3M_9C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.417 (5 of 12 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.417 | cross-check contradicted by a second reader: verdict disputed; agreement 0.417 (5 of 12 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 25 mg, single dose, first-order absorption (ka 0.5 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 25 mg oral (J05AF13) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Kawakatsu2026_reference/TenofovirAlafenamide_Kawakatsu2026_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Kawakatsu2026_reference/TenofovirAlafenamide_Kawakatsu2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `TenofovirAlafenamide_Kawakatsu2026_reference_params.json` · controls `TenofovirAlafenamide_Kawakatsu2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btenofovir_alafenamide%5D%20TenofovirAlafenamide_Kawakatsu2026_reference&amp;body=Drug%3A%20tenofovir_alafenamide%0ARecord%3A%20TenofovirAlafenamide_Kawakatsu2026_reference%0APaper%3A%20Kawakatsu_2026_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tenofovir_alafenamide%2FTenofovirAlafenamide_Kawakatsu2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 00:58 UTC</sub>
