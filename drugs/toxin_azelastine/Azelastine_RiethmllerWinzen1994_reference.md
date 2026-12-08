<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Azelastine&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/&quot;},{&quot;label&quot;:&quot;Riethm\u00fcller-Winzen_1994 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Azelastine_Park2010_test&quot;,&quot;label&quot;:&quot;Park_2010_test&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/Azelastine_Park2010_test.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Azelastine_Peter1995_reference&quot;,&quot;label&quot;:&quot;Peter_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/Azelastine_Peter1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Azelastine_Qi2023_reference&quot;,&quot;label&quot;:&quot;Qi_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/Azelastine_Qi2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Azelastine — `Azelastine_RiethmllerWinzen1994_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record was rejected due to unit errors for azelastine's AUC (h/ml) and volume (mL), and an implausible 6.51-day absorption lag time.

<div class="pk-model-meta" hidden drug="Azelastine" model-id="Azelastine_RiethmllerWinzen1994_reference" status="rejected" stale="false" population="healthy subjects" measured-compound="Azelastine" parameterization="mechanistic" topology="1C"></div>

## Citation
Riethmüller-Winzen H, Peter G, Büker KM, Romeis P, Borbe HO. Tolerability, pharmacokinetics and dose linearity of azelastine hydrochloride in healthy subjects. Arzneimittel-Forschung 44(10):1136–1140 (1994).

## Population and dosing

**Population:** healthy subjects · condition healthy · age group adult · n = 12.

**Dosed compound ≠ measured compound:** dosed Azelastine hydrochloride, measured Azelastine.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_azelastine cmax_azelastine v_azelastine kabs_azelastine tlag_azelastine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| means of AUC0-infinity | AUC∞ | 47.3 | h/ml |
| means of Cmax | Cmax | 1.5 | mg/L |
| volume | V | 0.28 | mL |
| absorption rate | kabs | 100.0 | h−1 |
| ALAG | tlag | 6.51 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_azelastine/Azelastine_RiethmllerWinzen1994_reference/Azelastine_RiethmllerWinzen1994_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected due to unit errors for azelastine's AUC (h/ml) and volume (mL), and an implausible 6.51-day absorption lag time.**

The area under the curve is recorded with units of time per volume (h/ml) instead of mass per volume-time, while the volume of distribution is listed as 0.28 mL, a physiologically impossible magnitude for intravenous clearance calculations. Additionally, the absorption lag time is extracted as 6.51 days, which is inconsistent with the pharmacokinetics of azelastine in healthy subjects. These values stem from relying solely on the abstract, which forced summary statistics to substitute for a fitted model. Extracted — azelastine: AUC∞ 47.3 h/ml, Cmax 1.5 mg/L, V 0.28 mL, kabs 100 h−1, tlag 6.51 days.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| means of AUC0-infinity | `Q17` · AUC∞ | 47.3 | h/ml |  |  | h/ml | llm (0.6) | Riethmüller-Winzen_1994:abstract, Riethmüller-Winzen_1994:abstract, Riethmüller-Winzen_1994:abstract, Riethmüller-Winzen_1994:abstract |
| means of Cmax | `Q32` · Cmax | 1.5 | mg/L |  |  | mg/L | llm_confirmed (0.6) | Riethmüller-Winzen_1994:abstract, Riethmüller-Winzen_1994:abstract, Riethmüller-Winzen_1994:abstract, Riethmüller-Winzen_1994:abstract |
| volume | `Q61` · V | 0.28 | mL | 2.8e-07 | m3 | L | review_gapfill (0.7) | Dings_2022:review |
| absorption rate | `Q49` · kabs | 100.0 | h−1 | 0.02778 | 1/s | 1/h | review_gapfill (0.7) | Dings_2022:review |
| ALAG | `Q83` · tlag | 6.51 | days | 5.625e+05 | s | h | review_gapfill (0.7) | Dings_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'means of AUC0-infinity' → Q17 (unit '[time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_unknown: 'ng-eq/ml' (Cmax)
- dropped unlinked row (NIL): 'Mean values over all doses and subjects' — extend the ontology if this is a real PK parameter (source ['Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract'])
- implicit units: 'means of Cmax' → mg/L (from the popPK convention: 'No text evidence. Cmax (maximum observed concentration) values in population PK are commonly reported in mg/L (or ng/mL ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Azelastine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Dings_2022's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Dings_2022's review values (primary lacked it)
- gap-filled Q83 (tlag) from Dings_2022's review values (primary lacked it)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Riethmüller-Winzen_1994_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model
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

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | h/ml ([time] / [length] ** 3) | ['Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract', 'Riethmüller-Winzen_1994:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Dings_2022:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Dings_2022:review'] |
| C5_dimension_Q83 | pass | [time] |  | ['Dings_2022:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.00028 L | ['Dings_2022:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazelastine%5D%20Azelastine_RiethmllerWinzen1994_reference&amp;body=Drug%3A%20azelastine%0ARecord%3A%20Azelastine_RiethmllerWinzen1994_reference%0APaper%3A%20Riethm%C3%BCller-Winzen_1994%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_azelastine%2FAzelastine_RiethmllerWinzen1994_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 06:23 UTC</sub>
