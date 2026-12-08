<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Trimethadione&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethadione/&quot;},{&quot;label&quot;:&quot;Tanaka_1987_2 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trimethadione — `Trimethadione_Tanaka1987v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The apparent volume of distribution is 0.67 L/kg, but the recorded unit '1 kg-1' has dimensionless dimension, conflicting with the required length cubed dimension.

<div class="pk-model-meta" hidden drug="Trimethadione" model-id="Trimethadione_Tanaka1987v2_reference" status="rejected" stale="false" population="young and elderly male patients" measured-compound="Trimethadione" parameterization="apparent" topology="1C"></div>

## Citation
Tanaka E, Ishikawa A, Ono A, Okamura T, Misawa S. Age-related changes in trimethadione oxidizing capacity. British journal of clinical pharmacology 23(3):355–357 (1987).
  ·  DOI: [10.1111/j.1365-2125.1987.tb03058.x](https://doi.org/10.1111/j.1365-2125.1987.tb03058.x)

## Population and dosing

**Population:** young and elderly male patients · age group mixed · n = 22.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_trimethadione kel_trimethadione v_f_trimethadione"></div>

| label | parameter | value | unit |
|---|---|---|---|
| elimination half-life | t1/2z | 11.8 | h |
| Total body clearance | kel | 41.4 | 1 h-1 kg-1 |
| apparent volume of distribution | V/F | 0.67 | 1 kg-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trimethadione/Trimethadione_Tanaka1987v2_reference/Trimethadione_Tanaka1987v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The apparent volume of distribution is 0.67 L/kg, but the recorded unit '1 kg-1' has dimensionless dimension, conflicting with the required length cubed dimension.**

The parameter V/F is defined as the apparent volume of distribution for trimethadione, which requires a volume unit such as liters. The record lists the value 0.67 with the unit '1 kg-1', which interprets as a dimensionless quantity rather than a volume per mass. This unit mismatch renders the structural parameter dimensionally invalid, causing the rejection. Additionally, the model was derived from an abstract-only source, meaning summary statistics replaced fitted parameters. Extracted — trimethadione: t1/2z 11.8 h, kel 41.4 1 h-1 kg-1, V/F 0.67 1 kg-1.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| elimination half-life | `Q57` · t1/2z | 11.8 | h | 4.248e+04 | s | h | half_life_rule (0.95) | Tanaka_1987_2:abstract |
| Total body clearance | `Q47` · kel | 41.4 | 1 h-1 kg-1 | 0.805 | 1/s | 1/(h·kg) | toxin_unit_relink (0.85) | Tanaka_1987_2:abstract, Tanaka_1987_2:abstract |
| apparent volume of distribution | `Q76` · V/F | 0.67 | 1 kg-1 |  |  | 1/kg | exact (1) | Tanaka_1987_2:abstract, Tanaka_1987_2:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- relinked 'Total body clearance' Q22 → Q47: a rate constant in '1 h-1 kg-1' (the unit decides, not the label)
- unit_dimension_mismatch: 'apparent volume of distribution' → Q76 (unit 'dimensionless' vs ontology '[length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Trimethadione
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Tanaka_1987_2_metadata.yaml (5 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Tanaka_1987_2:abstract', 'Tanaka_1987_2:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tanaka_1987_2:abstract'] |
| C5_dimension_Q76 | fail | [length] ** 3 | 1 kg-1 (dimensionless) | ['Tanaka_1987_2:abstract', 'Tanaka_1987_2:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethadione%5D%20Trimethadione_Tanaka1987v2_reference&amp;body=Drug%3A%20trimethadione%0ARecord%3A%20Trimethadione_Tanaka1987v2_reference%0APaper%3A%20Tanaka_1987_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimethadione%2FTrimethadione_Tanaka1987v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 08:22 UTC</sub>
