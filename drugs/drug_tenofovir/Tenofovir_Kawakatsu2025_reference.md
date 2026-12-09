<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tenofovir&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/&quot;},{&quot;label&quot;:&quot;Kawakatsu_2025_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tenofovir_Chaturvedula2012_reference&quot;,&quot;label&quot;:&quot;Chaturvedula_2012_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Chaturvedula2012_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tenofovir_Lu2016_nlmixr2lib_combined&quot;,&quot;label&quot;:&quot;Lu_2016_nlmixr2lib_combined&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Lu2016_nlmixr2lib_combined.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tenofovir_Lu2016_nlmixr2lib_prdi&quot;,&quot;label&quot;:&quot;Lu_2016_nlmixr2lib_prdi&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Lu2016_nlmixr2lib_prdi.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tenofovir_Thoueille2023_nlmixr2lib_full&quot;,&quot;label&quot;:&quot;Thoueille_2023_nlmixr2lib_full&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Thoueille2023_nlmixr2lib_full.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tenofovir_Thoueille2023_nlmixr2lib_reduced&quot;,&quot;label&quot;:&quot;Thoueille_2023_nlmixr2lib_reduced&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Thoueille2023_nlmixr2lib_reduced.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tenofovir_Jullien2005_reference&quot;,&quot;label&quot;:&quot;Jullien_2005_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Jullien2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tenofovir_Thoueille2022_reference&quot;,&quot;label&quot;:&quot;Thoueille_2022_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir/Tenofovir_Thoueille2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Tenofovir — `Tenofovir_Kawakatsu2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model); parameter(s) whose unit cannot belong to their code left out: 'apparent intercompartmental clearance' 3780 L ≠ Q69.

<div class="pk-model-meta" hidden drug="Tenofovir" model-id="Tenofovir_Kawakatsu2025_reference" status="needs_review" stale="false" population="children and adolescents with HIV-1" measured-compound="tenofovir" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Sonoko Kawakatsu, Yanan Zheng, Anita Wen, Vinicius Adriano Vieira, Xiaoning Wang. Population Pharmacokinetic Analysis of Tenofovir Alafenamide (TAF) and Tenofovir (TFV) in Adolescents and Children with HIV-1. PAGE 33 (2025) (2025).

## Population and dosing

**Population:** children and adolescents with HIV-1 · condition HIV-1 · age group mixed.

**Dosed compound ≠ measured compound:** dosed tenofovir alafenamide, measured tenofovir.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CLm/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_tenofovir v1_tenofovir clm_f_tenofovir_2 v2_f_tenofovir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| apparent clearance | CLm/F | 30.8 | L/h |
| central volume (V/F) | V1 | 28.0 | L |
| apparent TFV clearance | CLm/F | 10.5 | L/h |
| apparent peripheral volume | V2/F | 871 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tenofovir/Tenofovir_Kawakatsu2025_reference/Tenofovir_Kawakatsu2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.455). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model); parameter(s) whose unit cannot belong to their code left out: 'apparent intercompartmental clearance' 3780 L ≠ Q69.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — tenofovir: CLm/F 30.8 L/h, V1 28 L, CLm/F 10.5 L/h, V2/F 871 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has tenofovir alafenamide, the second reading Tenofovir alafenamide (TAF); it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| apparent clearance | `Q351` · CLm/F | 30.8 | L/h | 8.556e-06 | m3/s | l/h | exact (1) | Kawakatsu_2025_PAGE:abstract |
| central volume (V/F) | `Q63` · V1 | 28.0 | L | 0.028 | m3 | l | exact (1) | Kawakatsu_2025_PAGE:abstract |
| apparent TFV clearance | `Q351` · CLm/F | 10.5 | L/h | 2.917e-06 | m3/s | l/h | exact (1) | Kawakatsu_2025_PAGE:abstract |
| apparent peripheral volume | `Q82` · V2/F | 871 | L | 0.871 | m3 | l | exact (1) | Kawakatsu_2025_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped value-less row: 'fixed coefficients (0.75 for clearances, 1 for volumes)'
- unit_dimension_mismatch: 'apparent intercompartmental clearance' → Q69 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'apparent intercompartmental clearance' left out of the parameters: its unit 'L' cannot be Q69 (Q/F) — see dimension_conflicts
- metabolite tenofovir: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=tenofovir
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [1]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 6/6 row label(s) assigned, 5 linked by role; re-tagged tenofovir→parent ×2
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kawakatsu_2025_PAGE_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.455 (5/11 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['tenofovir alafenamide', 'tenofovir', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[apparent clearance].parameter_id` | Q351 | Q27 | mismatch |
| `gpt-oss-120b` | `parameters[apparent intercompartmental clearance].parameter_id` | Q69 | Q30 | mismatch |
| `gpt-oss-120b` | `parameters[apparent tfv clearance]` | 10.5 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | tenofovir alafenamide | Tenofovir alafenamide (TAF) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | tenofovir | Tenofovir (TFV) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Kawakatsu_2025_PAGE:abstract'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Kawakatsu_2025_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Kawakatsu_2025_PAGE:abstract'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Kawakatsu_2025_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 28 L | ['Kawakatsu_2025_PAGE:abstract'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 871 L | ['Kawakatsu_2025_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btenofovir%5D%20Tenofovir_Kawakatsu2025_reference&amp;body=Drug%3A%20tenofovir%0ARecord%3A%20Tenofovir_Kawakatsu2025_reference%0APaper%3A%20Kawakatsu_2025_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tenofovir%2FTenofovir_Kawakatsu2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 03:23 UTC</sub>
