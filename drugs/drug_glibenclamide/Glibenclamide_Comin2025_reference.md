<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;glibenclamide&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/&quot;},{&quot;label&quot;:&quot;Comin_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Glibenclamide_Hof2021_nlmixr2lib_tlag&quot;,&quot;label&quot;:&quot;Hof_2021_nlmixr2lib_tlag&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/Glibenclamide_Hof2021_nlmixr2lib_tlag.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Glibenclamide_Rambiritch2016v2_nlmixr2lib&quot;,&quot;label&quot;:&quot;Rambiritch_2016_2_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/Glibenclamide_Rambiritch2016v2_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Glibenclamide_Rambiritch2016v2_final_final_two_compartment_m&quot;,&quot;label&quot;:&quot;Rambiritch_2016_2_final_final_two_compartment_model_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/Glibenclamide_Rambiritch2016v2_final_final_two_compartment_m.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rambiritch_2016_FBG_2&quot;,&quot;label&quot;:&quot;Rambiritch_2016 \u00b7 FBG&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/pd_Rambiritch_2016_FBG_2.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rambiritch_2016_full_glucose_profile_2&quot;,&quot;label&quot;:&quot;Rambiritch_2016 \u00b7 full glucose profile&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/pd_Rambiritch_2016_full_glucose_profile_2.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rambiritch_2016_mean_glucose_concentration_2&quot;,&quot;label&quot;:&quot;Rambiritch_2016 \u00b7 mean glucose concentration&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_glibenclamide/pd_Rambiritch_2016_mean_glucose_concentration_2.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# glibenclamide — `Glibenclamide_Comin2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> model_quarantined: the record is a 2C model but reports no peripheral parameter (Q, Vp): its parameters fill 1 compartment(s); core parameter(s) left to base-class default: Cl; t3_param_coverage (+2 more).

<div class="pk-model-meta" hidden drug="glibenclamide" model-id="Glibenclamide_Comin2025_reference" status="model_quarantined" stale="false" population="healthy adults" measured-compound="glibenclamide" parameterization="mechanistic" topology="2C"></div>

## Citation
Comin L, Marie S, Ursino M, Zohar S, Tournier N, Comets E. Modeling Whole-Body Dynamic PET Microdosing Data to Predict the Whole-Body Pharmacokinetics of Glyburide in Humans. Clinical pharmacokinetics 64(11):1709–1722 (2025).
  ·  DOI: [10.1007/s40262-025-01562-9](https://doi.org/10.1007/s40262-025-01562-9)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult · n = 16.

**Dosing:** 0.0125 mg, iv, single.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_glibenclamide kic_glibenclamide t1_2_glibenclamide v_glibenclamide kel_glibenclamide k21_glibenclamide k12_glibenclamide kcomp_glibenclamide"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| V_Bpop (L) | V1 | 3.6 | L |  |
| k_Epop (h⁻¹) | kic | 0.79 | h⁻¹ |  |
| Tk0_pop (h) | t1/2α | 0.015 | h |  |
| V_Lpop (L) | V | 1.1 | L |  |
| k_L1B_pop (h⁻¹) | kel | 21 | h⁻¹ |  |
| k_L1L2_pop (h⁻¹) | k21 | 8.2 | h⁻¹ | 9.6 |
| k_K1K2_pop (h⁻¹) | k12 | 19 | h⁻¹ |  |
| k_PB_pop (h⁻¹) | kcomp | 138 | h⁻¹ |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_glibenclamide/Glibenclamide_Comin2025_reference/Glibenclamide_Comin2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Comin_2025_glibenclamide`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Comin_2025_glibenclamide.R) (commit `2a61de6bd8`), imported as [`Glibenclamide_Comin2025_nlmixr2lib`](drugs/drug_glibenclamide/Glibenclamide_Comin2025_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| V1 | 3.6 L | — | — | pipeline only |
| kel | 21 h⁻¹ | — | — | pipeline only |
| k12 | 19 h⁻¹ | — | — | pipeline only |
| k21 | 8.2 h⁻¹ | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.4). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**model_quarantined: the record is a 2C model but reports no peripheral parameter (Q, Vp): its parameters fill 1 compartment(s); core parameter(s) left to base-class default: Cl; t3_param_coverage (+2 more).**

Extracted — glibenclamide: V1 3.6 L, kic 0.79 h⁻¹, t1/2α 0.015 h, V 1.1 L, kel 21 h⁻¹, k21 8.2 h⁻¹, k12 19 h⁻¹, kcomp 138 h⁻¹.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has glibenclamide, the second reading glyburide; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| V_Bpop (L) | `Q63` · V1 | 3.6 | L | 0.0036 | m3 | l |  | llm (0.6) | Comin_2025_table_2:row0:col1, Comin_2025_table_2:row0:col4, Comin_2025_table_2:row0:col8 |
| k_Epop (h⁻¹) | `Q350` · kic | 0.79 | h⁻¹ | 0.0002194 | 1/s | 1/h |  | llm (0.6) | Comin_2025_table_2:row1:col1, Comin_2025_table_2:row1:col4, Comin_2025_table_2:row1:col8 |
| Tk0_pop (h) | `Q59` · t1/2α | 0.015 | h | 54 | s | h |  | llm (0.6) | Comin_2025_table_2:row2:col1, Comin_2025_table_2:row2:col4 |
| V_Lpop (L) | `Q61` · V | 1.1 | L | 0.0011 | m3 | l |  | llm (0.6) | Comin_2025_table_2:row3:col1, Comin_2025_table_2:row3:col4, Comin_2025_table_2:row3:col8 |
| k_L1B_pop (h⁻¹) | `Q47` · kel | 21 | h⁻¹ | 0.005833 | 1/s | 1/h |  | llm (0.6) | Comin_2025_table_2:row4:col1, Comin_2025_table_2:row4:col4 |
| k_L1L2_pop (h⁻¹) | `Q302` · k21 | 8.2 | h⁻¹ | 0.002278 | 1/s | 1/h | 9.6 | llm (0.6) | Comin_2025_table_2:row7:col1 |
| k_K1K2_pop (h⁻¹) | `Q301` · k12 | 19 | h⁻¹ | 0.005278 | 1/s | 1/h |  | llm (0.6) | Comin_2025_table_2:row12:col1, Comin_2025_table_2:row12:col4 |
| k_PB_pop (h⁻¹) | `Q48` · kcomp | 138 | h⁻¹ | 0.03833 | 1/s | 1/h |  | llm (0.6) | Comin_2025_table_2:row19:col1, Comin_2025_table_2:row19:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'β_L1Brif' — extend the ontology if this is a real PK parameter (source ['Comin_2025_table_2:row5:col1'])
- dropped unlinked row (NIL): 'k_B1L_pop (h⁻¹)' — extend the ontology if this is a real PK parameter (source ['Comin_2025_table_2:row6:col1', 'Comin_2025_table_2:row6:col4'])
- dropped duplicate Q302 ('k_L2L1_pop (h⁻¹)', value '4.5') — already have one for this compound
- dropped duplicate Q61 ('V_Kpop (L)', value '1.6') — already have one for this compound
- dropped unlinked row (NIL): 'k_K1B_pop (h⁻¹)' — extend the ontology if this is a real PK parameter (source ['Comin_2025_table_2:row10:col1'])
- dropped unlinked row (NIL): 'k_BK1_pop (h⁻¹)' — extend the ontology if this is a real PK parameter (source ['Comin_2025_table_2:row11:col1', 'Comin_2025_table_2:row11:col4'])
- dropped duplicate Q302 ('k_K2K1_pop (h⁻¹)', value '8.2') — already have one for this compound
- dropped duplicate Q61 ('V_Spop (L)', value '0.34') — already have one for this compound
- dropped duplicate Q47 ('k_BS_pop (h⁻¹)', value '5.9') — already have one for this compound
- dropped unlinked row (NIL): 'k_SB_pop (h⁻¹)' — extend the ontology if this is a real PK parameter (source ['Comin_2025_table_2:row16:col1'])
- dropped duplicate Q61 ('V_Ppop (L)', value '0.23') — already have one for this compound
- dropped duplicate Q47 ('k_BF_pop (h⁻¹)', value '5.9') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=glibenclamide
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Comin_2025_table_2: ambiguous_uncertainty_binding
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.4 (6/15 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[k_bf_pop]` | 0.19 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_bs_pop]` | 0.24 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_k1b_pop]` | 179 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_l1l2_pop].parameter_id` | Q302 | Q301 | mismatch |
| `gpt-oss-120b` | `parameters[k_l2l1_pop]` |  | 0.22 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tk0_pop]` | 0.46 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v_ppop]` |  | 0.026 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | glibenclamide | glyburide | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | glibenclamide | glyburide | mismatch |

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
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Comin_2025_table_2:row12:col1', 'Comin_2025_table_2:row12:col4'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Comin_2025_table_2:row7:col1'] |
| C5_dimension_Q350 | pass | 1 / [time] |  | ['Comin_2025_table_2:row1:col1', 'Comin_2025_table_2:row1:col4', 'Comin_2025_table_2:row1:col8'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Comin_2025_table_2:row4:col1', 'Comin_2025_table_2:row4:col4'] |
| C5_dimension_Q48 | pass | 1 / [time] |  | ['Comin_2025_table_2:row19:col1', 'Comin_2025_table_2:row19:col4'] |
| C5_dimension_Q59 | pass | [time] |  | ['Comin_2025_table_2:row2:col1', 'Comin_2025_table_2:row2:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Comin_2025_table_2:row3:col1', 'Comin_2025_table_2:row3:col4', 'Comin_2025_table_2:row3:col8'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Comin_2025_table_2:row0:col1', 'Comin_2025_table_2:row0:col4', 'Comin_2025_table_2:row0:col8'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.1 L | ['Comin_2025_table_2:row3:col1', 'Comin_2025_table_2:row3:col4', 'Comin_2025_table_2:row3:col8'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.6 L | ['Comin_2025_table_2:row0:col1', 'Comin_2025_table_2:row0:col4', 'Comin_2025_table_2:row0:col8'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_param_coverage | fail | 6 scholar param(s) emitted or defaulted | 3 covered | neither emitted nor in defaulted[]: ['k21', 'k12', 'kcomp'] |
| T3_topology_template | fail | 2C → PK_2C* | PK_1C | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check | skipped |  |  | no second reading of this record |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglibenclamide%5D%20Glibenclamide_Comin2025_reference&amp;body=Drug%3A%20glibenclamide%0ARecord%3A%20Glibenclamide_Comin2025_reference%0APaper%3A%20Comin_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glibenclamide%2FGlibenclamide_Comin2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-22 09:51 UTC</sub>
