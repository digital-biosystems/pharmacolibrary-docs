<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(R)-Bicalutamide&quot;,&quot;href&quot;:&quot;drugs/drug_r_bicalutamide/&quot;},{&quot;label&quot;:&quot;Ozaksun_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# (R)-Bicalutamide — `RBicalutamide_Ozaksun2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="(R)-Bicalutamide" model-id="RBicalutamide_Ozaksun2025_reference" status="rejected" stale="false" population="healthy adults" measured-compound="bicalutamide" parameterization="apparent" topology="1C"></div>

## Citation
Ozaksun NT, Incecayir T. Developing In Vitro-In Vivo Correlation for Bicalutamide Immediate-Release Dosage Forms with the Biphasic In Vitro Dissolution Test. Pharmaceutics 17(9) (2025).
  ·  DOI: [10.3390/pharmaceutics17091126](https://doi.org/10.3390/pharmaceutics17091126)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult · n = 5.

**Dosing:** 50 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_bicalutamide kel_bicalutamide v_f_bicalutamide auc_bicalutamide cmax_bicalutamide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k_a (h−1) 1,# | kabs | 0.0485 | h−1 |
| k_d (h−1) 2,# | kel | 0.00910 | h−1 |
| V_d/FF* 3,# (mL) | V/F | 15.0 | mL |
| AUC ² (µg/mL.h) | AUC | 157 | µg/mL.h |
| Cmax ³ (ng/mL) | Cmax | 815 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_r_bicalutamide/RBicalutamide_Ozaksun2025_reference/RBicalutamide_Ozaksun2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.778). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc: this record has 157, the second reading none; it also differs on 1 more field. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k_a (h−1) 1,# | `Q49` · kabs | 0.0485 | h−1 | 1.347e-05 | 1/s | 1/h | llm_confirmed (0.6) | Ozaksun_2025_table_1:row0:col1, Ozaksun_2025_table_1:row1:col1, Ozaksun_2025_table_1:row2:col1, Ozaksun_2025_table_1:row3:col1, Ozaksun_2025_table_1:row4:col1 |
| k_d (h−1) 2,# | `Q47` · kel | 0.00910 | h−1 | 2.528e-06 | 1/s | 1/h | llm_corrected (0.6) | Ozaksun_2025_table_1:row0:col2, Ozaksun_2025_table_1:row1:col2, Ozaksun_2025_table_1:row2:col2, Ozaksun_2025_table_1:row3:col2, Ozaksun_2025_table_1:row4:col2 |
| V_d/FF* 3,# (mL) | `Q76` · V/F | 15.0 | mL | 1.5e-05 | m3 | ml | llm (0.6) | Ozaksun_2025_table_1:row6:col3 |
| AUC ² (µg/mL.h) | `Q88` · AUC | 157 | µg/mL.h | 565.2 | kg*s/m3 | µg/(h·ml) | exact (1) | Ozaksun_2025_table_2:row0:col1 |
| Cmax ³ (ng/mL) | `Q32` · Cmax | 815 | ng/mL | 0.000815 | kg/m3 | ng/ml | exact (1) | Ozaksun_2025_table_2:row1:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'mean ± sd 4' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- 'k_a (h−1) 1,#': column 'mean ± sd 4' names a statistic — its '0.245' is not the estimate (kept '0.0485')
- 'k_d (h−1) 2,#': column 'mean ± sd 4' names a statistic — its '0.00730' is not the estimate (kept '0.00910')
- 'k_a (h−1) 1,#': column 'cv% 5' names a statistic — its '95.1' is not the estimate (kept '0.0485')
- 'k_d (h−1) 2,#': column 'cv% 5' names a statistic — its '20.5' is not the estimate (kept '0.00910')
- column 'test mean ± sd ¹' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- column 'reference mean ± sd' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- 'Cmax ³ (ng/mL)': column 'reference mean ± sd' names a statistic — its '855' is not the estimate (kept '815')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=bicalutamide

**Extraction notes:**
- table Ozaksun_2025_table_1: ambiguous_numeric_format
- transposed table Ozaksun_2025_table_1: logical view retains original source coordinates
- table Ozaksun_2025_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (3 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.778 (7/9 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc]` | 157 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 815 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Ozaksun_2025_table_2:row1:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Ozaksun_2025_table_1:row0:col2', 'Ozaksun_2025_table_1:row1:col2', 'Ozaksun_2025_table_1:row2:col2', 'Ozaksun_2025_table_1:row3:col2', 'Ozaksun_2025_table_1:row4:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Ozaksun_2025_table_1:row0:col1', 'Ozaksun_2025_table_1:row1:col1', 'Ozaksun_2025_table_1:row2:col1', 'Ozaksun_2025_table_1:row3:col1', 'Ozaksun_2025_table_1:row4:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Ozaksun_2025_table_1:row6:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Ozaksun_2025_table_2:row0:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q76 | fail | volume within physiological range | 0.015 L | ['Ozaksun_2025_table_1:row6:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_bicalutamide%5D%20RBicalutamide_Ozaksun2025_reference&amp;body=Drug%3A%20r_bicalutamide%0ARecord%3A%20RBicalutamide_Ozaksun2025_reference%0APaper%3A%20Ozaksun_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_r_bicalutamide%2FRBicalutamide_Ozaksun2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-17 09:27 UTC</sub>
