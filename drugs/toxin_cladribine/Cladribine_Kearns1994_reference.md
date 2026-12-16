<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Cladribine&quot;,&quot;href&quot;:&quot;drugs/toxin_cladribine/&quot;},{&quot;label&quot;:&quot;Kearns_1994 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cladribine_AlessiSeverini1995_reference&quot;,&quot;label&quot;:&quot;Alessi-Severini_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cladribine/Cladribine_AlessiSeverini1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cladribine_Juliusson2011_reference&quot;,&quot;label&quot;:&quot;Juliusson_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cladribine/Cladribine_Juliusson2011_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cladribine_Liliemark1997_reference&quot;,&quot;label&quot;:&quot;Liliemark_1997_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cladribine/Cladribine_Liliemark1997_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cladribine_Lindemalm2005_population_average_estimate&quot;,&quot;label&quot;:&quot;Lindemalm_2005_population_average_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cladribine/Cladribine_Lindemalm2005_population_average_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cladribine — `Cladribine_Kearns1994_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q34 unit nM ([length]) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Cladribine" model-id="Cladribine_Kearns1994_reference" status="rejected" stale="false" population="pediatric patients with acute leukemia" measured-compound="Cladribine" parameterization="mechanistic" topology="1C"></div>

## Citation
Kearns CM, Blakley RL, Santana VM, Crom WR. Pharmacokinetics of cladribine (2-chlorodeoxyadenosine) in children with acute leukemia. Cancer research 54(5):1235–1239 (1994).

## Population and dosing

**Population:** pediatric patients with acute leukemia · condition acute leukemia (relapsed or newly diagnosed) · age group child · n = 25.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_cladribine css_cladribine t1_2z_cladribine vss_cladribine clr_cladribine fe_cladribine kabs_cladribine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| clearance | CL | 39.4 | liters/h/m2 |
| steady-state plasma concentration (predicted 120-h concentration) | Css | 37.7 | nM |
| terminal phase half-life | t1/2z | 19.7 | h |
| volume of distribution at steady state | Vss | 356.6 | liters/m2 |
| renal clearance | CLR | 317.9 | ml/min/m2 |
| Renal clearance as a percentage of total systemic clearance | fe | 51.0 |  |
| absorption rate constant | kabs | 1.31 | hour-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_cladribine/Cladribine_Kearns1994_reference/Cladribine_Kearns1994_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.909). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q34 unit nM ([length]) vs [mass] / [length] ** 3.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — cladribine: CL 39.4 liters/h/m2, Css 37.7 nM, t1/2z 19.7 h, Vss 357 liters/m2, CLR 318 ml/min/m2, fe 51, kabs 1.31 hour-1.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on `parameters[renal clearance as a percentage of total systemic clearance].parameter_id`: this record has Q44, the second reading Q31. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| clearance | `Q22` · CL | 39.4 | liters/h/m2 | 1.893e-05 | m3/s | l/(h·m2) | exact (1) | Kearns_1994:abstract, Kearns_1994:abstract, Kearns_1994:abstract |
| steady-state plasma concentration (predicted 120-h concentration) | `Q34` · Css | 37.7 | nM |  |  | nM | llm (0.6) | Kearns_1994:abstract, Kearns_1994:abstract, Kearns_1994:abstract |
| terminal phase half-life | `Q57` · t1/2z | 19.7 | h | 7.092e+04 | s | h | half_life_rule (0.95) | Kearns_1994:abstract, Kearns_1994:abstract, Kearns_1994:abstract |
| volume of distribution at steady state | `Q65` · Vss | 356.6 | liters/m2 | 0.6169 | m3 | l/m2 | llm_corrected (0.6) | Kearns_1994:abstract |
| renal clearance | `Q26` · CLR | 317.9 | ml/min/m2 | 9.166e-06 | m3/s | ml/(min·m2) | exact (1) | Kearns_1994:abstract, Kearns_1994:abstract, Kearns_1994:abstract |
| Renal clearance as a percentage of total systemic clearance | `Q44` · fe | 51.0 |  | 0.51 |  |  | llm_corrected (0.6) | Kearns_1994:abstract, Kearns_1994:abstract, Kearns_1994:abstract |
| absorption rate constant | `Q49` · kabs | 1.31 | hour-1 | 0.0003639 | 1/s | 1/h | review_gapfill (0.7) | Lindemalm_2005:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'steady-state plasma concentration (predicted 120-h concentration)' → Q34 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- 'Renal clearance as a percentage of total systemic clearance' → Q44: printed without a unit and above 1 — read as a percentage
- dropped duplicate Q57 ('half-life', value '20.05') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Cladribine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Lindemalm_2005's review values (primary lacked it)
- skipped review gap-fill of TLAG from Savic_2017: its label names a different analyte ('phase') — 'Lag time for phase III, h'

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kearns_1994_metadata.yaml (17 record(s)); values are summary statistics, not a fitted model
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.909 (10/11 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[renal clearance as a percentage of total systemic clearance].parameter_id` | Q44 | Q31 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kearns_1994:abstract', 'Kearns_1994:abstract', 'Kearns_1994:abstract'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Kearns_1994:abstract', 'Kearns_1994:abstract', 'Kearns_1994:abstract'] |
| C5_dimension_Q34 | fail | [mass] / [length] ** 3 | nM ([length]) | ['Kearns_1994:abstract', 'Kearns_1994:abstract', 'Kearns_1994:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Lindemalm_2005:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kearns_1994:abstract', 'Kearns_1994:abstract', 'Kearns_1994:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Kearns_1994:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 39.4 | ['Kearns_1994:abstract', 'Kearns_1994:abstract', 'Kearns_1994:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 68.2 L/h | ['Kearns_1994:abstract', 'Kearns_1994:abstract', 'Kearns_1994:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 617 L | ['Kearns_1994:abstract'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcladribine%5D%20Cladribine_Kearns1994_reference&amp;body=Drug%3A%20cladribine%0ARecord%3A%20Cladribine_Kearns1994_reference%0APaper%3A%20Kearns_1994%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cladribine%2FCladribine_Kearns1994_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 10:32 UTC</sub>
