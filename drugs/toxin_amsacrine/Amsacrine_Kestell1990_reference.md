<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Amsacrine&quot;,&quot;href&quot;:&quot;drugs/toxin_amsacrine/&quot;},{&quot;label&quot;:&quot;Kestell_1990 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amsacrine_Gormley1984_reference&quot;,&quot;label&quot;:&quot;Gormley_1984_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amsacrine/Amsacrine_Gormley1984_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amsacrine_Paxton1986_reference&quot;,&quot;label&quot;:&quot;Paxton_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amsacrine/Amsacrine_Paxton1986_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Amsacrine — `Amsacrine_Kestell1990_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q1 unit mumol/liter ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q66 unit mumol/h/kg ([substance] / [time]) vs [mass] / [time].

<div class="pk-model-meta" hidden drug="Amsacrine" model-id="Amsacrine_Kestell1990_reference" status="rejected" stale="false" population="male B6D2F1 mice, normal and s.c. Lewis lung tumor-bearing" measured-compound="amsacrine and CI-921 (unchanged)" parameterization="mechanistic" topology="1C"></div>

## Citation
Kestell P, Paxton JW, Evans PC, Young D, Jurlina JL, Robertson IG et al. Disposition of amsacrine and its analogue 9-([2-methoxy-4-[(methylsulfonyl)amino]phenyl]amino)-N,5-dimethyl-4- acridinecarboxamide (CI-921) in plasma, liver, and Lewis lung tumors in mice. Cancer research 50(3):503–508 (1990).

## Population and dosing

**Population:** male B6D2F1 mice, normal and s.c. Lewis lung tumor-bearing · condition healthy and Lewis lung tumor-bearing mice, i.v. dosing · age group adult.

**Dosed compound ≠ measured compound:** dosed amsacrine and CI-921, measured amsacrine and CI-921 (unchanged).

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_amsacrine_and_ci_921_unchanged vmax_amsacrine_and_ci_921_unchanged vss_amsacrine_and_ci_921_unchanged t1_2z_amsacrine_and_ci_921_unchanged cl_amsacrine_and_ci_921_unchanged"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Km | Km | 3.7 | mumol/liter |
| Vmax | Vmax | 18 | mumol/h/kg |
| V ss | Vss | 3.3 | liter/kg |
| Tumor half-life of unchanged CI-921 | t1/2z | 3.9 | h |
| Cl (L/h/kg) | CL | 20.3287 | L/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_amsacrine/Amsacrine_Kestell1990_reference/Amsacrine_Kestell1990_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q1 unit mumol/liter ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q66 unit mumol/h/kg ([substance] / [time]) vs [mass] / [time].**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is amsacrine's own; they describe amsacrine and CI-921 (unchanged). Extracted — amsacrine and CI-921 (unchanged): Km 3.7 mumol/liter, Vmax 18 mumol/h/kg, Vss 3.3 liter/kg, t1/2z 3.9 h, CL 20.3 L/h/kg.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has amsacrine and CI-921, the second reading amsacrine; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Km | `Q1` · Km | 3.7 | mumol/liter |  |  | µM/l | exact (1) | Kestell_1990:abstract, Kestell_1990:abstract |
| Vmax | `Q66` · Vmax | 18 | mumol/h/kg |  |  | µM/(h·kg) | special_case (0.95) | Kestell_1990:abstract, Kestell_1990:abstract |
| V ss | `Q65` · Vss | 3.3 | liter/kg | 0.231 | m3 | l/kg | space_fold (0.95) | Kestell_1990:abstract |
| Tumor half-life of unchanged CI-921 | `Q57` · t1/2z | 3.9 | h | 1.404e+04 | s | h | llm (0.6) | Kestell_1990:abstract |
| Cl (L/h/kg) | `Q22` · CL | 20.3287 | L/h/kg | 0.0003953 | m3/s | L/h | review_gapfill (0.7) | Fang_2016:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Km' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'Vmax' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q65 ('Vss', value 4.8) — already have one for this compound
- dropped duplicate Q57 ('Tumor half-life of amsacrine', value 2.7) — already have one for this compound
- dropped duplicate Q57 ('Plasma half-life of CI-921', value 1.2) — already have one for this compound
- dropped duplicate Q57 ('Plasma half-life of amsacrine', value 0.3) — already have one for this compound
- relinked 'Liver half-life of CI-921' Q25 → Q57: a half-life by its label (the unit decides, not the label)
- dropped duplicate Q57 ('Liver half-life of CI-921', value 1.2) — already have one for this compound
- dropped duplicate Q57 ('Liver half-life of amsacrine', value 0.28) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=amsacrine and CI-921 (unchanged)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'amsacrine and CI-921 (unchanged)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q22 (CL) from Fang_2016's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kestell_1990_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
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
| `gpt-oss:120b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[km]` |  | 3.7 | only_one_extracted |
| `gpt-oss:120b` | `parameters[km]` | 3.7 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[liver]` |  | 1.2 | only_one_extracted |
| `gpt-oss:120b` | `parameters[tumor half-life of unchanged ci-921]` | 3.9 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[tumor half-lives of unchanged ci-921]` |  | 3.9 | only_one_extracted |
| `gpt-oss:120b` | `parameters[v ss]` |  | 3.3 | only_one_extracted |
| `gpt-oss:120b` | `parameters[v ss]` | 3.3 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` |  | 18 | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` | 18 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | amsacrine and CI-921 | amsacrine | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | amsacrine and CI-921 (unchanged) | amsacrine | mismatch |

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
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | mumol/liter ([substance] / [length] ** 3) | ['Kestell_1990:abstract', 'Kestell_1990:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Fang_2016:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kestell_1990:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Kestell_1990:abstract'] |
| C5_dimension_Q66 | fail | [mass] / [time] | mumol/h/kg ([substance] / [time]) | ['Kestell_1990:abstract', 'Kestell_1990:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 20.33 | ['Fang_2016:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.42e+03 L/h | ['Fang_2016:review'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 231 L | ['Kestell_1990:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamsacrine%5D%20Amsacrine_Kestell1990_reference&amp;body=Drug%3A%20amsacrine%0ARecord%3A%20Amsacrine_Kestell1990_reference%0APaper%3A%20Kestell_1990%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_amsacrine%2FAmsacrine_Kestell1990_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 21:51 UTC</sub>
