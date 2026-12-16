<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;mycophenolate mofetil&quot;,&quot;href&quot;:&quot;drugs/drug_mycophenolate_mofetil/&quot;},{&quot;label&quot;:&quot;VanHest_2006_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MycophenolateMofetil_Wei2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wei_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_Wei2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MycophenolateMofetil_Lukas2005_reference&quot;,&quot;label&quot;:&quot;Lukas_2005_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_Lukas2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MycophenolateMofetil_VanHest2006_reference&quot;,&quot;label&quot;:&quot;VanHest_2006_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_VanHest2006_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# mycophenolate mofetil — `MycophenolateMofetil_VanHest2006_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Ka use library defaults, not estimates from this paper; t3_output_variable (+3 more).

<div class="pk-model-meta" hidden drug="mycophenolate mofetil" model-id="MycophenolateMofetil_VanHest2006_reference" status="rejected" stale="false" population="renal transplant recipients" measured-compound="mycophenolic acid" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
van Hest, Reinier, Teun van Gelder, Arnold Vulto, Leslie Shaw, Ron Mathôt. Pharmacokinetic modeling of plasma protein binding of mycophenolic acid in renal transplant recipients. PAGE 15 (2006) (2006).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** renal transplant recipients · condition renal transplant · age group adult · n = 88.

**Dosed compound ≠ measured compound:** dosed mycophenolate mofetil, measured mycophenolic acid.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_VanHest2006_reference/MycophenolateMofetil_VanHest2006_reference.svg" alt="MycophenolateMofetil_VanHest2006_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tlag_mycophenolic_acid v1_mycophenolic_acid clm_f_mycophenolic_acid v2_mycophenolic_acid q_mycophenolic_acid v1_mpag cl_mpag v2_mpag q_mpag fu_mycophenolic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| duration of absorption (zero order, D1) | tlag | 0.85 | h |
| unbound MPA central volume of distribution (V1u) | V1 | 3290 | L |
| unbound MPA CL (CLu) | CLm/F | 1130 | L/h |
| unbound MPA peripheral volume | V2 | 5600 | L |
| unbound MPA intercompartmental clearance | Q | 1180 | L/h |
| total MPAG central volume of distribution | V1 | 7.2 | L |
| total MPAG CL (CLmpag) | CL | 1.7 | L/h |
| total MPAG peripheral volume | V2 | 8.1 | L |
| total MPAG intercompartmental clearance | Q | 7.7 | L/h |
| θprotein binding | fu | 33 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_VanHest2006_reference/MycophenolateMofetil_VanHest2006_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.688). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Ka use library defaults, not estimates from this paper; t3_output_variable (+3 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is mycophenolate mofetil's own; they describe mycophenolic acid and MPAG. Extracted — mycophenolic acid: tlag 0.85 h, V1 3.29e+03 L, CLm/F 1.13e+03 L/h, V2 5.6e+03 L, Q 1.18e+03 L/h, fu 33 h; MPAG: V1 7.2 L, CL 1.7 L/h, V2 8.1 L, Q 7.7 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has mycophenolate mofetil → mycophenolic acid (metabolism), the second reading mycophenolate mofetil → mycophenolic acid (hydrolysis); mycophenolic acid → mpag (metabolism); it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| duration of absorption (zero order, D1) | `Q83` · tlag | 0.85 | h | 3060 | s | h | exact (1) | VanHest_2006_PAGE:abstract |
| unbound MPA central volume of distribution (V1u) | `Q63` · V1 | 3290 | L | 3.29 | m3 | l | exact (1) | VanHest_2006_PAGE:abstract |
| unbound MPA CL (CLu) | `Q351` · CLm/F | 1130 | L/h | 0.0003139 | m3/s | l/h | exact (1) | VanHest_2006_PAGE:abstract |
| unbound MPA peripheral volume | `Q64` · V2 | 5600 | L | 5.6 | m3 | l | exact (1) | VanHest_2006_PAGE:abstract |
| unbound MPA intercompartmental clearance | `Q30` · Q | 1180 | L/h | 0.0003278 | m3/s | l/h | exact (1) | VanHest_2006_PAGE:abstract |
| total MPAG central volume of distribution | `Q63` · V1 | 7.2 | L | 0.0072 | m3 | l | exact (1) | VanHest_2006_PAGE:abstract |
| total MPAG CL (CLmpag) | `Q22` · CL | 1.7 | L/h | 4.722e-07 | m3/s | l/h | exact (1) | VanHest_2006_PAGE:abstract |
| total MPAG peripheral volume | `Q64` · V2 | 8.1 | L | 0.0081 | m3 | l | exact (1) | VanHest_2006_PAGE:abstract |
| total MPAG intercompartmental clearance | `Q30` · Q | 7.7 | L/h | 2.139e-06 | m3/s | l/h | exact (1) | VanHest_2006_PAGE:abstract |
| θprotein binding | `Q46` · fu | 33 | h |  |  | h | theta_prefix (0.95) | VanHest_2006_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- dropped duplicate Q83 ('lag time', value 0.09) — already have one for this compound
- metabolite mycophenolic acid: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=mycophenolic acid
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 11/11 row label(s) assigned, 10 linked by role; re-tagged mycophenolic acid→MPAG ×4
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- engineer: parent_metabolite composite downgraded to a 1C model of the measured compound — the paper reports the metabolite's own CL and V but neither the parent's disposition nor a formation rate, so the parent sub-component could not be populated; the parent's concentration-time course is NOT produced by this model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in VanHest_2006_PAGE_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.688 (11/16 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['mycophenolate mofetil', 'mycophenolic acid', 'metabolism']] | [['mycophenolate mofetil', 'mycophenolic acid', 'hydrolysis'], ['mycophenolic acid', 'mpag', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[duration of absorption]` | 0.85 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[lag time]` |  | 0.09 | only_one_extracted |
| `gpt-oss-120b` | `parameters[unbound mpa cl].parameter_id` | Q351 | Q24 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['VanHest_2006_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['VanHest_2006_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.7 L/h | ['VanHest_2006_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.29e+03 L | ['VanHest_2006_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 7.2 L | ['VanHest_2006_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 5.6e+03 L | ['VanHest_2006_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 8.1 L | ['VanHest_2006_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | fail | Metabolite_C (measured=mycophenolic acid) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 8 scholar param(s) emitted or defaulted | 8 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | parent_metabolite → PK_3M_9C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | invented_absorption: not acceptable; input_model: not acceptable; topology_from_parameters: not acceptable; defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.688 (11 of 16 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.688 | cross-check contradicted by a second reader: verdict disputed; agreement 0.688 (11 of 16 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.5 /h, lag 51 min, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_VanHest2006_reference/MycophenolateMofetil_VanHest2006_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_mycophenolate_mofetil/MycophenolateMofetil_VanHest2006_reference/MycophenolateMofetil_VanHest2006_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `MycophenolateMofetil_VanHest2006_reference_params.json` · controls `MycophenolateMofetil_VanHest2006_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmycophenolate_mofetil%5D%20MycophenolateMofetil_VanHest2006_reference&amp;body=Drug%3A%20mycophenolate_mofetil%0ARecord%3A%20MycophenolateMofetil_VanHest2006_reference%0APaper%3A%20VanHest_2006_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mycophenolate_mofetil%2FMycophenolateMofetil_VanHest2006_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 06:57 UTC</sub>
