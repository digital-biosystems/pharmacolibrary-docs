<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Animal toxins&quot;,&quot;href&quot;:&quot;toxins/ANIM.md&quot;},{&quot;label&quot;:&quot;Testosterone&quot;,&quot;href&quot;:&quot;drugs/toxin_testosterone/&quot;},{&quot;label&quot;:&quot;Zager_2012 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Testosterone_Bi2018_bootstrapa_median&quot;,&quot;label&quot;:&quot;Bi_2018_bootstrapa_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_testosterone/Testosterone_Bi2018_bootstrapa_median.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Testosterone_Bi2018_final_model_estimate&quot;,&quot;label&quot;:&quot;Bi_2018_final_model_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_testosterone/Testosterone_Bi2018_final_model_estimate.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Testosterone_Torne2007_reference&quot;,&quot;label&quot;:&quot;Torn\u00f8e_2007_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_testosterone/Testosterone_Torne2007_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Testosterone — `Testosterone_Zager2012_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record for testosterone was rejected because reported units for intercompartmental clearance and Km are dimensionally incompatible with their structural roles.

<div class="pk-model-meta" hidden drug="Testosterone" model-id="Testosterone_Zager2012_reference" status="rejected" stale="false" population="adult male rat" measured-compound="Testosterone" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Zager MG, Barton HA. A multiscale, mechanism-driven, dynamic model for the effects of 5α-reductase inhibition on prostate maintenance. PloS one 7(9):e44359 (2012).
  ·  DOI: [10.1371/journal.pone.0044359](https://doi.org/10.1371/journal.pone.0044359)

## Population and dosing

**Population:** adult male rat · condition chronic finasteride administration · age group adult.

**Dosed compound ≠ measured compound:** dosed Finasteride, measured Testosterone.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="q_testosterone vmax_testosterone km_testosterone kel_testosterone kel_dihydrotestosterone r1_testosterone kabs_testosterone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ql | Q | 1.06 | L/hr |
| Vmaxl | Vmax | 3.65 | nmol/hr |
| Km5a | Km | 2.3 | nM |
| klT | kel | 87.9 | hr−1 |
| KlD | kel | 77.2 | hr−1 |
| Ki5aR1 | R1 | 5.4 |  |
| Ka for SC TE | kabs | 0.09 | hour−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_testosterone/Testosterone_Zager2012_reference/Testosterone_Zager2012_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for testosterone was rejected because reported units for intercompartmental clearance and Km are dimensionally incompatible with their structural roles.**

The parameter meaning describes intercompartmental clearance between central and peripheral compartments, yet its reported unit is nmol/hr, a rate of substance rather than volume per time. Similarly, the Km parameter is defined as a measure of enzyme affinity but carries the unit nM, which lacks the necessary concentration dimension for the model's mass-based framework. A missing conversion entry for the reported unit prevented the system from establishing a valid SI value for these structural parameters. Extracted — testosterone: Q 1.06 L/hr, Vmax 3.65 nmol/hr, Km 2.3 nM, kel 87.9 hr−1, R1 5.4, kabs 0.09 hour−1; Dihydrotestosterone: kel 77.2 hr−1.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ql | `Q30` · Q | 1.06 | L/hr | 2.944e-07 | m3/s | l/h | llm (0.6) | pone-0044359-t002:row1:col3 |
| Vmaxl | `Q66` · Vmax | 3.65 | nmol/hr |  |  | nM/h | llm (0.6) | pone-0044359-t002:row2:col3 |
| Km5a | `Q1` · Km | 2.3 | nM |  |  | nM | llm (0.6) | pone-0044359-t002:row5:col3 |
| klT | `Q47` · kel | 87.9 | hr−1 | 0.02442 | 1/s | 1/h | exact (1) | pone-0044359-t002:row6:col3 |
| KlD | `Q47` · kel | 77.2 | hr−1 | 0.02144 | 1/s | 1/h | exact (1) | pone-0044359-t002:row7:col3 |
| Ki5aR1 | `Q307` · R1 | 5.4 |  |  |  |  | llm (0.6) | pone-0044359-t002:row8:col3 |
| Ka for SC TE | `Q49` · kabs | 0.09 | hour−1 | 2.5e-05 | 1/s | 1/h | review_gapfill (0.7) | Vogiatzi_2023:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- conflicting source units for 'Ki5aR1': [{'unit': 'nM', 'source': 'pone-0044359-t002:row8:col2', 'scope': 'unit_column'}, {'unit': '2', 'source': 'pone-0044359-t002:row8:col1', 'scope': 'description'}]
- unit_dimension_mismatch: 'Vmaxl' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- dropped unlinked row (NIL): 'PTl' — extend the ontology if this is a real PK parameter (source ['pone-0044359-t002:row3:col3'])
- dropped unlinked row (NIL): 'PDl' — extend the ontology if this is a real PK parameter (source ['pone-0044359-t002:row4:col3'])
- unit_dimension_mismatch: 'Km5a' → Q1 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- linked 'klT' as 'kel' → Q47 (kel) for Testosterone — compound marker removed
- implicit units: 'Ki5aR1' — the LLM proposed 'nM', whose dimension does not fit Q307; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Testosterone
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 8/8 row label(s) assigned, 3 linked by role; re-tagged parent→Testosterone ×5, parent→Dihydrotestosterone ×2
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Vogiatzi_2023's review values (primary lacked it)

**Extraction notes:**
- table pone-0044359-t002: conflicting_units
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 10 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | nM ([length]) | ['pone-0044359-t002:row5:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pone-0044359-t002:row1:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['pone-0044359-t002:row6:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['pone-0044359-t002:row7:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Vogiatzi_2023:review'] |
| C5_dimension_Q66 | fail | [mass] / [time] | nmol/hr ([substance] / [time]) | ['pone-0044359-t002:row2:col3'] |
| C5_unit_missing_Q307 | fail | [mass] / [time] |  | ['pone-0044359-t002:row8:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btestosterone%5D%20Testosterone_Zager2012_reference&amp;body=Drug%3A%20testosterone%0ARecord%3A%20Testosterone_Zager2012_reference%0APaper%3A%20Zager_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_testosterone%2FTestosterone_Zager2012_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-11 02:33 UTC</sub>
