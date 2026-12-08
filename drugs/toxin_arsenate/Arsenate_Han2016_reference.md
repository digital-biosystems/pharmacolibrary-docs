<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Arsenate&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenate/&quot;},{&quot;label&quot;:&quot;Han_2016 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Arsenate_Diacomanolis2014_reference&quot;,&quot;label&quot;:&quot;Diacomanolis_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenate/Arsenate_Diacomanolis2014_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Arsenate_Xiong2021_reference&quot;,&quot;label&quot;:&quot;Xiong_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenate/Arsenate_Xiong2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Arsenate_Diacomanolis2013_reference&quot;,&quot;label&quot;:&quot;Diacomanolis_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenate/Arsenate_Diacomanolis2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Arsenate_Vahter1995_reference&quot;,&quot;label&quot;:&quot;Vahter_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenate/Arsenate_Vahter1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Arsenate_Han2016_reference&quot;,&quot;label&quot;:&quot;Han_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenate/Arsenate_Han2016_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Arsenate — `Arsenate_Han2016_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record was rejected because the source paper was misidentified as modeling a different drug, not arsenate.

<div class="pk-model-meta" hidden drug="Arsenate" model-id="Arsenate_Han2016_reference" status="rejected" stale="false" population="rats" measured-compound="Arsenic speciation (As(III)" parameterization="mechanistic" topology="retention"></div>

## Citation
Han X, Luo J, Zhou W, Yang S, Yang M. Determination and pharmacokinetic properties of arsenic speciation in Xiao-Er-Zhi-Bao-Wan by high-performance liquid chromatography with inductively coupled plasma mass spectrometry. Journal of separation science 39(20):3852–3859 (2016).
  ·  DOI: [10.1002/jssc.201600325](https://doi.org/10.1002/jssc.201600325)

## Population and dosing

**Population:** rats · condition oral administration.

**Dosed compound ≠ measured compound:** dosed Xiao-Er-Zhi-Bao-Wan, measured Arsenic speciation (As(III).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_as_v t1_2z_as_iii t1_2z_dimethyl_arsenic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 values of As(V) | t1/2z | 3.4 | h |
| t1/2 values of As(III) | t1/2z | 14.3 | h |
| t1/2 values of ... dimethyl arsenic acid | t1/2z | 19.9 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_arsenate/Arsenate_Han2016_reference/Arsenate_Han2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.167). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because the source paper was misidentified as modeling a different drug, not arsenate.**

The cross-check failed with an agreement of only 0.167, where the second reader identified the paper subject as arsenate (As(V)) while this record listed Xiao-Er-Zhi-Bao-Wan. The record was derived from the abstract only, so it relies on summary statistics rather than a fitted model. Disagreements also arose over which specific half-life values were attributed to which arsenic species. Extracted — As(V): t1/2z 3.4 h; As(III): t1/2z 14.3 h; Dimethyl arsenic acid: t1/2z 19.9 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Xiao-Er-Zhi-Bao-Wan, the second reading arsenate (As(V)); it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 values of As(V) | `Q57` · t1/2z | 3.4 | h | 1.224e+04 | s | h | llm_confirmed (0.6) | Han_2016:abstract, Han_2016:abstract |
| t1/2 values of As(III) | `Q57` · t1/2z | 14.3 | h | 5.148e+04 | s | h | llm_confirmed (0.6) | Han_2016:abstract, Han_2016:abstract |
| t1/2 values of ... dimethyl arsenic acid | `Q57` · t1/2z | 19.9 | h | 7.164e+04 | s | h | llm_confirmed (0.6) | Han_2016:abstract, Han_2016:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 values of As(V) (Q57)

**Interpretation flags:**
- dropped unlinked row (NIL): 'average arsenic concentration' — extend the ontology if this is a real PK parameter (source ['Han_2016:abstract'])
- dropped unlinked row (NIL): 'inorganic As(III) concentrations' — extend the ontology if this is a real PK parameter (source ['Han_2016:abstract'])
- dropped unlinked row (NIL): 'As(V) concentrations' — extend the ontology if this is a real PK parameter (source ['Han_2016:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Arsenic speciation (As(III)
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 0 linked by role; re-tagged Arsenic speciation (As(III)→As(III) ×3, Arsenic speciation (As(III)→As(V) ×3, Arsenic speciation (As(III)→Dimethyl arsenic acid ×2
- molar mass: none found for 'As(V)' — its concentrations stay mass-only
- molar mass: none found for 'Dimethyl arsenic acid' — its concentrations stay mass-only
- molar mass: none found for 'Arsenic speciation (As(III)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures 'Arsenic speciation (As(III)', not arsenate — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Han_2016_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.167 (2/12 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[as(v) concentration]` |  | 45.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[average arsenic concentration]` |  | 10105.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2 of as]` |  | 14.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2 of as]` |  | 3.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2 of dimethyl arsenic acid]` |  | 19.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2 values of ... dimethyl arsenic acid]` | 19.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2 values of as]` | 14.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2 values of as]` | 3.4 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Xiao-Er-Zhi-Bao-Wan | arsenate (As(V)) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Arsenic speciation (As(III) | arsenate (As(V)) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['Han_2016:abstract', 'Han_2016:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Han_2016:abstract', 'Han_2016:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Han_2016:abstract', 'Han_2016:abstract'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | fail | arsenate (or metabolite) | paper about another drug |  | paper subject is not arsenate: the screen says the paper does not model this drug: The paper reports quantitative pharmacokinetic parameters, specifically half-lives for As(V) (arsenate), As(III), and DMA, in rats. |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | retainedFraction (measured=Arsenic speciation (As(III)) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.167 | cross-check contradicted by a second reader: verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_arsenate/Arsenate_Han2016_reference/Arsenate_Han2016_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_arsenate/Arsenate_Han2016_reference/Arsenate_Han2016_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Arsenate_Han2016_reference_params.json` · controls `Arsenate_Han2016_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barsenate%5D%20Arsenate_Han2016_reference&amp;body=Drug%3A%20arsenate%0ARecord%3A%20Arsenate_Han2016_reference%0APaper%3A%20Han_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_arsenate%2FArsenate_Han2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 06:24 UTC</sub>
