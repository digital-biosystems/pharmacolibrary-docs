<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;sunitinib&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/&quot;},{&quot;label&quot;:&quot;AitOudhia_2013_ACoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sunitinib_Henriques2021_reference&quot;,&quot;label&quot;:&quot;Henriques_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Henriques2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sunitinib_Khosravan2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Khosravan_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Khosravan2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sunitinib_Wang2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wang_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Wang2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sunitinib_Wang2020_nlmixr2lib_ast&quot;,&quot;label&quot;:&quot;Wang_2020_nlmixr2lib_ast&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Wang2020_nlmixr2lib_ast.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sunitinib_Wang2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wang_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Wang2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sunitinib_Naeem2024_reference&quot;,&quot;label&quot;:&quot;Naeem_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Naeem2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sunitinib_Wang2020_reference&quot;,&quot;label&quot;:&quot;Wang_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sunitinib/Sunitinib_Wang2020_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sunitinib — `Sunitinib_AitOudhia2013_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: Vdp; t3_topology_template (+2 more).

<div class="pk-model-meta" hidden drug="sunitinib" model-id="Sunitinib_AitOudhia2013_reference" status="model_quarantined" stale="false" population="patients with unresectable hepatocellular carcinoma" measured-compound="sunitinib" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Sihem Ait-Oudhia, Donald E. Mager, Robert M. Straubinger, Garin Tomaszewski, Adrienne Groman, Patricia Zagst et al. Bridging Sunitinib Exposure and Time-to-tumor Progression in Hepatocellular Carcinoma Patients by Mathematical Modeling of an Angiogenic Biomarker (2013).

## Population and dosing

**Population:** patients with unresectable hepatocellular carcinoma · condition hepatocellular carcinoma · age group adult.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_sunitinib v_sunitinib q_sunitinib cl_su12662 v_sunitinib_2 v_su12662 equation_variable_sunitinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| The apparent clearance of the drug and its metabolite (CLD, CLM) were estimated at | CLm/F | 30.3 | L/h |
| Their corresponding apparent volumes of distribution (VD, VM) were | V | 1 | L |
| CLD | Q | 37.4 | L/h |
| CLM | CL | 51 | L/h |
| VD | V | 44.7 | L |
| VM | V | 64.8 | L |
| a | equation variable | 21 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sunitinib/Sunitinib_AitOudhia2013_reference/Sunitinib_AitOudhia2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.231). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: Vdp; t3_topology_template (+2 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — sunitinib: CLm/F 30.3 L/h, V 1 L, Q 37.4 L/h, V 44.7 L; SU12662: CL 51 L/h, V 64.8 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has sunitinib → su12662 (metabolism), the second reading none; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| The apparent clearance of the drug and its metabolite (CLD, CLM) were estimated at | `Q351` · CLm/F | 30.3 | L/h | 8.417e-06 | m3/s | l/h | llm_corrected (0.6) | AitOudhia_2013_ACoP:abstract, AitOudhia_2013_ACoP:abstract |
| Their corresponding apparent volumes of distribution (VD, VM) were | `Q61` · V | 1 | L | 0.001 | m3 | l | llm_confirmed (0.6) | AitOudhia_2013_ACoP:abstract, AitOudhia_2013_ACoP:abstract |
| CLD | `Q30` · Q | 37.4 | L/h | 1.039e-05 | m3/s | L/h | exact (1) | AitOudhia_2013_ACoP:abstract |
| CLM | `Q22` · CL | 51 | L/h | 1.417e-05 | m3/s | L/h | exact (1) | AitOudhia_2013_ACoP:abstract |
| VD | `Q61` · V | 44.7 | L | 0.0447 | m3 | l | exact (1) | AitOudhia_2013_ACoP:abstract |
| VM | `Q61` · V | 64.8 | L | 0.0648 | m3 | L | exact (1) | AitOudhia_2013_ACoP:abstract |
| a | `Q900` · equation variable | 21 |  | 21 |  |  | llm (0.6) | AitOudhia_2013_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped biomarker row 'The half-life of sVEGFR2 in plasma calculated at' → Q57 (sVEGFR2) — the endogenous biomarker's turnover belongs to scholarpd, not the drug's PK model (source ['AitOudhia_2013_ACoP:abstract'])
- dropped PD-category row 'Imax' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['AitOudhia_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'DIC50' — extend the ontology if this is a real PK parameter (source ['AitOudhia_2013_ACoP:abstract', 'AitOudhia_2013_ACoP:abstract'])
- unit inherited for V (Q61): 'L' from a same-Q-code sibling (this row's label had no unit)
- implicit units: 'CLD' → L/h (from the popPK convention: 'Intercompartmental clearance is an apparent clearance parameter. The value 37.4 is consistent with a magnitude of liters')
- implicit units: 'CLM' → L/h (from the popPK convention: 'Total clearance (CL) is universally reported in volume per time. The value 51 is consistent with liters per hour (L/h).')
- implicit units: 'VM' → L (from the popPK convention: 'Volume of distribution (V) is a volume parameter. The value 64.8 is consistent with liters (L).')
- metabolite volume: 'VM' Q63→Q61 for SU12662 — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=sunitinib
- template fit: none — other model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=other; 10/10 row label(s) assigned, 4 linked by role; re-tagged sunitinib→sVEGFR2 ×4, sunitinib→parent ×2, sunitinib→SU12662 ×2
- molar mass: none found for 'SU12662' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in AitOudhia_2013_ACoP_metadata.yaml (13 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.231 (3/13 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['sunitinib', 'su12662', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[a]` | 21 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cld].value` | 37.4 | 30.3 | mismatch |
| `gpt-oss-120b` | `parameters[clm].parameter_id` | Q22 | Q351 | mismatch |
| `gpt-oss-120b` | `parameters[clm].value` | 51 | 19.7 | mismatch |
| `gpt-oss-120b` | `parameters[half-life of svegfr2 in plasma]` |  | 4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[the apparent clearance of the drug and its metabolite (cld, clm) were estimated at]` | 30.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[their corresponding apparent volumes of distribution (vd, vm) were]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd]` | 44.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vm]` | 64.8 |  | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['AitOudhia_2013_ACoP:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['AitOudhia_2013_ACoP:abstract'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['AitOudhia_2013_ACoP:abstract', 'AitOudhia_2013_ACoP:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['AitOudhia_2013_ACoP:abstract', 'AitOudhia_2013_ACoP:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['AitOudhia_2013_ACoP:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 51 L/h | ['AitOudhia_2013_ACoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 1 L | ['AitOudhia_2013_ACoP:abstract', 'AitOudhia_2013_ACoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 44.7 L | ['AitOudhia_2013_ACoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 64.8 L | ['AitOudhia_2013_ACoP:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | parent_metabolite → PK_3M_9C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.231 (3 of 13 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.231 | cross-check contradicted by a second reader: verdict disputed; agreement 0.231 (3 of 13 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsunitinib%5D%20Sunitinib_AitOudhia2013_reference&amp;body=Drug%3A%20sunitinib%0ARecord%3A%20Sunitinib_AitOudhia2013_reference%0APaper%3A%20AitOudhia_2013_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sunitinib%2FSunitinib_AitOudhia2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 17:24 UTC</sub>
