<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Rizatriptan&quot;,&quot;href&quot;:&quot;drugs/toxin_rizatriptan/&quot;},{&quot;label&quot;:&quot;Vyas_2000 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Rizatriptan — `Rizatriptan_Vyas2000_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record was rejected because the volume of distribution is 10.0 mL, an implausible scale error for rizatriptan, and only abstract data was used.

<div class="pk-model-meta" hidden drug="Rizatriptan" model-id="Rizatriptan_Vyas2000_reference" status="rejected" stale="false" population="six healthy human males (i.v./oral) and five healthy human subjects (high-dose oral)" measured-compound="Rizatriptan" parameterization="mechanistic" topology="1C"></div>

## Citation
Vyas KP, Halpin RA, Geer LA, Ellis JD, Liu L, Cheng H et al. Disposition and pharmacokinetics of the antimigraine drug, rizatriptan, in humans. Drug metabolism and disposition: the biological fate of chemicals 28(1):89–95 (2000).

## Population and dosing

**Population:** six healthy human males (i.v./oral) and five healthy human subjects (high-dose oral) · condition healthy · age group adult · n = 11.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fe_rizatriptan cl_rizatriptan clr_rizatriptan fab_rizatriptan v_rizatriptan"></div>

| label | parameter | value | unit |
|---|---|---|---|
| unchanged rizatriptan and its metabolites being excreted mainly in the urine | fe | 89 |  |
| Plasma clearance (CL) | CL | 1325 | ml/min |
| renal clearance (CL(r)) | CLR | 349 | ml/min |
| The absorption of rizatriptan | Fab | 90 |  |
| Volume dispersion | V | 10.0 | mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_rizatriptan/Rizatriptan_Vyas2000_reference/Rizatriptan_Vyas2000_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because the volume of distribution is 10.0 mL, an implausible scale error for rizatriptan, and only abstract data was used.**

The parameter V for rizatriptan is listed as 10.0 mL, which is physiologically impossible for a human subject given the reported clearance of 1325 mL/min. The model was constructed from the paper's abstract alone, meaning summary statistics replaced a fitted model, contributing to the extraction of such implausible unit-scaled values. This extreme discrepancy between the tiny volume and high clearance triggered the rejection due to implausible magnitude. Extracted — rizatriptan: fe 89, CL 1.32e+03 ml/min, CLR 349 ml/min, Fab 90, V 10 mL.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| unchanged rizatriptan and its metabolites being excreted mainly in the urine | `Q44` · fe | 89 |  | 0.89 |  |  | llm (0.6) | Vyas_2000:abstract |
| Plasma clearance (CL) | `Q22` · CL | 1325 | ml/min | 2.208e-05 | m3/s | ml/min | llm_confirmed (0.6) | Vyas_2000:abstract |
| renal clearance (CL(r)) | `Q26` · CLR | 349 | ml/min | 5.817e-06 | m3/s | ml/min | llm_confirmed (0.6) | Vyas_2000:abstract |
| The absorption of rizatriptan | `Q40` · Fab | 90 |  | 0.9 |  |  | llm_confirmed (0.6) | Vyas_2000:abstract |
| Volume dispersion | `Q61` · V | 10.0 | mL | 1e-05 | m3 | L | review_gapfill (0.7) | Nair_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'total recovery of radioactivity' — extend the ontology if this is a real PK parameter (source ['Vyas_2000:abstract'])
- 'unchanged rizatriptan and its metabolites being excreted mainly in the urine' → Q44: printed without a unit and above 1 — read as a percentage
- dropped unlinked row (NIL): 'Approximately' — extend the ontology if this is a real PK parameter (source ['Vyas_2000:abstract', 'Vyas_2000:abstract'])
- 'The absorption of rizatriptan' → Q40: printed without a unit and above 1 — read as a percentage
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Rizatriptan
- toxin: 5 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 7/7 row label(s) assigned, 2 linked by role; re-tagged Rizatriptan→parent ×4
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Nair_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Vyas_2000_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model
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
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Vyas_2000:abstract'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Vyas_2000:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Nair_2021:review'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 1325 | ['Vyas_2000:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 79.5 L/h | ['Vyas_2000:abstract'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.01 L | ['Nair_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brizatriptan%5D%20Rizatriptan_Vyas2000_reference&amp;body=Drug%3A%20rizatriptan%0ARecord%3A%20Rizatriptan_Vyas2000_reference%0APaper%3A%20Vyas_2000%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_rizatriptan%2FRizatriptan_Vyas2000_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 14:28 UTC</sub>
