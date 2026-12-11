<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01D&quot;,&quot;href&quot;:&quot;atc/L01D.md&quot;},{&quot;label&quot;:&quot;daunorubicin&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/&quot;},{&quot;label&quot;:&quot;Hempel_2003 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Daunorubicin_Hempel2003_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hempel_2003_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/Daunorubicin_Hempel2003_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daunorubicin_Wang2019_nlmixr2lib_cpx351&quot;,&quot;label&quot;:&quot;Wang_2019_nlmixr2lib_cpx351&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/Daunorubicin_Wang2019_nlmixr2lib_cpx351.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daunorubicin_Hempel2000_reference&quot;,&quot;label&quot;:&quot;Hempel_2000_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/Daunorubicin_Hempel2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Gumbo_2020_2_cfu_mL&quot;,&quot;label&quot;:&quot;Gumbo_2020_2 \u00b7 cfu/mL&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/pd_Gumbo_2020_2_cfu_mL.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Cook_2018_ACoP_ANC&quot;,&quot;label&quot;:&quot;Cook_2018_ACoP \u00b7 ANC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/pd_Cook_2018_ACoP_ANC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Quartino_2007_SI&quot;,&quot;label&quot;:&quot;Quartino_2007 \u00b7 SI&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/pd_Quartino_2007_SI.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# daunorubicin — `Daunorubicin_Hempel2003_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Km has no unit.

<div class="pk-model-meta" hidden drug="daunorubicin" model-id="Daunorubicin_Hempel2003_reference" status="needs_review" stale="false" population="children with relapsed acute myeloic leukaemia and other malignancies" measured-compound="daunorubicin" parameterization="mechanistic" topology="1C"></div>

## Citation
Hempel G, Reinhardt D, Creutzig U, Boos J. Population pharmacokinetics of liposomal daunorubicin in children. British journal of clinical pharmacology 56(4):370–377 (2003).
  ·  DOI: [10.1046/j.1365-2125.2003.01886.x](https://doi.org/10.1046/j.1365-2125.2003.01886.x)

## Population and dosing

**Population:** children with relapsed acute myeloic leukaemia and other malignancies · condition acute myeloic leukaemia and other malignancies · age group child.

**Dosing:** 30, 60 mg m -2, iv, multiple.

**Dosed compound ≠ measured compound:** dosed liposomal daunorubicin, measured daunorubicin.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_daunorubicin km_daunorubicin v_daunorubicin"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL (l h⁻¹)† | CL | 0.222 | l h⁻¹ | 72 (None% RSE) |
| SECL | Km | 15 |  |  |
| V (l)† | V | 2.66 | l | 46 (None% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_daunorubicin/Daunorubicin_Hempel2003_reference/Daunorubicin_Hempel2003_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Hempel_2003_daunorubicin_liposomal`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Hempel_2003_daunorubicin_liposomal.R) (commit `2a61de6bd8`), imported as [`Daunorubicin_Hempel2003_nlmixr2lib`](drugs/drug_daunorubicin/Daunorubicin_Hempel2003_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.222 l h⁻¹ | 0.312808 L/h | 0.7097 | ✗ |
| V1 | 2.66 l | 3.19152 L | 0.8335 | ✗ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.625). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Km has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — daunorubicin: CL 0.222 l h⁻¹, Km 15, V 2.66 l.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has liposomal daunorubicin, the second reading daunorubicin; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL (l h⁻¹)† | `Q22` · CL | 0.222 | l h⁻¹ | 6.167e-08 | m3/s | l/h | space_fold (0.95) | Hempel_2003_table_p3_1:row0:col5, Hempel_2003_table_p3_1:row1:col5, Hempel_2003_table_p3_1:row2:col5, Hempel_2003_table_p3_1:row3:col5, Hempel_2003_table_p3_1:row4:col5, Hempel_2003_table_p3_1:row5:col5, Hempel_2003_table_p3_1:row6:col5, Hempel_2003_table_p3_1:row7:col5, Hempel_2003_table_p3_1:row8:col5, Hempel_2003_table_p3_1:row9:col5, Hempel_2003_table_p3_1:row10:col5, Hempel_2003_table_p3_1:row11:col5, Hempel_2003_table_p3_1:row12:col5, Hempel_2003_table_p3_1:row13:col5, Hempel_2003_table_p3_1:row14:col5 | 72 (None% RSE) |
| SECL | `Q1` · Km | 15 |  |  |  |  | llm (0.6) | Hempel_2003_table_p3_1:row0:col6, Hempel_2003_table_p3_1:row2:col6, Hempel_2003_table_p3_1:row3:col6, Hempel_2003_table_p3_1:row4:col6, Hempel_2003_table_p3_1:row5:col6, Hempel_2003_table_p3_1:row6:col6, Hempel_2003_table_p3_1:row7:col6, Hempel_2003_table_p3_1:row8:col6, Hempel_2003_table_p3_1:row9:col6, Hempel_2003_table_p3_1:row10:col6, Hempel_2003_table_p3_1:row11:col6, Hempel_2003_table_p3_1:row12:col6, Hempel_2003_table_p3_1:row13:col6, Hempel_2003_table_p3_1:row14:col6 |  |
| V (l)† | `Q61` · V | 2.66 | l | 0.00266 | m3 | l | space_fold (0.95) | Hempel_2003_table_p3_1:row0:col8, Hempel_2003_table_p3_1:row3:col8, Hempel_2003_table_p3_1:row4:col8, Hempel_2003_table_p3_1:row5:col8, Hempel_2003_table_p3_1:row6:col8, Hempel_2003_table_p3_1:row7:col8, Hempel_2003_table_p3_1:row8:col8, Hempel_2003_table_p3_1:row9:col8, Hempel_2003_table_p3_1:row10:col8, Hempel_2003_table_p3_1:row11:col8, Hempel_2003_table_p3_1:row12:col8, Hempel_2003_table_p3_1:row13:col8, Hempel_2003_table_p3_1:row14:col8 | 46 (None% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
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
- column '12' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '13' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '14' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '15' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Number of compartments' — extend the ontology if this is a real PK parameter (source ['Hempel_2003_table_p3_1:row0:col1', 'Hempel_2003_table_p3_1:row1:col1', 'Hempel_2003_table_p3_1:row2:col1', 'Hempel_2003_table_p3_1:row3:col1', 'Hempel_2003_table_p3_1:row4:col1', 'Hempel_2003_table_p3_1:row5:col1', 'Hempel_2003_table_p3_1:row6:col1', 'Hempel_2003_table_p3_1:row7:col1', 'Hempel_2003_table_p3_1:row8:col1', 'Hempel_2003_table_p3_1:row9:col1', 'Hempel_2003_table_p3_1:row10:col1', 'Hempel_2003_table_p3_1:row11:col1', 'Hempel_2003_table_p3_1:row12:col1', 'Hempel_2003_table_p3_1:row13:col1', 'Hempel_2003_table_p3_1:row14:col1'])
- dropped unlinked row (NIL): 'Objective function' — extend the ontology if this is a real PK parameter (source ['Hempel_2003_table_p3_1:row0:col4', 'Hempel_2003_table_p3_1:row1:col4', 'Hempel_2003_table_p3_1:row2:col4', 'Hempel_2003_table_p3_1:row3:col4', 'Hempel_2003_table_p3_1:row4:col4', 'Hempel_2003_table_p3_1:row5:col4', 'Hempel_2003_table_p3_1:row6:col4', 'Hempel_2003_table_p3_1:row7:col4', 'Hempel_2003_table_p3_1:row8:col4', 'Hempel_2003_table_p3_1:row9:col4', 'Hempel_2003_table_p3_1:row10:col4', 'Hempel_2003_table_p3_1:row11:col4', 'Hempel_2003_table_p3_1:row12:col4', 'Hempel_2003_table_p3_1:row13:col4', 'Hempel_2003_table_p3_1:row14:col4'])
- dropped unlinked row (NIL): 'SEV' — extend the ontology if this is a real PK parameter (source ['Hempel_2003_table_p3_1:row0:col9', 'Hempel_2003_table_p3_1:row2:col9', 'Hempel_2003_table_p3_1:row3:col9', 'Hempel_2003_table_p3_1:row4:col9', 'Hempel_2003_table_p3_1:row5:col9', 'Hempel_2003_table_p3_1:row6:col9', 'Hempel_2003_table_p3_1:row7:col9', 'Hempel_2003_table_p3_1:row8:col9', 'Hempel_2003_table_p3_1:row9:col9', 'Hempel_2003_table_p3_1:row10:col9', 'Hempel_2003_table_p3_1:row11:col9', 'Hempel_2003_table_p3_1:row12:col9', 'Hempel_2003_table_p3_1:row13:col9', 'Hempel_2003_table_p3_1:row14:col9'])
- implicit units: 'SECL' — the LLM proposed 'mL/min/kg', whose dimension does not fit Q1; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=daunorubicin
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Hempel_2003_table_p3_1: logical view retains original source coordinates

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.625 (5/8 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[secl]` | 15 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[sev]` |  | 9 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | liposomal daunorubicin | daunorubicin | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Hempel_2003_table_p3_1:row0:col5', 'Hempel_2003_table_p3_1:row1:col5', 'Hempel_2003_table_p3_1:row2:col5', 'Hempel_2003_table_p3_1:row3:col5', 'Hempel_2003_table_p3_1:row4:col5', 'Hempel_2003_table_p3_1:row5:col5', 'Hempel_2003_table_p3_1:row6:col5', 'Hempel_2003_table_p3_1:row7:col5', 'Hempel_2003_table_p3_1:row8:col5', 'Hempel_2003_table_p3_1:row9:col5', 'Hempel_2003_table_p3_1:row10:col5', 'Hempel_2003_table_p3_1:row11:col5', 'Hempel_2003_table_p3_1:row12:col5', 'Hempel_2003_table_p3_1:row13:col5', 'Hempel_2003_table_p3_1:row14:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Hempel_2003_table_p3_1:row0:col8', 'Hempel_2003_table_p3_1:row3:col8', 'Hempel_2003_table_p3_1:row4:col8', 'Hempel_2003_table_p3_1:row5:col8', 'Hempel_2003_table_p3_1:row6:col8', 'Hempel_2003_table_p3_1:row7:col8', 'Hempel_2003_table_p3_1:row8:col8', 'Hempel_2003_table_p3_1:row9:col8', 'Hempel_2003_table_p3_1:row10:col8', 'Hempel_2003_table_p3_1:row11:col8', 'Hempel_2003_table_p3_1:row12:col8', 'Hempel_2003_table_p3_1:row13:col8', 'Hempel_2003_table_p3_1:row14:col8'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['Hempel_2003_table_p3_1:row0:col6', 'Hempel_2003_table_p3_1:row2:col6', 'Hempel_2003_table_p3_1:row3:col6', 'Hempel_2003_table_p3_1:row4:col6', 'Hempel_2003_table_p3_1:row5:col6', 'Hempel_2003_table_p3_1:row6:col6', 'Hempel_2003_table_p3_1:row7:col6', 'Hempel_2003_table_p3_1:row8:col6', 'Hempel_2003_table_p3_1:row9:col6', 'Hempel_2003_table_p3_1:row10:col6', 'Hempel_2003_table_p3_1:row11:col6', 'Hempel_2003_table_p3_1:row12:col6', 'Hempel_2003_table_p3_1:row13:col6', 'Hempel_2003_table_p3_1:row14:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.222 | ['Hempel_2003_table_p3_1:row0:col5', 'Hempel_2003_table_p3_1:row1:col5', 'Hempel_2003_table_p3_1:row2:col5', 'Hempel_2003_table_p3_1:row3:col5', 'Hempel_2003_table_p3_1:row4:col5', 'Hempel_2003_table_p3_1:row5:col5', 'Hempel_2003_table_p3_1:row6:col5', 'Hempel_2003_table_p3_1:row7:col5', 'Hempel_2003_table_p3_1:row8:col5', 'Hempel_2003_table_p3_1:row9:col5', 'Hempel_2003_table_p3_1:row10:col5', 'Hempel_2003_table_p3_1:row11:col5', 'Hempel_2003_table_p3_1:row12:col5', 'Hempel_2003_table_p3_1:row13:col5', 'Hempel_2003_table_p3_1:row14:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.222 L/h | ['Hempel_2003_table_p3_1:row0:col5', 'Hempel_2003_table_p3_1:row1:col5', 'Hempel_2003_table_p3_1:row2:col5', 'Hempel_2003_table_p3_1:row3:col5', 'Hempel_2003_table_p3_1:row4:col5', 'Hempel_2003_table_p3_1:row5:col5', 'Hempel_2003_table_p3_1:row6:col5', 'Hempel_2003_table_p3_1:row7:col5', 'Hempel_2003_table_p3_1:row8:col5', 'Hempel_2003_table_p3_1:row9:col5', 'Hempel_2003_table_p3_1:row10:col5', 'Hempel_2003_table_p3_1:row11:col5', 'Hempel_2003_table_p3_1:row12:col5', 'Hempel_2003_table_p3_1:row13:col5', 'Hempel_2003_table_p3_1:row14:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.66 L | ['Hempel_2003_table_p3_1:row0:col8', 'Hempel_2003_table_p3_1:row3:col8', 'Hempel_2003_table_p3_1:row4:col8', 'Hempel_2003_table_p3_1:row5:col8', 'Hempel_2003_table_p3_1:row6:col8', 'Hempel_2003_table_p3_1:row7:col8', 'Hempel_2003_table_p3_1:row8:col8', 'Hempel_2003_table_p3_1:row9:col8', 'Hempel_2003_table_p3_1:row10:col8', 'Hempel_2003_table_p3_1:row11:col8', 'Hempel_2003_table_p3_1:row12:col8', 'Hempel_2003_table_p3_1:row13:col8', 'Hempel_2003_table_p3_1:row14:col8'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdaunorubicin%5D%20Daunorubicin_Hempel2003_reference&amp;body=Drug%3A%20daunorubicin%0ARecord%3A%20Daunorubicin_Hempel2003_reference%0APaper%3A%20Hempel_2003%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_daunorubicin%2FDaunorubicin_Hempel2003_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 12:40 UTC</sub>
