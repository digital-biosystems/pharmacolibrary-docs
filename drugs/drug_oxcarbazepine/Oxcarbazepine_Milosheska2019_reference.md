<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;oxcarbazepine&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/&quot;},{&quot;label&quot;:&quot;Milosheska_2019_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Oxcarbazepine_Jang2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jang_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/Oxcarbazepine_Jang2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Oxcarbazepine_Milosheska2019_reference&quot;,&quot;label&quot;:&quot;Milosheska_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Oxcarbazepine_Rodrigues2016_reference&quot;,&quot;label&quot;:&quot;Rodrigues_2016_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/Oxcarbazepine_Rodrigues2016_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# oxcarbazepine — `Oxcarbazepine_Milosheska2019_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> T3_output_variable; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="oxcarbazepine" model-id="Oxcarbazepine_Milosheska2019_reference" status="rejected" stale="false" population="paediatric patients with epilepsy (0.5-3 years)" measured-compound="10-monohydroxycarbamazepine" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Daniela Milosheska, Tomaž Vovk, Robert Roškar, Zvonka Rener Primec, Barbara Gnidovec Stražišar, David Neubauer et al. Oxcarbazepine and its active metabolite 10-monohydroxycarbamazepine clearance maturation in paediatric patients with epilepsy. PAGE 28 (2019) (2019).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** paediatric patients with epilepsy (0.5-3 years) · condition epilepsy · age group child.

**Dosed compound ≠ measured compound:** dosed oxcarbazepine, measured 10-monohydroxycarbamazepine.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference/Oxcarbazepine_Milosheska2019_reference.svg" alt="Oxcarbazepine_Milosheska2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_10_monohydroxycarbamazepine clm_f_10_monohydroxycarbamazepine v1_10_monohydroxycarbamazepine v2_10_monohydroxycarbamazepine q_10_monohydroxycarbamazepine clm_f_10_monohydroxycarbamazepine_2 v_10_monohydroxycarbamazepine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ka | kabs | 0.863 | h-1 |
| CLOXC | CLm/F | 127 | L/h |
| V1,OXC | V1 | 141 | L |
| V2,OXC | V2 | 2260 | L |
| QOXC | Q | 103 | L/h |
| CLMHD | CLm/F | 0.489 | L/h |
| V1,MHD | V | 19.7 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference/Oxcarbazepine_Milosheska2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.692). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T3_output_variable; t3_topology_template (+1 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — oxcarbazepine: kabs 0.863 h-1, CLm/F 127 L/h, V1 141 L, V2 2.26e+03 L, Q 103 L/h; 10-monohydroxycarbamazepine: CLm/F 0.489 L/h, V 19.7 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has 10-monohydroxycarbamazepine, the second reading oxcarbazepine; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ka | `Q49` · kabs | 0.863 | h-1 | 0.0002397 | 1/s | 1/h | exact (1) | Milosheska_2019_PAGE:abstract |
| CLOXC | `Q351` · CLm/F | 127 | L/h | 3.528e-05 | m3/s | l/h | llm (0.6) | Milosheska_2019_PAGE:abstract |
| V1,OXC | `Q63` · V1 | 141 | L | 0.141 | m3 | l | exact (1) | Milosheska_2019_PAGE:abstract |
| V2,OXC | `Q64` · V2 | 2260 | L | 2.26 | m3 | l | exact (1) | Milosheska_2019_PAGE:abstract |
| QOXC | `Q30` · Q | 103 | L/h | 2.861e-05 | m3/s | l/h | llm (0.6) | Milosheska_2019_PAGE:abstract |
| CLMHD | `Q351` · CLm/F | 0.489 | L/h | 1.358e-07 | m3/s | l/h | exact (1) | Milosheska_2019_PAGE:abstract |
| V1,MHD | `Q61` · V | 19.7 | L | 0.0197 | m3 | l | exact (1) | Milosheska_2019_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- metabolite 10-monohydroxycarbamazepine: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite volume: 'V1,MHD' Q63→Q61 for 10-monohydroxycarbamazepine — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=10-monohydroxycarbamazepine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [1]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 7/7 row label(s) assigned, 7 linked by role; re-tagged 10-monohydroxycarbamazepine→parent ×5
- molar mass: no plausible PubChem entry for '10-monohydroxycarbamazepine' ('10-monohydroxycarbamazepine') — left in mass units
- molar mass: none found for '10-monohydroxycarbamazepine' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- engineer: parent_metabolite composite downgraded to a 1C model of the measured compound — the paper reports the metabolite's own CL and V but neither the parent's disposition nor a formation rate, so the parent sub-component could not be populated; the parent's concentration-time course is NOT produced by this model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Milosheska_2019_PAGE_metadata.yaml (7 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.692 (9/13 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[clmhd].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[cloxc].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | 10-monohydroxycarbamazepine | oxcarbazepine | mismatch |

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
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Milosheska_2019_PAGE:abstract'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Milosheska_2019_PAGE:abstract'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Milosheska_2019_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Milosheska_2019_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Milosheska_2019_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Milosheska_2019_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Milosheska_2019_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 19.7 L | ['Milosheska_2019_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 141 L | ['Milosheska_2019_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.26e+03 L | ['Milosheska_2019_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | fail | Metabolite_C (measured=10-monohydroxycarbamazepine) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | parent_metabolite → PK_3M_9C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.692 (9 of 13 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.692 | cross-check contradicted by a second reader: verdict disputed; agreement 0.692 (9 of 13 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1000 mg, single dose, first-order absorption (ka 0.863 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 1000 mg oral (N03AF02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference/Oxcarbazepine_Milosheska2019_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference/Oxcarbazepine_Milosheska2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Oxcarbazepine_Milosheska2019_reference_params.json` · controls `Oxcarbazepine_Milosheska2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxcarbazepine%5D%20Oxcarbazepine_Milosheska2019_reference&amp;body=Drug%3A%20oxcarbazepine%0ARecord%3A%20Oxcarbazepine_Milosheska2019_reference%0APaper%3A%20Milosheska_2019_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oxcarbazepine%2FOxcarbazepine_Milosheska2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 14:52 UTC</sub>
