<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Morphine&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/&quot;},{&quot;label&quot;:&quot;Stokes_2025 \u00b7 estimate_se&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Morphine_Garrett1979v2_reference&quot;,&quot;label&quot;:&quot;Garrett_1979_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Garrett1979v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Morphine_Glave2023_m3g&quot;,&quot;label&quot;:&quot;G\u00fclave_2023_m3g&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Glave2023_m3g.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Morphine_Got1994_reference&quot;,&quot;label&quot;:&quot;Got_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Got1994_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Morphine_Morse2022_iv_morphine_2_mg_2_h&quot;,&quot;label&quot;:&quot;Morse_2022_iv_morphine_2_mg_2_h&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Morse2022_iv_morphine_2_mg_2_h.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Morphine_Morse2022_po_morphine_10_mg_4_h&quot;,&quot;label&quot;:&quot;Morse_2022_po_morphine_10_mg_4_h&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Morse2022_po_morphine_10_mg_4_h.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Morphine_Verscheijden2021_morphine&quot;,&quot;label&quot;:&quot;Verscheijden_2021_morphine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Verscheijden2021_morphine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Morphine_Yalcin2022_mulla_et_al_37_uk&quot;,&quot;label&quot;:&quot;Yalcin_2022_mulla_et_al_37_uk&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_morphine/Morphine_Yalcin2022_mulla_et_al_37_uk.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Morphine — `Morphine_Stokes2025_estimate_se`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CLR and Q3 have no unit.

<div class="pk-model-meta" hidden drug="Morphine" model-id="Morphine_Stokes2025_estimate_se" status="needs_review" stale="false" population="paediatric patients (neonates to adolescents)" measured-compound="Morphine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Stokes MA, Kamel NA, Festa MS, Sandaradura I, Stocker SL. Scoping Review of Paediatric Population Pharmacokinetic Models of Morphine. Clinical pharmacokinetics 64(6):791-813 (2025).
  ·  DOI: [10.1007/s40262-025-01477-5](https://doi.org/10.1007/s40262-025-01477-5)

## Population and dosing

**Population:** paediatric patients (neonates to adolescents) · condition clinical patient populations (e.g. postoperative, intensive care) · age group mixed.

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** CLm/F — mechanistic, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted, plus 1 covariate effect.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vss_morphine clr_morphine q3_morphine theta_vss_category_morphine clsm_morphine v_morphine kabs_morphine"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| Vss (L) | Vss | 114 | L | 64 |
| RCL | CLR | 5.76 |  | 70.6 |
| TCLi | Q3 | 0.819 |  | 12.6 |
| theta_vss_category | theta_vss_category | 2.5 | L | 28.6 |
| CLSM | CLSM | 55.4 | L/h | 64 |
| Vd threshold | V | 5.0 | L/kg |  |
| Ka (hour−1) | kabs | 0.889 | hour−1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_morphine/Morphine_Stokes2025_estimate_se/Morphine_Stokes2025_estimate_se_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.346). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CLR and Q3 have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (theta_vss_category), so that value has no SI equivalent. Extracted — morphine: Vss 114 L, CLR 5.76, Q3 0.819, V 5 L/kg, kabs 0.889 hour−1.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the links between molecules: this record has morphine → m3g (metabolite); morphine → m6g (metabolite), the second reading none; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| Vss (L) | `Q65` · Vss | 114 | L | 0.114 | m3 | l | 64 | exact (1) | Stokes_2025_table_15:row1:col2 |
| RCL | `Q26` · CLR | 5.76 |  |  |  |  | 70.6 | llm (0.6) | Stokes_2025_table_15:row3:col2 |
| TCLi | `Q308` · Q3 | 0.819 |  |  |  |  | 12.6 | llm (0.6) | Stokes_2025_table_15:row4:col2 |
| theta_vss_category | `Q900` · theta_vss_category | 2.5 | L |  |  |  | 28.6 |  | Stokes_2025_table_15:row6:col2 |
| CLSM | `Q900` · CLSM | 55.4 | L/h | 1.539e-05 | m3/s |  | 64 |  | Stokes_2025_table_15:row0:col2 |
| Vd threshold | `Q61` · V | 5.0 | L/kg | 0.35 | m3 | L |  | review_gapfill (0.7) | Hernández-Gago_2026:review |
| Ka (hour−1) | `Q49` · kabs | 0.889 | hour−1 | 0.0002469 | 1/s | 1/h |  | review_gapfill (0.7) | Tang_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CLSM (L/h) | Q22 | llm |
| F | Q40 | exact |
| CLm | Q351 | exact |
| VMax | Q66 | special_case |
| k_in | Q327 | exact |

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'CLSM (L/h)'; source reconciliation required
- table representations disagree for 'Vss (L)'; source reconciliation required
- table representations disagree for 'Rvol'; source reconciliation required
- table representations disagree for 'RCL'; source reconciliation required
- table representations disagree for 'TCLi'; source reconciliation required
- table representations disagree for 'ECMO'; source reconciliation required
- table representations disagree for 'FCL on Vssl to account for increased V on ECMO'; source reconciliation required
- dropped unlinked row (NIL): 'Rvol' — extend the ontology if this is a real PK parameter (source ['Stokes_2025_table_15:row2:col2'])
- dropped unlinked row (NIL): 'ECMO' — extend the ontology if this is a real PK parameter (source ['Stokes_2025_table_15:row5:col2'])
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 342 (char 341)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Morphine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 2 first-order transfer(s) across 3 compounds → general_linear
- template fit: none — only the metabolite is modelled — no parent compartment
- bound model equation to Q22 (CL): CL = ACL*(WT/6)^0.75
- bound model equation to Q351 (CLm/F): CLm = 4*CL*(WT/6)^0.75
- bound model equation to Q22 (CL): CLMorphine = CL*(BW/3.5)^0.75*(1+0.0042*(PNA)*(1+0.0086)*(Temp-36.5)
- model equation 'KmM3G = 1.73*(BW/3.5)^0.75*(1+0.0491*(' not bound — neither LHS nor base term 'BW' linked to an ontology parameter
- bound model equation to Q66 (Vmax): VMax = GA₂ 0.281 + (BW/3.5)^0.75
- model equation 'CLM3G = CLM6G=(W/3.5)^1.2*(1+SCr)^0.58' not bound — neither LHS nor base term 'CLM6G' linked to an ontology parameter
- model equation 'P = Pstd *(W/70)^P_WK' not bound — neither LHS nor base term 'Pstd' linked to an ontology parameter
- bound model equation to Q327 (kin): k_in = k_in*39*(W/45)*(BW/70)^θ; CL = TVCL*(BW/70)^θ; Q_T = TVQ*(BW/70)^θ; V_1 = TVV_1*(BW/70)^θ; V_2 = TVV_2*(BW/70)^θ
- model equation 'FCLM3G = θM3GCLint,(Wt/70)^0.75*(PMA/40)^0.25/(T)' not bound — neither LHS nor base term 'θM3GCLint' linked to an ontology parameter
- model equation 'FCLM6G = θM6GCLint,(Wt/70)^0.75*(PMA/40)^1.04/(1M)' not bound — neither LHS nor base term 'θM6GCLint' linked to an ontology parameter
- Q22 (CL) is equation-defined: value moved to equation-variable 'CLSM (L/h)'; equation kept verbatim
- Q351 (CLm/F) is equation-defined: value moved to equation-variable 'CLm'; equation kept verbatim
- Q66 (Vmax) is equation-defined: value moved to equation-variable 'VMax'; equation kept verbatim
- Q327 (kin) is equation-defined: value moved to equation-variable 'k_in'; equation kept verbatim
- status held at "Needs review" — not promoted
- population split: 'estimate (se%)' subgroup of Stokes_2025 (paper reports 2 populations: estimate (%cv), estimate (se%))
- row roles (LLM): model_class=compartmental; 0/8 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'Morphine-3-glucuronide (M3G)' — its concentrations stay mass-only
- molar mass: none found for 'Morphine-6-glucuronide (M6G)' — its concentrations stay mass-only
- gap-filled Q61 (V) from Hernández-Gago_2026's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Tang_2025's review values (primary lacked it)

**Extraction notes:**
- table Tab2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 9, 10, 11, 12
- captured model equation CL = ACL*(WT/6)^0.75
- captured model equation CLm = 4*CL*(WT/6)^0.75
- captured model equation CLMorphine = CL*(BW/3.5)^0.75*(1+0.0042*(PNA)*(1+0.0086)*(Temp-36.5)
- captured model equation KmM3G = 1.73*(BW/3.5)^0.75*(1+0.0491*(
- captured model equation VMax = GA₂ 0.281 + (BW/3.5)^0.75
- captured model equation CLM3G = CLM6G=(W/3.5)^1.2*(1+SCr)^0.58
- captured model equation P = Pstd *(W/70)^P_WK
- captured model equation k_in = k_in*39*(W/45)*(BW/70)^θ; CL = TVCL*(BW/70)^θ; Q_T = TVQ*(BW/70)^θ; V_1 = TVV_1*(BW/70)^θ; V_2 = TVV_2*(BW/70)^θ
- captured model equation FCLM3G = θM3GCLint,(Wt/70)^0.75*(PMA/40)^0.25/(T)
- captured model equation FCLM6G = θM6GCLint,(Wt/70)^0.75*(PMA/40)^1.04/(1M)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.346 (9/26 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `model.links` | [['morphine', 'm3g', 'metabolite'], ['morphine', 'm6g', 'metabolite']] | [] | mismatch |
| `gpt-oss:120b` | `parameters[clm]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clm]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clsm]` | 55.4 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clsm]` |  | 55.4 | only_one_extracted |
| `gpt-oss:120b` | `parameters[clsm].covariate_forms` | [] | ['additive_shift'] | mismatch |
| `gpt-oss:120b` | `parameters[f]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[f]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[fcl_on_vssl_to_account_for_increased_v_on_ecmo]` |  | 2.5 | only_one_extracted |
| `gpt-oss:120b` | `parameters[k_in]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[k_in]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[rvol]` |  | 0.603 | only_one_extracted |
| `gpt-oss:120b` | `parameters[tcli]` | 0.819 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[theta_vss_category]` | 2.5 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` |  |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vss].covariate_forms` | ['additive_shift'] | [] | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Stokes_2025_table_15:row0:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tang_2025:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Hernández-Gago_2026:review'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Stokes_2025_table_15:row1:col2'] |
| C5_unit_missing_Q26 | fail | [length] ** 3 / [time] |  | ['Stokes_2025_table_15:row3:col2'] |
| C5_unit_missing_Q308 | fail | [length] ** 3 / [time] |  | ['Stokes_2025_table_15:row4:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 350 L | ['Hernández-Gago_2026:review'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 114 L | ['Stokes_2025_table_15:row1:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmorphine%5D%20Morphine_Stokes2025_estimate_se&amp;body=Drug%3A%20morphine%0ARecord%3A%20Morphine_Stokes2025_estimate_se%0APaper%3A%20Stokes_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_morphine%2FMorphine_Stokes2025_estimate_se%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 17:59 UTC</sub>
