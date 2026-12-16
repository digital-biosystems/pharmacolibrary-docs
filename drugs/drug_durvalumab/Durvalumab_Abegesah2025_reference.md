<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;durvalumab&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/&quot;},{&quot;label&quot;:&quot;Abegesah_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Durvalumab_Ogasawara2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ogasawara_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Ogasawara2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Durvalumab_Ogasawara2020_reference&quot;,&quot;label&quot;:&quot;Ogasawara_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Durvalumab_Abegesah2025_reference&quot;,&quot;label&quot;:&quot;Abegesah_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Durvalumab_Zhao2026_reference&quot;,&quot;label&quot;:&quot;Zhao_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Zhao2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# durvalumab — `Durvalumab_Abegesah2025_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: simulations differ by 4.8% (Cmax ratio 1.000, AUC ratio 0.952) · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's time of the peak (tmax); the model does not reproduce the paper's nlmixr2lib agreement note (+2 more).

<div class="pk-model-meta" hidden drug="durvalumab" model-id="Durvalumab_Abegesah2025_reference" status="needs_review" stale="false" population="patients with advanced biliary tract cancer and other solid tumors (pooled)" measured-compound="durvalumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Abegesah A, Oh DY, Lim K, Fan C, Chen C, Kim C et al. Population pharmacokinetics and exposure-response analysis of durvalumab in combination with gemcitabine and cisplatin in patients with advanced biliary tract cancer. Cancer chemotherapy and pharmacology 95(1):23 (2025).
  ·  DOI: [10.1007/s00280-024-04743-8](https://doi.org/10.1007/s00280-024-04743-8)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with advanced biliary tract cancer and other solid tumors (pooled) · condition advanced biliary tract cancer, non-small cell lung cancer, small cell lung cancer, advanced solid tumors · age group adult.

**Dosing:** 7, 21, 70, 210, 700, 1050, 1400 mg, iv, multiple.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference.svg" alt="Durvalumab_Abegesah2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_durvalumab v1_durvalumab q_durvalumab v2_durvalumab equation_variable_durvalumab body_weight_on_v1_durvalumab theta_q319_body_weight_durvalumab"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL | CL | 0.298 | L/day | 1.99 | 0.0390 (6.04% RSE) |
| V1 | V1 | 3.42 | L | 0.931 |  |
| Q | Q | 0.452 | L/day | 5.76 |  |
| V2 | V2 | 1.99 | L | 2.23 |  |
| LAM | equation variable | 1.00 |  |  |  |
| body_weight_on_v1 | body_weight_on_v1 | 0.515 |  | 5.39 |  |
| theta_q319_body_weight | theta_q319_body_weight | 0.338 |  | 9.96 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- simulations differ by 4.8% (Cmax ratio 1.000, AUC ratio 0.952)
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Abegesah_2025_durvalumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Abegesah_2025_durvalumab.R) (commit `2a61de6bd8`), imported as [`Durvalumab_Abegesah2025_nlmixr2lib`](drugs/drug_durvalumab/Durvalumab_Abegesah2025_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Close** — simulations differ by 4.8% (Cmax ratio 1.000, AUC ratio 0.952).  
_Cmax or AUC differs by 2–10 %. A note on the record; the status is not changed by it._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 2.045 | 2.045 | 1 |
| AUC (mg·h/L) | 501.9 | 527.1 | 0.9522 |

<sub>Dose 7 mg, over 1008 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.298 L/day | 0.0124167 L/h | 1 | ✓ |
| V1 | 3.42 L | 3.42 L | 1 | ✓ |
| Q | 0.452 L/day | 0.0188333 L/h | 1 | ✓ |
| V2 | 1.99 L | 1.99 L | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: simulations differ by 4.8% (Cmax ratio 1.000, AUC ratio 0.952) · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.565), qwen3.8-27b (not confirmed, agreement 0.762). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax); the model does not reproduce the paper's nlmixr2lib agreement note (+2 more).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. The check could not compute a comparison, so this is inconclusive rather than a demonstrated error. Extracted — durvalumab: CL 0.298 L/day, V1 3.42 L, Q 0.452 L/day, V2 1.99 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of body_weight_on_v1: this record has 0.515, the second reading none; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 0.298 | L/day | 3.449e-09 | m3/s | l/d | 1.99 | exact (1) | Tab4:row2:col1 | 0.0390 (6.04% RSE) |
| V1 | `Q63` · V1 | 3.42 | L | 0.00342 | m3 | l | 0.931 | exact (1) | Tab4:row3:col1 |  |
| Q | `Q30` · Q | 0.452 | L/day | 5.231e-09 | m3/s | l/d | 5.76 | exact (1) | Tab4:row4:col1 |  |
| V2 | `Q64` · V2 | 1.99 | L | 0.00199 | m3 | l | 2.23 | exact (1) | Tab4:row5:col1 |  |
| LAM | `Q900` · equation variable | 1.00 |  | 1 |  |  |  | llm (0.6) | Tab4:row8:col1 |  |
| body_weight_on_v1 | `Q900` · body_weight_on_v1 | 0.515 |  |  |  |  | 5.39 |  | Tab4:row22:col1 |  |
| theta_q319_body_weight | `Q900` · theta_q319_body_weight | 0.338 |  |  |  |  | 9.96 |  | Tab4:row17:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ETA CL' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'Cov CL-V1' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ETA V1' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ETA Tmax' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'Proportional component' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive component' routed out of structural estimates ('Residual variability')
- table representations disagree for 'CL'; source reconciliation required
- table representations disagree for 'V1'; source reconciliation required
- table representations disagree for 'Q'; source reconciliation required
- table representations disagree for 'V2'; source reconciliation required
- table representations disagree for 'TC50 change CL'; source reconciliation required
- table representations disagree for 'LAM'; source reconciliation required
- table representations disagree for 'CrCL on CL'; source reconciliation required
- table representations disagree for 'LDH on CL'; source reconciliation required
- table representations disagree for 'Body weight on CL'; source reconciliation required
- table representations disagree for 'Tumor type 1 on CL'; source reconciliation required
- table representations disagree for 'Tumor type 2 on CL'; source reconciliation required
- table representations disagree for 'Tumor type 3 on CL'; source reconciliation required
- table representations disagree for 'Sex on V1'; source reconciliation required
- table representations disagree for 'Body weight on V1'; source reconciliation required
- unit_dimension_mismatch: 'TC50 change CL' → Q22 (unit '[time]' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q22 ('TC50 change CL', value '61.3') — already have one for this compound
- dropped unlinked row (NIL): 'CrCL on CL' — extend the ontology if this is a real PK parameter (source ['Tab4:row11:col1'])
- dropped unlinked row (NIL): 'LDH on CL' — extend the ontology if this is a real PK parameter (source ['Tab4:row13:col1'])
- dropped unlinked row (NIL): 'Tumor type 1 on CL' — extend the ontology if this is a real PK parameter (source ['Tab4:row18:col1'])
- dropped unlinked row (NIL): 'Tumor type 2 on CL' — extend the ontology if this is a real PK parameter (source ['Tab4:row19:col1'])
- dropped unlinked row (NIL): 'Tumor type 3 on CL' — extend the ontology if this is a real PK parameter (source ['Tab4:row20:col1'])
- dropped unlinked row (NIL): 'Sex on V1' — extend the ontology if this is a real PK parameter (source ['Tab4:row21:col1'])
- covariate level 'Body weight on V1' → Q900:body_weight_on_v1 = 0.515 (linear_fractional on Q22)
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=durvalumab
- status held at "Needs review" — not promoted
- molar mass: none found for 'durvalumab' — its concentrations stay mass-only

**Extraction notes:**
- table Tab4: unbound_uncertainty
- table Tab4: missing_unit_binding
- table Tab4: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.565 (13/23 fields) | 10 |
| `qwen3.8-27b` | not confirmed | 0.762 (16/21 fields) | 5 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[body_weight_on_v1]` | 0.515 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['linear_fractional'] | ['linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[lam].parameter_id` | Q900 | Q67 | mismatch |
| `gpt-oss-120b` | `parameters[tc50 change cl]` |  | 61.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_body_weight]` |  | 0.338 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_crcl]` |  | 0.136 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q314_body_weight]` |  | 0.515 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight]` | 0.338 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_sex]` |  | -0.140 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[body_weight_on_v1]` |  | 0.518 | only_one_extracted |
| `qwen3.8-27b` | `parameters[cl].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[crcl_on_cl]` | 0.134 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_crcl]` |  | 0.134 | only_one_extracted |
| `qwen3.8-27b` | `parameters[tumor type 1 on cl]` | 0.0096 |  | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab4:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab4:row4:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab4:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab4:row5:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.298 | ['Tab4:row2:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0124 L/h | ['Tab4:row2:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.42 L | ['Tab4:row3:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.99 L | ['Tab4:row5:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | simulations differ by 4.8% (Cmax ratio 1.000, AUC ratio 0.952) |
| T3_output_variable |  | pass | C_central (measured=durvalumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.565 (13 of 23 compared fields agree, 7 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.565 | cross-check contradicted by a second reader: verdict disputed; agreement 0.565 (13 of 23 compared fields agree, 7 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 2.045 | 2.045 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Abegesah_2025_durvalumab) solved in rxode2, same dose 7 mg; pass within 2%, fail beyond 10% |
| T1_tmax | reference | skipped |  | 0.1833 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | fail | 0.0623 | 0.1833 | 2.943 | reported 0.0623 →SI vs simulated h |
| T1_tmax | reference | skipped | 0.498 | 0.1833 |  | unresolved time unit 'maximum change of CL over time' |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_modelica.zip" download>Durvalumab_Abegesah2025_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_fmi.zip" download>Durvalumab_Abegesah2025_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_matlab.zip" download>Durvalumab_Abegesah2025_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_matlab_simbio.zip" download>Durvalumab_Abegesah2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_sbml.zip" download>Durvalumab_Abegesah2025_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_cellml.zip" download>Durvalumab_Abegesah2025_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_nlmixr2.zip" download>Durvalumab_Abegesah2025_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-06 | kg |
| input | model | `Cl` | 3.449e-09 | m3/s |
| input | model | `VdPerKg` | 4.886e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.843e-05 | m3/kg |
| input | model | `k12` | 5.231e-09 | m3/s |
| input | model | `k21` | 5.231e-09 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Abegesah A, Oh DY, Lim K, Fan C, Chen C, Kim C et al. Population pharmacokinetics and exposure-response analysis of durvalumab in combination with gemcitabine and cisplatin in patients with advanced biliary tract cancer. Cancer chemotherapy and pharmacology 95(1):23 (2025). [doi:10.1007/s00280-024-04743-8](https://doi.org/10.1007/s00280-024-04743-8)

**This record:** Pharmacolibrary, model `Durvalumab_Abegesah2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference>

```bibtex
@misc{pharmacolibrary_DurvalumabAbegesah2025reference,
  title  = {{Pharmacolibrary model Durvalumab_Abegesah2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference},
  note   = {Parameters from doi:10.1007/s00280-024-04743-8},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 7 mg infusion over 10 min, single dose. Doses in the paper: 7, 21, 70, 210, 700, 1050, 1400 mg.

<dbs-fmusim paramsurl="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference/Durvalumab_Abegesah2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Durvalumab_Abegesah2025_reference_params.json` · controls `Durvalumab_Abegesah2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdurvalumab%5D%20Durvalumab_Abegesah2025_reference&amp;body=Drug%3A%20durvalumab%0ARecord%3A%20Durvalumab_Abegesah2025_reference%0APaper%3A%20Abegesah_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_durvalumab%2FDurvalumab_Abegesah2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 13:13 UTC</sub>
