<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01M&quot;,&quot;href&quot;:&quot;atc/J01M.md&quot;},{&quot;label&quot;:&quot;nemonoxacin&quot;,&quot;href&quot;:&quot;drugs/drug_nemonoxacin/&quot;},{&quot;label&quot;:&quot;Chen_2023 \u00b7 estimate_based_on_original_dataset&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nemonoxacin_Chen2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# nemonoxacin — `Nemonoxacin_Chen2023_estimate_based_on_original_dataset`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CL, V2, Q, V3, kabs and tlag have no unit.

<div class="pk-model-meta" hidden drug="nemonoxacin" model-id="Nemonoxacin_Chen2023_estimate_based_on_original_dataset" status="needs_review" stale="false" population="Chinese patients with community-acquired pneumonia and healthy subjects" measured-compound="nemonoxacin" parameterization="mechanistic" topology="1C"></div>

## Citation
Chen Y, Wu X, Tsai C, Chang L, Yu J, Cao G et al. Integrative population pharmacokinetic/pharmacodynamic analysis of nemonoxacin capsule in Chinese patients with community-acquired pneumonia. Frontiers in pharmacology 14:912962 (2023).
  ·  DOI: [10.3389/fphar.2023.912962](https://doi.org/10.3389/fphar.2023.912962)

## Population and dosing

**Population:** Chinese patients with community-acquired pneumonia and healthy subjects · condition community-acquired pneumonia · age group adult.

**Dosing:** 500, 750 mg, other, multiple, every 24 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_nemonoxacin v2_nemonoxacin q_nemonoxacin v3_nemonoxacin kabs_nemonoxacin tlag_nemonoxacin"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL | CL | 10.3 |  |  |
| V2 | V2 | 103 |  |  |
| Q | Q | 2.0 |  | 0.0013 (None% RSE) |
| V3 | V3 | 28 |  |  |
| KA | kabs | 2.2 |  |  |
| TLAG | tlag | 0.19 | shrinkage% |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_estimate_based_on_original_dataset/Nemonoxacin_Chen2023_estimate_based_on_original_dataset_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.294). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CL, V2, Q, V3, kabs and tlag have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (tlag), so that value has no SI equivalent. Extracted — nemonoxacin: CL 10.3, V2 103, Q 2, V3 28, kabs 2.2, tlag 0.19 shrinkage%.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl].value`: this record has 10.3, the second reading 1; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 10.3 |  |  | exact (1) | T2:row2:col3 |  |
| V2 | `Q64` · V2 | 103 |  |  | exact (1) | T2:row3:col3 |  |
| Q | `Q30` · Q | 2.0 |  |  | exact (1) | T2:row4:col3 | 0.0013 (None% RSE) |
| V3 | `Q77` · V3 | 28 |  |  | exact (1) | T2:row5:col3 |  |
| KA | `Q49` · kabs | 2.2 |  |  | exact (1) | T2:row6:col3 |  |
| TLAG | `Q83` · tlag | 0.19 | shrinkage% | s·h·inkage% | exact (1) | T2:row7:col3 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'shrinkage%' (tlag)
- unit_dimension_mismatch: 'CLcr (CL)' → Q22 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q22 ('CLcr (CL)', value '0.026') — already have one for this compound
- unit_dimension_unknown: 'TLAG' (tlag)
- dropped duplicate Q83 ('Food (TLAG)', value '1.6') — already have one for this compound
- dropped unlinked row (NIL): 'SEX (V2)' — extend the ontology if this is a real PK parameter (source ['T2:row10:col3'])
- dropped unlinked row (NIL): 'Food (Ka)' — extend the ontology if this is a real PK parameter (source ['T2:row11:col3'])
- dropped unlinked row (NIL): 'DisStat (V3)' — extend the ontology if this is a real PK parameter (source ['T2:row12:col3'])
- dropped unlinked row (NIL): 'Food(F)' — extend the ontology if this is a real PK parameter (source ['T2:row13:col3'])
- implicit units: LLM call failed (RateLimitError) — units left missing
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL); Q64 (V2); Q30 (Q)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=nemonoxacin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'estimate based on original dataset' subgroup of Chen_2023 (paper reports 2 populations: bias (%), estimate based on original dataset)

**Extraction notes:**
- unparsed cell T2:row8:col1 = '1000/60'
- unparsed cell T2:row10:col2 = 'Power exponent of sex on V2'
- unparsed cell T2:row12:col2 = 'Power exponent of disease status on V3'
- unparsed cell T2:row15:col2 = 'Inter-individual variability of V2'
- unparsed cell T2:row16:col2 = 'Inter-individual variability of V3'
- unparsed cell T2:row18:col3 = '0.017 (45 or 20) b'

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.294 (5/17 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].rse_percent` |  | 0 | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 10.3 | 1 | mismatch |
| `gpt-oss-120b` | `parameters[clcr]` |  | 3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka].rse_percent` |  | 6 | mismatch |
| `gpt-oss-120b` | `parameters[ka].value` | 2.2 | 11 | mismatch |
| `gpt-oss-120b` | `parameters[q].rse_percent` |  | 1 | mismatch |
| `gpt-oss-120b` | `parameters[tlag].rse_percent` |  | -2 | mismatch |
| `gpt-oss-120b` | `parameters[tlag].value` | 0.19 | 8 | mismatch |
| `gpt-oss-120b` | `parameters[v2].rse_percent` |  | 0 | mismatch |
| `gpt-oss-120b` | `parameters[v2].value` | 103 | 1 | mismatch |
| `gpt-oss-120b` | `parameters[v3].rse_percent` |  | 0 | mismatch |
| `gpt-oss-120b` | `parameters[v3].value` | 28 | 1 | mismatch |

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
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] |  | ['T2:row2:col3'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['T2:row4:col3'] |
| C5_unit_missing_Q49 | fail | 1 / [time] |  | ['T2:row6:col3'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 |  | ['T2:row3:col3'] |
| C5_unit_missing_Q77 | fail | [length] ** 3 |  | ['T2:row5:col3'] |
| C5_unit_missing_Q83 | fail | [time] | shrinkage% | ['T2:row7:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 10.3 | ['T2:row2:col3'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnemonoxacin%5D%20Nemonoxacin_Chen2023_estimate_based_on_original_dataset&amp;body=Drug%3A%20nemonoxacin%0ARecord%3A%20Nemonoxacin_Chen2023_estimate_based_on_original_dataset%0APaper%3A%20Chen_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nemonoxacin%2FNemonoxacin_Chen2023_estimate_based_on_original_dataset%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:37 UTC</sub>
