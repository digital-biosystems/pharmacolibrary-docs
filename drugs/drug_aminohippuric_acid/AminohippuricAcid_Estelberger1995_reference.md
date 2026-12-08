<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V04C&quot;,&quot;href&quot;:&quot;atc/V04C.md&quot;},{&quot;label&quot;:&quot;aminohippuric acid&quot;,&quot;href&quot;:&quot;drugs/drug_aminohippuric_acid/&quot;},{&quot;label&quot;:&quot;Estelberger_1995 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AminohippuricAcid_Kinowski1995_reference&quot;,&quot;label&quot;:&quot;Kinowski_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aminohippuric_acid/AminohippuricAcid_Kinowski1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# aminohippuric acid — `AminohippuricAcid_Estelberger1995_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="aminohippuric acid" model-id="AminohippuricAcid_Estelberger1995_reference" status="rejected" stale="false" population="renal patients and normal controls" measured-compound="aminohippuric acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Estelberger W, Zitta S, Lang T, Mayer F, Mauric A, Horn S et al. System identification of the low-dose kinetics of p-aminohippuric acid. European journal of clinical chemistry and clinical biochemistry : journal of the Forum of European Clinical Chemistry Societies 33(11):847–853 (1995).
  ·  DOI: [10.1515/cclm.1995.33.11.847](https://doi.org/10.1515/cclm.1995.33.11.847)

## Population and dosing

**Population:** renal patients and normal controls · condition renal impairment and healthy · age group adult · n = 17.

**Dosing:** 500 mg, iv, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_aminohippuric_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| WR* | equation variable | 54 | a |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_aminohippuric_acid/AminohippuricAcid_Estelberger1995_reference/AminohippuricAcid_Estelberger1995_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.222). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. A reported unit could not be converted (equation variable), so that value has no SI equivalent. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has aminohippuric acid, the second reading aminohippuric_acid; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| WR* | `Q900` · equation variable | 54 | a | a | llm (0.6) | Estelberger_1995_table_2:row1:col2, Estelberger_1995_table_2:row1:col3, Estelberger_1995_table_2:row1:col4, Estelberger_1995_table_2:row1:col6, Estelberger_1995_table_2:row1:col7, Estelberger_1995_table_2:row1:col8, Estelberger_1995_table_2:row1:col9, Estelberger_1995_table_2:row1:col10 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'age (a)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'height (cm)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'weight (kg)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'tc (h)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'scpah (ml/min)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'scpah2 (ml/min)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'MH*' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row0:col2', 'Estelberger_1995_table_2:row0:col3', 'Estelberger_1995_table_2:row0:col4', 'Estelberger_1995_table_2:row0:col6', 'Estelberger_1995_table_2:row0:col7', 'Estelberger_1995_table_2:row0:col8', 'Estelberger_1995_table_2:row0:col9', 'Estelberger_1995_table_2:row0:col10'])
- dropped unlinked row (NIL): 'PA*' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row2:col2', 'Estelberger_1995_table_2:row2:col3', 'Estelberger_1995_table_2:row2:col4', 'Estelberger_1995_table_2:row2:col6', 'Estelberger_1995_table_2:row2:col7', 'Estelberger_1995_table_2:row2:col8', 'Estelberger_1995_table_2:row2:col9', 'Estelberger_1995_table_2:row2:col10'])
- dropped duplicate Q900 ('LA*', value '65') — already have one for this compound
- dropped unlinked row (NIL): 'PK*' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row4:col2', 'Estelberger_1995_table_2:row4:col3', 'Estelberger_1995_table_2:row4:col4', 'Estelberger_1995_table_2:row4:col6', 'Estelberger_1995_table_2:row4:col7', 'Estelberger_1995_table_2:row4:col8', 'Estelberger_1995_table_2:row4:col9', 'Estelberger_1995_table_2:row4:col10'])
- dropped unlinked row (NIL): 'KK*' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row5:col2', 'Estelberger_1995_table_2:row5:col3', 'Estelberger_1995_table_2:row5:col4', 'Estelberger_1995_table_2:row5:col6', 'Estelberger_1995_table_2:row5:col7', 'Estelberger_1995_table_2:row5:col8', 'Estelberger_1995_table_2:row5:col9', 'Estelberger_1995_table_2:row5:col10'])
- dropped unlinked row (NIL): 'ZE**' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row6:col2', 'Estelberger_1995_table_2:row6:col3', 'Estelberger_1995_table_2:row6:col4', 'Estelberger_1995_table_2:row6:col6', 'Estelberger_1995_table_2:row6:col7', 'Estelberger_1995_table_2:row6:col8', 'Estelberger_1995_table_2:row6:col9', 'Estelberger_1995_table_2:row6:col10'])
- dropped unlinked row (NIL): 'TA**' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row7:col2', 'Estelberger_1995_table_2:row7:col3', 'Estelberger_1995_table_2:row7:col4', 'Estelberger_1995_table_2:row7:col6', 'Estelberger_1995_table_2:row7:col7', 'Estelberger_1995_table_2:row7:col8', 'Estelberger_1995_table_2:row7:col9', 'Estelberger_1995_table_2:row7:col10'])
- dropped unlinked row (NIL): 'SK**' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row8:col2', 'Estelberger_1995_table_2:row8:col3', 'Estelberger_1995_table_2:row8:col4', 'Estelberger_1995_table_2:row8:col6', 'Estelberger_1995_table_2:row8:col7', 'Estelberger_1995_table_2:row8:col8', 'Estelberger_1995_table_2:row8:col9', 'Estelberger_1995_table_2:row8:col10'])
- dropped unlinked row (NIL): 'RJ**' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row9:col2', 'Estelberger_1995_table_2:row9:col3', 'Estelberger_1995_table_2:row9:col4', 'Estelberger_1995_table_2:row9:col6', 'Estelberger_1995_table_2:row9:col7', 'Estelberger_1995_table_2:row9:col8', 'Estelberger_1995_table_2:row9:col9', 'Estelberger_1995_table_2:row9:col10'])
- dropped unlinked row (NIL): 'FA**' — extend the ontology if this is a real PK parameter (source ['Estelberger_1995_table_2:row10:col2', 'Estelberger_1995_table_2:row10:col3', 'Estelberger_1995_table_2:row10:col4', 'Estelberger_1995_table_2:row10:col6', 'Estelberger_1995_table_2:row10:col7', 'Estelberger_1995_table_2:row10:col8', 'Estelberger_1995_table_2:row10:col9', 'Estelberger_1995_table_2:row10:col10'])
- table mostly unlinked (9/11 table-cell rows NIL) — likely the wrong table was located, not 2 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=aminohippuric acid
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.222 (2/9 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[la*].parameter_id` | Q38 | Q83 | mismatch |
| `gpt-oss-120b` | `parameters[la*].value` | 215.6 | 65 | mismatch |
| `gpt-oss-120b` | `parameters[mh*]` |  | 64 | only_one_extracted |
| `gpt-oss-120b` | `parameters[pa*]` | 295.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[pk*]` | 70.9 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | aminohippuric acid | aminohippuric_acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | aminohippuric acid | aminohippuric_acid | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baminohippuric_acid%5D%20AminohippuricAcid_Estelberger1995_reference&amp;body=Drug%3A%20aminohippuric_acid%0ARecord%3A%20AminohippuricAcid_Estelberger1995_reference%0APaper%3A%20Estelberger_1995%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aminohippuric_acid%2FAminohippuricAcid_Estelberger1995_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 10:18 UTC</sub>
