<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nitrite&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrite/&quot;},{&quot;label&quot;:&quot;Vega-Villa_2013 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nitrite_Feng2026_reference&quot;,&quot;label&quot;:&quot;Feng_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrite/Nitrite_Feng2026_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Evangelopoulos_2021_PEF&quot;,&quot;label&quot;:&quot;Evangelopoulos_2021 \u00b7 PEF&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrite/pd_Evangelopoulos_2021_PEF.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nitrite — `Nitrite_VegaVilla2013_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The methemoglobin metabolite is orphaned and several rate constants for the nitrate-to-nitrite pathway are missing from the record.

<div class="pk-model-meta" hidden drug="Nitrite" model-id="Nitrite_VegaVilla2013_reference" status="rejected" stale="false" population="Twelve healthy individuals" measured-compound="Nitrite" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Vega-Villa K, Pluta R, Lonser R, Woo S. Quantitative Systems Pharmacology Model of NO Metabolome and Methemoglobin Following Long-Term Infusion of Sodium Nitrite in Humans. CPT: pharmacometrics & systems pharmacology 2:e60 (2013).
  ·  DOI: [10.1038/psp.2013.35](https://doi.org/10.1038/psp.2013.35)

## Population and dosing

**Population:** Twelve healthy individuals · condition healthy · age group adult.

**Dosing:** 4.2, 533.8 µg/kg/h, iv, single.

**Dosed compound ≠ measured compound:** dosed Sodium nitrite, measured Nitrite.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 11 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_nitrite kel_nitrate kel_nitrite_2 cl_nitrite v1_nitrite cl_nitrate v1_nitrate kel_methemoglobin v2_nitrite v2_nitrate v2_methemoglobin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k PT-NO2 (min⁻¹) | kel | 0.108 | min⁻¹ |
| k PT-NO3 (min⁻¹) | kel | 0.160 | min⁻¹ |
| k NO2-RDT (min⁻¹) | kel | 1.65E-03 | min⁻¹ |
| CL(0),NO2 (l-min⁻¹) | CL | 0.382 | l/min |
| V NO2,P (l) | V1 | 12.418 | l |
| CL(0),NO3 (l-min⁻¹) | CL | 9.41E-03 | l/min |
| V NO3,P (l) | V1 | 12.418 | l |
| k DEG (min⁻¹) | kel | 0.016 | min⁻¹ |
| V R,NO2 (l) | V2 | 5.816 | l |
| V R,NO3 (l) | V2 | 4.391 | l |
| V R,MetHb (l) | V2 | 3.284 | l |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nitrite/Nitrite_VegaVilla2013_reference/Nitrite_VegaVilla2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.609). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The methemoglobin metabolite is orphaned and several rate constants for the nitrate-to-nitrite pathway are missing from the record.**

The model links indicate that methemoglobin is formed from nitrite but lacks a link back to the central compartment, rendering it an unreachable metabolite. Additionally, multiple rate constants, including the reverse conversion from nitrate to nitrite and specific elimination rates, are not recorded in the parameter list. A second reader identified specific missing values, such as a rate constant of 6.83E-05, which were not present in the original extraction. This combination of structural isolation and missing parameters invalidates the pharmacokinetic model. Extracted — nitrite: kel 0.108 min⁻¹, kel 0.00165 min⁻¹, CL 0.382 l/min, V1 12.4 l, V2 5.82 l; Nitrate: kel 0.16 min⁻¹, CL 0.00941 l/min, V1 12.4 l, V2 4.39 l; Methemoglobin: kel 0.016 min⁻¹, V2 3.28 l.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has nitrite → nitrate (metabolism); nitrite → methemoglobin (metabolism); nitrite → no (metabolism) …, the second reading sodium nitrite → nitrate (oxidation (via oxyhemoglobin)); sodium nitrite → methemoglobin (oxidation (via deoxyhemoglobin)); nitrate → sodium nitrite (entero-salivary reduction); it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k PT-NO2 (min⁻¹) | `Q47` · kel | 0.108 | min⁻¹ | 0.0018 | 1/s | 1/min | toxin_unit_relink (0.85) | Vega-Villa_2013_table_p4_1:row0:col2 |
| k PT-NO3 (min⁻¹) | `Q47` · kel | 0.160 | min⁻¹ | 0.002667 | 1/s | 1/min | toxin_unit_relink (0.85) | Vega-Villa_2013_table_p4_1:row2:col2 |
| k NO2-RDT (min⁻¹) | `Q47` · kel | 1.65E-03 | min⁻¹ | 2.75e-05 | 1/s | 1/min | toxin_unit_relink (0.85) | Vega-Villa_2013_table_p4_1:row4:col2 |
| CL(0),NO2 (l-min⁻¹) | `Q22` · CL | 0.382 | l/min | 6.367e-06 | m3/s | L/h | exact (1) | Vega-Villa_2013_table_p4_1:row7:col2 |
| V NO2,P (l) | `Q63` · V1 | 12.418 | l | 0.01242 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row9:col2 |
| CL(0),NO3 (l-min⁻¹) | `Q22` · CL | 9.41E-03 | l/min | 1.568e-07 | m3/s | L/h | exact (1) | Vega-Villa_2013_table_p4_1:row10:col2 |
| V NO3,P (l) | `Q63` · V1 | 12.418 | l | 0.01242 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row12:col2 |
| k DEG (min⁻¹) | `Q47` · kel | 0.016 | min⁻¹ | 0.0002667 | 1/s | 1/min | exact (1) | Vega-Villa_2013_table_p4_1:row17:col2 |
| V R,NO2 (l) | `Q64` · V2 | 5.816 | l | 0.005816 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row19:col2 |
| V R,NO3 (l) | `Q64` · V2 | 4.391 | l | 0.004391 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row20:col2 |
| V R,MetHb (l) | `Q64` · V2 | 3.284 | l | 0.003284 | m3 | l | exact (1) | Vega-Villa_2013_table_p4_1:row21:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- compound tags: 1 row(s) → Methemoglobin (abbreviation 1)
- table section residual_error: 'Additive error for plasma nitrite (µmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for plasma nitrite (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error for RBC nitrite (µmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for RBC nitrite (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error for plasma and RBC nitrate (µmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for plasma and RBC nitrate (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error for methemoglobin (µmol/l)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error for methemoglobin (%)' routed out of structural estimates ('Residual variability')
- relinked 'k PT-NO2 (min⁻¹)' Q30 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- relinked 'k TP-NO2 (min⁻¹)' Q30 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- dropped duplicate Q47 ('k TP-NO2 (min⁻¹)', value '1.745') — already have one for this compound
- relinked 'k PT-NO3 (min⁻¹)' Q30 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- relinked 'k TP-NO3 (min⁻¹)' Q30 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- dropped duplicate Q47 ('k TP-NO3 (min⁻¹)', value '0.515') — already have one for this compound
- relinked 'k NO2-RDT (min⁻¹)' Q315 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- relinked 'k MWO (min⁻¹)' Q100 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- dropped duplicate Q47 ('k MWO (min⁻¹)', value '0.234') — already have one for this compound
- dropped duplicate Q47 ('k T-RDT (min⁻¹)', value '6.83E-05') — already have one for this compound
- unit_dimension_unknown: 'l-min⁻¹' (CL)
- dropped unlinked row (NIL): 'S NO2' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row8:col2'])
- dropped unlinked row (NIL): 'S NO3' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row11:col2'])
- relinked 'k PR-NO2 (min⁻¹)' Q30 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- dropped duplicate Q47 ('k PR-NO2 (min⁻¹)', value '0.019') — already have one for this compound
- relinked 'k RP-NO3 (min⁻¹)' Q30 → Q47: a rate constant in 'min⁻¹' (the unit decides, not the label)
- dropped duplicate Q47 ('k RP-NO3 (min⁻¹)', value '5.17E-03') — already have one for this compound
- dropped unlinked row (NIL): 'k NO3,R (min⁻¹-µmol⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row15:col2'])
- dropped unlinked row (NIL): 'k NO,R (min⁻¹-µmol⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row16:col2'])
- dropped unlinked row (NIL): 'S MetHb' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row18:col2'])
- dropped unlinked row (NIL): 'K HbNO1 (min⁻¹-µmol⁻¹)' — extend the ontology if this is a real PK parameter (source ['Vega-Villa_2013_table_p4_1:row22:col2'])
- implicit units: 'CL(0),NO2 (l-min⁻¹)' → l/min (from the paper text: "The text states: 'At maximal-tolerated dose, renal clearance was 1.159 l/min for nitrite...'")
- implicit units: 'CL(0),NO3 (l-min⁻¹)' → l/min (from the paper text: "The text states: '...0.014 l/min for nitrate' and compares it to 'CLR_NO3 (0.010 l·min-1)... estimated at similar doses ")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nitrite
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — 3 metabolites — the templates hold two
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 31/31 row label(s) assigned, 14 linked by role; re-tagged parent→Nitrite ×11, parent→Nitrate ×10, parent→NO ×1, parent→Methemoglobin ×6
- molar mass: no plausible PubChem entry for 'Methemoglobin' ('methemoglobin') — left in mass units
- molar mass: none found for 'Methemoglobin' — its concentrations stay mass-only
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Vega-Villa_2013_table_p4_1: unbound_uncertainty

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.609 (14/23 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['nitrite', 'nitrate', 'metabolism'], ['nitrite', 'methemoglobin', 'metabolism'], ['nitrite', 'no', 'metabolism'], ['nitrate', 'nitrite', 'metabolism']] | [['sodium nitrite', 'nitrate', 'oxidation (via oxyhemoglobin)'], ['sodium nitrite', 'methemoglobin', 'oxidation (via deoxyhemoglobin)'], ['nitrate', 'sodium nitrite', 'entero-salivary reduction']] | mismatch |
| `gpt-oss-120b` | `parameters[k hbno1]` |  | 2.86E-05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k mwo]` |  | 0.234 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k no,r]` |  | 1.42E-04 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k pr-no2]` |  | 0.019 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k pt-no2].parameter_id` | Q47 | Q51 | mismatch |
| `gpt-oss-120b` | `parameters[k t-rdt]` |  | 6.83E-05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k tp-no3]` |  | 0.515 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v r,methb].parameter_id` | Q64 | Q61 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Vega-Villa_2013_table_p4_1:row7:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Vega-Villa_2013_table_p4_1:row10:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Vega-Villa_2013_table_p4_1:row0:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Vega-Villa_2013_table_p4_1:row2:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Vega-Villa_2013_table_p4_1:row4:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Vega-Villa_2013_table_p4_1:row17:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row9:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row12:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row19:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row20:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Vega-Villa_2013_table_p4_1:row21:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.382 | ['Vega-Villa_2013_table_p4_1:row7:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['kNO3_R, kHbNO2, kMYO', 'kNO_R, kNO3_R, kHbNO2', 'kNO_R', 'kNO2_RDT, kT_RDT'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 22.9 L/h | ['Vega-Villa_2013_table_p4_1:row7:col2'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.565 L/h | ['Vega-Villa_2013_table_p4_1:row10:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 12.4 L | ['Vega-Villa_2013_table_p4_1:row9:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 12.4 L | ['Vega-Villa_2013_table_p4_1:row12:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 5.82 L | ['Vega-Villa_2013_table_p4_1:row19:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.39 L | ['Vega-Villa_2013_table_p4_1:row20:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 3.28 L | ['Vega-Villa_2013_table_p4_1:row21:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnitrite%5D%20Nitrite_VegaVilla2013_reference&amp;body=Drug%3A%20nitrite%0ARecord%3A%20Nitrite_VegaVilla2013_reference%0APaper%3A%20Vega-Villa_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nitrite%2FNitrite_VegaVilla2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:00 UTC</sub>
