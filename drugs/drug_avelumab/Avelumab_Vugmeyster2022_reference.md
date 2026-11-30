<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;avelumab&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/&quot;},{&quot;label&quot;:&quot;Vugmeyster_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Avelumab_Masters2022_reference&quot;,&quot;label&quot;:&quot;Masters_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/Avelumab_Masters2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avelumab_Vugmeyster2022_reference&quot;,&quot;label&quot;:&quot;Vugmeyster_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Avelumab_Wilkins2019_reference&quot;,&quot;label&quot;:&quot;Wilkins_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/Avelumab_Wilkins2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2022_Any_grade_IRRs&quot;,&quot;label&quot;:&quot;Masters_2022 \u00b7 Any-grade IRRs&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_Masters_2022_Any_grade_IRRs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2022_Any_grade_irAEs&quot;,&quot;label&quot;:&quot;Masters_2022 \u00b7 Any-grade irAEs&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_Masters_2022_Any_grade_irAEs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2022_Grade_3_TEAEs&quot;,&quot;label&quot;:&quot;Masters_2022 \u00b7 Grade \u22653 TEAEs&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_Masters_2022_Grade_3_TEAEs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_van_2025_01&quot;,&quot;label&quot;:&quot;van_2025 \u00b7 \u03bb01&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_van_2025_01.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# avelumab — `Avelumab_Vugmeyster2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.256, model 0.222); the covariate scenarios were not simulated (+1 more).

<div class="pk-model-meta" hidden drug="avelumab" model-id="Avelumab_Vugmeyster2022_reference" status="needs_review" stale="false" population="pediatric patients with refractory/relapsed solid tumors" measured-compound="avelumab" parameterization="mechanistic" topology="1C"></div>

## Citation
Vugmeyster Y, Grisic AM, Brockhaus B, Rueckert P, Ruisi M, Dai H et al. Avelumab Dose Selection for Clinical Studies in Pediatric Patients with Solid Tumors. Clinical pharmacokinetics 61(7):985–995 (2022).
  ·  DOI: [10.1007/s40262-022-01111-8](https://doi.org/10.1007/s40262-022-01111-8)

## Population and dosing

**Population:** pediatric patients with refractory/relapsed solid tumors · condition refractory/relapsed solid tumors · age group mixed · n = 21.

**Dosing:** 700, 1400 mg, iv, multiple, every 336 h.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference.svg" alt="Avelumab_Vugmeyster2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_avelumab v_avelumab q_avelumab t1_2z_avelumab auct_avelumab ctrough_avelumab theta_q_weight_avelumab"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| Baseline CL, L/h | CL | 0.0274 | L/h |  |
| V1, L | V | 3.15 | L |  |
| Q, L/ha | Q | 0.0299 | L/h |  |
| T50, daysa | t1/2z | 79 | h |  |
| AUC0–336, µg⋅h/mL | AUCt | 23.7 | µg⋅h/mL | 187.5 |
| Ctrough, µg/mL | Ctrough | 97.5 | µg/mL | 148.3 |
| theta_q_weight | theta_q_weight | 1 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.438). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.256, model 0.222); the covariate scenarios were not simulated (+1 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (AUCt and Ctrough), so that value has no SI equivalent. Extracted — avelumab: CL 0.0274 L/h, V 3.15 L, Q 0.0299 L/h, t1/2z 79 h, AUCt 23.7 µg⋅h/mL, Ctrough 97.5 µg/mL.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of auc0-336: this record has 23.7, the second reading none; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| Baseline CL, L/h | `Q22` · CL | 0.0274 | L/h | 7.611e-09 | m3/s | l/h |  | llm_corrected (0.6) | Tab2:row2:col2 |
| V1, L | `Q61` · V | 3.15 | L | 0.00315 | m3 | l |  | exact (1) | Tab2:row3:col2 |
| Q, L/ha | `Q30` · Q | 0.0299 | L/h | 8.306e-09 | m3/s | L/h |  | llm (0.6) | Tab2:row5:col2 |
| T50, daysa | `Q57` · t1/2z | 79 | h | 2.844e+05 | s | h |  | llm (0.6) | Tab2:row7:col2 |
| AUC0–336, µg⋅h/mL | `Q19` · AUCt | 23.7 | µg⋅h/mL |  |  | (h·µg)/ml | 187.5 | llm (0.6) | Vugmeyster_2022_table_1:row1:col1, Vugmeyster_2022_table_1:row1:col3, Vugmeyster_2022_table_1:row4:col1, Vugmeyster_2022_table_1:row4:col3, Vugmeyster_2022_table_1:row4:col4, Vugmeyster_2022_table_1:row7:col1, Vugmeyster_2022_table_1:row7:col3, Vugmeyster_2022_table_1:row7:col4, Vugmeyster_2022_table_1:row13:col1, Vugmeyster_2022_table_1:row13:col3, Vugmeyster_2022_table_1:row13:col4, Vugmeyster_2022_table_1:row16:col1, Vugmeyster_2022_table_1:row16:col3, Vugmeyster_2022_table_1:row16:col4, Vugmeyster_2022_table_1:row19:col1, Vugmeyster_2022_table_1:row19:col3, Vugmeyster_2022_table_1:row19:col4 |
| Ctrough, µg/mL | `Q37` · Ctrough | 97.5 | µg/mL |  |  | µg/ml | 148.3 | exact (1) | Vugmeyster_2022_table_1:row2:col1, Vugmeyster_2022_table_1:row2:col3, Vugmeyster_2022_table_1:row5:col1, Vugmeyster_2022_table_1:row5:col3, Vugmeyster_2022_table_1:row5:col4, Vugmeyster_2022_table_1:row8:col1, Vugmeyster_2022_table_1:row8:col3, Vugmeyster_2022_table_1:row8:col4, Vugmeyster_2022_table_1:row11:col1, Vugmeyster_2022_table_1:row11:col3, Vugmeyster_2022_table_1:row11:col4, Vugmeyster_2022_table_1:row14:col1, Vugmeyster_2022_table_1:row14:col3, Vugmeyster_2022_table_1:row14:col4, Vugmeyster_2022_table_1:row17:col1, Vugmeyster_2022_table_1:row17:col3, Vugmeyster_2022_table_1:row17:col4, Vugmeyster_2022_table_1:row20:col1, Vugmeyster_2022_table_1:row20:col3, Vugmeyster_2022_table_1:row20:col4 |
| theta_q_weight | `Q900` · theta_q_weight | 1 |  |  |  |  |  |  | Tab2:row12:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'variable' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'V2, La' — extend the ontology if this is a real PK parameter (source ['Tab2:row4:col2'])
- dropped PD-category row 'Imaxa' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab2:row6:col2'])
- dropped PD-category row 'Curve shape factor, γa' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab2:row8:col2'])
- dropped unlinked row (NIL): '800 mg q2w, adult data' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row0:col3', 'Vugmeyster_2022_table_1:row0:col4'])
- dropped unlinked row (NIL): '10 mg/kg q2w, all patients' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row3:col3', 'Vugmeyster_2022_table_1:row3:col4', 'Vugmeyster_2022_table_1:row3:col5'])
- dropped unlinked row (NIL): '10 mg/kg q2w, &lt; 40 kg' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row6:col3', 'Vugmeyster_2022_table_1:row6:col4', 'Vugmeyster_2022_table_1:row6:col5'])
- dropped unlinked row (NIL): '10 mg/kg q2w, ≥ 40 kg' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row9:col3', 'Vugmeyster_2022_table_1:row9:col4', 'Vugmeyster_2022_table_1:row9:col5'])
- dropped duplicate Q19 ('AUC0–336, µg\\documentclass[12pt]{minimal} \\usepackage{amsmath} \\usepackage{wasysym} \\usepackage{amsfonts} \\usepackage{amssymb} \\usepackage{amsbsy} \\usepackage{mathrsfs} \\usepackage{upgreek} \\setlength{\\oddsidemargin}{-69pt} \\begin{document}$$\\cdot$$\\end{document}·h/mL', value '7.3') — already have one for this compound
- dropped unlinked row (NIL): '20 mg/kg q2w, all pediatric patients' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row12:col3', 'Vugmeyster_2022_table_1:row12:col4', 'Vugmeyster_2022_table_1:row12:col5'])
- dropped unlinked row (NIL): '20 mg/kg q2w, &lt; 40 kg' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row15:col3', 'Vugmeyster_2022_table_1:row15:col4', 'Vugmeyster_2022_table_1:row15:col5'])
- dropped unlinked row (NIL): '20 mg/kg q2w, ≥ 40 kg' — extend the ontology if this is a real PK parameter (source ['Vugmeyster_2022_table_1:row18:col3', 'Vugmeyster_2022_table_1:row18:col4', 'Vugmeyster_2022_table_1:row18:col5'])
- implicit units: 'Q, L/ha' → L/h (from the paper text: 'The text states “an intercompartmental clearance of 0.0323 L/h and 0.0299 L/h, respectively.”')
- implicit units: 'T50, daysa' → h (from the popPK convention: 'This is a terminal half-life; half-lives are conventionally reported in hours. A value of 79 is consistent with hours fo')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=avelumab
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'V1, L' is the general volume)
- molar mass: none found for 'avelumab' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell Tab2:row2:col1 = '0.0177 (7%)'
- unparsed cell Tab2:row3:col1 = '1.96 (3%)'
- unparsed cell Tab2:row4:col1 = '0.917 (0.8%)'
- unparsed cell Tab2:row5:col1 = '0.0323 (0.8%)'
- unparsed cell Tab2:row6:col1 = '−0.0199 (13%)'
- unparsed cell Tab2:row7:col1 = '80 (0.3%)'
- unparsed cell Tab2:row8:col1 = '2.13 (0.2%)'
- unparsed cell Tab2:row12:col1 = '1b (fixed)'
- unparsed cell Tab2:row13:col1 = '0.235 (5%)'
- unparsed cell Tab2:row14:col1 = '2.68 (2%)'
- companion parameter table 1 transcribed (81 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.438 (7/16 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[auc0-336]` | 23.7 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[baseline cl].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[ctrough]` | 97.5 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[q, l/ha].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[t50, daysa]` | 79 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q_weight]` | 1 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v1].parameter_id` | Q61 | Q63 | mismatch |
| `qwen3.8-27b` | `parameters[v2, la]` |  | 0.91 | only_one_extracted |
| `qwen3.8-27b` | `parameters[weight_on_q]` |  | 1 | only_one_extracted |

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
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Vugmeyster_2022_table_1:row1:col1', 'Vugmeyster_2022_table_1:row1:col3', 'Vugmeyster_2022_table_1:row4:col1', 'Vugmeyster_2022_table_1:row4:col3', 'Vugmeyster_2022_table_1:row4:col4', 'Vugmeyster_2022_table_1:row7:col1', 'Vugmeyster_2022_table_1:row7:col3', 'Vugmeyster_2022_table_1:row7:col4', 'Vugmeyster_2022_table_1:row13:col1', 'Vugmeyster_2022_table_1:row13:col3', 'Vugmeyster_2022_table_1:row13:col4', 'Vugmeyster_2022_table_1:row16:col1', 'Vugmeyster_2022_table_1:row16:col3', 'Vugmeyster_2022_table_1:row16:col4', 'Vugmeyster_2022_table_1:row19:col1', 'Vugmeyster_2022_table_1:row19:col3', 'Vugmeyster_2022_table_1:row19:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row2:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab2:row5:col2'] |
| C5_dimension_Q37 | pass | [mass] / [length] ** 3 |  | ['Vugmeyster_2022_table_1:row2:col1', 'Vugmeyster_2022_table_1:row2:col3', 'Vugmeyster_2022_table_1:row5:col1', 'Vugmeyster_2022_table_1:row5:col3', 'Vugmeyster_2022_table_1:row5:col4', 'Vugmeyster_2022_table_1:row8:col1', 'Vugmeyster_2022_table_1:row8:col3', 'Vugmeyster_2022_table_1:row8:col4', 'Vugmeyster_2022_table_1:row11:col1', 'Vugmeyster_2022_table_1:row11:col3', 'Vugmeyster_2022_table_1:row11:col4', 'Vugmeyster_2022_table_1:row14:col1', 'Vugmeyster_2022_table_1:row14:col3', 'Vugmeyster_2022_table_1:row14:col4', 'Vugmeyster_2022_table_1:row17:col1', 'Vugmeyster_2022_table_1:row17:col3', 'Vugmeyster_2022_table_1:row17:col4', 'Vugmeyster_2022_table_1:row20:col1', 'Vugmeyster_2022_table_1:row20:col3', 'Vugmeyster_2022_table_1:row20:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tab2:row7:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Tab2:row3:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0274 | ['Tab2:row2:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0274 L/h | ['Tab2:row2:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 3.15 L | ['Tab2:row3:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=avelumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.438 (7 of 16 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) | 0.438 | cross-check contradicted by a second reader: verdict disputed; agreement 0.438 (7 of 16 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) |
| T1_cmax | reference | pass | 0.2563 | 0.2221 | 0.8664 | reported 256.3 µg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.19 | 0.2221 | 1.169 | reported 190.0 µg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.157 | 0.2221 | 1.414 | reported 157.0 µg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.281 | 0.2221 | 0.7903 | reported 281.0 µg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.384 | 0.2221 | 0.5783 | reported 384.0 µg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.338 | 0.2221 | 0.657 | reported 338.0 µg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.496 | 0.2221 | 0.4477 | reported 496.0 µg/mL→SI vs simulated kg/m3 |
| T1_cmin_ss | reference | skipped | 17.2 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 11.2 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 8.8 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 18.3 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 34.8 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 39.4 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 25.5 |  |  | no simulated metric for this quantity (single reference sim) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_modelica.zip" download>Avelumab_Vugmeyster2022_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_fmi.zip" download>Avelumab_Vugmeyster2022_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_matlab.zip" download>Avelumab_Vugmeyster2022_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_matlab_simbio.zip" download>Avelumab_Vugmeyster2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_sbml.zip" download>Avelumab_Vugmeyster2022_reference_sbml.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_cellml.zip" download>Avelumab_Vugmeyster2022_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0007 | kg |
| input | model | `Cl` | 7.611e-09 | m3/s |
| input | model | `VdPerKg` | 4.5e-05 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Vugmeyster Y, Grisic AM, Brockhaus B, Rueckert P, Ruisi M, Dai H et al. Avelumab Dose Selection for Clinical Studies in Pediatric Patients with Solid Tumors. Clinical pharmacokinetics 61(7):985–995 (2022). [doi:10.1007/s40262-022-01111-8](https://doi.org/10.1007/s40262-022-01111-8)

**This record:** Pharmacolibrary, model `Avelumab_Vugmeyster2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference>

```bibtex
@misc{pharmacolibrary_AvelumabVugmeyster2022reference,
  title  = {{Pharmacolibrary model Avelumab_Vugmeyster2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference},
  note   = {Parameters from doi:10.1007/s40262-022-01111-8},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 700 mg infusion over 10 min, single dose. Doses in the paper: 700, 1400 mg.

<dbs-fmusim paramsurl="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference/Avelumab_Vugmeyster2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Avelumab_Vugmeyster2022_reference_params.json` · controls `Avelumab_Vugmeyster2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bavelumab%5D%20Avelumab_Vugmeyster2022_reference&body=Drug%3A%20avelumab%0ARecord%3A%20Avelumab_Vugmeyster2022_reference%0APaper%3A%20Vugmeyster_2022%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_avelumab/Avelumab_Vugmeyster2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 09:40 UTC</sub>
