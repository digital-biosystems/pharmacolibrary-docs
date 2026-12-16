<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Synthetic toxins&quot;,&quot;href&quot;:&quot;toxins/SYN.md&quot;},{&quot;label&quot;:&quot;Terfenadine&quot;,&quot;href&quot;:&quot;drugs/toxin_terfenadine/&quot;},{&quot;label&quot;:&quot;Wi\u015bniowska_2016 \u00b7 paroxetine_25&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Terfenadine_Simons1987_reference&quot;,&quot;label&quot;:&quot;Simons_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_terfenadine/Terfenadine_Simons1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Terfenadine_Simons1990_reference&quot;,&quot;label&quot;:&quot;Simons_1990_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_terfenadine/Terfenadine_Simons1990_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Terfenadine — `Terfenadine_Winiowska2016_paroxetine_25`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Terfenadine record lacks kinetic parameters, and exposure values conflict with second-reader extractions for Cmax and AUClast.

<div class="pk-model-meta" hidden drug="Terfenadine" model-id="Terfenadine_Winiowska2016_paroxetine_25" status="rejected" stale="false" population="virtual trials mimicking clinical studies" measured-compound="Terfenadine" parameterization="mechanistic" topology="1C"></div>

## Citation
Wiśniowska B, Polak S. The Role of Interaction Model in Simulation of Drug Interactions and QT Prolongation. Current pharmacology reports 2(6):339–344 (2016).
  ·  DOI: [10.1007/s40495-016-0075-9](https://doi.org/10.1007/s40495-016-0075-9)

## Population and dosing

**Population:** virtual trials mimicking clinical studies · condition drug-drug interaction simulation · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_terfenadine auclast_terfenadine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax [ng/ml] | Cmax | 3.68 | ng/ml |
| AUCa [ng x h/ml] | AUClast | 30.8 | ng*h/ml |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_terfenadine/Terfenadine_Winiowska2016_paroxetine_25/Terfenadine_Winiowska2016_paroxetine_25_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Terfenadine record lacks kinetic parameters, and exposure values conflict with second-reader extractions for Cmax and AUClast.**

The record contains only maximum concentration (Cmax 3.68 ng/ml) and area under the curve (AUClast 30.8 ng*h/ml), with no clearance or half-life. The second reader disagreed on both values, citing 1.4 ng/ml for Cmax and 14.2 ng*h/ml for AUClast. Additionally, the unit ng*h/ml could not be converted to SI, preventing standardization. Extracted — terfenadine: Cmax 3.68 ng/ml, AUClast 30.8 ng*h/ml.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[auca [ng x h/ml]].parameter_id`: this record has Q74, the second reading Q88; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax [ng/ml] | `Q32` · Cmax | 3.68 | ng/ml | 3.68e-06 | kg/m3 | ng/ml | llm_confirmed (0.6) | Wiśniowska_2016_table_1:row1:col2, Wiśniowska_2016_table_1:row1:col3, Wiśniowska_2016_table_1:row3:col3, Wiśniowska_2016_table_1:row5:col3, Wiśniowska_2016_table_1:row7:col3, Wiśniowska_2016_table_1:row9:col3, Wiśniowska_2016_table_1:row11:col2, Wiśniowska_2016_table_1:row11:col3, Wiśniowska_2016_table_1:row13:col3, Wiśniowska_2016_table_1:row14:col2, Wiśniowska_2016_table_1:row14:col3, Wiśniowska_2016_table_1:row15:col2, Wiśniowska_2016_table_1:row15:col3 |
| AUCa [ng x h/ml] | `Q74` · AUClast | 30.8 | ng*h/ml |  |  | ng*h/ml | llm (0.6) | Wiśniowska_2016_table_1:row1:col4, Wiśniowska_2016_table_1:row1:col5, Wiśniowska_2016_table_1:row14:col4, Wiśniowska_2016_table_1:row14:col5, Wiśniowska_2016_table_1:row15:col4, Wiśniowska_2016_table_1:row15:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- implicit units: 'AUCa [ng x h/ml]' → ng*h/ml (from the paper text: "Table 1 header explicitly states 'AUCa [ng x h/ml]' and footnotes mention 'ng/ml' for concentration limits.")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Terfenadine
- population split: 'paroxetine [25]' subgroup of Wiśniowska_2016 (paper reports 2 populations: fluoxetine [1], paroxetine [25])
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Wiśniowska_2016_table_1: unparsed_numeric_cell
- transposed table Wiśniowska_2016_table_1: logical view retains original source coordinates

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (4/7 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auca [ng x h/ml]].parameter_id` | Q74 | Q88 | mismatch |
| `gpt-oss-120b` | `parameters[auca [ng x h/ml]].value` | 30.8 | 14.2 | mismatch |
| `gpt-oss-120b` | `parameters[cmax [ng/ml]].value` | 3.68 | 1.4 | mismatch |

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
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Wiśniowska_2016_table_1:row1:col2', 'Wiśniowska_2016_table_1:row1:col3', 'Wiśniowska_2016_table_1:row3:col3', 'Wiśniowska_2016_table_1:row5:col3', 'Wiśniowska_2016_table_1:row7:col3', 'Wiśniowska_2016_table_1:row9:col3', 'Wiśniowska_2016_table_1:row11:col2', 'Wiśniowska_2016_table_1:row11:col3', 'Wiśniowska_2016_table_1:row13:col3', 'Wiśniowska_2016_table_1:row14:col2', 'Wiśniowska_2016_table_1:row14:col3', 'Wiśniowska_2016_table_1:row15:col2', 'Wiśniowska_2016_table_1:row15:col3'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  | ['Wiśniowska_2016_table_1:row1:col4', 'Wiśniowska_2016_table_1:row1:col5', 'Wiśniowska_2016_table_1:row14:col4', 'Wiśniowska_2016_table_1:row14:col5', 'Wiśniowska_2016_table_1:row15:col4', 'Wiśniowska_2016_table_1:row15:col5'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bterfenadine%5D%20Terfenadine_Winiowska2016_paroxetine_25&amp;body=Drug%3A%20terfenadine%0ARecord%3A%20Terfenadine_Winiowska2016_paroxetine_25%0APaper%3A%20Wi%C5%9Bniowska_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_terfenadine%2FTerfenadine_Winiowska2016_paroxetine_25%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 21:37 UTC</sub>
