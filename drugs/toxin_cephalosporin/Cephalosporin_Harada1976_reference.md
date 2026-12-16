<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Cephalosporin&quot;,&quot;href&quot;:&quot;drugs/toxin_cephalosporin/&quot;},{&quot;label&quot;:&quot;Harada_1976 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cephalosporin_Cojutti2023_reference&quot;,&quot;label&quot;:&quot;Cojutti_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cephalosporin/Cephalosporin_Cojutti2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cephalosporin — `Cephalosporin_Harada1976_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q86 unit μg/ml ([mass] / [length] ** 3) vs [mass] * [time] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Cephalosporin" model-id="Cephalosporin_Harada1976_reference" status="rejected" stale="false" population="test animals administered intramuscularly or intravenously" measured-compound="Ceftezole (antibiotic activity measured by microbioassay)" parameterization="mechanistic" topology="1C"></div>

## Citation
Harada Y, Matsubara S, Kakimoto M, Noto T, Nehashi T. Ceftezole, a new cephalosporin C derivative II. Distribution and excretion in parenteral administration. The Journal of antibiotics 29(10):1071–1082 (1976).
  ·  DOI: [10.7164/antibiotics.29.1071](https://doi.org/10.7164/antibiotics.29.1071)

## Population and dosing

**Population:** test animals administered intramuscularly or intravenously · condition healthy.

**Dosed compound ≠ measured compound:** dosed Ceftezole (ceftezole sodium, a cephalosporin C derivative), measured Ceftezole (antibiotic activity measured by microbioassay).

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.70).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ct_ceftezole c0_ceftezole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Intramuscular | Ct | 1.1 | μg/ml |
| Intravenous | C0 | 1.4 | μg/ml |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_cephalosporin/Cephalosporin_Harada1976_reference/Cephalosporin_Harada1976_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q86 unit μg/ml ([mass] / [length] ** 3) vs [mass] * [time] / [length] ** 3.**

A reported unit could not be converted (C0), so that value has no SI equivalent. None of the extracted parameters is cephalosporin's own; they describe Ceftezole. Extracted — Ceftezole: Ct 1.1 μg/ml, C0 1.4 μg/ml.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has Ceftezole (ceftezole sodium, a cephalosporin C derivative), the second reading Ceftezole; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Intramuscular | `Q75` · Ct | 1.1 | μg/ml | 0.0011 | kg/m3 | µg/ml | llm (0.6) | Harada_1976_table_1:row0:col3, Harada_1976_table_1:row0:col5, Harada_1976_table_1:row0:col6, Harada_1976_table_1:row0:col7, Harada_1976_table_1:row0:col8, Harada_1976_table_1:row0:col9, Harada_1976_table_1:row0:col10, Harada_1976_table_1:row1:col3, Harada_1976_table_1:row1:col5, Harada_1976_table_1:row1:col6, Harada_1976_table_1:row1:col7, Harada_1976_table_1:row1:col8, Harada_1976_table_1:row1:col9, Harada_1976_table_1:row1:col10, Harada_1976_table_1:row2:col3, Harada_1976_table_1:row2:col5, Harada_1976_table_1:row2:col6, Harada_1976_table_1:row2:col7, Harada_1976_table_1:row2:col8, Harada_1976_table_1:row2:col9, Harada_1976_table_1:row2:col10, Harada_1976_table_1:row3:col3, Harada_1976_table_1:row3:col5, Harada_1976_table_1:row3:col6, Harada_1976_table_1:row3:col7, Harada_1976_table_1:row3:col8, Harada_1976_table_1:row3:col9, Harada_1976_table_1:row3:col10, Harada_1976_table_1:row4:col3, Harada_1976_table_1:row4:col5, Harada_1976_table_1:row4:col6, Harada_1976_table_1:row4:col7, Harada_1976_table_1:row4:col8, Harada_1976_table_1:row4:col10, Harada_1976_table_1:row4:col11, Harada_1976_table_1:row5:col3, Harada_1976_table_1:row5:col5, Harada_1976_table_1:row5:col6, Harada_1976_table_1:row5:col7, Harada_1976_table_1:row5:col8, Harada_1976_table_1:row5:col10, Harada_1976_table_1:row5:col11, Harada_1976_table_1:row6:col3, Harada_1976_table_1:row6:col5, Harada_1976_table_1:row6:col6, Harada_1976_table_1:row6:col7, Harada_1976_table_1:row6:col8, Harada_1976_table_1:row6:col10, Harada_1976_table_1:row6:col11, Harada_1976_table_1:row7:col3, Harada_1976_table_1:row7:col5, Harada_1976_table_1:row7:col6, Harada_1976_table_1:row7:col7, Harada_1976_table_1:row7:col8, Harada_1976_table_1:row7:col10, Harada_1976_table_1:row8:col3, Harada_1976_table_1:row8:col5, Harada_1976_table_1:row8:col6, Harada_1976_table_1:row8:col7, Harada_1976_table_1:row8:col8, Harada_1976_table_1:row8:col10, Harada_1976_table_1:row8:col11, Harada_1976_table_1:row9:col3, Harada_1976_table_1:row9:col5, Harada_1976_table_1:row9:col6, Harada_1976_table_1:row9:col7, Harada_1976_table_1:row9:col8, Harada_1976_table_1:row9:col10, Harada_1976_table_1:row9:col11, Harada_1976_table_1:row10:col3, Harada_1976_table_1:row10:col5, Harada_1976_table_1:row10:col6, Harada_1976_table_1:row10:col7, Harada_1976_table_1:row10:col8, Harada_1976_table_1:row10:col10, Harada_1976_table_1:row10:col11, Harada_1976_table_1:row11:col3, Harada_1976_table_1:row11:col5, Harada_1976_table_1:row11:col6, Harada_1976_table_1:row11:col7, Harada_1976_table_1:row11:col8, Harada_1976_table_1:row11:col10 |
| Intravenous | `Q86` · C0 | 1.4 | μg/ml |  |  | µg/ml | llm (0.6) | Harada_1976_table_1:row12:col3, Harada_1976_table_1:row12:col5, Harada_1976_table_1:row12:col6, Harada_1976_table_1:row12:col8, Harada_1976_table_1:row12:col9, Harada_1976_table_1:row13:col3, Harada_1976_table_1:row13:col5, Harada_1976_table_1:row13:col6, Harada_1976_table_1:row13:col8, Harada_1976_table_1:row13:col9, Harada_1976_table_1:row14:col3, Harada_1976_table_1:row14:col5, Harada_1976_table_1:row14:col6, Harada_1976_table_1:row14:col8, Harada_1976_table_1:row14:col9, Harada_1976_table_1:row15:col3, Harada_1976_table_1:row15:col5, Harada_1976_table_1:row15:col6, Harada_1976_table_1:row15:col8, Harada_1976_table_1:row16:col3, Harada_1976_table_1:row16:col5, Harada_1976_table_1:row16:col6, Harada_1976_table_1:row16:col7, Harada_1976_table_1:row16:col8, Harada_1976_table_1:row16:col10, Harada_1976_table_1:row17:col3, Harada_1976_table_1:row17:col5, Harada_1976_table_1:row17:col6, Harada_1976_table_1:row17:col7, Harada_1976_table_1:row17:col8, Harada_1976_table_1:row17:col10, Harada_1976_table_1:row18:col3, Harada_1976_table_1:row18:col5, Harada_1976_table_1:row18:col6, Harada_1976_table_1:row18:col7, Harada_1976_table_1:row18:col8, Harada_1976_table_1:row18:col10, Harada_1976_table_1:row19:col3, Harada_1976_table_1:row19:col5, Harada_1976_table_1:row19:col6, Harada_1976_table_1:row19:col7, Harada_1976_table_1:row19:col8 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'no. of test animals' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Intravenous' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Ceftezole (antibiotic activity measured by microbioassay)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'Ceftezole (antibiotic activity measured by microbioassay)' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Ceftezole (antibiotic activity measured by microbioassay)', not cephalosporin — the review values are the parent's

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- toxin: the located table(s) gave no kinetic value — 4 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.333 (2/6 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[intramuscular]` | 1.1 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[intravenous]` | 1.4 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | Ceftezole (ceftezole sodium, a cephalosporin C derivative) | Ceftezole | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | Ceftezole (antibiotic activity measured by microbioassay) | Ceftezole | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q75 | pass | [mass] / [length] ** 3 |  | ['Harada_1976_table_1:row0:col3', 'Harada_1976_table_1:row0:col5', 'Harada_1976_table_1:row0:col6', 'Harada_1976_table_1:row0:col7', 'Harada_1976_table_1:row0:col8', 'Harada_1976_table_1:row0:col9', 'Harada_1976_table_1:row0:col10', 'Harada_1976_table_1:row1:col3', 'Harada_1976_table_1:row1:col5', 'Harada_1976_table_1:row1:col6', 'Harada_1976_table_1:row1:col7', 'Harada_1976_table_1:row1:col8', 'Harada_1976_table_1:row1:col9', 'Harada_1976_table_1:row1:col10', 'Harada_1976_table_1:row2:col3', 'Harada_1976_table_1:row2:col5', 'Harada_1976_table_1:row2:col6', 'Harada_1976_table_1:row2:col7', 'Harada_1976_table_1:row2:col8', 'Harada_1976_table_1:row2:col9', 'Harada_1976_table_1:row2:col10', 'Harada_1976_table_1:row3:col3', 'Harada_1976_table_1:row3:col5', 'Harada_1976_table_1:row3:col6', 'Harada_1976_table_1:row3:col7', 'Harada_1976_table_1:row3:col8', 'Harada_1976_table_1:row3:col9', 'Harada_1976_table_1:row3:col10', 'Harada_1976_table_1:row4:col3', 'Harada_1976_table_1:row4:col5', 'Harada_1976_table_1:row4:col6', 'Harada_1976_table_1:row4:col7', 'Harada_1976_table_1:row4:col8', 'Harada_1976_table_1:row4:col10', 'Harada_1976_table_1:row4:col11', 'Harada_1976_table_1:row5:col3', 'Harada_1976_table_1:row5:col5', 'Harada_1976_table_1:row5:col6', 'Harada_1976_table_1:row5:col7', 'Harada_1976_table_1:row5:col8', 'Harada_1976_table_1:row5:col10', 'Harada_1976_table_1:row5:col11', 'Harada_1976_table_1:row6:col3', 'Harada_1976_table_1:row6:col5', 'Harada_1976_table_1:row6:col6', 'Harada_1976_table_1:row6:col7', 'Harada_1976_table_1:row6:col8', 'Harada_1976_table_1:row6:col10', 'Harada_1976_table_1:row6:col11', 'Harada_1976_table_1:row7:col3', 'Harada_1976_table_1:row7:col5', 'Harada_1976_table_1:row7:col6', 'Harada_1976_table_1:row7:col7', 'Harada_1976_table_1:row7:col8', 'Harada_1976_table_1:row7:col10', 'Harada_1976_table_1:row8:col3', 'Harada_1976_table_1:row8:col5', 'Harada_1976_table_1:row8:col6', 'Harada_1976_table_1:row8:col7', 'Harada_1976_table_1:row8:col8', 'Harada_1976_table_1:row8:col10', 'Harada_1976_table_1:row8:col11', 'Harada_1976_table_1:row9:col3', 'Harada_1976_table_1:row9:col5', 'Harada_1976_table_1:row9:col6', 'Harada_1976_table_1:row9:col7', 'Harada_1976_table_1:row9:col8', 'Harada_1976_table_1:row9:col10', 'Harada_1976_table_1:row9:col11', 'Harada_1976_table_1:row10:col3', 'Harada_1976_table_1:row10:col5', 'Harada_1976_table_1:row10:col6', 'Harada_1976_table_1:row10:col7', 'Harada_1976_table_1:row10:col8', 'Harada_1976_table_1:row10:col10', 'Harada_1976_table_1:row10:col11', 'Harada_1976_table_1:row11:col3', 'Harada_1976_table_1:row11:col5', 'Harada_1976_table_1:row11:col6', 'Harada_1976_table_1:row11:col7', 'Harada_1976_table_1:row11:col8', 'Harada_1976_table_1:row11:col10'] |
| C5_dimension_Q86 | fail | [mass] * [time] / [length] ** 3 | μg/ml ([mass] / [length] ** 3) | ['Harada_1976_table_1:row12:col3', 'Harada_1976_table_1:row12:col5', 'Harada_1976_table_1:row12:col6', 'Harada_1976_table_1:row12:col8', 'Harada_1976_table_1:row12:col9', 'Harada_1976_table_1:row13:col3', 'Harada_1976_table_1:row13:col5', 'Harada_1976_table_1:row13:col6', 'Harada_1976_table_1:row13:col8', 'Harada_1976_table_1:row13:col9', 'Harada_1976_table_1:row14:col3', 'Harada_1976_table_1:row14:col5', 'Harada_1976_table_1:row14:col6', 'Harada_1976_table_1:row14:col8', 'Harada_1976_table_1:row14:col9', 'Harada_1976_table_1:row15:col3', 'Harada_1976_table_1:row15:col5', 'Harada_1976_table_1:row15:col6', 'Harada_1976_table_1:row15:col8', 'Harada_1976_table_1:row16:col3', 'Harada_1976_table_1:row16:col5', 'Harada_1976_table_1:row16:col6', 'Harada_1976_table_1:row16:col7', 'Harada_1976_table_1:row16:col8', 'Harada_1976_table_1:row16:col10', 'Harada_1976_table_1:row17:col3', 'Harada_1976_table_1:row17:col5', 'Harada_1976_table_1:row17:col6', 'Harada_1976_table_1:row17:col7', 'Harada_1976_table_1:row17:col8', 'Harada_1976_table_1:row17:col10', 'Harada_1976_table_1:row18:col3', 'Harada_1976_table_1:row18:col5', 'Harada_1976_table_1:row18:col6', 'Harada_1976_table_1:row18:col7', 'Harada_1976_table_1:row18:col8', 'Harada_1976_table_1:row18:col10', 'Harada_1976_table_1:row19:col3', 'Harada_1976_table_1:row19:col5', 'Harada_1976_table_1:row19:col6', 'Harada_1976_table_1:row19:col7', 'Harada_1976_table_1:row19:col8'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcephalosporin%5D%20Cephalosporin_Harada1976_reference&amp;body=Drug%3A%20cephalosporin%0ARecord%3A%20Cephalosporin_Harada1976_reference%0APaper%3A%20Harada_1976%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cephalosporin%2FCephalosporin_Harada1976_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 03:11 UTC</sub>
