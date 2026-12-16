<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Brotizolam&quot;,&quot;href&quot;:&quot;drugs/toxin_brotizolam/&quot;},{&quot;label&quot;:&quot;Jochemsen_1983_3 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brotizolam_Jochemsen1983_reference&quot;,&quot;label&quot;:&quot;Jochemsen_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brotizolam/Brotizolam_Jochemsen1983_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brotizolam_Bechtel1983_reference&quot;,&quot;label&quot;:&quot;Bechtel_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brotizolam/Brotizolam_Bechtel1983_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Brotizolam — `Brotizolam_Jochemsen1983v3_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Brotizolam's volume of distribution (0.66) uses unit 1/kg instead of volume, preventing SI conversion and causing structural dimension mismatch.

<div class="pk-model-meta" hidden drug="Brotizolam" model-id="Brotizolam_Jochemsen1983v3_reference" status="rejected" stale="false" population="healthy young volunteers" measured-compound="Brotizolam" parameterization="mechanistic" topology="1C"></div>

## Citation
Jochemsen R, Wesselman JG, Hermans J, van Boxtel CJ, Breimer DD. Pharmacokinetics of brotizolam in healthy subjects following intravenous and oral administration. British journal of clinical pharmacology 16 Suppl 2(Suppl 2):285S–290S (1983).
  ·  DOI: [10.1111/j.1365-2125.1983.tb02302.x](https://doi.org/10.1111/j.1365-2125.1983.tb02302.x)

## Population and dosing

**Population:** healthy young volunteers · condition healthy · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_brotizolam cl_brotizolam t1_2_brotizolam t1_2z_brotizolam tlag_brotizolam t1_2ka_brotizolam fab_brotizolam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| volume of distribution | V | 0.66 | 1/kg |
| total plasma clearance | CL | 113 | ml/min |
| distribution half-life | t1/2α | 11 | min |
| elimination half-life | t1/2z | 4.8 | h |
| absorption lag-time | tlag | 8 | min |
| absorption half-life | t1/2ka | 10 | min |
| Bioavailability | Fab | 70 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_brotizolam/Brotizolam_Jochemsen1983v3_reference/Brotizolam_Jochemsen1983v3_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Brotizolam's volume of distribution (0.66) uses unit 1/kg instead of volume, preventing SI conversion and causing structural dimension mismatch.**

The record reports a volume of distribution of 0.66 for brotizolam with the non-physical unit '1/kg', which lacks a dimension of length cubed. This unit error prevented conversion to SI units, resulting in a dimensional conflict with the required volume dimension. Additionally, the model was derived solely from abstract summary statistics rather than a fitted model, limiting parameter reliability. Extracted — brotizolam: V 0.66 1/kg, CL 113 ml/min, t1/2α 11 min, t1/2z 4.8 h, tlag 8 min, t1/2ka 10 min, Fab 70.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| volume of distribution | `Q61` · V | 0.66 | 1/kg |  |  | 1/kg | exact (1) | Jochemsen_1983_3:abstract |
| total plasma clearance | `Q22` · CL | 113 | ml/min | 1.883e-06 | m3/s | ml/min | llm_confirmed (0.6) | Jochemsen_1983_3:abstract |
| distribution half-life | `Q59` · t1/2α | 11 | min | 660 | s | min | half_life_rule (0.95) | Jochemsen_1983_3:abstract |
| elimination half-life | `Q57` · t1/2z | 4.8 | h | 1.728e+04 | s | h | half_life_rule (0.95) | Jochemsen_1983_3:abstract, Jochemsen_1983_3:abstract |
| absorption lag-time | `Q83` · tlag | 8 | min | 480 | s | min | llm_confirmed (0.6) | Jochemsen_1983_3:abstract |
| absorption half-life | `Q95` · t1/2ka | 10 | min | 600 | s | min | half_life_rule (0.95) | Jochemsen_1983_3:abstract |
| Bioavailability | `Q40` · Fab | 70 |  |  |  |  | exact (1) | Jochemsen_1983_3:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'volume of distribution' → Q61 (unit 'dimensionless' vs ontology '[length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Brotizolam
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Jochemsen_1983_3_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model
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

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Jochemsen_1983_3:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Jochemsen_1983_3:abstract', 'Jochemsen_1983_3:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Jochemsen_1983_3:abstract'] |
| C5_dimension_Q61 | fail | [length] ** 3 | 1/kg (dimensionless) | ['Jochemsen_1983_3:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Jochemsen_1983_3:abstract'] |
| C5_dimension_Q95 | pass | [time] |  | ['Jochemsen_1983_3:abstract'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 113 | ['Jochemsen_1983_3:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 6.78 L/h | ['Jochemsen_1983_3:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrotizolam%5D%20Brotizolam_Jochemsen1983v3_reference&amp;body=Drug%3A%20brotizolam%0ARecord%3A%20Brotizolam_Jochemsen1983v3_reference%0APaper%3A%20Jochemsen_1983_3%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_brotizolam%2FBrotizolam_Jochemsen1983v3_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 10:14 UTC</sub>
