<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Flutamide&quot;,&quot;href&quot;:&quot;drugs/toxin_flutamide/&quot;},{&quot;label&quot;:&quot;Elzoghby_2013 \u00b7 f0&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Flutamide_Ali2021_flutamide_loaded_niosomes&quot;,&quot;label&quot;:&quot;Ali_2021_flutamide_loaded_niosomes&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_flutamide/Flutamide_Ali2021_flutamide_loaded_niosomes.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Flutamide_Radwanski1989_reference&quot;,&quot;label&quot;:&quot;Radwanski_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_flutamide/Flutamide_Radwanski1989_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Flutamide_Sharma2020_reference&quot;,&quot;label&quot;:&quot;Sharma_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_flutamide/Flutamide_Sharma2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Flutamide_Mendoza2017_reference&quot;,&quot;label&quot;:&quot;Mendoza_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_flutamide/Flutamide_Mendoza2017_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Flutamide — `Flutamide_Elzoghby2013_f0`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q22 unit L/h kg ([length] ** 3 * [mass] / [time]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="Flutamide" model-id="Flutamide_Elzoghby2013_f0" status="rejected" stale="false" population="healthy rats" measured-compound="Flutamide" parameterization="mechanistic" topology="1C"></div>

## Citation
Elzoghby AO, Helmy MW, Samy WM, Elgindy NA. Novel ionically crosslinked casein nanoparticles for flutamide delivery: formulation, characterization, and in vivo pharmacokinetics. International journal of nanomedicine 8:1721–1732 (2013).
  ·  DOI: [10.2147/IJN.S40674](https://doi.org/10.2147/IJN.S40674)

## Population and dosing

**Population:** healthy rats · condition healthy · age group adult.

**Dosing:** 840 mg, iv, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_flutamide cmax_flutamide tmax_flutamide auc_flutamide mrt_flutamide kel_flutamide v_flutamide cl_flutamide kabs_flutamide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| T1/2 (h) | t1/2z | 0.88 | h |
| Cmax (μg/mL) | Cmax | 7.10 | μg/mL |
| Tmax (h) | tmax | 0.25 | h |
| AUCinf (μg h/mL) | AUC∞ | 7.97 | μg h/mL |
| MRTinf (h) | MRT | 1.19 | h |
| Kel (h−1) | kel | 0.65 | h−1 |
| Vd (L/kg) | V | 2.31 | L/kg |
| CL (L/h kg) | CL | 1.51 | L/h kg |
| first order absorption rate constant | kabs | 0.62 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_flutamide/Flutamide_Elzoghby2013_f0/Flutamide_Elzoghby2013_f0_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss:120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q22 unit L/h kg ([length] ** 3 * [mass] / [time]) vs [length] ** 3 / [time].**

A reported unit could not be converted (CL), so that value has no SI equivalent. Extracted — flutamide: t1/2z 0.88 h, Cmax 7.1 μg/mL, tmax 0.25 h, AUC∞ 7.97 μg h/mL, MRT 1.19 h, kel 0.65 h−1, V 2.31 L/kg, CL 1.51 L/h kg, … (+1).

Independently confirmed by `gpt-oss:120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| T1/2 (h) | `Q57` · t1/2z | 0.88 | h | 3168 | s | h | half_life_rule (0.95) | t2-ijn-8-1721:row1:col1 |
| Cmax (μg/mL) | `Q32` · Cmax | 7.10 | μg/mL | 0.0071 | kg/m3 | µg/ml | exact (1) | t2-ijn-8-1721:row1:col2 |
| Tmax (h) | `Q56` · tmax | 0.25 | h | 900 | s | h | exact (1) | t2-ijn-8-1721:row1:col3 |
| AUCinf (μg h/mL) | `Q17` · AUC∞ | 7.97 | μg h/mL | 28.69 | kg*s/m3 | (h·µg)/ml | exact (1) | t2-ijn-8-1721:row1:col4 |
| MRTinf (h) | `Q53` · MRT | 1.19 | h | 4284 | s | h | exact (1) | t2-ijn-8-1721:row1:col5 |
| Kel (h−1) | `Q47` · kel | 0.65 | h−1 | 0.0001806 | 1/s | 1/h | exact (1) | t2-ijn-8-1721:row1:col6 |
| Vd (L/kg) | `Q61` · V | 2.31 | L/kg | 0.1617 | m3 | l/kg | exact (1) | t2-ijn-8-1721:row1:col7 |
| CL (L/h kg) | `Q22` · CL | 1.51 | L/h kg |  |  | l/(h·kg) | exact (1) | t2-ijn-8-1721:row1:col8 |
| first order absorption rate constant | `Q49` · kabs | 0.62 | h-1 | 0.0001722 | 1/s | 1/h | review_gapfill (0.7) | Sharma_2020:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'CL (L/h kg)' → Q22 (unit '[length] ** 3 * [mass] / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 12 (source ['t2-ijn-8-1721:footnote']); the table cell was unparseable — needs review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Flutamide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'f0' subgroup of Elzoghby_2013 (paper reports 2 populations: f0, f2)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- gap-filled Q49 (kabs) from Sharma_2020's review values (primary lacked it)

**Extraction notes:**
- transposed table t2-ijn-8-1721: logical view retains original source coordinates
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | confirmed | 1.0 (12/12 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 0.88 | 1.06 | 1.204 | 0.25 | reported t½β |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['t2-ijn-8-1721:row1:col4'] |
| C5_dimension_Q22 | fail | [length] ** 3 / [time] | L/h kg ([length] ** 3 * [mass] / [time]) |  |  | ['t2-ijn-8-1721:row1:col8'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['t2-ijn-8-1721:row1:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  |  |  | ['t2-ijn-8-1721:row1:col6'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['Sharma_2020:review'] |
| C5_dimension_Q53 | pass | [time] |  |  |  | ['t2-ijn-8-1721:row1:col5'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['t2-ijn-8-1721:row1:col3'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['t2-ijn-8-1721:row1:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['t2-ijn-8-1721:row1:col7'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.51 |  |  | ['t2-ijn-8-1721:row1:col8'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 162 L |  |  | ['t2-ijn-8-1721:row1:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bflutamide%5D%20Flutamide_Elzoghby2013_f0&amp;body=Drug%3A%20flutamide%0ARecord%3A%20Flutamide_Elzoghby2013_f0%0APaper%3A%20Elzoghby_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_flutamide%2FFlutamide_Elzoghby2013_f0%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 11:12 UTC</sub>
