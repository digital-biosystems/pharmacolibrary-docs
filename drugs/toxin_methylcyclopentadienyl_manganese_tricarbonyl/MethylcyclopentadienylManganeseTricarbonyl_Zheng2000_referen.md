<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Methylcyclopentadienyl manganese tricarbonyl&quot;,&quot;href&quot;:&quot;drugs/toxin_methylcyclopentadienyl_manganese_tricarbonyl/&quot;},{&quot;label&quot;:&quot;Zheng_2000 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Methylcyclopentadienyl manganese tricarbonyl — `MethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record is rejected because apparent clearance of manganese is reported with invalid units of L/h × kg, which dimensionally conflicts with expected clearance units.

<div class="pk-model-meta" hidden drug="Methylcyclopentadienyl manganese tricarbonyl" model-id="MethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen" status="rejected" stale="false" population="male and female Sprague-Dawley rats" measured-compound="Manganese (Mn)" parameterization="apparent" topology="1C"></div>

## Citation
Zheng W, Kim H, Zhao Q. Comparative toxicokinetics of manganese chloride and methylcyclopentadienyl manganese tricarbonyl (MMT) in Sprague-Dawley rats. Toxicological sciences : an official journal of the Society of Toxicology 54(2):295–301 (2000).
  ·  DOI: [10.1093/toxsci/54.2.295](https://doi.org/10.1093/toxsci/54.2.295)

## Population and dosing

**Population:** male and female Sprague-Dawley rats · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed Methylcyclopentadienyl manganese tricarbonyl (MMT), measured Manganese (Mn).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm,norm/F, CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_manganese_mn clm_norm_f_manganese_mn tmax_manganese_mn cmax_manganese_mn clm_f_manganese_mn"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 | t1/2z | 1.83 | h |
| CL8 | CLm,norm/F | 0.43 | L/h/kg |
| Tmax | tmax | 7.6 | h |
| Cmax | Cmax | 0.93 | microg/ml |
| CL/F | CLm/F | 0.09 | L/h x kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_methylcyclopentadienyl_manganese_tricarbonyl/MethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen/MethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record is rejected because apparent clearance of manganese is reported with invalid units of L/h × kg, which dimensionally conflicts with expected clearance units.**

The parameter labeled as apparent metabolite clearance (CLm/F) for manganese is listed with a value of 0.09 L/h × kg. This unit representation implies a multiplication by mass per time rather than a volume per time, creating a dimensional mismatch with standard clearance definitions. Additionally, the model was constructed solely from abstract summary statistics rather than fitted pharmacokinetic data, preventing valid structural validation. Extracted — Manganese (Mn): t1/2z 1.83 h, CLm,norm/F 0.43 L/h/kg, tmax 7.6 h, Cmax 0.93 microg/ml, CLm/F 0.09 L/h x kg.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 | `Q57` · t1/2z | 1.83 | h | 6588 | s | h | half_life_rule (0.95) | Zheng_2000:abstract |
| CL8 | `Q375` · CLm,norm/F | 0.43 | L/h/kg | 8.361e-06 | m3/s | l/(h·kg) | llm (0.6) | Zheng_2000:abstract |
| Tmax | `Q56` · tmax | 7.6 | h | 2.736e+04 | s | h | exact (1) | Zheng_2000:abstract |
| Cmax | `Q32` · Cmax | 0.93 | microg/ml | 0.00093 | kg/m3 | µg/ml | exact (1) | Zheng_2000:abstract |
| CL/F | `Q351` · CLm/F | 0.09 | L/h x kg |  |  | l/(h·kg) | exact (1) | Zheng_2000:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q57 ('terminal t1/2', value 55.1) — already have one for this compound
- unit_dimension_mismatch: 'CL/F' → Q27 (unit '[length] ** 3 * [mass] / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- metabolite manganese (mn): Q22→Q375 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- metabolite manganese (mn): Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Manganese (Mn)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 0 linked by role
- molar mass: no plausible PubChem entry for 'Methylcyclopentadienyl manganese tricarbonyl (MMT)' ('Methylcyclopentadienyl manganese tricarbonyl') — left in mass units
- molar mass: none found for 'Methylcyclopentadienyl manganese tricarbonyl (MMT)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures 'Manganese (Mn)', not methylcyclopentadienyl_manganese_tricarbonyl — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Zheng_2000_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model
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
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Zheng_2000:abstract'] |
| C5_dimension_Q351 | fail | [length] ** 3 / [time] | L/h x kg ([length] ** 3 * [mass] / [time]) | ['Zheng_2000:abstract'] |
| C5_dimension_Q375 | pass | [length] ** 3 / [time] |  | ['Zheng_2000:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Zheng_2000:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Zheng_2000:abstract'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethylcyclopentadienyl_manganese_tricarbonyl%5D%20MethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen&amp;body=Drug%3A%20methylcyclopentadienyl_manganese_tricarbonyl%0ARecord%3A%20MethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen%0APaper%3A%20Zheng_2000%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_methylcyclopentadienyl_manganese_tricarbonyl%2FMethylcyclopentadienylManganeseTricarbonyl_Zheng2000_referen%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 17:21 UTC</sub>
