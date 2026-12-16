<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Kynurenic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/&quot;},{&quot;label&quot;:&quot;Granda_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_kna_suspension&quot;,&quot;label&quot;:&quot;Chettupalli_2025_kna_suspension&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_reference&quot;,&quot;label&quot;:&quot;Chettupalli_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Ma2023_reference&quot;,&quot;label&quot;:&quot;Ma_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Ma2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Kynurenic acid — `KynurenicAcid_Granda2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume; the clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="Kynurenic acid" model-id="KynurenicAcid_Granda2024_reference" status="needs_review" stale="false" population="outpatients" measured-compound="Kynurenic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Granda ML, Huang W, Yeung CK, Isoherranen N, Kestenbaum B. Predicting complex kidney drug handling using a physiologically-based pharmacokinetic model informed by biomarker-estimated secretory clearance and blood flow. Clinical and translational science 17(1):e13678 (2024).
  ·  DOI: [10.1111/cts.13678](https://doi.org/10.1111/cts.13678)

## Population and dosing

**Population:** outpatients · condition healthy · age group adult · n = 27.

**Dosing:** 30, 50 mg, oral, single.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clr_kynurenic_acid clu_kynurenic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Observed TFV CLr | CLR | 240 | mL/min |
| Optimized unbound intrinsic secretion clearance (L/h) | CLu | 320 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_kynurenic_acid/KynurenicAcid_Granda2024_reference/KynurenicAcid_Granda2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; the clearance plausibility check could not be computed.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — kynurenic acid: CLR 240 mL/min, CLu 320 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Kynurenic acid, the second reading tenofovir, oseltamivir carboxylate; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Observed TFV CLr | `Q26` · CLR | 240 | mL/min | 4e-06 | m3/s | L/h | llm_confirmed (0.6) | cts13678-tbl-0004:row1:col1, cts13678-tbl-0004:row2:col1, cts13678-tbl-0004:row3:col1, cts13678-tbl-0004:row4:col1, cts13678-tbl-0004:row5:col1, cts13678-tbl-0004:row6:col1, cts13678-tbl-0004:row7:col1, cts13678-tbl-0004:row8:col1, cts13678-tbl-0004:row9:col1, cts13678-tbl-0004:row10:col1, cts13678-tbl-0004:row11:col1, cts13678-tbl-0004:row12:col1, cts13678-tbl-0004:row13:col1, cts13678-tbl-0004:row14:col1, cts13678-tbl-0004:row15:col1, cts13678-tbl-0004:row16:col1, cts13678-tbl-0004:row17:col1, cts13678-tbl-0004:row18:col1, cts13678-tbl-0004:row19:col1, cts13678-tbl-0004:row20:col1, cts13678-tbl-0004:row21:col1, cts13678-tbl-0004:row22:col1, cts13678-tbl-0004:row23:col1, cts13678-tbl-0004:row24:col1, cts13678-tbl-0004:row25:col1, cts13678-tbl-0004:row26:col1, cts13678-tbl-0004:row27:col1 |
| Optimized unbound intrinsic secretion clearance (L/h) | `Q24` · CLu | 320 | L/h | 8.889e-05 | m3/s | l/h | llm_corrected (0.6) | Granda_2024_table_3:row0:col4, Granda_2024_table_3:row1:col4, Granda_2024_table_3:row2:col4, Granda_2024_table_3:row3:col4, Granda_2024_table_3:row4:col4, Granda_2024_table_3:row5:col4, Granda_2024_table_3:row6:col4, Granda_2024_table_3:row7:col4, Granda_2024_table_3:row8:col4, Granda_2024_table_3:row9:col4, Granda_2024_table_3:row10:col4, Granda_2024_table_3:row11:col4, Granda_2024_table_3:row12:col4, Granda_2024_table_3:row13:col4, Granda_2024_table_3:row14:col4, Granda_2024_table_3:row15:col4, Granda_2024_table_3:row16:col4, Granda_2024_table_3:row17:col4, Granda_2024_table_3:row18:col4, Granda_2024_table_3:row19:col4, Granda_2024_table_3:row20:col4, Granda_2024_table_3:row21:col4, Granda_2024_table_3:row22:col4, Granda_2024_table_3:row23:col4, Granda_2024_table_3:row24:col4, Granda_2024_table_3:row25:col4, Granda_2024_table_3:row26:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column '1' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '2' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '3' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '5' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '6' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '13' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '14' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '15' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '16' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '18' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '22' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '23' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '24' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '25' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '30' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '31' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '33' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '34' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '35' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '36' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '38' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '41' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '42' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '45' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '46' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '49' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '51' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q26 ('Predicted TFV CLr', value '244') — already have one for this compound
- dropped duplicate Q26 ('P/O ratio of TFV CLr', value '1.02') — already have one for this compound
- dropped duplicate Q26 ('Observed OC CLr', value '257') — already have one for this compound
- dropped duplicate Q26 ('Predicted OC CLr', value '263') — already have one for this compound
- dropped duplicate Q26 ('P/O ratio of OC CLr', value '1.02') — already have one for this compound
- dropped duplicate Q26 ('Iohexol CLr (mL/min)', value '128') — already have one for this compound
- dropped duplicate Q26 ('Isovalerylglycine CLr (mL/min)', value '1145') — already have one for this compound
- dropped duplicate Q26 ('KA CLr (mL/min)', value '313') — already have one for this compound
- implicit units: 'Observed TFV CLr' → mL/min (from the paper text: "The paper consistently reports renal clearance (CLr) values in mL/min. For example, the Results section states 'mean obs")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Kynurenic acid
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table cts13678-tbl-0004: units_need_context
- transposed table cts13678-tbl-0004: logical view retains original source coordinates
- transposed table Granda_2024_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (108 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['oseltamivir', 'oseltamivir carboxylate', 'metabolic conversion']] | mismatch |
| `gpt-oss-120b` | `parameters[iohexol clr]` |  | 128 | only_one_extracted |
| `gpt-oss-120b` | `parameters[isovalerylglycine clr]` |  | 1145 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka clr]` |  | 313 | only_one_extracted |
| `gpt-oss-120b` | `parameters[observed oc clr]` |  | 257 | only_one_extracted |
| `gpt-oss-120b` | `parameters[optimized unbound intrinsic secretion clearance]` | 320 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[p/o ratio of oc clr]` |  | 1.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[p/o ratio of tfv clr]` |  | 1.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[predicted oc by ka linear regression model]` |  | 233.7 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Kynurenic acid | tenofovir, oseltamivir carboxylate | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Kynurenic acid | tenofovir | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Granda_2024_table_3:row0:col4', 'Granda_2024_table_3:row1:col4', 'Granda_2024_table_3:row2:col4', 'Granda_2024_table_3:row3:col4', 'Granda_2024_table_3:row4:col4', 'Granda_2024_table_3:row5:col4', 'Granda_2024_table_3:row6:col4', 'Granda_2024_table_3:row7:col4', 'Granda_2024_table_3:row8:col4', 'Granda_2024_table_3:row9:col4', 'Granda_2024_table_3:row10:col4', 'Granda_2024_table_3:row11:col4', 'Granda_2024_table_3:row12:col4', 'Granda_2024_table_3:row13:col4', 'Granda_2024_table_3:row14:col4', 'Granda_2024_table_3:row15:col4', 'Granda_2024_table_3:row16:col4', 'Granda_2024_table_3:row17:col4', 'Granda_2024_table_3:row18:col4', 'Granda_2024_table_3:row19:col4', 'Granda_2024_table_3:row20:col4', 'Granda_2024_table_3:row21:col4', 'Granda_2024_table_3:row22:col4', 'Granda_2024_table_3:row23:col4', 'Granda_2024_table_3:row24:col4', 'Granda_2024_table_3:row25:col4', 'Granda_2024_table_3:row26:col4'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['cts13678-tbl-0004:row1:col1', 'cts13678-tbl-0004:row2:col1', 'cts13678-tbl-0004:row3:col1', 'cts13678-tbl-0004:row4:col1', 'cts13678-tbl-0004:row5:col1', 'cts13678-tbl-0004:row6:col1', 'cts13678-tbl-0004:row7:col1', 'cts13678-tbl-0004:row8:col1', 'cts13678-tbl-0004:row9:col1', 'cts13678-tbl-0004:row10:col1', 'cts13678-tbl-0004:row11:col1', 'cts13678-tbl-0004:row12:col1', 'cts13678-tbl-0004:row13:col1', 'cts13678-tbl-0004:row14:col1', 'cts13678-tbl-0004:row15:col1', 'cts13678-tbl-0004:row16:col1', 'cts13678-tbl-0004:row17:col1', 'cts13678-tbl-0004:row18:col1', 'cts13678-tbl-0004:row19:col1', 'cts13678-tbl-0004:row20:col1', 'cts13678-tbl-0004:row21:col1', 'cts13678-tbl-0004:row22:col1', 'cts13678-tbl-0004:row23:col1', 'cts13678-tbl-0004:row24:col1', 'cts13678-tbl-0004:row25:col1', 'cts13678-tbl-0004:row26:col1', 'cts13678-tbl-0004:row27:col1'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 320 | ['Granda_2024_table_3:row0:col4', 'Granda_2024_table_3:row1:col4', 'Granda_2024_table_3:row2:col4', 'Granda_2024_table_3:row3:col4', 'Granda_2024_table_3:row4:col4', 'Granda_2024_table_3:row5:col4', 'Granda_2024_table_3:row6:col4', 'Granda_2024_table_3:row7:col4', 'Granda_2024_table_3:row8:col4', 'Granda_2024_table_3:row9:col4', 'Granda_2024_table_3:row10:col4', 'Granda_2024_table_3:row11:col4', 'Granda_2024_table_3:row12:col4', 'Granda_2024_table_3:row13:col4', 'Granda_2024_table_3:row14:col4', 'Granda_2024_table_3:row15:col4', 'Granda_2024_table_3:row16:col4', 'Granda_2024_table_3:row17:col4', 'Granda_2024_table_3:row18:col4', 'Granda_2024_table_3:row19:col4', 'Granda_2024_table_3:row20:col4', 'Granda_2024_table_3:row21:col4', 'Granda_2024_table_3:row22:col4', 'Granda_2024_table_3:row23:col4', 'Granda_2024_table_3:row24:col4', 'Granda_2024_table_3:row25:col4', 'Granda_2024_table_3:row26:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q24 | pass | clearance within physiological range | 320 L/h | ['Granda_2024_table_3:row0:col4', 'Granda_2024_table_3:row1:col4', 'Granda_2024_table_3:row2:col4', 'Granda_2024_table_3:row3:col4', 'Granda_2024_table_3:row4:col4', 'Granda_2024_table_3:row5:col4', 'Granda_2024_table_3:row6:col4', 'Granda_2024_table_3:row7:col4', 'Granda_2024_table_3:row8:col4', 'Granda_2024_table_3:row9:col4', 'Granda_2024_table_3:row10:col4', 'Granda_2024_table_3:row11:col4', 'Granda_2024_table_3:row12:col4', 'Granda_2024_table_3:row13:col4', 'Granda_2024_table_3:row14:col4', 'Granda_2024_table_3:row15:col4', 'Granda_2024_table_3:row16:col4', 'Granda_2024_table_3:row17:col4', 'Granda_2024_table_3:row18:col4', 'Granda_2024_table_3:row19:col4', 'Granda_2024_table_3:row20:col4', 'Granda_2024_table_3:row21:col4', 'Granda_2024_table_3:row22:col4', 'Granda_2024_table_3:row23:col4', 'Granda_2024_table_3:row24:col4', 'Granda_2024_table_3:row25:col4', 'Granda_2024_table_3:row26:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkynurenic_acid%5D%20KynurenicAcid_Granda2024_reference&amp;body=Drug%3A%20kynurenic_acid%0ARecord%3A%20KynurenicAcid_Granda2024_reference%0APaper%3A%20Granda_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_kynurenic_acid%2FKynurenicAcid_Granda2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 09:34 UTC</sub>
