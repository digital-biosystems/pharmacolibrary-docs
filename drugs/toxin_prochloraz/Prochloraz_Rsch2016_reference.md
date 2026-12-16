<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Prochloraz&quot;,&quot;href&quot;:&quot;drugs/toxin_prochloraz/&quot;},{&quot;label&quot;:&quot;R\u00f6sch_2016 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Prochloraz — `Prochloraz_Rsch2016_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

> Prochloraz's distribution clearance to the peripheral compartment has an invalid unit, and the record contains no kinetic values.

<div class="pk-model-meta" hidden drug="Prochloraz" model-id="Prochloraz_Rsch2016_reference" status="rejected" stale="false" population="Gammarus pulex" measured-compound="Prochloraz" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Rösch A, Anliker S, Hollender J. How Biotransformation Influences Toxicokinetics of Azole Fungicides in the Aquatic Invertebrate Gammarus pulex. Environmental science & technology 50(13):7175–7188 (2016).
  ·  DOI: [10.1021/acs.est.6b01301](https://doi.org/10.1021/acs.est.6b01301)

## Population and dosing

**Population:** Gammarus pulex · condition aquatic exposure.

> **Species: other animal.** This record comes from an animal study (other animal), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="q3_prochloraz equation_variable_prochloraz"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CP_M308b * (S) | Q3 | 3.1 | S |
| EP_M346 * (S) | equation variable | 15.0 | S |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_prochloraz/Prochloraz_Rsch2016_reference/Prochloraz_Rsch2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Prochloraz's distribution clearance to the peripheral compartment has an invalid unit, and the record contains no kinetic values.**

The parameter labeled as intercompartmental clearance between central and peripheral compartments is recorded with a time unit, conflicting with the required volume/time dimension. Additionally, the model structure lists seven metabolites formed from the parent drug but provides no path for their elimination. Consequently, the review found no valid half-life, rate constant, or volume parameters in the extracted record. Extracted — prochloraz: Q3 3.1 S.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has prochloraz → prz_m353 (biotransformation); prochloraz → prz_m325 (biotransformation); prochloraz → prz_m310 (biotransformation) …, the second reading none; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| CP_M308b * (S) | `Q308` · Q3 | 3.1 | S | s | llm (0.6) | Rösch_2016_table_1:row2:col2, Rösch_2016_table_1:row2:col5 |
| EP_M346 * (S) | `Q900` · equation variable | 15.0 | S | s | llm (0.6) | Rösch_2016_table_1:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Cyproconazole (CP)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row0:col2', 'Rösch_2016_table_1:row0:col5'])
- dropped unlinked row (NIL): 'CP_M308a (S)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row1:col2'])
- unit_dimension_mismatch: 'CP_M308b * (S)' → Q308 (unit '[time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'CP_M308c * (S)' → Q308 (unit '[time]' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q308 ('CP_M308c * (S)', value '3.2') — already have one for this compound
- dropped unlinked row (NIL): 'Epoxiconazole (EP)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row4:col2', 'Rösch_2016_table_1:row4:col5'])
- dropped unlinked row (NIL): 'EP_M449 (S)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row6:col2', 'Rösch_2016_table_1:row6:col5'])
- dropped unlinked row (NIL): 'EP_M451 (S)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row7:col2', 'Rösch_2016_table_1:row7:col5'])
- dropped unlinked row (NIL): 'EP_M467 (S)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row8:col2', 'Rösch_2016_table_1:row8:col5'])
- dropped unlinked row (NIL): 'EP_M424 (S)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row9:col2', 'Rösch_2016_table_1:row9:col5'])
- dropped unlinked row (NIL): 'EP_M637 (S)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row10:col2', 'Rösch_2016_table_1:row10:col5'])
- dropped unlinked row (NIL): 'Fluconazole (FLU)' — extend the ontology if this is a real PK parameter (source ['Rösch_2016_table_1:row11:col2', 'Rösch_2016_table_1:row11:col5'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Prochloraz
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 7 first-order transfer(s) across 8 compounds → general_linear
- template fit: none — other model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 12/12 row label(s) assigned, 0 linked by role
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- table Rösch_2016_table_1: unbound_uncertainty

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (3/6 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['prochloraz', 'prz_m353', 'biotransformation'], ['prochloraz', 'prz_m325', 'biotransformation'], ['prochloraz', 'prz_m310', 'biotransformation'], ['prochloraz', 'prz_m298', 'biotransformation'], ['prochloraz', 'prz_m382', 'biotransformation'], ['prochloraz', 'prz_m392a', 'biotransformation'], ['prochloraz', 'prz_m392b', 'biotransformation']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[cp_m308b *]` | 3.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ep_m346 *]` | 15.0 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q308 | fail | [length] ** 3 / [time] | S ([time]) | ['Rösch_2016_table_1:row2:col2', 'Rösch_2016_table_1:row2:col5'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprochloraz%5D%20Prochloraz_Rsch2016_reference&amp;body=Drug%3A%20prochloraz%0ARecord%3A%20Prochloraz_Rsch2016_reference%0APaper%3A%20R%C3%B6sch_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_prochloraz%2FProchloraz_Rsch2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 22:25 UTC</sub>
