<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;baloxavir marboxil&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/&quot;},{&quot;label&quot;:&quot;Koshimichi_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BaloxavirMarboxil_Retout2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Retout_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Kim2022_reference&quot;,&quot;label&quot;:&quot;Kim_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Koshimichi2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Koshimichi_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Koshimichi2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Retout2026_reference&quot;,&quot;label&quot;:&quot;Retout_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# baloxavir marboxil — `BaloxavirMarboxil_Koshimichi2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> parameter(s) whose unit cannot belong to their code left out: 'Ka (liters/h)' 1.03 liters/h ≠ Q49.

<div class="pk-model-meta" hidden drug="baloxavir marboxil" model-id="BaloxavirMarboxil_Koshimichi2020_reference" status="needs_review" stale="false" population="influenza patients including those at high risk of complications" measured-compound="baloxavir acid" parameterization="apparent" topology="1C"></div>

## Citation
Koshimichi H, Retout S, Cosson V, Duval V, De Buck S, Tsuda Y et al. Population Pharmacokinetics and Exposure-Response Relationships of Baloxavir Marboxil in Influenza Patients at High Risk of Complications. Antimicrobial agents and chemotherapy 64(7) (2020).
  ·  DOI: [10.1128/AAC.00119-20](https://doi.org/10.1128/AAC.00119-20)

## Population and dosing

**Population:** influenza patients including those at high risk of complications · condition influenza · age group adult · n = 1827.

**Dosing:** 40, 80 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed baloxavir marboxil, measured baloxavir acid.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm/F, Q/F, Q2/F, V1/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted, plus 5 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_baloxavir_acid v1_f_baloxavir_acid q_f_baloxavir_acid v2_f_baloxavir_acid q2_f_baloxavir_acid v3_f_baloxavir_acid tlag_baloxavir_acid effect_of_body_wt_on_cl_f_q1_f_and_q2_f_baloxavir_acid effect_of_body_wt_on_vc_f_vp1_f_and_vp2_f_baloxavir_acid effect_of_race_asian_on_cl_f_baloxavir_acid effect_of_race_asian_on_vc_f_baloxavir_acid effect_of_gender_on_ka_baloxavir_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F (liters/h) | CLm/F | 10.8 | liters/h |
| Vc/F (liters) | V1/F | 565 | liters |
| Q1/F (liters/h) | Q/F | 12.4 | liters/h |
| Vp1/F (liters) | V2/F | 141 | liters |
| Q2/F (liters/h) | Q2/F | 1.42 | liters/h |
| Vp2/F (liters) | V3/F | 139 | liters |
| Lag time (h) | tlag | 0.344 | h |
| effect_of_body_wt_on_cl_f_q1_f_and_q2_f | effect_of_body_wt_on_cl_f_q1_f_and_q2_f | 0.363 |  |
| effect_of_body_wt_on_vc_f_vp1_f_and_vp2_f | effect_of_body_wt_on_vc_f_vp1_f_and_vp2_f | 0.833 |  |
| effect_of_race_asian_on_cl_f | effect_of_race_asian_on_cl_f | 0.519 |  |
| effect_of_race_asian_on_vc_f | effect_of_race_asian_on_vc_f | 0.564 |  |
| effect_of_gender_on_ka | effect_of_gender_on_ka | 0.679 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Koshimichi2020_reference/BaloxavirMarboxil_Koshimichi2020_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Koshimichi_2020_baloxavir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Koshimichi_2020_baloxavir.R) (commit `2a61de6bd8`), imported as [`BaloxavirMarboxil_Koshimichi2020_nlmixr2lib`](drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Koshimichi2020_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | — | 10.8 L/h | — | nlmixr2lib only |
| V1 | 565 liters | 565 L | 1 | ✓ |
| Q | 12.4 liters/h | 12.4 L/h | 1 | ✓ |
| V2 | 141 liters | 141 L | 1 | ✓ |
| Q2 | 1.42 liters/h | 1.43 L/h | 0.993 | ✓ |
| V3 | 139 liters | 139 L | 1 | ✓ |
| ka | — | 1.03 1/h | — | nlmixr2lib only |
| tlag | 0.344 h | 0.345 h | 0.9971 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.85). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**parameter(s) whose unit cannot belong to their code left out: 'Ka (liters/h)' 1.03 liters/h ≠ Q49.**

None of the extracted parameters is baloxavir marboxil's own; they describe baloxavir acid. Extracted — baloxavir acid: CLm/F 10.8 liters/h, V1/F 565 liters, Q/F 12.4 liters/h, V2/F 141 liters, Q2/F 1.42 liters/h, V3/F 139 liters, tlag 0.344 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of theta_q76_wt: this record has none, the second reading 0.743; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F (liters/h) | `Q351` · CLm/F | 10.8 | liters/h | 3e-06 | m3/s | l/h | exact (1) | T2:row3:col1, T2:row3:col2, T2:row3:col3, T2:row3:col4 |
| Vc/F (liters) | `Q290` · V1/F | 565 | liters | 0.565 | m3 | l | exact (1) | T2:row4:col1, T2:row4:col2, T2:row4:col3, T2:row4:col4 |
| Q1/F (liters/h) | `Q69` · Q/F | 12.4 | liters/h | 3.444e-06 | m3/s | l/h | exact (1) | T2:row5:col1, T2:row5:col2, T2:row5:col3, T2:row5:col4 |
| Vp1/F (liters) | `Q82` · V2/F | 141 | liters | 0.141 | m3 | l | exact (1) | T2:row6:col1, T2:row6:col2, T2:row6:col3, T2:row6:col4 |
| Q2/F (liters/h) | `Q80` · Q2/F | 1.42 | liters/h | 3.944e-07 | m3/s | l/h | special_case (0.95) | T2:row7:col1, T2:row7:col2, T2:row7:col3, T2:row7:col4 |
| Vp2/F (liters) | `Q78` · V3/F | 139 | liters | 0.139 | m3 | l | exact (1) | T2:row8:col1, T2:row8:col2, T2:row8:col3, T2:row8:col4 |
| Lag time (h) | `Q83` · tlag | 0.344 | h | 1238 | s | h | exact (1) | T2:row10:col1, T2:row10:col2, T2:row10:col3, T2:row10:col4 |
| effect_of_body_wt_on_cl_f_q1_f_and_q2_f | `Q900` · effect_of_body_wt_on_cl_f_q1_f_and_q2_f | 0.363 |  |  |  |  |  | T2:row11:col1, T2:row11:col2, T2:row11:col3, T2:row11:col4 |
| effect_of_body_wt_on_vc_f_vp1_f_and_vp2_f | `Q900` · effect_of_body_wt_on_vc_f_vp1_f_and_vp2_f | 0.833 |  |  |  |  |  | T2:row12:col1, T2:row12:col2, T2:row12:col3, T2:row12:col4 |
| effect_of_race_asian_on_cl_f | `Q900` · effect_of_race_asian_on_cl_f | 0.519 |  |  |  |  |  | T2:row13:col1, T2:row13:col2, T2:row13:col3, T2:row13:col4 |
| effect_of_race_asian_on_vc_f | `Q900` · effect_of_race_asian_on_vc_f | 0.564 |  |  |  |  |  | T2:row14:col1, T2:row14:col2, T2:row14:col3, T2:row14:col4 |
| effect_of_gender_on_ka | `Q900` · effect_of_gender_on_ka | 0.679 |  |  |  |  |  | T2:row15:col1, T2:row15:col2, T2:row15:col3, T2:row15:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Ka (liters/h)' → Q49 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'Ka (liters/h)' left out of the parameters: its unit 'liters/h' cannot be Q49 (kabs) — see dimension_conflicts
- covariate level 'Effect of body wt on CL/F, Q1/F, and Q2/F' → Q900:effect_of_body_wt_on_cl_f_q1_f_and_q2_f = 0.363 (linear_fractional on Q27)
- covariate level 'Effect of body wt on Vc/F, Vp1/F, and Vp2/F' → Q900:effect_of_body_wt_on_vc_f_vp1_f_and_vp2_f = 0.833 (linear_fractional on Q27)
- covariate level 'Effect of race (Asian) on CL/F' → Q900:effect_of_race_asian_on_cl_f = 0.519 (linear_fractional on Q27)
- covariate level 'Effect of race (Asian) on Vc/F' → Q900:effect_of_race_asian_on_vc_f = 0.564 (linear_fractional on Q27)
- covariate level 'Effect of gender on Ka' → Q900:effect_of_gender_on_ka = 0.679 (linear_fractional on Q27)
- NIL: refused to back-fill base 'CL/F' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'Q/F' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'Q2/F' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V1/F' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V2/F' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V3/F' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'kabs' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- metabolite baloxavir acid: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=baloxavir acid
- template fit: none — only the metabolite is modelled — no parent compartment
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- row roles: 5 per-group rows of baloxavir acid covariate_effect but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=compartmental; 29/29 row label(s) assigned, 39 linked by role
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 4 PubChem candidate(s) is 'baloxavir acid' (LLM) — left in mass units
- molar mass: none found for 'baloxavir acid' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'baloxavir acid', not baloxavir_marboxil — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.85 (17/20 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[theta_q76_wt]` |  | 0.743 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_f_wt]` | 0.743 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['T2:row4:col1', 'T2:row4:col2', 'T2:row4:col3', 'T2:row4:col4'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['T2:row3:col1', 'T2:row3:col2', 'T2:row3:col3', 'T2:row3:col4'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['T2:row5:col1', 'T2:row5:col2', 'T2:row5:col3', 'T2:row5:col4'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['T2:row8:col1', 'T2:row8:col2', 'T2:row8:col3', 'T2:row8:col4'] |
| C5_dimension_Q80 | pass | [length] ** 3 / [time] |  | ['T2:row7:col1', 'T2:row7:col2', 'T2:row7:col3', 'T2:row7:col4'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['T2:row6:col1', 'T2:row6:col2', 'T2:row6:col3', 'T2:row6:col4'] |
| C5_dimension_Q83 | pass | [time] |  | ['T2:row10:col1', 'T2:row10:col2', 'T2:row10:col3', 'T2:row10:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q290 | pass | volume within physiological range | 565 L | ['T2:row4:col1', 'T2:row4:col2', 'T2:row4:col3', 'T2:row4:col4'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 141 L | ['T2:row6:col1', 'T2:row6:col2', 'T2:row6:col3', 'T2:row6:col4'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbaloxavir_marboxil%5D%20BaloxavirMarboxil_Koshimichi2020_reference&amp;body=Drug%3A%20baloxavir_marboxil%0ARecord%3A%20BaloxavirMarboxil_Koshimichi2020_reference%0APaper%3A%20Koshimichi_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_baloxavir_marboxil%2FBaloxavirMarboxil_Koshimichi2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:33 UTC</sub>
