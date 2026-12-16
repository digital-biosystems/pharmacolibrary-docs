<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A06A&quot;,&quot;href&quot;:&quot;atc/A06A.md&quot;},{&quot;label&quot;:&quot;magnesium sulfate&quot;,&quot;href&quot;:&quot;drugs/drug_magnesium_sulfate/&quot;},{&quot;label&quot;:&quot;Du_2019_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MagnesiumSulfate_da2020_reference&quot;,&quot;label&quot;:&quot;da_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_magnesium_sulfate/MagnesiumSulfate_da2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MagnesiumSulfate_Chuan2001_reference&quot;,&quot;label&quot;:&quot;Chuan_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_magnesium_sulfate/MagnesiumSulfate_Chuan2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# magnesium sulfate — `MagnesiumSulfate_Du2019v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="magnesium sulfate" model-id="MagnesiumSulfate_Du2019v2_reference" status="rejected" stale="false" population="women with preeclampsia" measured-compound="magnesium" parameterization="mechanistic" topology="1C"></div>

## Citation
Du L, Wenning LA, Carvalho B, Duley L, Brookfield KF, Witjes H et al. Alternative Magnesium Sulfate Dosing Regimens for Women With Preeclampsia: A Population Pharmacokinetic Exposure-Response Modeling and Simulation Study. Journal of clinical pharmacology 59(11):1519–1526 (2019).
  ·  DOI: [10.1002/jcph.1448](https://doi.org/10.1002/jcph.1448)

## Population and dosing

**Population:** women with preeclampsia · condition preeclampsia · age group adult.

**Dosed compound ≠ measured compound:** dosed magnesium sulfate, measured magnesium.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (primary re-run, agreement 0.4). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has magnesium sulfate, the second reading unknown; it also differs on 2 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Intravenous Regimens' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row0:col1'])
- dropped unlinked row (NIL): 'Placebo (IV/IM combined)' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row1:col1', 'Du_2019_2_table_1:row1:col3', 'Du_2019_2_table_1:row1:col4', 'Du_2019_2_table_1:row1:col5'])
- dropped unlinked row (NIL): '4 g in 20 min, 1 g/h × 24 h Standard regimen (Zuspan)' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row2:col1', 'Du_2019_2_table_1:row2:col2', 'Du_2019_2_table_1:row2:col3', 'Du_2019_2_table_1:row2:col4', 'Du_2019_2_table_1:row2:col5'])
- dropped unlinked row (NIL): '4 g in 20 min, 2 g/h × 24 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row3:col1', 'Du_2019_2_table_1:row3:col2', 'Du_2019_2_table_1:row3:col3', 'Du_2019_2_table_1:row3:col4', 'Du_2019_2_table_1:row3:col5'])
- dropped unlinked row (NIL): '6 g in 20 min, 2 g/h × 24 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row4:col1', 'Du_2019_2_table_1:row4:col2', 'Du_2019_2_table_1:row4:col3', 'Du_2019_2_table_1:row4:col4', 'Du_2019_2_table_1:row4:col5'])
- dropped unlinked row (NIL): '12 g in 120 min 3 g/h × 12 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row5:col1', 'Du_2019_2_table_1:row5:col2', 'Du_2019_2_table_1:row5:col3', 'Du_2019_2_table_1:row5:col4', 'Du_2019_2_table_1:row5:col5'])
- dropped unlinked row (NIL): '12 g in 120 min 2 g/h × 8 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row6:col1', 'Du_2019_2_table_1:row6:col2', 'Du_2019_2_table_1:row6:col3', 'Du_2019_2_table_1:row6:col4', 'Du_2019_2_table_1:row6:col5'])
- dropped unlinked row (NIL): '8 g in 60 min, 2 g/h × 10 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row7:col1', 'Du_2019_2_table_1:row7:col2', 'Du_2019_2_table_1:row7:col3', 'Du_2019_2_table_1:row7:col4', 'Du_2019_2_table_1:row7:col5'])
- dropped unlinked row (NIL): '4 g in 20 min, 1 g/h × 12 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row8:col1', 'Du_2019_2_table_1:row8:col2', 'Du_2019_2_table_1:row8:col3', 'Du_2019_2_table_1:row8:col4', 'Du_2019_2_table_1:row8:col5'])
- dropped unlinked row (NIL): '4 g in 20 min, 1 g/h × 8 h' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row9:col1', 'Du_2019_2_table_1:row9:col2', 'Du_2019_2_table_1:row9:col3', 'Du_2019_2_table_1:row9:col4', 'Du_2019_2_table_1:row9:col5'])
- dropped unlinked row (NIL): '6 g in 20 min' — extend the ontology if this is a real PK parameter (source ['Du_2019_2_table_1:row10:col1', 'Du_2019_2_table_1:row10:col2', 'Du_2019_2_table_1:row10:col3', 'Du_2019_2_table_1:row10:col4', 'Du_2019_2_table_1:row10:col5'])
- table mostly unlinked (11/11 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=magnesium
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record measures 'magnesium', not magnesium_sulfate — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 1
- unparsed cell Du_2019_2_table_1:row0:col5 = 'Age &gt; 22 Years'

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | primary re-run | 0.4 (2/5 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[4 g in 20 min, 1 g/h × 24 h standard regimen]` |  | 0.37 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | magnesium sulfate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | magnesium | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | pass |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmagnesium_sulfate%5D%20MagnesiumSulfate_Du2019v2_reference&amp;body=Drug%3A%20magnesium_sulfate%0ARecord%3A%20MagnesiumSulfate_Du2019v2_reference%0APaper%3A%20Du_2019_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_magnesium_sulfate%2FMagnesiumSulfate_Du2019v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 19:49 UTC</sub>
