<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Panax notoginseng root&quot;,&quot;href&quot;:&quot;drugs/drug_panax_notoginseng_root/&quot;},{&quot;label&quot;:&quot;Richardson_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Panax notoginseng root — `PanaxNotoginsengRoot_Richardson2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Panax notoginseng root" model-id="PanaxNotoginsengRoot_Richardson2025_reference" status="rejected" stale="false" population="adult cancer patients" measured-compound="panax notoginseng root" parameterization="mechanistic" topology="1C"></div>

## Citation
Richardson S, Irurzun Arana I, Nowojewski A, Zhou D, Leander J, Tang W et al. A machine learning approach to population pharmacokinetic modelling automation. Communications medicine 5(1):327 (2025).
  ·  DOI: [10.1038/s43856-025-01054-8](https://doi.org/10.1038/s43856-025-01054-8)

## Population and dosing

**Population:** adult cancer patients · condition cancer · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_panax_notoginseng_root theta_parameters_panax_notoginseng_root"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ribociclib (synthetic) | equation variable | 178 | synthetic |
| THETA parameters | THETA parameters | 10.0 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_panax_notoginseng_root/PanaxNotoginsengRoot_Richardson2025_reference/PanaxNotoginsengRoot_Richardson2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has panax notoginseng root, the second reading unknown; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| Ribociclib (synthetic) | `Q900` · equation variable | 178 | synthetic | s·ynthetic | llm (0.6) | Richardson_2025_table_5:row0:col3, Richardson_2025_table_5:row0:col6 |
| THETA parameters | `Q900` · THETA parameters | 10.0 |  |  |  |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Olaparib31' routed out of structural estimates ('Osimertinib30 − 1 compartment− 1st order oral absorption with 4 transient compartments− IIV on CL, Ka, and V2− Combined error model − 1 compartment− 1st order oral absorption− IIV on CL, Ka and V2− Combined error model')
- column 'threshold' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Ribociclib19 (synthetic)' — extend the ontology if this is a real PK parameter (source ['Tab4:row1:col1', 'Tab4:row1:col2'])
- dropped unlinked row (NIL): 'Camizestrant33' — extend the ontology if this is a real PK parameter (source ['Tab4:row2:col1', 'Tab4:row2:col2'])
- kept covariate coefficient THETA parameters=10 (covariate parameters) — not an ontology parameter
- dropped unlinked row (NIL): '30%' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row1:col1'])
- dropped unlinked row (NIL): '75%' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row2:col1'])
- dropped unlinked row (NIL): '40%' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row5:col1'])
- dropped unlinked row (NIL): '65%' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row6:col1'])
- dropped unlinked row (NIL): '0.001 (3 CV%)' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row9:col1'])
- dropped unlinked row (NIL): '0.01 (10 CV%)' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row10:col1'])
- dropped unlinked row (NIL): '1 (131 CV%)' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row11:col1'])
- dropped unlinked row (NIL): '1.65 (205 CV%)' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row12:col1'])
- dropped unlinked row (NIL): '2.3 (300 CV%)' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row13:col1'])
- dropped unlinked row (NIL): '3.5 (567 CV%)' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row15:col1'])
- dropped unlinked row (NIL): '100%' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row17:col1'])
- dropped unlinked row (NIL): 'Condition number' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row18:col2', 'Richardson_2025_table_3:row18:col3'])
- dropped unlinked row (NIL): '1000' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row19:col1'])
- dropped unlinked row (NIL): '10,000' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row20:col1'])
- dropped unlinked row (NIL): '1,000,000' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_3:row21:col1'])
- unit_dimension_unknown: 'synthetic' (equation variable)
- dropped unlinked row (NIL): 'Camizestrant' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_5:row1:col3', 'Richardson_2025_table_5:row1:col6', 'Richardson_2025_table_5:row1:col7'])
- dropped unlinked row (NIL): 'Osimertinib' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_5:row2:col3', 'Richardson_2025_table_5:row2:col6'])
- dropped unlinked row (NIL): 'Olaparib' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_5:row3:col3', 'Richardson_2025_table_5:row3:col6', 'Richardson_2025_table_5:row3:col7'])
- dropped unlinked row (NIL): 'Tezepelumab' — extend the ontology if this is a real PK parameter (source ['Richardson_2025_table_5:row4:col3', 'Richardson_2025_table_5:row4:col6', 'Richardson_2025_table_5:row4:col7'])
- table mostly unlinked (21/23 table-cell rows NIL) — likely the wrong table was located, not 2 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=panax notoginseng root
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'panax_notoginseng_root' — its concentrations stay mass-only
- molar mass: none found for 'panax notoginseng root' — its concentrations stay mass-only

**Extraction notes:**
- table Richardson_2025_table_2: no_numeric_grid
- table Richardson_2025_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (0 record(s))
- table Richardson_2025_table_3: ambiguous_numeric_format
- table Richardson_2025_table_3: ragged_grid
- table Richardson_2025_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (26 record(s))
- table Richardson_2025_table_5: ambiguous_numeric_format
- table Richardson_2025_table_5: units_need_context
- table Richardson_2025_table_5: unparsed_numeric_cell
- companion parameter table 5 transcribed (30 record(s))
- no LLM table selection; kept 4 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (2/6 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ribociclib]` | 178 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta parameters]` | 10.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | panax notoginseng root | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | panax notoginseng root | unknown | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpanax_notoginseng_root%5D%20PanaxNotoginsengRoot_Richardson2025_reference&amp;body=Drug%3A%20panax_notoginseng_root%0ARecord%3A%20PanaxNotoginsengRoot_Richardson2025_reference%0APaper%3A%20Richardson_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_panax_notoginseng_root%2FPanaxNotoginsengRoot_Richardson2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 12:29 UTC</sub>
