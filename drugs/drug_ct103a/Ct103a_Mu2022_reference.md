<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;CT103A&quot;,&quot;href&quot;:&quot;drugs/drug_ct103a/&quot;},{&quot;label&quot;:&quot;Mu_2022 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# CT103A — `Ct103a_Mu2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="CT103A" model-id="Ct103a_Mu2022_reference" status="needs_review" stale="false" population="patients with relapsed/refractory multiple myeloma" measured-compound="CT103A" parameterization="mechanistic" topology="1C"></div>

## Citation
Mu W, Long X, Cai H, Chen C, Hu G, Lou Y et al. A Model Perspective Explanation of the Long-Term Sustainability of a Fully Human BCMA-Targeting CAR (CT103A) T-Cell Immunotherapy. Frontiers in pharmacology 13:803693 (2022).
  ·  DOI: [10.3389/fphar.2022.803693](https://doi.org/10.3389/fphar.2022.803693)

## Population and dosing

**Population:** patients with relapsed/refractory multiple myeloma · condition multiple myeloma · age group adult · n = 18.

**Dosing:** 1, 6 × 10^6 CAR T-cells/kg, iv, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="1_ct103a kel_ct103a cmax_ct103a tmax_ct103a"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| Alpha | λ1 | 73.49 | 1/day | 5.49 |
| Beta | kel | 107.3 | 1/day | 79.09 |
| Cmax | Cmax | 59.49 | — | 1.585 |
| Tmax | tmax | 29.01 | days | 1.59 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ct103a/Ct103a_Mu2022_reference/Ct103a_Mu2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.923). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of foldx: this record has none, the second reading 215.6. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| Alpha | `Q67` · λ1 | 73.49 | 1/day | 0.0008506 | 1/s | 1/h | 5.49 | exact (1) | Mu_2022_table_p5_1:row2:col3, Mu_2022_table_p5_1:row9:col3 |
| Beta | `Q47` · kel | 107.3 | 1/day | 0.001242 | 1/s | 1/h | 79.09 | exact (1) | Mu_2022_table_p5_1:row3:col3, Mu_2022_table_p5_1:row10:col3 |
| Cmax | `Q32` · Cmax | 59.49 | — |  |  | - | 1.585 | exact (1) | Mu_2022_table_p5_1:row4:col3, Mu_2022_table_p5_1:row11:col3 |
| Tmax | `Q56` · tmax | 29.01 | days | 2.506e+06 | s | h | 1.59 | exact (1) | Mu_2022_table_p5_1:row5:col3, Mu_2022_table_p5_1:row12:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'foldx'; source reconciliation required
- table representations disagree for 'fb'; source reconciliation required
- table representations disagree for 'Alpha'; source reconciliation required
- table representations disagree for 'Beta'; source reconciliation required
- table representations disagree for 'Cmax'; source reconciliation required
- table representations disagree for 'Tmax'; source reconciliation required
- table representations disagree for 'Extramedullary spreading'; source reconciliation required
- table representations disagree for 'Sigma proportional'; source reconciliation required
- table representations disagree for 'Sigma additive'; source reconciliation required
- dropped unlinked row (NIL): 'foldx' — extend the ontology if this is a real PK parameter (source ['Mu_2022_table_p5_1:row0:col3', 'Mu_2022_table_p5_1:row7:col3'])
- dropped unlinked row (NIL): 'fb' — extend the ontology if this is a real PK parameter (source ['Mu_2022_table_p5_1:row1:col3', 'Mu_2022_table_p5_1:row8:col3'])
- unit_dimension_unknown: '—' (λ1)
- unit_dimension_unknown: '—' (kel)
- unit_dimension_unknown: '—' (Cmax)
- unit_dimension_unknown: '—' (tmax)
- dropped unlinked row (NIL): 'Extramedullary spreading' — extend the ontology if this is a real PK parameter (source ['Mu_2022_table_p5_1:row6:col3'])
- implicit units: 'Alpha' → 1/day (from the paper text: "The text states: 'The initial doubling time (ln 2/ρ) and the half-lives for the initial (ln 2/α) and terminal (ln 2/β) d")
- implicit units: 'Beta' → 1/day (from the paper text: "The text states: 'The initial doubling time (ln 2/ρ) and the half-lives for the initial (ln 2/α) and terminal (ln 2/β) d")
- implicit units: 'Cmax' — the LLM proposed 'copies/μL', whose dimension does not fit Q32; left unset
- implicit units: 'Tmax' → days (from the paper text: "The text states: 'The initial doubling time (ln 2/ρ) and the half-lives for the initial (ln 2/α) and terminal (ln 2/β) d")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=CT103A
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'ct103a' — its concentrations stay mass-only

**Extraction notes:**
- table T2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.923 (12/13 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[foldx]` |  | 215.6 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Mu_2022_table_p5_1:row3:col3', 'Mu_2022_table_p5_1:row10:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['Mu_2022_table_p5_1:row5:col3', 'Mu_2022_table_p5_1:row12:col3'] |
| C5_dimension_Q67 | pass | 1 / [time] |  | ['Mu_2022_table_p5_1:row2:col3', 'Mu_2022_table_p5_1:row9:col3'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 | — | ['Mu_2022_table_p5_1:row4:col3', 'Mu_2022_table_p5_1:row11:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bct103a%5D%20Ct103a_Mu2022_reference&amp;body=Drug%3A%20ct103a%0ARecord%3A%20Ct103a_Mu2022_reference%0APaper%3A%20Mu_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ct103a%2FCt103a_Mu2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 13:07 UTC</sub>
