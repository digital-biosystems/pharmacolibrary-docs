<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;fluralaner&quot;,&quot;href&quot;:&quot;drugs/drug_fluralaner/&quot;},{&quot;label&quot;:&quot;Meng_2026 \u00b7 fluralaner_p&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fluralaner_GonzlezMorales2023_reference&quot;,&quot;label&quot;:&quot;Gonz\u00e1lez-Morales_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fluralaner/Fluralaner_GonzlezMorales2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fluralaner_Liu2026_reference&quot;,&quot;label&quot;:&quot;Liu_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fluralaner/Fluralaner_Liu2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fluralaner — `Fluralaner_Meng2026_fluralaner_p`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="fluralaner" model-id="Fluralaner_Meng2026_fluralaner_p" status="rejected" stale="false" population="healthy cats" measured-compound="fluralaner" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Meng J, Wu Q, Yu R, Wen Z, Chen S, Zhang Y et al. Pharmacokinetics, Absolute Bioavailability, and Nonlinear Topical Absorption of a Fluralaner-Moxidectin Spot-On Formulation in Cats. Veterinary sciences 13(7) (2026).
  ·  DOI: [10.3390/vetsci13070700](https://doi.org/10.3390/vetsci13070700)

## Population and dosing

**Population:** healthy cats · condition healthy · age group adult.

**Dosing:** 2800, 5600, 8400 mg, transdermal, single.

**Dosed compound ≠ measured compound:** dosed fluralaner + moxidectin, measured fluralaner.

> **Species: cat.** This record comes from an animal study (cat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_ext_fluralaner auc_fluralaner auct_fluralaner t1_2z_fluralaner kel_fluralaner mrt_fluralaner cl_fluralaner v_fluralaner"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC%Extrap | AUC%ext | 0.023 |  |
| AUC0-∞ | AUC∞ | 0.023 | d•ng/mL |
| AUC 0-t | AUCt | 0.024 | d•ng/mL |
| t 1/2 | t1/2z | 0.000 | d |
| λz | kel | 0.001 | 1/d |
| MRT last | MRT | 0.002 | d |
| CL | CL | 0.022 | mL/d/kg |
| Vz | V | 0.533 | mL/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fluralaner/Fluralaner_Meng2026_fluralaner_p/Fluralaner_Meng2026_fluralaner_p_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.467). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has fluralaner + moxidectin, the second reading fluralaner; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC%Extrap | `Q84` · AUC%ext | 0.023 |  | 0.023 |  |  | llm_corrected (0.6) | tab_2:row1:col2 |
| AUC0-∞ | `Q17` · AUC∞ | 0.023 | d•ng/mL | 0.001987 | kg*s/m3 | (d·ng)/ml | exact (1) | tab_2:row2:col2 |
| AUC 0-t | `Q19` · AUCt | 0.024 | d•ng/mL | 0.002074 | kg*s/m3 | (d·ng)/ml | space_fold (0.95) | tab_2:row3:col2 |
| t 1/2 | `Q57` · t1/2z | 0.000 | d | 0 | s | d | half_life_rule (0.95) | tab_2:row4:col2 |
| λz | `Q47` · kel | 0.001 | 1/d | 1.157e-08 | 1/s | 1/d | exact (1) | tab_2:row5:col2 |
| MRT last | `Q53` · MRT | 0.002 | d | 172.8 | s | d | space_fold (0.95) | tab_2:row6:col2 |
| CL | `Q22` · CL | 0.022 | mL/d/kg | 1.782e-11 | m3/s | ml/(d·kg) | exact (1) | tab_2:row7:col2 |
| Vz | `Q61` · V | 0.533 | mL/kg | 3.731e-05 | m3 | ml/kg | exact (1) | tab_2:row8:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'fluralaner-p' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'AUC%Extrap'; source reconciliation required
- table representations disagree for 'AUC0-∞'; source reconciliation required
- table representations disagree for 'AUC 0-t'; source reconciliation required
- table representations disagree for 't 1/2'; source reconciliation required
- table representations disagree for 'λz'; source reconciliation required
- table representations disagree for 'MRT last'; source reconciliation required
- table representations disagree for 'CL'; source reconciliation required
- table representations disagree for 'Vz'; source reconciliation required
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=fluralaner
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- population split: 'fluralaner-p' subgroup of Meng_2026 (paper reports 4 populations: 0.19 ± 0.04 b, 0.26 ± 0.07 a, fluralaner-p, point estimate)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table tab_2: unbound_uncertainty
- table tab_2: representations disagree; selected evidence retained, not merged
- table Meng_2026_table_1: unknown_column_role
- table Meng_2026_table_1: units_need_context
- table Meng_2026_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (7 record(s))
- companion parameter table 3 transcribed (24 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.467 (7/15 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['fluralaner', 'moxidectin', 'interconversion']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[auc 0-t]` | 0.024 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t]` |  | 0.024 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt last]` | 0.002 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrtlast]` |  | 0.002 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2]` | 0.000 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` |  | 0.000 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | fluralaner + moxidectin | fluralaner | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['tab_2:row2:col2'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['tab_2:row3:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab_2:row7:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['tab_2:row5:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['tab_2:row6:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['tab_2:row4:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['tab_2:row8:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.022 | ['tab_2:row7:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 6.42e-05 L/h | ['tab_2:row7:col2'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.0373 L | ['tab_2:row8:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfluralaner%5D%20Fluralaner_Meng2026_fluralaner_p&amp;body=Drug%3A%20fluralaner%0ARecord%3A%20Fluralaner_Meng2026_fluralaner_p%0APaper%3A%20Meng_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fluralaner%2FFluralaner_Meng2026_fluralaner_p%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-17 10:27 UTC</sub>
