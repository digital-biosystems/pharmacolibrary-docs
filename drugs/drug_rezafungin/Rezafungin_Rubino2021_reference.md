<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J02A&quot;,&quot;href&quot;:&quot;atc/J02A.md&quot;},{&quot;label&quot;:&quot;rezafungin&quot;,&quot;href&quot;:&quot;drugs/drug_rezafungin/&quot;},{&quot;label&quot;:&quot;Rubino_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rezafungin_Roepcke2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Roepcke_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rezafungin/Rezafungin_Roepcke2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# rezafungin — `Rezafungin_Rubino2021_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: k13, k31 (+2 more).

<div class="pk-model-meta" hidden drug="rezafungin" model-id="Rezafungin_Rubino2021_reference" status="model_quarantined" stale="false" population="healthy volunteers and patients with candidemia and/or invasive candidiasis" measured-compound="rezafungin" parameterization="mechanistic" topology="2C"></div>

## Citation
Rubino CM, Flanagan S. Population Pharmacokinetics of Rezafungin in Patients with Fungal Infections. Antimicrobial agents and chemotherapy 65(11):e0084221 (2021).
  ·  DOI: [10.1128/AAC.00842-21](https://doi.org/10.1128/AAC.00842-21)

## Population and dosing

**Population:** healthy volunteers and patients with candidemia and/or invasive candidiasis · condition fungal infections · age group adult.

**Dosing:** 50, 100, 200, 400 mg, iv, single.

## Model

**Structure:** 3-compartment, IV mammillary model — template `PK_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted, plus 4 covariate effects.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_rezafungin theta_cl_albumin_power_rezafungin v1_rezafungin v2_rezafungin theta_v2_albumin_power_rezafungin q_rezafungin v3_rezafungin auct_rezafungin cmax_rezafungin cmin_rezafungin vss_rezafungin theta_v2_weight_power_rezafungin theta_v3_weight_power_rezafungin"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL, liter/h | CL | 0.254 | liter/h | 0.0562 (23.7% RSE) |
| theta_cl_albumin_power | theta_cl_albumin_power | -0.844 |  |  |
| Vc, liter | V1 | 11.1 | liter | 0.148 (38.5% RSE) |
| Vp1, liter | V2 | 14.6 | liter | 0.0107 (21.7% RSE) |
| theta_v2_albumin_power | theta_v2_albumin_power | -0.829 |  |  |
| CLd2, liter/h | Q | 0.541 | liter/h |  |
| Vp2, liter | V3 | 6.69 | liter |  |
| AUC0–168, mg·h/literb | AUCt | 709 | mg·h/L |  |
| Cmax, mg/literb | Cmax | 16.4 | mg/L |  |
| Cmin, mg/literb | Cmin | 2.07 | mg/L |  |
| Vss, liter | Vss | 61.0 | liter |  |
| theta_v2_weight_power | theta_v2_weight_power | 1.14 |  |  |
| theta_v3_weight_power | theta_v3_weight_power | 2.47 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_rezafungin/Rezafungin_Rubino2021_reference/Rezafungin_Rubino2021_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Rubino_2021_rezafungin`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Rubino_2021_rezafungin.R) (commit `2a61de6bd8`), imported as [`Rezafungin_Rubino2021_nlmixr2lib`](drugs/drug_rezafungin/Rezafungin_Rubino2021_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.254 liter/h | — | — | pipeline only |
| V1 | 11.1 liter | — | — | pipeline only |
| Q | 0.541 liter/h | — | — | pipeline only |
| V2 | 14.6 liter | — | — | pipeline only |
| V3 | 6.69 liter | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.348). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: k13, k31 (+2 more).**

The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (AUCt, Cmax and Cmin), so that value has no SI equivalent. Extracted — rezafungin: CL 0.254 liter/h, V1 11.1 liter, V2 14.6 liter, Q 0.541 liter/h, V3 6.69 liter, AUCt 709 mg·h/L, Cmax 16.4 mg/L, Cmin 2.07 mg/L, … (+1).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on how the model is parameterised: this record has apparent, the second reading mechanistic; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL, liter/h | `Q22` · CL | 0.254 | liter/h | 7.056e-08 | m3/s | l/h | exact (1) | T2:row2:col1, T2:row2:col2, Rubino_2021_table_3:row6:col1 | 0.0562 (23.7% RSE) |
| theta_cl_albumin_power | `Q900` · theta_cl_albumin_power | -0.844 |  |  |  |  |  | T2:row3:col1, T2:row3:col2 |  |
| Vc, liter | `Q63` · V1 | 11.1 | liter | 0.0111 | m3 | l | exact (1) | T2:row7:col1, T2:row7:col2 | 0.148 (38.5% RSE) |
| Vp1, liter | `Q64` · V2 | 14.6 | liter | 0.0146 | m3 | l | exact (1) | T2:row11:col1, T2:row11:col2 | 0.0107 (21.7% RSE) |
| theta_v2_albumin_power | `Q900` · theta_v2_albumin_power | -0.829 |  |  |  |  |  | T2:row12:col1, T2:row12:col2 |  |
| CLd2, liter/h | `Q30` · Q | 0.541 | liter/h | 1.503e-07 | m3/s | l/h | special_case (0.95) | T2:row14:col1, T2:row14:col2 |  |
| Vp2, liter | `Q77` · V3 | 6.69 | liter | 0.00669 | m3 | l | exact (1) | T2:row15:col1, T2:row15:col2 |  |
| AUC0–168, mg·h/literb | `Q19` · AUCt | 709 | mg·h/L |  |  | mg·h/L | llm (0.6) | Rubino_2021_table_3:row0:col1 |  |
| Cmax, mg/literb | `Q32` · Cmax | 16.4 | mg/L |  |  | mg/L | llm_confirmed (0.6) | Rubino_2021_table_3:row2:col1 |  |
| Cmin, mg/literb | `Q36` · Cmin | 2.07 | mg/L |  |  | mg/L | llm_confirmed (0.6) | Rubino_2021_table_3:row4:col1 |  |
| Vss, liter | `Q65` · Vss | 61.0 | liter | 0.061 | m3 | l | exact (1) | Rubino_2021_table_3:row8:col1 |  |
| theta_v2_weight_power | `Q900` · theta_v2_weight_power | 1.14 |  |  |  |  |  | T2:row13:col1, T2:row13:col2 |  |
| theta_v3_weight_power | `Q900` · theta_v3_weight_power | 2.47 |  |  |  |  |  | T2:row16:col1, T2:row16:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'CL, liter/h' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'Vc, liter' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'Vp1, liter' routed out of structural estimates ('Interindividual variability (%CV)')
- covariate level 'CL-albumin power' → Q900:theta_cl_albumin_power = -0.844 (power on Q22)
- dropped unlinked row (NIL): 'Proportional change in females' — extend the ontology if this is a real PK parameter (source ['T2:row4:col1', 'T2:row4:col2'])
- dropped PD-category row 'Vc-BSA slope' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['T2:row8:col1', 'T2:row8:col2'])
- dropped unlinked row (NIL): 'Proportional change in infected patients' — extend the ontology if this is a real PK parameter (source ['T2:row9:col1', 'T2:row9:col2', 'T2:row17:col1', 'T2:row17:col2'])
- dropped duplicate Q22 ('CLd1, liter/h', value '18.2') — already have one for this compound
- covariate level 'Vp1-albumin power' → Q900:theta_v2_albumin_power = -0.829 (power on Q64)
- dropped duplicate Q22 ('CLd3, liter/h', value '0.0743') — already have one for this compound
- dropped duplicate Q77 ('Vp3, liter', value '13.6') — already have one for this compound
- unit_dimension_unknown: 'n = 68' (AUCt)
- unit_dimension_unknown: 'n = 68' (Cmax)
- unit_dimension_unknown: 'n = 68' (Cmin)
- implicit units: 'AUC0–168, mg·h/literb' → mg·h/L (from the paper text: 'TABLE 2. Parameter estimates and standard errors for final population PK model for rezafungin fit to the pooled data fro')
- implicit units: 'Cmax, mg/literb' → mg/L (from the popPK convention: 'Cmax is a maximum concentration parameter; mg/L is the standard unit for plasma drug concentrations, consistent with the')
- implicit units: 'Cmin, mg/literb' → mg/L (from the popPK convention: 'Cmin is a minimum concentration parameter; mg/L is the standard unit for plasma drug concentrations, consistent with the')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=rezafungin
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count

**Extraction notes:**
- companion parameter table 3 transcribed (5 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.348 (8/23 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[auc0-168, mg h/literb]` |  | 709 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl].value` | 3.74 | 0.254 | mismatch |
| `gpt-oss-120b` | `parameters[cld2].value` | 8.11 | 0.541 | mismatch |
| `gpt-oss-120b` | `parameters[proportional change in females]` |  | -0.133 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_albumin_power].value` | 9.34 | -0.844 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power]` |  | 2.47 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v2_albumin_power].value` | 10.6 | -0.829 | mismatch |
| `gpt-oss-120b` | `parameters[theta_v2_weight_power].value` | 15.6 | 1.14 | mismatch |
| `gpt-oss-120b` | `parameters[theta_v3_weight_power]` | 18.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc].value` | 8.87 | 11.1 | mismatch |
| `gpt-oss-120b` | `parameters[vp1].value` | 4.42 | 14.6 | mismatch |
| `gpt-oss-120b` | `parameters[vp2].covariate_forms` | ['power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[vp2].value` | 11.8 | 6.69 | mismatch |
| `gpt-oss-120b` | `parameters[vp3]` | 8.38 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  | ['Rubino_2021_table_3:row0:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['T2:row2:col1', 'T2:row2:col2', 'Rubino_2021_table_3:row6:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['T2:row14:col1', 'T2:row14:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Rubino_2021_table_3:row2:col1'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  | ['Rubino_2021_table_3:row4:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['T2:row7:col1', 'T2:row7:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['T2:row11:col1', 'T2:row11:col2'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Rubino_2021_table_3:row8:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['T2:row15:col1', 'T2:row15:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.254 | ['T2:row2:col1', 'T2:row2:col2', 'Rubino_2021_table_3:row6:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.254 L/h | ['T2:row2:col1', 'T2:row2:col2', 'Rubino_2021_table_3:row6:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 11.1 L | ['T2:row7:col1', 'T2:row7:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 14.6 L | ['T2:row11:col1', 'T2:row11:col2'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 61 L | ['Rubino_2021_table_3:row8:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered | all structural parameters accounted for |
| T3_topology_template |  | fail | 2C → PK_2C* | PK_3C | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brezafungin%5D%20Rezafungin_Rubino2021_reference&amp;body=Drug%3A%20rezafungin%0ARecord%3A%20Rezafungin_Rubino2021_reference%0APaper%3A%20Rubino_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rezafungin%2FRezafungin_Rubino2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:53 UTC</sub>
