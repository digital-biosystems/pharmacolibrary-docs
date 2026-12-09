<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02A&quot;,&quot;href&quot;:&quot;atc/N02A.md&quot;},{&quot;label&quot;:&quot;piritramide&quot;,&quot;href&quot;:&quot;drugs/drug_piritramide/&quot;},{&quot;label&quot;:&quot;Bouillon_2004 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Piritramide_Kietzmann1996_reference&quot;,&quot;label&quot;:&quot;Kietzmann_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_piritramide/Piritramide_Kietzmann1996_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Piritramide_Mller2006_reference&quot;,&quot;label&quot;:&quot;M\u00fcller_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_piritramide/Piritramide_Mller2006_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# piritramide — `Piritramide_Bouillon2004_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: k13, k31; t3_topology_template (+2 more).

<div class="pk-model-meta" hidden drug="piritramide" model-id="Piritramide_Bouillon2004_reference" status="model_quarantined" stale="false" population="intensive care patients" measured-compound="piritramide" parameterization="mechanistic" topology="2C"></div>

## Citation
Bouillon T, Groeger P, Kietzmann D. The pharmacokinetics of piritramide after prolonged administration to intensive care patients. European journal of anaesthesiology 21(9):673–678 (2004).
  ·  DOI: [10.1017/s0265021504009019](https://doi.org/10.1017/s0265021504009019)

## Population and dosing

**Population:** intensive care patients · condition intensive care · age group adult.

## Model

**Structure:** 3-compartment, IV mammillary model — template `PK_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_piritramide v2_piritramide v3_piritramide cl_piritramide q_piritramide vss_piritramide t1_2z_piritramide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| volumes of distribution V1 | V1 | 47.9 | L |
| V2 | V2 | 402 | L |
| V3 | V3 | 332 | L |
| clearances Cl1 | CL | 66.5 | L/h |
| Cl2 | Q | 215 | L/h |
| steady-state volume of distribution | Vss | 782 | L |
| terminal elimination half-life | t1/2z | 17.4 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_piritramide/Piritramide_Bouillon2004_reference/Piritramide_Bouillon2004_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.105). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: k13, k31; t3_topology_template (+2 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — piritramide: V1 47.9 L, V2 402 L, V3 332 L, CL 66.5 L/h, Q 215 L/h, Vss 782 L, t1/2z 17.4 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has piritramide, the second reading unknown; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| volumes of distribution V1 | `Q63` · V1 | 47.9 | L | 0.0479 | m3 | l | llm_confirmed (0.6) | Bouillon_2004:abstract |
| V2 | `Q64` · V2 | 402 | L | 0.402 | m3 | l | exact (1) | Bouillon_2004:abstract |
| V3 | `Q77` · V3 | 332 | L | 0.332 | m3 | l | exact (1) | Bouillon_2004:abstract |
| clearances Cl1 | `Q22` · CL | 66.5 | L/h | 1.847e-05 | m3/s | L/h | llm (0.6) | Bouillon_2004:abstract |
| Cl2 | `Q30` · Q | 215 | L/h | 5.972e-05 | m3/s | L/h | special_case (0.95) | Bouillon_2004:abstract |
| steady-state volume of distribution | `Q65` · Vss | 782 | L | 0.782 | m3 | l | llm_corrected (0.6) | Bouillon_2004:abstract |
| terminal elimination half-life | `Q57` · t1/2z | 17.4 | h | 6.264e+04 | s | h | llm (0.6) | Bouillon_2004:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'Lh(-1)' (CL)
- unit_dimension_unknown: 'Lh(-1)' (Q)
- dropped duplicate Q22 ('Cl3', value 18.4) — already have one for this compound
- implicit units: 'clearances Cl1' → L/h (from the popPK convention: 'No unit provided in text or table. Clearance is conventionally expressed in L/h, and the magnitude 66.5 is consistent wi')
- implicit units: 'Cl2' → L/h (from the popPK convention: 'No unit provided in text or table. Intercompartmental clearance (Q) is conventionally expressed in L/h, and the magnitud')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=piritramide
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Bouillon_2004_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.105 (2/19 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl1]` |  | 66.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl2]` | 215 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl2]` |  | 215 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearances cl1]` | 66.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[predicted volume of distribution]` |  | 412.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[steady-state volume of distribution]` | 782 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[steady-state volume of distribution]` |  | 782 | only_one_extracted |
| `gpt-oss-120b` | `parameters[terminal elimination half-life]` | 17.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[terminal elimination half-life]` |  | 17.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1]` |  | 47.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` | 402 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` |  | 402 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3]` | 332 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3]` |  | 332 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volumes of distribution v1]` | 47.9 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | piritramide | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | piritramide | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Bouillon_2004:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Bouillon_2004:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Bouillon_2004:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Bouillon_2004:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Bouillon_2004:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Bouillon_2004:abstract'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Bouillon_2004:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 66.5 | ['Bouillon_2004:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 66.5 L/h | ['Bouillon_2004:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 47.9 L | ['Bouillon_2004:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 402 L | ['Bouillon_2004:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 782 L | ['Bouillon_2004:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=piritramide) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | 2C → PK_2C* | PK_3C |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | topology_from_parameters: not acceptable; not_a_result: not acceptable; defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.105 (2 of 19 compared fields agree, 15 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.105 | cross-check contradicted by a second reader: verdict disputed; agreement 0.105 (2 of 19 compared fields agree, 15 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpiritramide%5D%20Piritramide_Bouillon2004_reference&amp;body=Drug%3A%20piritramide%0ARecord%3A%20Piritramide_Bouillon2004_reference%0APaper%3A%20Bouillon_2004%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_piritramide%2FPiritramide_Bouillon2004_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 05:39 UTC</sub>
