<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;osimertinib&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/&quot;},{&quot;label&quot;:&quot;Johnson_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Osimertinib_Rodier2021_reference&quot;,&quot;label&quot;:&quot;Rodier_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Rodier2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Osimertinib_Rodier2022_reference&quot;,&quot;label&quot;:&quot;Rodier_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Rodier2022_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Osimertinib_Westra2025_reference&quot;,&quot;label&quot;:&quot;Westra_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Westra2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Osimertinib_Jones2023_reference&quot;,&quot;label&quot;:&quot;Jones_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Jones2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Jones_2023_pEGFR&quot;,&quot;label&quot;:&quot;Jones_2023 \u00b7 pEGFR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/pd_Jones_2023_pEGFR.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# osimertinib — `Osimertinib_Johnson2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CLm/F has no unit.

<div class="pk-model-meta" hidden drug="osimertinib" model-id="Osimertinib_Johnson2025_reference" status="needs_review" stale="false" population="patients with non-small cell lung cancer" measured-compound="osimertinib" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Johnson M, Lin YW, Schmidt H, Sunnaker M, Van Maanen E, Huang X et al. Population Pharmacokinetics of Osimertinib in Patients With Non-Small Cell Lung Cancer. Pharmacology research & perspectives 13(3):e70098 (2025).
  ·  DOI: [10.1002/prp2.70098](https://doi.org/10.1002/prp2.70098)

## Population and dosing

**Population:** patients with non-small cell lung cancer · condition non-small cell lung cancer · age group adult.

**Dosing:** 80 mg, oral, multiple, every 24 h.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CL/F, CLm/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 7 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_osimertinib cl_f_az5104 v_osimertinib v1_f_az5104 kabs_osimertinib effect_of_baseline_albumin_on_clparent_f_osimertinib effect_of_baseline_body_weight_on_clparent_f_osimertinib effect_of_baseline_albumin_on_clmetabolite_f_az5104 clm_f_az5104 effect_of_baseline_body_weight_on_clmetabolite_f_az5104 effect_of_baseline_albumin_on_vparent_f_osimertinib effect_of_baseline_body_weight_on_vparent_f_osimertinib effect_of_baseline_albumin_on_vmetabolite_f_az5104"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CLparent/F (L/h) | CL/F | 14.3 | L/h |
| CLmetabolite/F (L/h) | CL/F | 31.3 | L/h |
| Vparent/F (L) | V | 918 | L |
| Vmetabolite/F (L) | V1/F | 143 | L |
| ka (1/h) | kabs | 0.196 | 1/h |
| effect_of_baseline_albumin_on_clparent_f | effect_of_baseline_albumin_on_clparent_f | 0.825 |  |
| effect_of_baseline_body_weight_on_clparent_f | effect_of_baseline_body_weight_on_clparent_f | 0.421 |  |
| effect_of_baseline_albumin_on_clmetabolite_f | effect_of_baseline_albumin_on_clmetabolite_f | 0.928 |  |
| Non‐Asian, non‐White population effect on CLmetabolite/F | CLm/F | 0.090 |  |
| effect_of_baseline_body_weight_on_clmetabolite_f | effect_of_baseline_body_weight_on_clmetabolite_f | 0.822 |  |
| effect_of_baseline_albumin_on_vparent_f | effect_of_baseline_albumin_on_vparent_f | 2.27 |  |
| effect_of_baseline_body_weight_on_vparent_f | effect_of_baseline_body_weight_on_vparent_f | 0.814 |  |
| effect_of_baseline_albumin_on_vmetabolite_f | effect_of_baseline_albumin_on_vmetabolite_f | -0.831 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_osimertinib/Osimertinib_Johnson2025_reference/Osimertinib_Johnson2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.37), qwen3.8-27b (not confirmed, agreement 0.471). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CLm/F has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — osimertinib: CL/F 14.3 L/h, V 918 L, kabs 0.196 1/h; AZ5104: CL/F 31.3 L/h, V1/F 143 L, CLm/F 0.09.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[clparent/f].covariate_forms`: this record has ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'], the second reading ['linear_fractional', 'linear_fractional', 'linear_fractional']; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CLparent/F (L/h) | `Q27` · CL/F | 14.3 | L/h | 3.972e-06 | m3/s | l/h | llm_corrected (0.6) | prp270098-tbl-0002:row2:col1, prp270098-tbl-0002:row2:col2 |
| CLmetabolite/F (L/h) | `Q27` · CL/F | 31.3 | L/h | 8.694e-06 | m3/s | l/h | exact (1) | prp270098-tbl-0002:row3:col1, prp270098-tbl-0002:row3:col2 |
| Vparent/F (L) | `Q61` · V | 918 | L | 0.918 | m3 | l | llm (0.6) | prp270098-tbl-0002:row4:col1, prp270098-tbl-0002:row4:col2 |
| Vmetabolite/F (L) | `Q290` · V1/F | 143 | L | 0.143 | m3 | l | exact (1) | prp270098-tbl-0002:row5:col1, prp270098-tbl-0002:row5:col2 |
| ka (1/h) | `Q49` · kabs | 0.196 | 1/h | 5.444e-05 | 1/s | 1/h | exact (1) | prp270098-tbl-0002:row6:col1, prp270098-tbl-0002:row6:col2 |
| effect_of_baseline_albumin_on_clparent_f | `Q900` · effect_of_baseline_albumin_on_clparent_f | 0.825 |  |  |  |  |  | prp270098-tbl-0002:row16:col1, prp270098-tbl-0002:row16:col2 |
| effect_of_baseline_body_weight_on_clparent_f | `Q900` · effect_of_baseline_body_weight_on_clparent_f | 0.421 |  |  |  |  |  | prp270098-tbl-0002:row17:col1, prp270098-tbl-0002:row17:col2 |
| effect_of_baseline_albumin_on_clmetabolite_f | `Q900` · effect_of_baseline_albumin_on_clmetabolite_f | 0.928 |  |  |  |  |  | prp270098-tbl-0002:row18:col1, prp270098-tbl-0002:row18:col2 |
| Non‐Asian, non‐White population effect on CLmetabolite/F | `Q351` · CLm/F | 0.090 |  |  |  |  | llm (0.6) | prp270098-tbl-0002:row22:col1, prp270098-tbl-0002:row22:col2 |
| effect_of_baseline_body_weight_on_clmetabolite_f | `Q900` · effect_of_baseline_body_weight_on_clmetabolite_f | 0.822 |  |  |  |  |  | prp270098-tbl-0002:row23:col1, prp270098-tbl-0002:row23:col2 |
| effect_of_baseline_albumin_on_vparent_f | `Q900` · effect_of_baseline_albumin_on_vparent_f | 2.27 |  |  |  |  |  | prp270098-tbl-0002:row24:col1, prp270098-tbl-0002:row24:col2 |
| effect_of_baseline_body_weight_on_vparent_f | `Q900` · effect_of_baseline_body_weight_on_vparent_f | 0.814 |  |  |  |  |  | prp270098-tbl-0002:row25:col1, prp270098-tbl-0002:row25:col2 |
| effect_of_baseline_albumin_on_vmetabolite_f | `Q900` · effect_of_baseline_albumin_on_vmetabolite_f | -0.831 |  |  |  |  |  | prp270098-tbl-0002:row26:col1, prp270098-tbl-0002:row26:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section covariance: 'Correlation (CLparent/F and CLmetabolite/F)' routed out of structural estimates ('Correlation of random effects')
- table section residual_error: 'Additive error osimertinib (nM)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error AZ5104 (nM)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error osimertinib (fraction)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error AZ5104 (fraction)' routed out of structural estimates ('Residual variability')
- covariate level 'Effect of baseline albumin on CLparent/F' → Q900:effect_of_baseline_albumin_on_clparent_f = 0.825 (linear_fractional on Q27)
- covariate level 'Effect of baseline body weight on CLparent/F' → Q900:effect_of_baseline_body_weight_on_clparent_f = 0.421 (linear_fractional on Q27)
- covariate level 'Effect of baseline albumin on CLmetabolite/F' → Q900:effect_of_baseline_albumin_on_clmetabolite_f = 0.928 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'Asian (non‐Chinese, non‐Japanese) population effect on CLmetabolite/F' — extend the ontology if this is a real PK parameter (source ['prp270098-tbl-0002:row19:col1', 'prp270098-tbl-0002:row19:col2'])
- dropped unlinked row (NIL): 'Chinese population effect on CLmetabolite/F' — extend the ontology if this is a real PK parameter (source ['prp270098-tbl-0002:row20:col1', 'prp270098-tbl-0002:row20:col2'])
- dropped unlinked row (NIL): 'Japanese population effect on CLmetabolite/F' — extend the ontology if this is a real PK parameter (source ['prp270098-tbl-0002:row21:col1', 'prp270098-tbl-0002:row21:col2'])
- covariate level 'Effect of baseline body weight on CLmetabolite/F' → Q900:effect_of_baseline_body_weight_on_clmetabolite_f = 0.822 (linear_fractional on Q27)
- covariate level 'Effect of baseline albumin on Vparent/F' → Q900:effect_of_baseline_albumin_on_vparent_f = 2.27 (linear_fractional on Q27)
- covariate level 'Effect of baseline body weight on Vparent/F' → Q900:effect_of_baseline_body_weight_on_vparent_f = 0.814 (linear_fractional on Q27)
- covariate level 'Effect of baseline albumin on Vmetabolite/F' → Q900:effect_of_baseline_albumin_on_vmetabolite_f = -0.831 (linear_fractional on Q27)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=osimertinib
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [1]
- row roles: 4 per-group rows of AZ5104 covariate_effect but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=compartmental; 26/26 row label(s) assigned, 10 linked by role; re-tagged parent→AZ5104 ×26
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 1 PubChem candidate(s) is 'AZ5104' (LLM) — left in mass units
- molar mass: none found for 'AZ5104' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.37 (10/27 fields) | 17 |
| `qwen3.8-27b` | not confirmed | 0.471 (16/34 fields) | 18 |

<details><summary>35 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[asian (non‐chinese, non‐japanese) population effect on clmetabolite/f]` |  | 0.182 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clmetabolite/f].covariate_forms` | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[clparent/f].covariate_forms` | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[effect_of_baseline_albumin_on_clmetabolite_f]` | 0.928 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_baseline_albumin_on_clparent_f]` | 0.825 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_baseline_albumin_on_vmetabolite_f]` | -0.831 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_baseline_albumin_on_vparent_f]` | 2.27 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_baseline_body_weight_on_clparent_f]` | 0.421 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[japanese population effect on clmetabolite/f]` | 0.184 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_albumin]` |  | 0.825 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_albumin]` |  | 0.928 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_body_weight]` |  | 0.421 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q63_body_weight]` | 0.814 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q76_albumin]` |  | -0.831 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v_f_albumin]` |  | 2.27 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v_f_body_weight]` |  | 0.814 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vparent/f].covariate_forms` | [] | ['linear_fractional', 'linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[asian (non‐chinese, non‐japanese) population effect on clmetabolite/f]` | 0.182 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[chinese population effect on clmetabolite/f]` |  | 0.076 | only_one_extracted |
| `qwen3.8-27b` | `parameters[clmetabolite/f].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[clparent/f].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[effect_of_baseline_albumin_on_clparent_f]` | 0.825 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[effect_of_baseline_albumin_on_vmetabolite_f]` |  | -0.831 | only_one_extracted |
| `qwen3.8-27b` | `parameters[effect_of_baseline_body_weight_on_clmetabolite_f]` |  | 0.822 | only_one_extracted |
| `qwen3.8-27b` | `parameters[effect_of_baseline_body_weight_on_vparent_f]` |  | 0.814 | only_one_extracted |
| `qwen3.8-27b` | `parameters[japanese population effect on clmetabolite/f]` |  | 0.184 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_f_albumin]` |  | 0.825 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_f_body_weight]` | 0.421 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_clm_f_body_weight]` | 0.822 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q324_body_weight]` |  | 0.421 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q367_albumin]` | -0.831 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q63_albumin]` |  | 2.27 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q900_albumin]` | 2.27 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_v_f_body_weight]` | 0.814 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[vparent/f].covariate_forms` | ['linear_fractional'] | [] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['prp270098-tbl-0002:row2:col1', 'prp270098-tbl-0002:row2:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['prp270098-tbl-0002:row3:col1', 'prp270098-tbl-0002:row3:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['prp270098-tbl-0002:row5:col1', 'prp270098-tbl-0002:row5:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['prp270098-tbl-0002:row6:col1', 'prp270098-tbl-0002:row6:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['prp270098-tbl-0002:row4:col1', 'prp270098-tbl-0002:row4:col2'] |
| C5_unit_missing_Q351 | fail | [length] ** 3 / [time] |  | ['prp270098-tbl-0002:row22:col1', 'prp270098-tbl-0002:row22:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 14.3 L/h | ['prp270098-tbl-0002:row2:col1', 'prp270098-tbl-0002:row2:col2'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 31.3 L/h | ['prp270098-tbl-0002:row3:col1', 'prp270098-tbl-0002:row3:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 143 L | ['prp270098-tbl-0002:row5:col1', 'prp270098-tbl-0002:row5:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 918 L | ['prp270098-tbl-0002:row4:col1', 'prp270098-tbl-0002:row4:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bosimertinib%5D%20Osimertinib_Johnson2025_reference&amp;body=Drug%3A%20osimertinib%0ARecord%3A%20Osimertinib_Johnson2025_reference%0APaper%3A%20Johnson_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_osimertinib%2FOsimertinib_Johnson2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 14:24 UTC</sub>
