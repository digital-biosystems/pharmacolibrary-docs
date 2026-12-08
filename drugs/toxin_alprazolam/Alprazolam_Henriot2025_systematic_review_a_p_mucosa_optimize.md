<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Alprazolam&quot;,&quot;href&quot;:&quot;drugs/toxin_alprazolam/&quot;},{&quot;label&quot;:&quot;Henriot_2025 \u00b7 systematic_review_a_p_mucosa_optimized_ba_sim&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Alprazolam_Yamamoto2019_reference&quot;,&quot;label&quot;:&quot;Yamamoto_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_alprazolam/Alprazolam_Yamamoto2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Alprazolam — `Alprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="Alprazolam" model-id="Alprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize" status="rejected" stale="false" population="healthy adult volunteers" measured-compound="Alprazolam" parameterization="mechanistic" topology="1C"></div>

## Citation
Henriot J, Dallmann A, Dupuis F, Perrier J, Frechen S. PBPK modeling: What is the role of CYP3A4 expression in the gastrointestinal tract to accurately predict first-pass metabolism?. CPT: pharmacometrics & systems pharmacology 14(1):130–141 (2025).
  ·  DOI: [10.1002/psp4.13249](https://doi.org/10.1002/psp4.13249)

## Population and dosing

**Population:** healthy adult volunteers · condition healthy · age group adult.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_alprazolam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Felodipine | equation variable | 0.123 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_alprazolam/Alprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize/Alprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss:120b (partly confirmed, agreement 0.667). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of alprazolam: this record has none, the second reading 0.964; it also differs on 1 more field. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | link | source |
|---|---|---|---|---|---|---|
| Felodipine | `Q900` · equation variable | 0.123 |  | 0.123 | llm (0.6) | Henriot_2025_table_2:row4:col1, Henriot_2025_table_2:row4:col2, Henriot_2025_table_2:row4:col3, Henriot_2025_table_2:row4:col4, Henriot_2025_table_2:row4:col5, Henriot_2025_table_2:row4:col6, Henriot_2025_table_2:row4:col7, Henriot_2025_table_2:row4:col8, Henriot_2025_table_2:row4:col9, Henriot_2025_table_2:row4:col10, Henriot_2025_table_2:row4:col11, Henriot_2025_table_2:row4:col12, Henriot_2025_table_2:row4:col13 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Alfentanil' — extend the ontology if this is a real PK parameter (source ['Henriot_2025_table_2:row2:col1', 'Henriot_2025_table_2:row2:col2', 'Henriot_2025_table_2:row2:col3', 'Henriot_2025_table_2:row2:col4', 'Henriot_2025_table_2:row2:col5', 'Henriot_2025_table_2:row2:col6', 'Henriot_2025_table_2:row2:col7', 'Henriot_2025_table_2:row2:col8', 'Henriot_2025_table_2:row2:col9', 'Henriot_2025_table_2:row2:col10', 'Henriot_2025_table_2:row2:col11', 'Henriot_2025_table_2:row2:col12', 'Henriot_2025_table_2:row2:col13'])
- dropped unlinked row (NIL): 'Alprazolam' — extend the ontology if this is a real PK parameter (source ['Henriot_2025_table_2:row3:col1', 'Henriot_2025_table_2:row3:col2', 'Henriot_2025_table_2:row3:col3', 'Henriot_2025_table_2:row3:col4', 'Henriot_2025_table_2:row3:col5', 'Henriot_2025_table_2:row3:col6', 'Henriot_2025_table_2:row3:col7', 'Henriot_2025_table_2:row3:col8', 'Henriot_2025_table_2:row3:col9', 'Henriot_2025_table_2:row3:col10', 'Henriot_2025_table_2:row3:col11', 'Henriot_2025_table_2:row3:col12', 'Henriot_2025_table_2:row3:col13'])
- dropped unlinked row (NIL): 'Midazolam' — extend the ontology if this is a real PK parameter (source ['Henriot_2025_table_2:row5:col1', 'Henriot_2025_table_2:row5:col2', 'Henriot_2025_table_2:row5:col3', 'Henriot_2025_table_2:row5:col4', 'Henriot_2025_table_2:row5:col5', 'Henriot_2025_table_2:row5:col6', 'Henriot_2025_table_2:row5:col7', 'Henriot_2025_table_2:row5:col8', 'Henriot_2025_table_2:row5:col9', 'Henriot_2025_table_2:row5:col10', 'Henriot_2025_table_2:row5:col11', 'Henriot_2025_table_2:row5:col12', 'Henriot_2025_table_2:row5:col13'])
- dropped unlinked row (NIL): 'Sildenafil' — extend the ontology if this is a real PK parameter (source ['Henriot_2025_table_2:row6:col1', 'Henriot_2025_table_2:row6:col2', 'Henriot_2025_table_2:row6:col3', 'Henriot_2025_table_2:row6:col4', 'Henriot_2025_table_2:row6:col5', 'Henriot_2025_table_2:row6:col6', 'Henriot_2025_table_2:row6:col7', 'Henriot_2025_table_2:row6:col8', 'Henriot_2025_table_2:row6:col9', 'Henriot_2025_table_2:row6:col10', 'Henriot_2025_table_2:row6:col11', 'Henriot_2025_table_2:row6:col12', 'Henriot_2025_table_2:row6:col13'])
- dropped unlinked row (NIL): 'Triazolam' — extend the ontology if this is a real PK parameter (source ['Henriot_2025_table_2:row7:col1', 'Henriot_2025_table_2:row7:col2', 'Henriot_2025_table_2:row7:col3', 'Henriot_2025_table_2:row7:col4', 'Henriot_2025_table_2:row7:col5', 'Henriot_2025_table_2:row7:col6', 'Henriot_2025_table_2:row7:col7', 'Henriot_2025_table_2:row7:col8', 'Henriot_2025_table_2:row7:col9', 'Henriot_2025_table_2:row7:col10', 'Henriot_2025_table_2:row7:col11', 'Henriot_2025_table_2:row7:col12', 'Henriot_2025_table_2:row7:col13'])
- dropped unlinked row (NIL): 'Verapamil' — extend the ontology if this is a real PK parameter (source ['Henriot_2025_table_2:row8:col1', 'Henriot_2025_table_2:row8:col2', 'Henriot_2025_table_2:row8:col3', 'Henriot_2025_table_2:row8:col4', 'Henriot_2025_table_2:row8:col5', 'Henriot_2025_table_2:row8:col6', 'Henriot_2025_table_2:row8:col7', 'Henriot_2025_table_2:row8:col8', 'Henriot_2025_table_2:row8:col9', 'Henriot_2025_table_2:row8:col10', 'Henriot_2025_table_2:row8:col11', 'Henriot_2025_table_2:row8:col12', 'Henriot_2025_table_2:row8:col13'])
- table mostly unlinked (6/7 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Alprazolam
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- LLM selected parameter table(s) 2
- table Henriot_2025_table_2: units_need_context
- toxin: the located table(s) gave no kinetic value — 1 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | partly confirmed | 0.667 (4/6 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[alprazolam]` |  | 0.964 | only_one_extracted |
| `gpt-oss:120b` | `parameters[felodipine]` | 0.123 |  | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balprazolam%5D%20Alprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize&amp;body=Drug%3A%20alprazolam%0ARecord%3A%20Alprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize%0APaper%3A%20Henriot_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_alprazolam%2FAlprazolam_Henriot2025_systematic_review_a_p_mucosa_optimize%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 18:15 UTC</sub>
