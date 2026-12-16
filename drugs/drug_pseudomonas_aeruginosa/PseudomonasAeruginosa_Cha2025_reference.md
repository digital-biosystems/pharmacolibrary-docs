<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pseudomonas aeruginosa&quot;,&quot;href&quot;:&quot;drugs/drug_pseudomonas_aeruginosa/&quot;},{&quot;label&quot;:&quot;Cha_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PseudomonasAeruginosa_Cojutti2025_reference&quot;,&quot;label&quot;:&quot;Cojutti_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pseudomonas_aeruginosa/PseudomonasAeruginosa_Cojutti2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Pseudomonas aeruginosa — `PseudomonasAeruginosa_Cha2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Pseudomonas aeruginosa" model-id="PseudomonasAeruginosa_Cha2025_reference" status="rejected" stale="false" population="mice" measured-compound="Pseudomonas aeruginosa" parameterization="mechanistic" topology="1C"></div>

## Citation
Cha JS, Kim K, You HJ, Kim D, Park HH, Heo S et al. Model-informed development of bacteriophage therapy: bridging &lt;i&gt;in vitro&lt;/i&gt; and &lt;i&gt;in vivo&lt;/i&gt; efficacy against multidrug-resistant &lt;i&gt;Pseudomonas aeruginosa&lt;/i&gt;. mSystems 10(12):e0138425 (2025).
  ·  DOI: [10.1128/msystems.01384-25](https://doi.org/10.1128/msystems.01384-25)

## Population and dosing

**Population:** mice · condition pneumonia.

**Dosing:** 1e+07, 1e+09, 1e+10 PFU, iv, single.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_pseudomonas_aeruginosa t1_2ka_pseudomonas_aeruginosa"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| log10(C) | equation variable | 7.81 | C | 0.186 |
| log10(kinf,M) | t1/2ka | -9.46 | log10mL/CFU/h | 0.296 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_pseudomonas_aeruginosa/PseudomonasAeruginosa_Cha2025_reference/PseudomonasAeruginosa_Cha2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Pseudomonas aeruginosa, the second reading MP-A, PP-A, PP-B; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|
| log10(C) | `Q900` · equation variable | 7.81 | C | c | 0.186 | llm (0.6) | T1:row6:col4 |
| log10(kinf,M) | `Q95` · t1/2ka | -9.46 | log10mL/CFU/h | (ml·l·og10)/(h·cfu) | 0.296 | llm (0.6) | T1:row11:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'estimate (rse(%)a)' classified 'rse' by the LLM but kept as the estimate: the header names the point value
- conflicting source units for 'log10(C)': [{'unit': 'log10CFU', 'source': 'T1:row6:col3', 'scope': 'unit_column'}, {'unit': 'C', 'source': 'T1:row6:col0', 'scope': 'label'}]
- dropped unlinked row (NIL): 'B0' — extend the ontology if this is a real PK parameter (source ['T1:row2:col4'])
- dropped unlinked row (NIL): 'kgrowth' — extend the ontology if this is a real PK parameter (source ['T1:row3:col4'])
- dropped unlinked row (NIL): 'kdeath' — extend the ontology if this is a real PK parameter (source ['T1:row4:col4'])
- dropped unlinked row (NIL): 'kDP' — extend the ontology if this is a real PK parameter (source ['T1:row5:col4'])
- dropped unlinked row (NIL): 'log10(kinf,W)' — extend the ontology if this is a real PK parameter (source ['T1:row8:col4'])
- unit_dimension_unknown: 'log10mL/CFU/h' (t1/2ka )
- dropped unlinked row (NIL): 'b' — extend the ontology if this is a real PK parameter (source ['T1:row14:col4'])
- dropped unlinked row (NIL): 'ϕWWW' — extend the ontology if this is a real PK parameter (source ['T1:row18:col4'])
- dropped unlinked row (NIL): 'ϕWWM' — extend the ontology if this is a real PK parameter (source ['T1:row19:col4'])
- dropped unlinked row (NIL): 'ϕWMW' — extend the ontology if this is a real PK parameter (source ['T1:row20:col4'])
- dropped unlinked row (NIL): 'ϕWMM' — extend the ontology if this is a real PK parameter (source ['T1:row21:col4'])
- dropped unlinked row (NIL): 'ϕMWW' — extend the ontology if this is a real PK parameter (source ['T1:row22:col4'])
- dropped unlinked row (NIL): 'ϕMWM' — extend the ontology if this is a real PK parameter (source ['T1:row23:col4'])
- dropped unlinked row (NIL): 'ϕMMW' — extend the ontology if this is a real PK parameter (source ['T1:row24:col4'])
- dropped unlinked row (NIL): 'ϕMMM' — extend the ontology if this is a real PK parameter (source ['T1:row25:col4'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Pseudomonas aeruginosa
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'pseudomonas_aeruginosa' — its concentrations stay mass-only
- molar mass: none found for 'Pseudomonas aeruginosa' — its concentrations stay mass-only

**Extraction notes:**
- table T1: conflicting_units
- table T1: missing_label
- table Cha_2025_table_2: no_numeric_grid
- table Cha_2025_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (0 record(s))
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[kdeath]` |  | 0.0207 | only_one_extracted |
| `gpt-oss-120b` | `parameters[log10]` | 7.81 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[φmmw]` |  | -17.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[φwwm]` |  | -4.9 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Pseudomonas aeruginosa | MP-A, PP-A, PP-B | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Pseudomonas aeruginosa | phage titers | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_unit_missing_Q95 | fail | [time] | log10mL/CFU/h | ['T1:row11:col4'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpseudomonas_aeruginosa%5D%20PseudomonasAeruginosa_Cha2025_reference&amp;body=Drug%3A%20pseudomonas_aeruginosa%0ARecord%3A%20PseudomonasAeruginosa_Cha2025_reference%0APaper%3A%20Cha_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pseudomonas_aeruginosa%2FPseudomonasAeruginosa_Cha2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 17:25 UTC</sub>
