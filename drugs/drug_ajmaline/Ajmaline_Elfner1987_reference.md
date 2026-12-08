<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01B&quot;,&quot;href&quot;:&quot;atc/C01B.md&quot;},{&quot;label&quot;:&quot;ajmaline&quot;,&quot;href&quot;:&quot;drugs/drug_ajmaline/&quot;},{&quot;label&quot;:&quot;Elfner_1987 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ajmaline_Iven1977_reference&quot;,&quot;label&quot;:&quot;Iven_1977_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ajmaline/Ajmaline_Iven1977_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Yasuhara_1987_PQ&quot;,&quot;label&quot;:&quot;Yasuhara_1987 \u00b7 PQ&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ajmaline/pd_Yasuhara_1987_PQ.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Yasuhara_1987_QRS&quot;,&quot;label&quot;:&quot;Yasuhara_1987 \u00b7 QRS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ajmaline/pd_Yasuhara_1987_QRS.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ajmaline — `Ajmaline_Elfner1987_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Kel has no unit.

<div class="pk-model-meta" hidden drug="ajmaline" model-id="Ajmaline_Elfner1987_reference" status="needs_review" stale="false" population="patients with ventricular ectopic activity" measured-compound="n-propyl-ajmaline" parameterization="mechanistic" topology="1C"></div>

## Citation
Elfner R, Achtert G, Hausleiter HJ, Lentz A, Heene DL. Pharmacokinetics of n-propyl-ajmaline-bitartrate in elderly patients with ventricular ectopic activity. European journal of drug metabolism and pharmacokinetics 12(1):77–82 (1987).
  ·  DOI: [10.1007/BF03189865](https://doi.org/10.1007/BF03189865)

## Population and dosing

**Population:** patients with ventricular ectopic activity · condition ventricular ectopic activity · age group adult · n = 11.

**Dosing:** 20 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed n-propyl-ajmaline-bitartrate, measured n-propyl-ajmaline.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="1_n_propyl_ajmaline t1_2_n_propyl_ajmaline kabs_n_propyl_ajmaline tmax_n_propyl_ajmaline cmax_n_propyl_ajmaline v_n_propyl_ajmaline kel_n_propyl_ajmaline cl_n_propyl_ajmaline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| α hr⁻¹ | λ1 | 0.83 | hr-1 |
| t₁/₂β hr | t1/2β | 5.8 | hr |
| kₐ hr⁻¹ | kabs | 1.39 | hr-1 |
| t_max hr | tmax | 1.97 | hr |
| c_max ng/ml | Cmax | 105 | ng/ml |
| V_d l/kg | V | 1.56 | l/kg |
| t₁/₂k_e1 hr | kel | 2.8 |  |
| Clearance ml/min/kg | CL | 6.86 | ml/min/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ajmaline/Ajmaline_Elfner1987_reference/Ajmaline_Elfner1987_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Kel has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. None of the extracted parameters is ajmaline's own; they describe n-propyl-ajmaline. Extracted — n-propyl-ajmaline: λ1 0.83 hr-1, t1/2β 5.8 hr, kabs 1.39 hr-1, tmax 1.97 hr, Cmax 105 ng/ml, V 1.56 l/kg, kel 2.8, CL 6.86 ml/min/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has n-propyl-ajmaline-bitartrate, the second reading unknown; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| α hr⁻¹ | `Q67` · λ1 | 0.83 | hr-1 | 0.0002306 | 1/s | 1/h | llm (0.6) | Elfner_1987_table_1:row2:col1, Elfner_1987_table_1:row2:col2, Elfner_1987_table_1:row2:col3, Elfner_1987_table_1:row2:col4, Elfner_1987_table_1:row2:col5, Elfner_1987_table_1:row2:col6, Elfner_1987_table_1:row2:col7, Elfner_1987_table_1:row2:col8, Elfner_1987_table_1:row2:col9, Elfner_1987_table_1:row2:col10, Elfner_1987_table_1:row2:col11, Elfner_1987_table_1:row2:col12, Elfner_1987_table_1:row2:col13 |
| t₁/₂β hr | `Q60` · t1/2β | 5.8 | hr | 2.088e+04 | s | h | half_life_rule (0.95) | Elfner_1987_table_1:row4:col1, Elfner_1987_table_1:row4:col2, Elfner_1987_table_1:row4:col3, Elfner_1987_table_1:row4:col4, Elfner_1987_table_1:row4:col5, Elfner_1987_table_1:row4:col6, Elfner_1987_table_1:row4:col7, Elfner_1987_table_1:row4:col8, Elfner_1987_table_1:row4:col9, Elfner_1987_table_1:row4:col10, Elfner_1987_table_1:row4:col11, Elfner_1987_table_1:row4:col12, Elfner_1987_table_1:row4:col13 |
| kₐ hr⁻¹ | `Q49` · kabs | 1.39 | hr-1 | 0.0003861 | 1/s | 1/h | llm_confirmed (0.6) | Elfner_1987_table_1:row5:col1, Elfner_1987_table_1:row5:col2, Elfner_1987_table_1:row5:col3, Elfner_1987_table_1:row5:col4, Elfner_1987_table_1:row5:col5, Elfner_1987_table_1:row5:col6, Elfner_1987_table_1:row5:col7, Elfner_1987_table_1:row5:col8, Elfner_1987_table_1:row5:col9, Elfner_1987_table_1:row5:col10, Elfner_1987_table_1:row5:col11, Elfner_1987_table_1:row5:col12, Elfner_1987_table_1:row5:col13 |
| t_max hr | `Q56` · tmax | 1.97 | hr | 7092 | s | h | llm_confirmed (0.6) | Elfner_1987_table_1:row6:col1, Elfner_1987_table_1:row6:col2, Elfner_1987_table_1:row6:col3, Elfner_1987_table_1:row6:col4, Elfner_1987_table_1:row6:col5, Elfner_1987_table_1:row6:col6, Elfner_1987_table_1:row6:col7, Elfner_1987_table_1:row6:col8, Elfner_1987_table_1:row6:col9, Elfner_1987_table_1:row6:col10, Elfner_1987_table_1:row6:col11, Elfner_1987_table_1:row6:col12, Elfner_1987_table_1:row6:col13 |
| c_max ng/ml | `Q32` · Cmax | 105 | ng/ml | 0.000105 | kg/m3 | ng/ml | exact (1) | Elfner_1987_table_1:row7:col1, Elfner_1987_table_1:row7:col2, Elfner_1987_table_1:row7:col3, Elfner_1987_table_1:row7:col4, Elfner_1987_table_1:row7:col5, Elfner_1987_table_1:row7:col6, Elfner_1987_table_1:row7:col7, Elfner_1987_table_1:row7:col8, Elfner_1987_table_1:row7:col9, Elfner_1987_table_1:row7:col10, Elfner_1987_table_1:row7:col11, Elfner_1987_table_1:row7:col12, Elfner_1987_table_1:row7:col13 |
| V_d l/kg | `Q61` · V | 1.56 | l/kg | 0.1092 | m3 | l/kg | exact (1) | Elfner_1987_table_1:row8:col1, Elfner_1987_table_1:row8:col2, Elfner_1987_table_1:row8:col3, Elfner_1987_table_1:row8:col4, Elfner_1987_table_1:row8:col5, Elfner_1987_table_1:row8:col6, Elfner_1987_table_1:row8:col7, Elfner_1987_table_1:row8:col8, Elfner_1987_table_1:row8:col9, Elfner_1987_table_1:row8:col10, Elfner_1987_table_1:row8:col11, Elfner_1987_table_1:row8:col12, Elfner_1987_table_1:row8:col13 |
| t₁/₂k_e1 hr | `Q47` · kel | 2.8 |  |  |  |  | llm (0.6) | Elfner_1987_table_1:row10:col1, Elfner_1987_table_1:row10:col2, Elfner_1987_table_1:row10:col3, Elfner_1987_table_1:row10:col4, Elfner_1987_table_1:row10:col5, Elfner_1987_table_1:row10:col6, Elfner_1987_table_1:row10:col7, Elfner_1987_table_1:row10:col8, Elfner_1987_table_1:row10:col9, Elfner_1987_table_1:row10:col10, Elfner_1987_table_1:row10:col11, Elfner_1987_table_1:row10:col12, Elfner_1987_table_1:row10:col13 |
| Clearance ml/min/kg | `Q22` · CL | 6.86 | ml/min/kg | 8.003e-06 | m3/s | ml/(min·kg) | exact (1) | Elfner_1987_table_1:row11:col1, Elfner_1987_table_1:row11:col2, Elfner_1987_table_1:row11:col3, Elfner_1987_table_1:row11:col4, Elfner_1987_table_1:row11:col5, Elfner_1987_table_1:row11:col6, Elfner_1987_table_1:row11:col7, Elfner_1987_table_1:row11:col8, Elfner_1987_table_1:row11:col9, Elfner_1987_table_1:row11:col10, Elfner_1987_table_1:row11:col11, Elfner_1987_table_1:row11:col12, Elfner_1987_table_1:row11:col13 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column '1' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '2' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '3' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '4' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '5' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '6' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '7' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '8' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '9' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '10' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '11' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Age y' — extend the ontology if this is a real PK parameter (source ['Elfner_1987_table_1:row0:col1', 'Elfner_1987_table_1:row0:col2', 'Elfner_1987_table_1:row0:col3', 'Elfner_1987_table_1:row0:col4', 'Elfner_1987_table_1:row0:col5', 'Elfner_1987_table_1:row0:col6', 'Elfner_1987_table_1:row0:col7', 'Elfner_1987_table_1:row0:col8', 'Elfner_1987_table_1:row0:col9', 'Elfner_1987_table_1:row0:col10', 'Elfner_1987_table_1:row0:col11', 'Elfner_1987_table_1:row0:col12', 'Elfner_1987_table_1:row0:col13'])
- dropped unlinked row (NIL): 'Creat. mg/dl' — extend the ontology if this is a real PK parameter (source ['Elfner_1987_table_1:row1:col1', 'Elfner_1987_table_1:row1:col2', 'Elfner_1987_table_1:row1:col3', 'Elfner_1987_table_1:row1:col4', 'Elfner_1987_table_1:row1:col5', 'Elfner_1987_table_1:row1:col6', 'Elfner_1987_table_1:row1:col7', 'Elfner_1987_table_1:row1:col8', 'Elfner_1987_table_1:row1:col9', 'Elfner_1987_table_1:row1:col10', 'Elfner_1987_table_1:row1:col11', 'Elfner_1987_table_1:row1:col12', 'Elfner_1987_table_1:row1:col13'])
- implicit units: 'α hr⁻¹' → hr-1 (from the paper text: "Table I header lists 'u ~t1/2~ka t max c max V d k e1 t 1/2 k el Clearance y mg/dl hr-I hr-I hr hr-I hr ng/ml I/kg hr-I ")
- implicit units: 't₁/₂β hr' → hr (from the paper text: "Table I header assigns 'hr' to the second parameter column (t1/2 β).")
- implicit units: 'kₐ hr⁻¹' → hr-1 (from the paper text: "Table I header assigns 'hr-I' to the third parameter column (ka).")
- implicit units: 't_max hr' → hr (from the paper text: "Table I header assigns 'hr' to the fourth parameter column (tmax).")
- implicit units: 't₁/₂k_e1 hr' — the LLM proposed 'hr', whose dimension does not fit Q47; left unset
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q61 (V_d l/kg); Q22 (Clearance ml/min/kg)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=n-propyl-ajmaline
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- molar mass: none found for 'n-propyl-ajmaline' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1
- transposed table Elfner_1987_table_1: parameters were across the columns, populations/subgroups down the first column — transposed for parsing

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[c_max ng/ml]` | 182 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance ml/min/kg]` | 1.58 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 4.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka hr-]` | 9.48 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2k_e1 hr]` | 6.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2β hr]` | 11.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t_max hr]` | 1.58 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v_d l/kg]` | 0.91 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[α hr-]` | 1.13 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | n-propyl-ajmaline-bitartrate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | n-propyl-ajmaline | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Elfner_1987_table_1:row11:col1', 'Elfner_1987_table_1:row11:col2', 'Elfner_1987_table_1:row11:col3', 'Elfner_1987_table_1:row11:col4', 'Elfner_1987_table_1:row11:col5', 'Elfner_1987_table_1:row11:col6', 'Elfner_1987_table_1:row11:col7', 'Elfner_1987_table_1:row11:col8', 'Elfner_1987_table_1:row11:col9', 'Elfner_1987_table_1:row11:col10', 'Elfner_1987_table_1:row11:col11', 'Elfner_1987_table_1:row11:col12', 'Elfner_1987_table_1:row11:col13'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Elfner_1987_table_1:row7:col1', 'Elfner_1987_table_1:row7:col2', 'Elfner_1987_table_1:row7:col3', 'Elfner_1987_table_1:row7:col4', 'Elfner_1987_table_1:row7:col5', 'Elfner_1987_table_1:row7:col6', 'Elfner_1987_table_1:row7:col7', 'Elfner_1987_table_1:row7:col8', 'Elfner_1987_table_1:row7:col9', 'Elfner_1987_table_1:row7:col10', 'Elfner_1987_table_1:row7:col11', 'Elfner_1987_table_1:row7:col12', 'Elfner_1987_table_1:row7:col13'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Elfner_1987_table_1:row5:col1', 'Elfner_1987_table_1:row5:col2', 'Elfner_1987_table_1:row5:col3', 'Elfner_1987_table_1:row5:col4', 'Elfner_1987_table_1:row5:col5', 'Elfner_1987_table_1:row5:col6', 'Elfner_1987_table_1:row5:col7', 'Elfner_1987_table_1:row5:col8', 'Elfner_1987_table_1:row5:col9', 'Elfner_1987_table_1:row5:col10', 'Elfner_1987_table_1:row5:col11', 'Elfner_1987_table_1:row5:col12', 'Elfner_1987_table_1:row5:col13'] |
| C5_dimension_Q56 | pass | [time] |  | ['Elfner_1987_table_1:row6:col1', 'Elfner_1987_table_1:row6:col2', 'Elfner_1987_table_1:row6:col3', 'Elfner_1987_table_1:row6:col4', 'Elfner_1987_table_1:row6:col5', 'Elfner_1987_table_1:row6:col6', 'Elfner_1987_table_1:row6:col7', 'Elfner_1987_table_1:row6:col8', 'Elfner_1987_table_1:row6:col9', 'Elfner_1987_table_1:row6:col10', 'Elfner_1987_table_1:row6:col11', 'Elfner_1987_table_1:row6:col12', 'Elfner_1987_table_1:row6:col13'] |
| C5_dimension_Q60 | pass | [time] |  | ['Elfner_1987_table_1:row4:col1', 'Elfner_1987_table_1:row4:col2', 'Elfner_1987_table_1:row4:col3', 'Elfner_1987_table_1:row4:col4', 'Elfner_1987_table_1:row4:col5', 'Elfner_1987_table_1:row4:col6', 'Elfner_1987_table_1:row4:col7', 'Elfner_1987_table_1:row4:col8', 'Elfner_1987_table_1:row4:col9', 'Elfner_1987_table_1:row4:col10', 'Elfner_1987_table_1:row4:col11', 'Elfner_1987_table_1:row4:col12', 'Elfner_1987_table_1:row4:col13'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Elfner_1987_table_1:row8:col1', 'Elfner_1987_table_1:row8:col2', 'Elfner_1987_table_1:row8:col3', 'Elfner_1987_table_1:row8:col4', 'Elfner_1987_table_1:row8:col5', 'Elfner_1987_table_1:row8:col6', 'Elfner_1987_table_1:row8:col7', 'Elfner_1987_table_1:row8:col8', 'Elfner_1987_table_1:row8:col9', 'Elfner_1987_table_1:row8:col10', 'Elfner_1987_table_1:row8:col11', 'Elfner_1987_table_1:row8:col12', 'Elfner_1987_table_1:row8:col13'] |
| C5_dimension_Q67 | pass | 1 / [time] |  | ['Elfner_1987_table_1:row2:col1', 'Elfner_1987_table_1:row2:col2', 'Elfner_1987_table_1:row2:col3', 'Elfner_1987_table_1:row2:col4', 'Elfner_1987_table_1:row2:col5', 'Elfner_1987_table_1:row2:col6', 'Elfner_1987_table_1:row2:col7', 'Elfner_1987_table_1:row2:col8', 'Elfner_1987_table_1:row2:col9', 'Elfner_1987_table_1:row2:col10', 'Elfner_1987_table_1:row2:col11', 'Elfner_1987_table_1:row2:col12', 'Elfner_1987_table_1:row2:col13'] |
| C5_unit_missing_Q47 | fail | 1 / [time] |  | ['Elfner_1987_table_1:row10:col1', 'Elfner_1987_table_1:row10:col2', 'Elfner_1987_table_1:row10:col3', 'Elfner_1987_table_1:row10:col4', 'Elfner_1987_table_1:row10:col5', 'Elfner_1987_table_1:row10:col6', 'Elfner_1987_table_1:row10:col7', 'Elfner_1987_table_1:row10:col8', 'Elfner_1987_table_1:row10:col9', 'Elfner_1987_table_1:row10:col10', 'Elfner_1987_table_1:row10:col11', 'Elfner_1987_table_1:row10:col12', 'Elfner_1987_table_1:row10:col13'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 6.86 | ['Elfner_1987_table_1:row11:col1', 'Elfner_1987_table_1:row11:col2', 'Elfner_1987_table_1:row11:col3', 'Elfner_1987_table_1:row11:col4', 'Elfner_1987_table_1:row11:col5', 'Elfner_1987_table_1:row11:col6', 'Elfner_1987_table_1:row11:col7', 'Elfner_1987_table_1:row11:col8', 'Elfner_1987_table_1:row11:col9', 'Elfner_1987_table_1:row11:col10', 'Elfner_1987_table_1:row11:col11', 'Elfner_1987_table_1:row11:col12', 'Elfner_1987_table_1:row11:col13'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 28.8 L/h | ['Elfner_1987_table_1:row11:col1', 'Elfner_1987_table_1:row11:col2', 'Elfner_1987_table_1:row11:col3', 'Elfner_1987_table_1:row11:col4', 'Elfner_1987_table_1:row11:col5', 'Elfner_1987_table_1:row11:col6', 'Elfner_1987_table_1:row11:col7', 'Elfner_1987_table_1:row11:col8', 'Elfner_1987_table_1:row11:col9', 'Elfner_1987_table_1:row11:col10', 'Elfner_1987_table_1:row11:col11', 'Elfner_1987_table_1:row11:col12', 'Elfner_1987_table_1:row11:col13'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 109 L | ['Elfner_1987_table_1:row8:col1', 'Elfner_1987_table_1:row8:col2', 'Elfner_1987_table_1:row8:col3', 'Elfner_1987_table_1:row8:col4', 'Elfner_1987_table_1:row8:col5', 'Elfner_1987_table_1:row8:col6', 'Elfner_1987_table_1:row8:col7', 'Elfner_1987_table_1:row8:col8', 'Elfner_1987_table_1:row8:col9', 'Elfner_1987_table_1:row8:col10', 'Elfner_1987_table_1:row8:col11', 'Elfner_1987_table_1:row8:col12', 'Elfner_1987_table_1:row8:col13'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bajmaline%5D%20Ajmaline_Elfner1987_reference&amp;body=Drug%3A%20ajmaline%0ARecord%3A%20Ajmaline_Elfner1987_reference%0APaper%3A%20Elfner_1987%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ajmaline%2FAjmaline_Elfner1987_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-08 15:32 UTC</sub>
