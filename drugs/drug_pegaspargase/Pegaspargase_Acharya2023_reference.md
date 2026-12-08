<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;pegaspargase&quot;,&quot;href&quot;:&quot;drugs/drug_pegaspargase/&quot;},{&quot;label&quot;:&quot;Acharya_2023_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# pegaspargase — `Pegaspargase_Acharya2023_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q354 unit U/m2 ([mass]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="pegaspargase" model-id="Pegaspargase_Acharya2023_reference" status="rejected" stale="false" population="Japanese and non-Japanese patients with acute lymphoblastic leukemia" measured-compound="asparaginase activity" parameterization="mechanistic" topology="1C"></div>

## Citation
Chayan Acharya, Céline Sarr, Adrien Tessier. Population PK analysis of Pegaspargase in Japanese and non-Japanese patients with acute lymphoblastic leukemia. PAGE 31 (2023) (2023).

## Population and dosing

**Population:** Japanese and non-Japanese patients with acute lymphoblastic leukemia · condition acute lymphoblastic leukemia · age group mixed.

**Dosed compound ≠ measured compound:** dosed Pegaspargase, measured asparaginase activity.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_asparaginase_activity km_asparaginase_activity auc_asparaginase_activity auct_asparaginase_activity clnorm_asparaginase_activity"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL | CL | 0.00238 | L/h |
| Km | Km | 80.5 | U/L |
| higher area under the activity-time curve up to day 25 (AUC0-25d) | AUC | 18.7 | AUC0-25d |
| day 46 (AUC0-46d) | AUCt | 20.1 | AUC0-46d |
| BSA adjusted dose level | CLnorm | 2500 | U/m2 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_pegaspargase/Pegaspargase_Acharya2023_reference/Pegaspargase_Acharya2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.667). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q354 unit U/m2 ([mass]) vs [length] ** 3 / [time].**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is pegaspargase's own; they describe asparaginase activity. Extracted — asparaginase activity: CL 0.00238 L/h, Km 80.5 U/L, AUC 18.7 AUC0-25d, AUCt 20.1 AUC0-46d, CLnorm 2.5e+03 U/m2.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of bsa adjusted dose level: this record has 2500, the second reading none; it also differs on 2 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 0.00238 | L/h | 6.611e-10 | m3/s | l/h | exact (1) | Acharya_2023_PAGE:abstract, Acharya_2023_PAGE:abstract |
| Km | `Q1` · Km | 80.5 | U/L |  |  | u/l | exact (1) | Acharya_2023_PAGE:abstract, Acharya_2023_PAGE:abstract |
| higher area under the activity-time curve up to day 25 (AUC0-25d) | `Q88` · AUC | 18.7 | AUC0-25d |  |  | d·auc0-25 | llm (0.6) | Acharya_2023_PAGE:abstract |
| day 46 (AUC0-46d) | `Q19` · AUCt | 20.1 | AUC0-46d |  |  | d·auc0-46 | llm (0.6) | Acharya_2023_PAGE:abstract |
| BSA adjusted dose level | `Q354` · CLnorm | 2500 | U/m2 |  |  | u/m2 | llm (0.6) | Acharya_2023_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('lower CL', value 41) — already have one for this compound
- dropped duplicate Q1 ('lower Km', value 83) — already have one for this compound
- unit_dimension_unknown: 'AUC0-25d' (AUC)
- unit_dimension_unknown: 'AUC0-46d' (AUCt)
- dropped unlinked row (NIL): 'BSA' — extend the ontology if this is a real PK parameter (source ['Acharya_2023_PAGE:abstract'])
- unit_dimension_mismatch: 'BSA adjusted dose level' → Q354 (unit '[mass]' vs ontology '[length] ** 3 / [time]') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=asparaginase activity
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'pegaspargase' — its concentrations stay mass-only
- molar mass: none found for 'asparaginase activity' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures 'asparaginase activity', not pegaspargase — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Acharya_2023_PAGE_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.667 (6/9 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bsa adjusted dose level]` | 2500 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[day 46]` | 20.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[higher area under the activity-time curve up to day 25]` | 18.7 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Acharya_2023_PAGE:abstract', 'Acharya_2023_PAGE:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Acharya_2023_PAGE:abstract', 'Acharya_2023_PAGE:abstract'] |
| C5_dimension_Q354 | fail | [length] ** 3 / [time] | U/m2 ([mass]) | ['Acharya_2023_PAGE:abstract'] |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 | AUC0-46d | ['Acharya_2023_PAGE:abstract'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | AUC0-25d | ['Acharya_2023_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.00238 | ['Acharya_2023_PAGE:abstract', 'Acharya_2023_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00238 L/h | ['Acharya_2023_PAGE:abstract', 'Acharya_2023_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpegaspargase%5D%20Pegaspargase_Acharya2023_reference&amp;body=Drug%3A%20pegaspargase%0ARecord%3A%20Pegaspargase_Acharya2023_reference%0APaper%3A%20Acharya_2023_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pegaspargase%2FPegaspargase_Acharya2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 09:18 UTC</sub>
