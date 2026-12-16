<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;brexanolone&quot;,&quot;href&quot;:&quot;drugs/drug_brexanolone/&quot;},{&quot;label&quot;:&quot;Wald_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brexanolone_Wald2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wald_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brexanolone/Brexanolone_Wald2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# brexanolone — `Brexanolone_Wald2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="brexanolone" model-id="Brexanolone_Wald2022_reference" status="rejected" stale="false" population="healthy lactating women and patients with postpartum depression" measured-compound="allopregnanolone" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Wald J, Henningsson A, Hanze E, Hoffmann E, Li H, Colquhoun H et al. Allopregnanolone Concentrations in Breast Milk and Plasma from Healthy Volunteers Receiving Brexanolone Injection, With Population Pharmacokinetic Modeling of Potential Relative Infant Dose. Clinical pharmacokinetics 61(9):1307–1319 (2022).
  ·  DOI: [10.1007/s40262-022-01155-w](https://doi.org/10.1007/s40262-022-01155-w)

## Population and dosing

**Population:** healthy lactating women and patients with postpartum depression · condition postpartum depression / healthy lactation · age group adult · n = 156.

**Dosing:** 30, 60, 90 µg/kg/h, iv, single.

**Dosed compound ≠ measured compound:** dosed brexanolone, measured allopregnanolone.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_allopregnanolone tmax_allopregnanolone cavg_allopregnanolone css_allopregnanolone auct_allopregnanolone auc_allopregnanolone t1_2z_allopregnanolone kel_allopregnanolone cl_allopregnanolone v_allopregnanolone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax, ng/mL | Cmax | 89.7 | ng/mL |
| tmax, h | tmax | 47.8 | h |
| Cavg, ng/mL | Cavg | 70.6 | ng/mL |
| Css, ng/mL | Css | 80.1 | ng/mL |
| AUC0–60, ng·h/mL | AUCt | 3358.4 | ng·h/mL |
| AUC0–∞, ng·h/mL | AUC∞ | 3736.5 | ng·h/mL |
| t½, h | t1/2z | 11.3 | h |
| λZ, 1/h | kel | 0.06 | 1/h |
| CL, L/h | CL | 87.5 | L/h |
| VZ, L | V | 1431.2 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_brexanolone/Brexanolone_Wald2022_reference/Brexanolone_Wald2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.188). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite.**

A reported unit could not be converted (Cmax, Cavg, Css and AUCt), so that value has no SI equivalent. Extracted — brexanolone: Cmax 89.7 ng/mL, tmax 47.8 h, Cavg 70.6 ng/mL, Css 80.1 ng/mL, AUCt 3.36e+03 ng·h/mL, AUC∞ 3.74e+03 ng·h/mL, t1/2z 11.3 h, kel 0.06 1/h, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has brexanolone → allopregnanolone (interconversion), the second reading none; it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax, ng/mL | `Q32` · Cmax | 89.7 | ng/mL |  |  | ng/ml | exact (1) | Tab3:row1:col1, Tab3:row1:col2 |
| tmax, h | `Q56` · tmax | 47.8 | h | 1.721e+05 | s | h | exact (1) | Tab3:row2:col1, Tab3:row2:col2 |
| Cavg, ng/mL | `Q71` · Cavg | 70.6 | ng/mL |  |  | ng/ml | exact (1) | Tab3:row3:col1, Tab3:row3:col2 |
| Css, ng/mL | `Q34` · Css | 80.1 | ng/mL |  |  | ng/ml | exact (1) | Tab3:row4:col1, Tab3:row4:col2 |
| AUC0–60, ng·h/mL | `Q19` · AUCt | 3358.4 | ng·h/mL |  |  | (h·ng)/ml | llm (0.6) | Tab3:row5:col1, Tab3:row5:col2 |
| AUC0–∞, ng·h/mL | `Q17` · AUC∞ | 3736.5 | ng·h/mL |  |  | (h·ng)/ml | exact (1) | Tab3:row8:col1, Tab3:row8:col2 |
| t½, h | `Q57` · t1/2z | 11.3 | h | 4.068e+04 | s | h | llm (0.6) | Tab3:row11:col1, Tab3:row11:col2 |
| λZ, 1/h | `Q47` · kel | 0.06 | 1/h | 1.667e-05 | 1/s | 1/h | exact (1) | Tab3:row12:col1, Tab3:row12:col2 |
| CL, L/h | `Q22` · CL | 87.5 | L/h | 2.431e-05 | m3/s | l/h | exact (1) | Tab3:row13:col1, Tab3:row13:col2 |
| VZ, L | `Q61` · V | 1431.2 | L | 1.431 | m3 | l | exact (1) | Tab3:row14:col1, Tab3:row14:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q19 ('AUC24–56, ng·h/mL', value '2257.9') — already have one for this compound
- dropped duplicate Q19 ('AUC0–t, ng·h/mL', value '3557.8') — already have one for this compound
- dropped unlinked row (NIL): 'tlast, h' — extend the ontology if this is a real PK parameter (source ['Tab3:row9:col1', 'Tab3:row9:col2'])
- dropped unlinked row (NIL): 'R2 adjusted' — extend the ontology if this is a real PK parameter (source ['Tab3:row10:col1', 'Tab3:row10:col2'])
- dropped value-less row: 'AUC0–60'
- dropped value-less row: 'AUC24–56'
- dropped value-less row: 'AUC0–t'
- dropped value-less row: 'AUCo–∞'
- dropped value-less row: 'Cavg'
- dropped value-less row: 'Cmax'
- dropped value-less row: 'Css'
- dropped value-less row: 'CL'
- dropped value-less row: 'λz'
- dropped value-less row: 'PK'
- dropped value-less row: 'R2'
- dropped value-less row: 't½'
- dropped value-less row: 'tlast'
- dropped value-less row: 'tmax'
- dropped value-less row: 'Vz'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=allopregnanolone
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.188 (3/16 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['brexanolone', 'allopregnanolone', 'interconversion']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[auc0-60]` | 3358.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-inf]` | 3736.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cavg]` | 70.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 87.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 89.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[css]` | 80.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[maximum]` |  | 193.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[minimum]` |  | 3927 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1⁄2]` | 11.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax]` | 47.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vz]` | 1431.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[λz]` | 0.06 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 11.3 | 11.34 | 1.003 | 0.25 | reported t½β |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Tab3:row8:col1', 'Tab3:row8:col2'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Tab3:row5:col1', 'Tab3:row5:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab3:row13:col1', 'Tab3:row13:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Tab3:row1:col1', 'Tab3:row1:col2'] |
| C5_dimension_Q34 | pass | [mass] / [length] ** 3 |  |  |  | ['Tab3:row4:col1', 'Tab3:row4:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  |  |  | ['Tab3:row12:col1', 'Tab3:row12:col2'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['Tab3:row2:col1', 'Tab3:row2:col2'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Tab3:row11:col1', 'Tab3:row11:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['Tab3:row14:col1', 'Tab3:row14:col2'] |
| C5_dimension_Q71 | pass | [mass] / [length] ** 3 |  |  |  | ['Tab3:row3:col1', 'Tab3:row3:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 87.5 |  |  | ['Tab3:row13:col1', 'Tab3:row13:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 87.5 L/h |  |  | ['Tab3:row13:col1', 'Tab3:row13:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.43e+03 L |  |  | ['Tab3:row14:col1', 'Tab3:row14:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrexanolone%5D%20Brexanolone_Wald2022_reference&amp;body=Drug%3A%20brexanolone%0ARecord%3A%20Brexanolone_Wald2022_reference%0APaper%3A%20Wald_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brexanolone%2FBrexanolone_Wald2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 22:02 UTC</sub>
