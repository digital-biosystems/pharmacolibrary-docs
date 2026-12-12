<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Betamethasone phosphate&quot;,&quot;href&quot;:&quot;drugs/drug_betamethasone_phosphate/&quot;},{&quot;label&quot;:&quot;Mahdi_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Betamethasone phosphate — `BetamethasonePhosphate_Mahdi2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Betamethasone phosphate" model-id="BetamethasonePhosphate_Mahdi2026_reference" status="rejected" stale="false" population="pregnant women (24-34 gestational weeks) and non-pregnant adults" measured-compound="betamethasone" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Mahdi A, Abduljalil K, Moreira FL, Mehta HR, Benzi JRL, Marcolin AC et al. Mechanistic Prediction of Maternal, Fetal, and Amniotic Fluid Betamethasone Concentrations to Support Dosing Optimization in Pregnancy. Journal of clinical pharmacology 66(10):e70308 (2026).
  ·  DOI: [10.1002/jcph.70308](https://doi.org/10.1002/jcph.70308)

## Population and dosing

**Population:** pregnant women (24-34 gestational weeks) and non-pregnant adults · condition healthy (pregnant and non-pregnant) · age group adult.

**Dosing:** 12 mg, im, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed betamethasone phosphate, measured betamethasone.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_betamethasone_acetate cl_betamethasone_acetate cmax_betamethasone_acetate auct_betamethasone_acetate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0–∞ (ng·h/mL) | AUC∞ | 598.24 | ng·h/mL |
| CL (L/h) | CL | 24.03 | L/h |
| Cmax (ng/mL) | Cmax | 59 | ng/mL |
| AUC0–96 (ng·h/mL) | AUCt | 613.5 | ng·h/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_betamethasone_phosphate/BetamethasonePhosphate_Mahdi2026_reference/BetamethasonePhosphate_Mahdi2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.0). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has betamethasone phosphate, the second reading unknown; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0–∞ (ng·h/mL) | `Q17` · AUC∞ | 598.24 | ng·h/mL | 2.154 | kg*s/m3 | (h·ng)/ml | exact (1) | Mahdi_2026_table_1:row0:col5, Mahdi_2026_table_1:row0:col6, Mahdi_2026_table_1:row0:col7, Mahdi_2026_table_1:row15:col5, Mahdi_2026_table_1:row15:col6, Mahdi_2026_table_1:row15:col7, Mahdi_2026_table_1:row17:col5, Mahdi_2026_table_1:row17:col6, Mahdi_2026_table_1:row17:col7, Mahdi_2026_table_1:row19:col5, Mahdi_2026_table_1:row19:col6, Mahdi_2026_table_1:row19:col7 |
| CL (L/h) | `Q22` · CL | 24.03 | L/h | 6.675e-06 | m3/s | l/h | exact (1) | Mahdi_2026_table_1:row1:col5, Mahdi_2026_table_1:row1:col6, Mahdi_2026_table_1:row1:col7, Mahdi_2026_table_1:row4:col5, Mahdi_2026_table_1:row4:col6, Mahdi_2026_table_1:row4:col7, Mahdi_2026_table_1:row7:col5, Mahdi_2026_table_1:row7:col6, Mahdi_2026_table_1:row7:col7, Mahdi_2026_table_1:row10:col5, Mahdi_2026_table_1:row10:col6, Mahdi_2026_table_1:row10:col7, Mahdi_2026_table_1:row13:col5, Mahdi_2026_table_1:row13:col6, Mahdi_2026_table_1:row13:col7, Mahdi_2026_table_1:row16:col5, Mahdi_2026_table_1:row16:col6, Mahdi_2026_table_1:row16:col7, Mahdi_2026_table_1:row21:col5, Mahdi_2026_table_1:row21:col6, Mahdi_2026_table_1:row21:col7 |
| Cmax (ng/mL) | `Q32` · Cmax | 59 | ng/mL | 5.9e-05 | kg/m3 | ng/ml | exact (1) | Mahdi_2026_table_1:row2:col5, Mahdi_2026_table_1:row2:col6, Mahdi_2026_table_1:row2:col7, Mahdi_2026_table_1:row5:col5, Mahdi_2026_table_1:row5:col6, Mahdi_2026_table_1:row5:col7, Mahdi_2026_table_1:row8:col5, Mahdi_2026_table_1:row8:col6, Mahdi_2026_table_1:row8:col7, Mahdi_2026_table_1:row11:col5, Mahdi_2026_table_1:row11:col6, Mahdi_2026_table_1:row11:col7, Mahdi_2026_table_1:row14:col5, Mahdi_2026_table_1:row14:col6, Mahdi_2026_table_1:row14:col7, Mahdi_2026_table_1:row18:col5, Mahdi_2026_table_1:row18:col6, Mahdi_2026_table_1:row18:col7, Mahdi_2026_table_1:row20:col5, Mahdi_2026_table_1:row20:col6, Mahdi_2026_table_1:row20:col7 |
| AUC0–96 (ng·h/mL) | `Q19` · AUCt | 613.5 | ng·h/mL | 2.209 | kg*s/m3 | (h·ng)/ml | llm (0.6) | Mahdi_2026_table_1:row3:col5, Mahdi_2026_table_1:row3:col6, Mahdi_2026_table_1:row3:col7, Mahdi_2026_table_1:row6:col5, Mahdi_2026_table_1:row6:col6, Mahdi_2026_table_1:row6:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'pred/obs' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q19 ('AUC0–27 (ng·h/mL)', value '175.9') — already have one for this compound
- dropped duplicate Q19 ('AUC0–24 (ng·h/mL)', value '560.5') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=betamethasone
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 6/6 row label(s) assigned, 0 linked by role; re-tagged parent→betamethasone acetate ×66
- review gap-fill skipped: this record measures 'betamethasone', not betamethasone_phosphate — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.0 (0/11 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['betamethasone phosphate', 'betamethasone', 'hydrolysis'], ['betamethasone acetate', 'betamethasone', 'hydrolysis'], ['betamethasone', '6β-hydroxybetamethasone', 'metabolism']] | [['betamethasone phosphate', 'betamethasone', 'hydrolysis'], ['betamethasone', '6β-hydroxybetamethasone', 'metabolism'], ['betamethasone', '11-keto betamethasone', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[apparent volume of distribution of 11‐keto‐betamethasone]` |  | 20 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-96]` | 613.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-inf]` | 598.24 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[average volume of amniotic fluid swallowed by the fetus at ga 30 weeks]` |  | 285 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 24.03 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 59 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[placental metabolic clearance mediated by 11β‐hsd2]` |  | 5.33 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | betamethasone phosphate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | betamethasone | betamethasone phosphate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Mahdi_2026_table_1:row0:col5', 'Mahdi_2026_table_1:row0:col6', 'Mahdi_2026_table_1:row0:col7', 'Mahdi_2026_table_1:row15:col5', 'Mahdi_2026_table_1:row15:col6', 'Mahdi_2026_table_1:row15:col7', 'Mahdi_2026_table_1:row17:col5', 'Mahdi_2026_table_1:row17:col6', 'Mahdi_2026_table_1:row17:col7', 'Mahdi_2026_table_1:row19:col5', 'Mahdi_2026_table_1:row19:col6', 'Mahdi_2026_table_1:row19:col7'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Mahdi_2026_table_1:row3:col5', 'Mahdi_2026_table_1:row3:col6', 'Mahdi_2026_table_1:row3:col7', 'Mahdi_2026_table_1:row6:col5', 'Mahdi_2026_table_1:row6:col6', 'Mahdi_2026_table_1:row6:col7'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Mahdi_2026_table_1:row1:col5', 'Mahdi_2026_table_1:row1:col6', 'Mahdi_2026_table_1:row1:col7', 'Mahdi_2026_table_1:row4:col5', 'Mahdi_2026_table_1:row4:col6', 'Mahdi_2026_table_1:row4:col7', 'Mahdi_2026_table_1:row7:col5', 'Mahdi_2026_table_1:row7:col6', 'Mahdi_2026_table_1:row7:col7', 'Mahdi_2026_table_1:row10:col5', 'Mahdi_2026_table_1:row10:col6', 'Mahdi_2026_table_1:row10:col7', 'Mahdi_2026_table_1:row13:col5', 'Mahdi_2026_table_1:row13:col6', 'Mahdi_2026_table_1:row13:col7', 'Mahdi_2026_table_1:row16:col5', 'Mahdi_2026_table_1:row16:col6', 'Mahdi_2026_table_1:row16:col7', 'Mahdi_2026_table_1:row21:col5', 'Mahdi_2026_table_1:row21:col6', 'Mahdi_2026_table_1:row21:col7'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Mahdi_2026_table_1:row2:col5', 'Mahdi_2026_table_1:row2:col6', 'Mahdi_2026_table_1:row2:col7', 'Mahdi_2026_table_1:row5:col5', 'Mahdi_2026_table_1:row5:col6', 'Mahdi_2026_table_1:row5:col7', 'Mahdi_2026_table_1:row8:col5', 'Mahdi_2026_table_1:row8:col6', 'Mahdi_2026_table_1:row8:col7', 'Mahdi_2026_table_1:row11:col5', 'Mahdi_2026_table_1:row11:col6', 'Mahdi_2026_table_1:row11:col7', 'Mahdi_2026_table_1:row14:col5', 'Mahdi_2026_table_1:row14:col6', 'Mahdi_2026_table_1:row14:col7', 'Mahdi_2026_table_1:row18:col5', 'Mahdi_2026_table_1:row18:col6', 'Mahdi_2026_table_1:row18:col7', 'Mahdi_2026_table_1:row20:col5', 'Mahdi_2026_table_1:row20:col6', 'Mahdi_2026_table_1:row20:col7'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 24.03 | ['Mahdi_2026_table_1:row1:col5', 'Mahdi_2026_table_1:row1:col6', 'Mahdi_2026_table_1:row1:col7', 'Mahdi_2026_table_1:row4:col5', 'Mahdi_2026_table_1:row4:col6', 'Mahdi_2026_table_1:row4:col7', 'Mahdi_2026_table_1:row7:col5', 'Mahdi_2026_table_1:row7:col6', 'Mahdi_2026_table_1:row7:col7', 'Mahdi_2026_table_1:row10:col5', 'Mahdi_2026_table_1:row10:col6', 'Mahdi_2026_table_1:row10:col7', 'Mahdi_2026_table_1:row13:col5', 'Mahdi_2026_table_1:row13:col6', 'Mahdi_2026_table_1:row13:col7', 'Mahdi_2026_table_1:row16:col5', 'Mahdi_2026_table_1:row16:col6', 'Mahdi_2026_table_1:row16:col7', 'Mahdi_2026_table_1:row21:col5', 'Mahdi_2026_table_1:row21:col6', 'Mahdi_2026_table_1:row21:col7'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 24 L/h | ['Mahdi_2026_table_1:row1:col5', 'Mahdi_2026_table_1:row1:col6', 'Mahdi_2026_table_1:row1:col7', 'Mahdi_2026_table_1:row4:col5', 'Mahdi_2026_table_1:row4:col6', 'Mahdi_2026_table_1:row4:col7', 'Mahdi_2026_table_1:row7:col5', 'Mahdi_2026_table_1:row7:col6', 'Mahdi_2026_table_1:row7:col7', 'Mahdi_2026_table_1:row10:col5', 'Mahdi_2026_table_1:row10:col6', 'Mahdi_2026_table_1:row10:col7', 'Mahdi_2026_table_1:row13:col5', 'Mahdi_2026_table_1:row13:col6', 'Mahdi_2026_table_1:row13:col7', 'Mahdi_2026_table_1:row16:col5', 'Mahdi_2026_table_1:row16:col6', 'Mahdi_2026_table_1:row16:col7', 'Mahdi_2026_table_1:row21:col5', 'Mahdi_2026_table_1:row21:col6', 'Mahdi_2026_table_1:row21:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbetamethasone_phosphate%5D%20BetamethasonePhosphate_Mahdi2026_reference&amp;body=Drug%3A%20betamethasone_phosphate%0ARecord%3A%20BetamethasonePhosphate_Mahdi2026_reference%0APaper%3A%20Mahdi_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_betamethasone_phosphate%2FBetamethasonePhosphate_Mahdi2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 22:27 UTC</sub>
