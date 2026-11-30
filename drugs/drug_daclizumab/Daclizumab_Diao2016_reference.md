<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;daclizumab&quot;,&quot;href&quot;:&quot;drugs/drug_daclizumab/&quot;},{&quot;label&quot;:&quot;Diao_2016 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# daclizumab — `Daclizumab_Diao2016_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="daclizumab" model-id="Daclizumab_Diao2016_reference" status="rejected" stale="false" population="healthy volunteers and subjects with multiple sclerosis" measured-compound="daclizumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Diao L, Hang Y, Othman AA, Nestorov I, Tran JQ. Population Pharmacokinetics of Daclizumab High-Yield Process in Healthy Volunteers and Subjects with Multiple Sclerosis: Analysis of Phase I-III Clinical Trials. Clinical pharmacokinetics 55(8):943–955 (2016).
  ·  DOI: [10.1007/s40262-016-0366-7](https://doi.org/10.1007/s40262-016-0366-7)

## Population and dosing

**Population:** healthy volunteers and subjects with multiple sclerosis · condition healthy and multiple sclerosis · age group adult · n = 1670.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_daclizumab v1_daclizumab v2_daclizumab tlag_daclizumab mat_daclizumab fab_daclizumab t1_2z_daclizumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL | CL | 0.212 | L/day |
| the central volume of distribution | V1 | 3.92 | L |
| The peripheral volume of distribution | V2 | 2.42 | L |
| Absorption lag time | tlag | 1.61 | h |
| mean absorption time | MAT | 7.2 | days |
| absolute bioavailability (100-300 mg SC) | Fab | 88 | % |
| daclizumab HYP terminal half-life | t1/2z | 21 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_daclizumab/Daclizumab_Diao2016_reference/Daclizumab_Diao2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.15). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — daclizumab: CL 0.212 L/day, V1 3.92 L, V2 2.42 L, tlag 1.61 h, MAT 7.2 days, Fab 88 %, t1/2z 21 days.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has daclizumab, the second reading unknown; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 0.212 | L/day | 2.454e-09 | m3/s | l/d | exact (1) | Diao_2016:abstract |
| the central volume of distribution | `Q63` · V1 | 3.92 | L | 0.00392 | m3 | l | boundary_compartment (0.9) | Diao_2016:abstract |
| The peripheral volume of distribution | `Q64` · V2 | 2.42 | L | 0.00242 | m3 | l | boundary_compartment (0.9) | Diao_2016:abstract |
| Absorption lag time | `Q83` · tlag | 1.61 | h | 5796 | s | h | exact (1) | Diao_2016:abstract |
| mean absorption time | `Q73` · MAT | 7.2 | days | 6.221e+05 | s | d | exact (1) | Diao_2016:abstract |
| absolute bioavailability (100-300 mg SC) | `Q40` · Fab | 88 | % |  |  |  | exact (1) | Diao_2016:abstract |
| daclizumab HYP terminal half-life | `Q57` · t1/2z | 21 | days | 1.814e+06 | s | d | llm (0.6) | Diao_2016:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'n' — extend the ontology if this is a real PK parameter (source ['Diao_2016:abstract'])
- covariate weight for allometric_exponent from footnote/prose kept as documentation only (['Diao_2016:abstract'])
- covariate category for IIV from footnote/prose kept as documentation only (['Diao_2016:abstract'])
- unit_dimension_mismatch: 'daclizumab HYP CL' → Q22 (unit 'dimensionless' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q22 ('daclizumab HYP CL', value 19) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=daclizumab
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'daclizumab' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Diao_2016_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.15 (3/20 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absolute bioavailability]` | 88 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[absolute bioavailability]` |  | 88 | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption lag time]` | 1.61 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption lag time]` |  | 1.61 | only_one_extracted |
| `gpt-oss-120b` | `parameters[central volume of distribution]` |  | 3.92 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 0.212 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 0.212 | only_one_extracted |
| `gpt-oss-120b` | `parameters[daclizumab hyp terminal half-life]` | 21 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean absorption time]` | 7.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean absorption time]` |  | 7.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[nab‐positive status effect on cl]` |  | 19 | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution]` |  | 2.42 | only_one_extracted |
| `gpt-oss-120b` | `parameters[terminal half-life]` |  | 21 | only_one_extracted |
| `gpt-oss-120b` | `parameters[the central volume of distribution]` | 3.92 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the peripheral volume of distribution]` | 2.42 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | daclizumab | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | daclizumab | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Diao_2016:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Diao_2016:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Diao_2016:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Diao_2016:abstract'] |
| C5_dimension_Q73 | pass | [time] |  | ['Diao_2016:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Diao_2016:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.212 | ['Diao_2016:abstract'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00883 L/h | ['Diao_2016:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.92 L | ['Diao_2016:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.42 L | ['Diao_2016:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bdaclizumab%5D%20Daclizumab_Diao2016_reference&body=Drug%3A%20daclizumab%0ARecord%3A%20Daclizumab_Diao2016_reference%0APaper%3A%20Diao_2016%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_daclizumab/Daclizumab_Diao2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 00:07 UTC</sub>
