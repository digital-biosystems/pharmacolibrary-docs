<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01B&quot;,&quot;href&quot;:&quot;atc/J01B.md&quot;},{&quot;label&quot;:&quot;thiamphenicol&quot;,&quot;href&quot;:&quot;drugs/drug_thiamphenicol/&quot;},{&quot;label&quot;:&quot;Fang_2013 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# thiamphenicol — `Thiamphenicol_Fang2013_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q19 unit mg/kg·h ([mass] / [time]) vs [mass] * [time] / [length] ** 3.

<div class="pk-model-meta" hidden drug="thiamphenicol" model-id="Thiamphenicol_Fang2013_reference" status="rejected" stale="false" population="Pacific white shrimp (Litopenaeus vannamei) in freshwater" measured-compound="thiamphenicol and florfenicol" parameterization="mechanistic" topology="1C"></div>

## Citation
Fang W, Li G, Zhou S, Li X, Hu L, Zhou J. Pharmacokinetics and tissue distribution of thiamphenicol and florfenicol in Pacific white shrimp Litopenaeus vannamei in freshwater following oral administration. Journal of aquatic animal health 25(2):83–89 (2013).
  ·  DOI: [10.1080/08997659.2012.754799](https://doi.org/10.1080/08997659.2012.754799)

## Population and dosing

**Population:** Pacific white shrimp (Litopenaeus vannamei) in freshwater · condition healthy.

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_thiamphenicol_and_florfenicol tmax_thiamphenicol_and_florfenicol t1_2ka_thiamphenicol_and_florfenicol t1_2_thiamphenicol_and_florfenicol auct_thiamphenicol_and_florfenicol mrt_thiamphenicol_and_florfenicol t1_2z_thiamphenicol_and_florfenicol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| C max | Cmax | 7.96 | μg/mL |
| T max | tmax | 2 | h |
| t 1/2ka | t1/2ka | 0.666 | h |
| t 1/2β | t1/2β | 10.659 | h |
| AUC0-t | AUCt | 29.10 | mg/kg·h |
| MRT0-t | MRT | 9.77 | h |
| t 1/2z | t1/2z | 6.84 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_thiamphenicol/Thiamphenicol_Fang2013_reference/Thiamphenicol_Fang2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.111). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q19 unit mg/kg·h ([mass] / [time]) vs [mass] * [time] / [length] ** 3.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is thiamphenicol's own; they describe thiamphenicol and florfenicol. Extracted — thiamphenicol and florfenicol: Cmax 7.96 μg/mL, tmax 2 h, t1/2ka 0.666 h, t1/2β 10.7 h, AUCt 29.1 mg/kg·h, MRT 9.77 h, t1/2z 6.84 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has thiamphenicol and florfenicol, the second reading unknown; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| C max | `Q32` · Cmax | 7.96 | μg/mL | 0.00796 | kg/m3 | µg/ml | space_fold (0.95) | Fang_2013:abstract, Fang_2013:abstract |
| T max | `Q56` · tmax | 2 | h | 7200 | s | h | space_fold (0.95) | Fang_2013:abstract |
| t 1/2ka | `Q95` · t1/2ka | 0.666 | h | 2398 | s | h | space_fold (0.95) | Fang_2013:abstract |
| t 1/2β | `Q60` · t1/2β | 10.659 | h | 3.837e+04 | s | h | half_life_rule (0.95) | Fang_2013:abstract |
| AUC0-t | `Q19` · AUCt | 29.10 | mg/kg·h |  |  | mg/(h·kg) | exact (1) | Fang_2013:abstract, Fang_2013:abstract, Fang_2013:abstract |
| MRT0-t | `Q53` · MRT | 9.77 | h | 3.517e+04 | s | h | exact (1) | Fang_2013:abstract |
| t 1/2z | `Q57` · t1/2z | 6.84 | h | 2.462e+04 | s | h | half_life_rule (0.95) | Fang_2013:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'AUC0-t' → Q19 (unit '[mass] / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'peak concentrations of THA' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q32 ('peak concentrations of THA', value '204.25') — already have one for this compound
- unit_dimension_mismatch: 'peak concentrations of FLR' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q32 ('peak concentrations of FLR', value '164.22') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=thiamphenicol and florfenicol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'thiamphenicol and florfenicol' ('thiamphenicol and florfenicol') — left in mass units
- molar mass: none found for 'thiamphenicol and florfenicol' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Fang_2013_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.111 (2/18 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc0-t]` | 29.10 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0‐t]` |  | 29.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[c max]` | 7.96 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[c max]` |  | 7.96 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt0-t]` | 9.77 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt0‐t]` |  | 9.77 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2ka]` | 0.666 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2ka]` |  | 0.666 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2z]` | 6.84 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2z]` |  | 6.84 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2β]` | 10.659 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2β]` |  | 10.659 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` | 2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` |  | 2 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | thiamphenicol and florfenicol | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | thiamphenicol and florfenicol | unknown | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q19 | fail | [mass] * [time] / [length] ** 3 | mg/kg·h ([mass] / [time]) | ['Fang_2013:abstract', 'Fang_2013:abstract', 'Fang_2013:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Fang_2013:abstract', 'Fang_2013:abstract'] |
| C5_dimension_Q53 | pass | [time] |  | ['Fang_2013:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Fang_2013:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Fang_2013:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Fang_2013:abstract'] |
| C5_dimension_Q95 | pass | [time] |  | ['Fang_2013:abstract'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bthiamphenicol%5D%20Thiamphenicol_Fang2013_reference&body=Drug%3A%20thiamphenicol%0ARecord%3A%20Thiamphenicol_Fang2013_reference%0APaper%3A%20Fang_2013%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_thiamphenicol/Thiamphenicol_Fang2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:12 UTC</sub>
