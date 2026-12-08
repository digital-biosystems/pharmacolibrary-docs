<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01X&quot;,&quot;href&quot;:&quot;atc/J01X.md&quot;},{&quot;label&quot;:&quot;fosfomycin&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/&quot;},{&quot;label&quot;:&quot;Kane_2021_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fosfomycin_Cojutti2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Cojutti_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_Cojutti2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium&quot;,&quot;label&quot;:&quot;Isla_2024_nlmixr2lib_fosfomycincalcium&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fosfomycin_OrtizZacarias2018_nlmixr2lib_iv&quot;,&quot;label&quot;:&quot;OrtizZacarias_2018_nlmixr2lib_iv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_OrtizZacarias2018_nlmixr2lib_iv.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fosfomycin — `Fosfomycin_Kane2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q49 unit hr ([time]) vs 1 / [time]; Q307 unit /day (1 / [time]) vs [mass] / [time].

<div class="pk-model-meta" hidden drug="fosfomycin" model-id="Fosfomycin_Kane2021_reference" status="rejected" stale="false" population="neonates" measured-compound="fosfomycin" parameterization="mechanistic" topology="1C"></div>

## Citation
Zoe Kane, Silke Gastine, Phoebe Williams, Sally Ellis, James A Berkley, Christina Obiero et al. Development of a neonatal plasma and cerebrospinal fluid (CSF) population PK model for fosfomycin. PAGE 29 (2021) (2021).

## Population and dosing

**Population:** neonates · condition neonatal infection · age group neonate · n = 61.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_fosfomycin v_fosfomycin auc_ext_fosfomycin kabs_fosfomycin t1_2_fosfomycin r1_fosfomycin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL | CL | 8.9 | L/hr |
| Vc | V | 19.1 | L |
| F% | AUC%ext | 48 |  |
| Ka | kabs | 0.1 | hr |
| BETA phase half life | t1/2β | 2.3 | hr |
| rate of short-term maturation post birth | R1 | 0.12 | /day |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fosfomycin/Fosfomycin_Kane2021_reference/Fosfomycin_Kane2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.692). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q49 unit hr ([time]) vs 1 / [time]; Q307 unit /day (1 / [time]) vs [mass] / [time].**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — fosfomycin: CL 8.9 L/hr, V 19.1 L, AUC%ext 48, kabs 0.1 hr, t1/2β 2.3 hr, R1 0.12 /day.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of f%: this record has 48, the second reading none; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 8.9 | L/hr | 2.472e-06 | m3/s | l/h | exact (1) | Kane_2021_PAGE:abstract |
| Vc | `Q61` · V | 19.1 | L | 0.0191 | m3 | l | exact (1) | Kane_2021_PAGE:abstract |
| F% | `Q84` · AUC%ext | 48 |  | 48 |  |  | llm (0.6) | Kane_2021_PAGE:abstract |
| Ka | `Q49` · kabs | 0.1 | hr |  |  | h | exact (1) | Kane_2021_PAGE:abstract |
| BETA phase half life | `Q60` · t1/2β | 2.3 | hr | 8280 | s | h | half_life_rule (0.95) | Kane_2021_PAGE:abstract |
| rate of short-term maturation post birth | `Q307` · R1 | 0.12 | /day |  |  | 1/d | llm (0.6) | Kane_2021_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Ka' → Q49 (unit '[time]' vs ontology '1 / [time]') — route to review
- dropped duplicate Q22 ('fraction of clearance on the first day of life', value 0.45) — already have one for this compound
- unit_dimension_mismatch: 'rate of short-term maturation post birth' → Q307 (unit '1 / [time]' vs ontology '[mass] / [time]') — route to review
- dropped value-less row: 'volume of the CSF compartment'
- dropped value-less row: 'clearance from the central to CSF compartment'
- dropped unlinked row (NIL): 'CSF protein coefficient' — extend the ontology if this is a real PK parameter (source ['Kane_2021_PAGE:abstract'])
- dropped unlinked row (NIL): 'fraction of fosfomycin penetrating the CSF' — extend the ontology if this is a real PK parameter (source ['Kane_2021_PAGE:abstract'])
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL); Q63 (Vc)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=fosfomycin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'Vc' is the general volume)
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kane_2021_PAGE_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.692 (9/13 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f%]` | 48 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction of clearance on the first day of life]` |  | 0.45 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction of fosfomycin penetrating the csf]` |  | 0.32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of short-term maturation post birth].parameter_id` | Q307 | Q51 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kane_2021_PAGE:abstract'] |
| C5_dimension_Q307 | fail | [mass] / [time] | /day (1 / [time]) | ['Kane_2021_PAGE:abstract'] |
| C5_dimension_Q49 | fail | 1 / [time] | hr ([time]) | ['Kane_2021_PAGE:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Kane_2021_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Kane_2021_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 8.9 | ['Kane_2021_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 8.9 L/h | ['Kane_2021_PAGE:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 19.1 L | ['Kane_2021_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfosfomycin%5D%20Fosfomycin_Kane2021_reference&amp;body=Drug%3A%20fosfomycin%0ARecord%3A%20Fosfomycin_Kane2021_reference%0APaper%3A%20Kane_2021_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fosfomycin%2FFosfomycin_Kane2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 12:12 UTC</sub>
