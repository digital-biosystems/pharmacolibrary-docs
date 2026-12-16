<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avibactam&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/&quot;},{&quot;label&quot;:&quot;Xie_2025 \u00b7 estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Avibactam_Chen2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Chen2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Dimelow2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dimelow_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Dimelow2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_nonrrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_nonrrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_nonrrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_rrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_rrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_rrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Li2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Li_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Li2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Zhou2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhou_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Zhou2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Avibactam — `Avibactam_Xie2025_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The record is quarantined because the aztreonam 2C model lacks a reported inter-compartmental clearance, leaving the second compartment unfilled.

<div class="pk-model-meta" hidden drug="Avibactam" model-id="Avibactam_Xie2025_estimate" status="model_quarantined" stale="false" population="adults with serious infections" measured-compound="aztreonam" parameterization="mechanistic" topology="2C"></div>

## Citation
Xie R, Rogers H, Chow JW, Soto E, Raber SR. Population pharmacokinetic/pharmacodynamic modeling to optimize aztreonam-avibactam dose regimens for adult patients. Antimicrobial agents and chemotherapy 69(8):e0195024 (2025).
  ·  DOI: [10.1128/aac.01950-24](https://doi.org/10.1128/aac.01950-24)

## Population and dosing

**Population:** adults with serious infections · condition serious infections · age group adult · n = 3066.

**Dosed compound ≠ measured compound:** dosed aztreonam-avibactam, measured aztreonam.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_aztreonam v1_aztreonam equation_variable_aztreonam v_aztreonam"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL_ATM (θ1) [L/h] | CL | 5.00 | L/h | 2.37 |
| Vc_ATM (θ2) [L] | V1 | 7.01 | L | 3.34 |
| Vp_ATM (θ4) [L] | equation variable | 6.12 | L | 3.31 |
| Vc_AVI (θ6 [L] | V | 12.6 | L | 1.8 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_avibactam/Avibactam_Xie2025_estimate/Avibactam_Xie2025_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record is quarantined because the aztreonam 2C model lacks a reported inter-compartmental clearance, leaving the second compartment unfilled.**

Although the structure is defined as two compartments for aztreonam, the parameter list omits the inter-compartmental clearance and includes only one distribution volume for aztreonam. Consequently, the parameters describe only a single compartment, which invalidates the intended model topology. Additionally, a second reader disputed the primary analyte identification, identifying avibactam rather than aztreonam. Extracted — avibactam: CL 5 L/h, V1 7.01 L, V 12.6 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has aztreonam-avibactam, the second reading avibactam; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL_ATM (θ1) [L/h] | `Q22` · CL | 5.00 | L/h | 1.389e-06 | m3/s | l/h | 2.37 | llm (0.6) | Xie_2025_table_S3:row1:col4 |
| Vc_ATM (θ2) [L] | `Q63` · V1 | 7.01 | L | 0.00701 | m3 | l | 3.34 | llm (0.6) | Xie_2025_table_S3:row2:col4 |
| Vp_ATM (θ4) [L] | `Q900` · equation variable | 6.12 | L |  |  | l | 3.31 | llm (0.6) | Xie_2025_table_S3:row4:col4 |
| Vc_AVI (θ6 [L] | `Q61` · V | 12.6 | L | 0.0126 | m3 | l | 1.8 | llm (0.6) | Xie_2025_table_S3:row6:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Q_ATM (θ3) [L/h]' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row3:col4'])
- dropped duplicate Q22 ('CL_AVI (θ5) [L/h]', value '10.3') — already have one for this compound
- dropped duplicate Q900 ('Q_AVI (θ7) [L/h]', value '4.82') — already have one for this compound
- dropped duplicate Q61 ('Vp_AVI (θ8) [L]', value '6.95') — already have one for this compound
- dropped unlinked row (NIL): 'nCrCL on CL_ATM (θ9)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row9:col4'])
- dropped unlinked row (NIL): 'Slope nCrCL on CL_ATM (θ15)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row10:col4'])
- dropped unlinked row (NIL): 'nCrCL on CL_AVI (θ10)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row11:col4'])
- dropped unlinked row (NIL): 'Slope nCrCL on CL_AVI (θ16)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row12:col4'])
- dropped unlinked row (NIL): 'ESRD on CL_AVI (θ11)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row13:col4'])
- dropped duplicate Q22 ('CL_AVI_DIAL (θ12) [L/h]', value '17.9') — already have one for this compound
- dropped unlinked row (NIL): 'Study2002 on CL_AVI (θ13)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row15:col4'])
- dropped unlinked row (NIL): 'Study2002 on Vc_AVI (θ14)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row16:col4'])
- dropped unlinked row (NIL): 'cUTI on Vc_AVI (θ24)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row17:col4'])
- dropped unlinked row (NIL): 'cIAI/NP on Vc (θ25)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row18:col4'])
- dropped unlinked row (NIL): 'cUTI on CL_AVI (θ26)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row19:col4'])
- dropped unlinked row (NIL): 'cIAI on CL_AVI (θ27)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row20:col4'])
- dropped unlinked row (NIL): 'China on Vc_AVI (θ29)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row21:col4'])
- dropped 'APACHE II score on CL_AVI CL (θ30)' → Q22 = -0.118: a clearance of -0.118 is not a parameter value (source ['Xie_2025_table_S3:row22:col4'])
- dropped unlinked row (NIL): 'cIAI on CL_ATM (θ31)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row23:col4'])
- dropped duplicate Q22 ('cov CL_ATM-Vc_ATM', value '0.151') — already have one for this compound
- routed 'cov CL_ATM-CL_AVI' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped duplicate Q22 ('cov CL_AVI-Vc_ATM', value '0.173') — already have one for this compound
- routed 'cov CL_ATM-Vc_AVI' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped duplicate Q61 ('cov Vc_ATM-Vc_AVI', value '0.391') — already have one for this compound
- routed 'cov CL_AVI-Vc_AVI' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- routed 'cov Q_AVI-Vp_AVI' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'Additive RSV_ATM phase 1 (mg/L) (θ17)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row37:col4'])
- routed 'Prop RSV_ATM (θ18) [%]' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'Additive RSV_AVI phase 1 (mg/L) (θ19)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_S3:row39:col4'])
- routed 'Prop RSV_AVI (θ20) [%]' → Q316 (prop_error) to residual_error — variability estimate, not a structural parameter
- dropped PD-category row 'Prop RSV_ATM phase 2 (θ21) [%]' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Xie_2025_table_S3:row41:col4'])
- routed 'Prop RSV_ATM phase 3 (θ22) [%]' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped duplicate Q900 ('Prop RSV_ATM phase 2/3 (θ23) [%]', value '53.3') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=aztreonam
- structure disagreement: deterministic 2C vs LLM 1C — review compartment count
- population split: 'estimate' subgroup of Xie_2025 (paper reports 5 populations: avibactam, base model (run 1) / estimate, ceftazidime-avibactam 2 g/0.5 g q8h + aztreonam 2 g q6h, ceftazidime-avibactam 2 g/0.5 g q8h + aztreonam 2 g q8h, estimate)
- molar mass: none of 1 PubChem candidate(s) is 'aztreonam' (LLM) — left in mass units
- molar mass: none found for 'aztreonam' — its concentrations stay mass-only

**Extraction notes:**
- table Xie_2025_table_3: ambiguous_numeric_format
- table Xie_2025_table_3: units_need_context
- companion parameter table 3 transcribed (90 record(s))
- table Xie_2025_table_4: unbound_uncertainty
- transposed table Xie_2025_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (88 record(s))
- table Xie_2025_table_7: ambiguous_numeric_format
- transposed table Xie_2025_table_7: logical view retains original source coordinates
- companion parameter table 7 transcribed (10 record(s))
- table Xie_2025_table_S3: unbound_uncertainty
- table Xie_2025_table_S3: ragged_grid
- companion parameter table S3 transcribed (170 record(s), model stage 'final')
- LLM selected parameter table(s) 3, 4, 7, S3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (8/14 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[additive rsv_avi phase 1 (mg/l)]` |  | 0.00621 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q_atm (θ3) [l/h]]` |  | 9.41 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc_avi (θ6 [l]]` | 12.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp_atm (θ4) [l]].parameter_id` | Q900 | Q64 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | aztreonam-avibactam | avibactam | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | aztreonam | avibactam | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Xie_2025_table_S3:row1:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Xie_2025_table_S3:row6:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Xie_2025_table_S3:row2:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5 | ['Xie_2025_table_S3:row1:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5 L/h | ['Xie_2025_table_S3:row1:col4'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 12.6 L | ['Xie_2025_table_S3:row6:col4'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 7.01 L | ['Xie_2025_table_S3:row2:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 2C → PK_2C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.571 (8 of 14 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.571 | cross-check contradicted by a second reader: verdict disputed; agreement 0.571 (8 of 14 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 68.8 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped | 9.5 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped | 64.7 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped | 9.7 |  |  | no simulated metric for this quantity (single reference sim) |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavibactam%5D%20Avibactam_Xie2025_estimate&amp;body=Drug%3A%20avibactam%0ARecord%3A%20Avibactam_Xie2025_estimate%0APaper%3A%20Xie_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avibactam%2FAvibactam_Xie2025_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-09 16:28 UTC</sub>
