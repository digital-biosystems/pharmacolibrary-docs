<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Tartaric acid&quot;,&quot;href&quot;:&quot;drugs/toxin_tartaric_acid/&quot;},{&quot;label&quot;:&quot;Down_1977 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Tartaric acid — `TartaricAcid_Down1977_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q310 unit g/kg/day ([mass] / [time]) vs [time]; Q91 unit ppm (dimensionless) vs [mass].

<div class="pk-model-meta" hidden drug="Tartaric acid" model-id="TartaricAcid_Down1977_reference" status="rejected" stale="false" population="rats" measured-compound="radioactivity from [14C]tartrate" parameterization="mechanistic" topology="retention"></div>

## Citation
Down WH, Sacharin RM, Chasseaud LF, Kirkpatrick D, Franklin ER. Renal and bone uptake of tartaric acid in rats: comparison of L(+) and DL-Forms. Toxicology 8(3):333–346 (1977).
  ·  DOI: [10.1016/0300-483x(77)90081-6](https://doi.org/10.1016/0300-483x(77)90081-6)

## Population and dosing

**Population:** rats · condition 7-day repeated dosing toxicity/kinetic study.

**Dosed compound ≠ measured compound:** dosed monosodium [14C]tartrate (L(+) and DL forms), measured radioactivity from [14C]tartrate.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_radioactivity_from_14c_tartrate t1_2z_radioactivity_from_14c_tartrate d1_radioactivity_from_14c_tartrate ae_radioactivity_from_14c_tartrate fe_radioactivity_from_14c_tartrate n_transit_radioactivity_from_14c_tartrate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| half-lives (DL-tartrate, plasma, early phase) | t1/2α | 15 | h |
| half-lives (DL-tartrate, plasma, terminal phase) | t1/2z | 58 | h |
| dose level | D1 | 2.73 | g/kg/day |
| Renal retention (DL-tartrate, 6 h) | Ae | 11202 | ppm |
| Renal retention (L(+)-tartrate, 6 h) | fe | 1287 | ppm |
| n (L(+)-tartrate) | n_transit | 8 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_tartaric_acid/TartaricAcid_Down1977_reference/TartaricAcid_Down1977_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.308). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q310 unit g/kg/day ([mass] / [time]) vs [time]; Q91 unit ppm (dimensionless) vs [mass].**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is tartaric acid's own; they describe radioactivity from [14C]tartrate. Extracted — radioactivity from [14C]tartrate: t1/2α 15 h, t1/2z 58 h, D1 2.73 g/kg/day, Ae 1.12e+04 ppm, fe 1.29e+03 ppm, n_transit 8.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has monosodium [14C]tartrate (L(+) and DL forms), the second reading monosodium DL-[14C]tartrate (and monosodium L(+)-[14C]tartrate); it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| half-lives (DL-tartrate, plasma, early phase) | `Q59` · t1/2α | 15 | h | 5.4e+04 | s | h | llm (0.6) | Down_1977:abstract |
| half-lives (DL-tartrate, plasma, terminal phase) | `Q57` · t1/2z | 58 | h | 2.088e+05 | s | h | llm (0.6) | Down_1977:abstract |
| dose level | `Q310` · D1 | 2.73 | g/kg/day |  |  | g/(d·kg) | llm (0.6) | Down_1977:abstract |
| Renal retention (DL-tartrate, 6 h) | `Q91` · Ae | 11202 | ppm |  |  | ppm | llm (0.6) | Down_1977:abstract |
| Renal retention (L(+)-tartrate, 6 h) | `Q44` · fe | 1287 | ppm |  |  | ppm | llm (0.6) | Down_1977:abstract |
| n (L(+)-tartrate) | `Q311` · n_transit | 8 |  | 8 |  |  | llm (0.6) | Down_1977:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'dose level' → Q310 (unit '[mass] / [time]' vs ontology '[time]') — route to review
- unit_dimension_mismatch: 'Renal retention (DL-tartrate, 6 h)' → Q91 (unit 'dimensionless' vs ontology '[mass]') — route to review
- dropped unlinked row (NIL): 'n (DL-tartrate)' — extend the ontology if this is a real PK parameter (source ['Down_1977:abstract'])
- dropped duplicate Q310 ('dosing duration', value '7') — already have one for this compound
- dropped duplicate Q57 ('half-lives', value '36.5') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=radioactivity from [14C]tartrate
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- molar mass: none found for 'radioactivity from [14C]tartrate' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Down_1977_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model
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
| `gpt-oss-120b` | not confirmed | 0.308 (4/13 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[dose level].parameter_id` | Q310 | Q30 | mismatch |
| `gpt-oss-120b` | `parameters[half-life]` |  | 15 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-lives]` | 15 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[n (l(+)-tartrate)]` | 8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal retention (l(+)-tartrate)]` |  | 1287 | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal retention (l(+)-tartrate, 6 h)]` | 1287 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal retention].parameter_id` | Q91 | Q414 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | monosodium [14C]tartrate (L(+) and DL forms) | monosodium DL-[14C]tartrate (and monosodium L(+)-[14C]tartrate) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | radioactivity from [14C]tartrate | 14C‑tartrate (radioactivity) | mismatch |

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
| C5_dimension_Q310 | fail | [time] | g/kg/day ([mass] / [time]) | ['Down_1977:abstract'] |
| C5_dimension_Q44 | pass | dimensionless |  | ['Down_1977:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Down_1977:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Down_1977:abstract'] |
| C5_dimension_Q91 | fail | [mass] | ppm (dimensionless) | ['Down_1977:abstract'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btartaric_acid%5D%20TartaricAcid_Down1977_reference&amp;body=Drug%3A%20tartaric_acid%0ARecord%3A%20TartaricAcid_Down1977_reference%0APaper%3A%20Down_1977%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tartaric_acid%2FTartaricAcid_Down1977_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:45 UTC</sub>
