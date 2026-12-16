<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Bacterial toxins&quot;,&quot;href&quot;:&quot;toxins/BACT.md&quot;},{&quot;label&quot;:&quot;Exotoxin A (Pseudomonas aeruginosa)&quot;,&quot;href&quot;:&quot;drugs/toxin_exotoxin_a_pseudomonas_aeruginosa/&quot;},{&quot;label&quot;:&quot;Alderson_2009 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ExotoxinAPseudomonasAeruginosa_Benhar1995_reference&quot;,&quot;label&quot;:&quot;Benhar_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_exotoxin_a_pseudomonas_aeruginosa/ExotoxinAPseudomonasAeruginosa_Benhar1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ExotoxinAPseudomonasAeruginosa_Kuan1994_reference&quot;,&quot;label&quot;:&quot;Kuan_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_exotoxin_a_pseudomonas_aeruginosa/ExotoxinAPseudomonasAeruginosa_Kuan1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Exotoxin A (Pseudomonas aeruginosa) — `ExotoxinAPseudomonasAeruginosa_Alderson2009_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Exotoxin A (Pseudomonas aeruginosa)" model-id="ExotoxinAPseudomonasAeruginosa_Alderson2009_reference" status="rejected" stale="false" population="mice, rats, and cynomolgus monkeys (pharmacokinetic and interspecies scaling studies)" measured-compound="CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment)" parameterization="mechanistic" topology="retention"></div>

## Citation
Alderson RF, Kreitman RJ, Chen T, Yeung P, Herbst R, Fox JA et al. CAT-8015: a second-generation pseudomonas exotoxin A-based immunotherapy targeting CD22-expressing hematologic malignancies. Clinical cancer research : an official journal of the American Association for Cancer Research 15(3):832–839 (2009).
  ·  DOI: [10.1158/1078-0432.CCR-08-1456](https://doi.org/10.1158/1078-0432.CCR-08-1456)

## Population and dosing

**Population:** mice, rats, and cynomolgus monkeys (pharmacokinetic and interspecies scaling studies) · condition healthy · age group adult.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_cat_8015_pe38_based_recombinant_immunotoxin_containing_pseudomonas_exotoxin_a_fragment vss_cat_8015_pe38_based_recombinant_immunotoxin_containing_pseudomonas_exotoxin_a_fragment v_cat_8015_pe38_based_recombinant_immunotoxin_containing_pseudomonas_exotoxin_a_fragment"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 mouse | t1/2z | 0.42 | hours |
| Vss mouse | Vss | 1.37 | mL |
| Texas red®-dextran volume | V | 8.0 | µl |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_exotoxin_a_pseudomonas_aeruginosa/ExotoxinAPseudomonasAeruginosa_Alderson2009_reference/ExotoxinAPseudomonasAeruginosa_Alderson2009_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is exotoxin a pseudomonas aeruginosa's own; they describe CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment). Extracted — CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment): t1/2z 0.42 hours, Vss 1.37 mL, V 8 µl.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment), the second reading CAT-8015; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 mouse | `Q57` · t1/2z | 0.42 | hours | 1512 | s | h | llm_confirmed (0.6) | Alderson_2009:abstract |
| Vss mouse | `Q65` · Vss | 1.37 | mL | 1.37e-06 | m3 | ml | llm_confirmed (0.6) | Alderson_2009:abstract |
| Texas red®-dextran volume | `Q61` · V | 8.0 | µl | 8e-09 | m3 | L | review_gapfill (0.7) | Reihill_2016:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q57 ('t1/2 rat', value 0.61) — already have one for this compound
- dropped duplicate Q57 ('t1/2 monkey', value 0.79) — already have one for this compound
- dropped duplicate Q65 ('Vss rat', value 5.57) — already have one for this compound
- dropped duplicate Q65 ('Vss monkey', value 140.3) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment)
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- molar mass: none found for 'exotoxin_a_pseudomonas_aeruginosa' — its concentrations stay mass-only
- molar mass: none found for 'CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Reihill_2016's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Alderson_2009_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model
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
| `gpt-oss:120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[t1/2 mouse]` | 0.42 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[t1/2]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vss mouse]` | 1.37 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vss]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment) | CAT-8015 | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | CAT-8015 (PE38-based recombinant immunotoxin containing Pseudomonas exotoxin A fragment) | CAT-8015 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['Alderson_2009:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Reihill_2016:review'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Alderson_2009:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 8e-06 L | ['Reihill_2016:review'] |
| C9_phys_window_Q65 | fail | volume within physiological range | 0.00137 L | ['Alderson_2009:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bexotoxin_a_pseudomonas_aeruginosa%5D%20ExotoxinAPseudomonasAeruginosa_Alderson2009_reference&amp;body=Drug%3A%20exotoxin_a_pseudomonas_aeruginosa%0ARecord%3A%20ExotoxinAPseudomonasAeruginosa_Alderson2009_reference%0APaper%3A%20Alderson_2009%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_exotoxin_a_pseudomonas_aeruginosa%2FExotoxinAPseudomonasAeruginosa_Alderson2009_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-10 21:18 UTC</sub>
