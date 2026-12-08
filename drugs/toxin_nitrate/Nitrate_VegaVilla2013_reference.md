<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nitrate&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrate/&quot;},{&quot;label&quot;:&quot;Vega-Villa_2013 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nitrate — `Nitrate_VegaVilla2013_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Record rejected because Q parameter units of min⁻¹ conflicted with intercompartmental clearance dimensions, and a metabolite compartment was unreachable.

<div class="pk-model-meta" hidden drug="Nitrate" model-id="Nitrate_VegaVilla2013_reference" status="rejected" stale="false" population="healthy individuals" measured-compound="Nitrate" parameterization="apparent" topology="general_linear"></div>

## Citation
Vega-Villa K, Pluta R, Lonser R, Woo S. Quantitative Systems Pharmacology Model of NO Metabolome and Methemoglobin Following Long-Term Infusion of Sodium Nitrite in Humans. CPT: pharmacometrics & systems pharmacology 2:e60 (2013).
  ·  DOI: [10.1038/psp.2013.35](https://doi.org/10.1038/psp.2013.35)

## Population and dosing

**Population:** healthy individuals · condition healthy · age group adult.

**Dosing:** 4.2, 533.8 μg/kg/h, iv, multiple, every 48 h.

**Dosed compound ≠ measured compound:** dosed Sodium Nitrite, measured Nitrate.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CLm/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 11 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="k12_nitrate kel_nitrate clm_f_nitrate vm_f_nitrate clm_f_nitrate_2 vm_f_nitrate_2 q_nitrate q_nitrate_2 kel_methemoglobin vm_f_nitrate_3 v_methemoglobin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k_PT,N02 (min⁻¹) | k12 | 0.108 | min⁻¹ |
| k_T_RDТ (min⁻¹) | kel | 6.83E-05 | min⁻¹ |
| CL_(t0),N02 (l·min⁻¹) | CLm/F | 0.382 | l·min⁻¹ |
| V_N02,P (l) | Vm/F | 12.418 | l |
| CL_(t0),N03 (l·min⁻¹) | CLm/F | 9.41E-03 | l·min⁻¹ |
| V_N03,P (l) | Vm/F | 12.418 | l |
| k_PR,N02 (min⁻¹) | Q | 0.019 | min⁻¹ |
| k_RP,N03 (min⁻¹) | Q | 5.17E-03 | min⁻¹ |
| k_N0,R (min⁻¹.μmol⁻¹) | kel | 1.42E-04 | min⁻¹.μmol⁻¹ |
| V_R,N02 (l) | Vm/F | 5.816 | l |
| V_R,Methb (l) | V | 3.284 | l |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nitrate/Nitrate_VegaVilla2013_reference/Nitrate_VegaVilla2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Record rejected because Q parameter units of min⁻¹ conflicted with intercompartmental clearance dimensions, and a metabolite compartment was unreachable.**

The two Q parameters representing intercompartmental clearance were recorded with units of min⁻¹, which are dimensionally invalid for a volume/time parameter. Additionally, the model structure contained an unreachable metabolite compartment with no dose path. A second reader disputed the primary analyte, identifying nitrite rather than nitrate as the measured compound. Extracted — nitrate: k12 0.108 min⁻¹, kel 6.83e-05 min⁻¹, CLm/F 0.382 l·min⁻¹, Vm/F 12.4 l, CLm/F 0.00941 l·min⁻¹, Vm/F 12.4 l, Q 0.019 min⁻¹, Q 0.00517 min⁻¹, … (+1); Methemoglobin: kel 0.000142 min⁻¹.μmol⁻¹, V 3.28 l.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has Nitrate, the second reading nitrite; it also differs on 19 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k_PT,N02 (min⁻¹) | `Q301` · k12 | 0.108 | min⁻¹ | 0.0018 | 1/s | 1/min | llm (0.6) | Vega-Villa_2013_table_p4_1:row0:col2 |
| k_T_RDТ (min⁻¹) | `Q47` · kel | 6.83E-05 | min⁻¹ | 1.138e-06 | 1/s | 1/min | llm (0.6) | Vega-Villa_2013_table_p4_1:row6:col2 |
| CL_(t0),N02 (l·min⁻¹) | `Q351` · CLm/F | 0.382 | l·min⁻¹ | 6.367e-06 | m3/s | l/min | exact (1) | Vega-Villa_2013_table_p4_1:row7:col2 |
| V_N02,P (l) | `Q367` · Vm/F | 12.418 | l | 0.01242 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row9:col2 |
| CL_(t0),N03 (l·min⁻¹) | `Q351` · CLm/F | 9.41E-03 | l·min⁻¹ | 1.568e-07 | m3/s | l/min | exact (1) | Vega-Villa_2013_table_p4_1:row10:col2 |
| V_N03,P (l) | `Q367` · Vm/F | 12.418 | l | 0.01242 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row12:col2 |
| k_PR,N02 (min⁻¹) | `Q30` · Q | 0.019 | min⁻¹ |  |  | 1/min | exact (1) | Vega-Villa_2013_table_p4_1:row13:col2 |
| k_RP,N03 (min⁻¹) | `Q30` · Q | 5.17E-03 | min⁻¹ |  |  | 1/min | exact (1) | Vega-Villa_2013_table_p4_1:row14:col2 |
| k_N0,R (min⁻¹.μmol⁻¹) | `Q47` · kel | 1.42E-04 | min⁻¹.μmol⁻¹ |  |  | 1/(min·µM·ol) | llm (0.6) | Vega-Villa_2013_table_p4_1:row16:col2 |
| V_R,N02 (l) | `Q367` · Vm/F | 5.816 | l | 0.005816 | m3 | l | llm (0.6) | Vega-Villa_2013_table_p4_1:row19:col2 |
| V_R,Methb (l) | `Q61` · V | 3.284 | l | 0.003284 | m3 | l | llm (0.6) | Vega-Villa_2013_table_p4_1:row21:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'Additive error for plasma nitrite (μmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for plasma nitrite (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error for RBC nitrite (μmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for RBC nitrite (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error for plasma and RBC nitrate (μmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for plasma and RBC nitrate (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error for methemoglobin (μmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for methemoglobin (%)' routed out of structural estimates ('Residual variability')
- dropped duplicate Q301 ('k_TP,N02 (min⁻¹)', value '1.745') — already have one for this compound
- dropped unlinked row (NIL): 'k_PT,N03 (min⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row2:col2'])
- dropped unlinked row (NIL): 'k_TP,N03 (min⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row3:col2'])
- dropped unlinked row (NIL): 'k_N02_RDТ (min⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row4:col2'])
- dropped unlinked row (NIL): 'k_MYO (min⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row5:col2'])
- dropped unlinked row (NIL): 'S_N02' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row8:col2'])
- dropped unlinked row (NIL): 'S_N03' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row11:col2'])
- unit_dimension_mismatch: 'k_PR,N02 (min⁻¹)' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'k_RP,N03 (min⁻¹)' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- dropped unlinked row (NIL): 'k_N03,R (min⁻¹.μmol⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row15:col2'])
- unit_dimension_unknown: 'min⁻¹.μmol⁻¹' (kel)
- dropped duplicate Q47 ('k_DEG (min⁻¹)', value '0.016') — already have one for this compound
- dropped unlinked row (NIL): 'S_Methb' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row18:col2'])
- dropped unlinked row (NIL): 'V_R,N03 (l)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row20:col2'])
- dropped unlinked row (NIL): 'K_HbNO1 (min⁻¹.μmol⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row22:col2'])
- implicit units: 'k_N0,R (min⁻¹.μmol⁻¹)' — the LLM proposed '1/min/umol', whose dimension does not fit Q47; left unset
- metabolite nitrate: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite nitrate: Q63→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite nitrate: Q61→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Nitrate
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — 3 metabolites — the templates hold two
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 31/31 row label(s) assigned, 7 linked by role; re-tagged parent→Nitrate ×8, parent→Methemoglobin ×7, parent→Nitric Oxide ×1
- molar mass: no plausible PubChem entry for 'Methemoglobin' ('methemoglobin') — left in mass units
- molar mass: none found for 'Methemoglobin' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table Vega-Villa_2013_table_p4_1: unbound_uncertainty

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (10/30 fields) | 20 |

<details><summary>20 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['nitrite', 'nitrate', 'metabolism/oxidation'], ['nitrate', 'nitrite', 'metabolism/reduction'], ['nitrite', 'methemoglobin', 'metabolism/oxidation'], ['nitrite', 'nitric oxide', 'metabolism/reduction'], ['nitric oxide', 'methemoglobin', 'metabolism/oxidation'], ['methemoglobin', 'hemoglobin', 'metabolism/reduction']] | [['nitrite', 'nitrate', 'oxidation'], ['nitrate', 'nitrite', 'reduction'], ['nitrite', 'methemoglobin', 'oxidation']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[cl_(t0),n02].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[cl_(t0),n03].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[k_deg]` |  | 0.016 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_hbno1]` |  | 2.86E-05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_n0,r]` | 1.42E-04 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_n02_rdт]` |  | 1.65E-03 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_n03,r]` |  | 5.91E-06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_pr,n02]` | 0.019 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_pt,n02].parameter_id` | Q301 | Q48 | mismatch |
| `gpt-oss-120b` | `parameters[k_pt,n03]` |  | 0.160 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k_rp,n03].parameter_id` | Q30 | Q48 | mismatch |
| `gpt-oss-120b` | `parameters[k_tp,n03]` |  | 0.515 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v_n02,p].parameter_id` | Q367 | Q63 | mismatch |
| `gpt-oss-120b` | `parameters[v_n03,p].parameter_id` | Q367 | Q63 | mismatch |
| `gpt-oss-120b` | `parameters[v_r,methb].parameter_id` | Q61 | Q64 | mismatch |
| `gpt-oss-120b` | `parameters[v_r,n02].parameter_id` | Q367 | Q64 | mismatch |
| `gpt-oss-120b` | `parameters[v_r,n03]` |  | 4.391 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | Nitrate | nitrite | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 11 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q30 | fail | [length] ** 3 / [time] | min⁻¹ (1 / [time]) | ['Vega-Villa_2013_table_p4_1:row13:col2'] |
| C5_dimension_Q30 | fail | [length] ** 3 / [time] | min⁻¹ (1 / [time]) | ['Vega-Villa_2013_table_p4_1:row14:col2'] |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Vega-Villa_2013_table_p4_1:row0:col2'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Vega-Villa_2013_table_p4_1:row7:col2'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Vega-Villa_2013_table_p4_1:row10:col2'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row9:col2'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row12:col2'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row19:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Vega-Villa_2013_table_p4_1:row6:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row21:col2'] |
| C5_unit_missing_Q47 | fail | 1 / [time] | min⁻¹.μmol⁻¹ | ['Vega-Villa_2013_table_p4_1:row16:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['kNO3_R, kHbNO2, kMYO', 'kNO2_RDT, kT_RDT', 'kNO_R', 'kNO_R', 'kHbNO2', 'kMR(t)'] |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 3.28 L | ['Vega-Villa_2013_table_p4_1:row21:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnitrate%5D%20Nitrate_VegaVilla2013_reference&amp;body=Drug%3A%20nitrate%0ARecord%3A%20Nitrate_VegaVilla2013_reference%0APaper%3A%20Vega-Villa_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nitrate%2FNitrate_VegaVilla2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 17:27 UTC</sub>
