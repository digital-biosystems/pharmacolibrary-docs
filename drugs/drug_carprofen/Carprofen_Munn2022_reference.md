<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;carprofen&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/&quot;},{&quot;label&quot;:&quot;Munn_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Carprofen_Bonjak2021_reference&quot;,&quot;label&quot;:&quot;Bo\u0161njak_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/Carprofen_Bonjak2021_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Carprofen_Corum2022_reference&quot;,&quot;label&quot;:&quot;Corum_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/Carprofen_Corum2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Carprofen_Corum2025_reference&quot;,&quot;label&quot;:&quot;Corum_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/Carprofen_Corum2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Carprofen_McKellar1991_reference&quot;,&quot;label&quot;:&quot;McKellar_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/Carprofen_McKellar1991_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Carprofen_Stock2016_reference&quot;,&quot;label&quot;:&quot;Stock_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/Carprofen_Stock2016_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Carprofen_Uney2023_reference&quot;,&quot;label&quot;:&quot;Uney_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_carprofen/Carprofen_Uney2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# carprofen — `Carprofen_Munn2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="carprofen" model-id="Carprofen_Munn2022_reference" status="needs_review" stale="false" population="merino wethers" measured-compound="carprofen" parameterization="mechanistic" topology="2C"></div>

## Citation
Munn R, Whittem T, Woodward AP. The Surface Area to Volume Ratio Changes the Pharmacokinetic and Pharmacodynamic Parameters in the Subcutaneous Tissue Cage Model: As Illustrated by Carprofen in Sheep. Frontiers in veterinary science 9:905797 (2022).
  ·  DOI: [10.3389/fvets.2022.905797](https://doi.org/10.3389/fvets.2022.905797)

## Population and dosing

**Population:** merino wethers · condition healthy · age group adult · n = 7.

**Dosing:** 280 mg, iv, single.

> **Species: sheep.** This record comes from an animal study (sheep), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 4 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_carprofen k12_carprofen k21_carprofen k31_carprofen k13_carprofen v_carprofen theta_k12_category_carprofen theta_k21_category_carprofen theta_k31_category_carprofen theta_k13_category_carprofen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Central volume | V1 | 0.0924 | L/kg |
| k12 | k12 | 0.121 | h−1 |
| k21 | k21 | 0.200 | h−1 |
| k31 | k31 | 0.522 | h−1 |
| k13 | k13 | 0.482 | h−1 |
| Volume | V | 0.188 | L/kg |
| theta_k12_category | theta_k12_category | 0 | h−1 |
| theta_k21_category | theta_k21_category | 0 | h−1 |
| theta_k31_category | theta_k31_category | 0 | h−1 |
| theta_k13_category | theta_k13_category | -0.024 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_carprofen/Carprofen_Munn2022_reference/Carprofen_Munn2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.895). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[theta_k13_category].value`: this record has -0.024, the second reading 0; it also differs on 1 more field. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Central volume | `Q63` · V1 | 0.0924 | L/kg | 0.006468 | m3 | l/kg | exact (1) | T3:row2:col2 |
| k12 | `Q301` · k12 | 0.121 | h−1 | 3.361e-05 | 1/s | 1/h | exact (1) | T3:row3:col2 |
| k21 | `Q302` · k21 | 0.200 | h−1 | 5.556e-05 | 1/s | 1/h | exact (1) | T3:row6:col2 |
| k31 | `Q304` · k31 | 0.522 | h−1 | 0.000145 | 1/s | 1/h | exact (1) | T3:row10:col2, T3:row25:col2 |
| k13 | `Q303` · k13 | 0.482 | h−1 | 0.0001339 | 1/s | 1/h | exact (1) | T3:row16:col2, T3:row26:col2 |
| Volume | `Q61` · V | 0.188 | L/kg | 0.01316 | m3 | l/kg | exact (1) | T3:row23:col2 |
| theta_k12_category | `Q900` · theta_k12_category | 0 | h−1 |  |  |  |  | T3:row4:col2 |
| theta_k21_category | `Q900` · theta_k21_category | 0 | h−1 |  |  |  |  | T3:row7:col2 |
| theta_k31_category | `Q900` · theta_k31_category | 0 | h−1 |  |  |  |  | T3:row11:col2 |
| theta_k13_category | `Q900` · theta_k13_category | -0.024 | h−1 |  |  |  |  | T3:row18:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Central volume'; source reconciliation required
- table representations disagree for 'k12'; source reconciliation required
- table representations disagree for 'Covariate for k12 for Carrageenan not in sheep'; source reconciliation required
- table representations disagree for 'Covariate for k12 for Carrageenan in sheep'; source reconciliation required
- table representations disagree for 'k21'; source reconciliation required
- table representations disagree for 'Covariate for k21 for Carrageenan not in sheep'; source reconciliation required
- table representations disagree for 'Covariate for k21 for Carrageenan in sheep'; source reconciliation required
- table representations disagree for 'Clearance'; source reconciliation required
- table representations disagree for 'k31'; source reconciliation required
- table representations disagree for 'Covariate for k31 for Cage Side (Left)'; source reconciliation required
- table representations disagree for 'Covariate for k31 for Cage Side (Right)'; source reconciliation required
- table representations disagree for 'Covariate for k31 per cm Cage size'; source reconciliation required
- table representations disagree for 'Covariate for k31 for Carrageenan not in cage'; source reconciliation required
- table representations disagree for 'Covariate for k31 for Carrageenan in cage'; source reconciliation required
- table representations disagree for 'k13'; source reconciliation required
- table representations disagree for 'Covariate for k13 for Cage Side (Left)'; source reconciliation required
- table representations disagree for 'Covariate k13 for Cage Side (Right)'; source reconciliation required
- table representations disagree for 'Covariate for k13 per cm Cage size'; source reconciliation required
- table representations disagree for 'Covariate for k13 for Carrageenan not in cage'; source reconciliation required
- table representations disagree for 'Covariate for k13 for Carrageenan in cage'; source reconciliation required
- table representations disagree for 'Volume'; source reconciliation required
- table representations disagree for 'b1 (Plasma)'; source reconciliation required
- table representations disagree for 'b2 (Tissue Cage)'; source reconciliation required
- unit_dimension_mismatch: 'Clearance' → Q22 (unit '[length] ** 3 * [mass] / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'Clearance' left out of the parameters: its unit 'L/h.kg' cannot be Q22 (CL) — see dimension_conflicts
- dropped unlinked row (NIL): 'Covariate for k13 for Cage Side (Left)' — extend the ontology if this is a real PK parameter (source ['T3:row17:col2'])
- dropped unlinked row (NIL): 'b1 (Plasma)' — extend the ontology if this is a real PK parameter (source ['T3:row28:col2'])
- dropped unlinked row (NIL): 'b2 (Tissue Cage)' — extend the ontology if this is a real PK parameter (source ['T3:row29:col2'])
- dropped duplicate covariate effect 'category'/'' on Q301 — ambiguous identity (two shifts cannot share one category)
- dropped duplicate covariate effect 'category'/'' on Q302 — ambiguous identity (two shifts cannot share one category)
- dropped duplicate covariate effect 'category'/'' on Q304 — ambiguous identity (two shifts cannot share one category)
- dropped duplicate covariate effect 'category'/'' on Q303 — ambiguous identity (two shifts cannot share one category)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=carprofen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table T3: unbound_uncertainty
- table T3: missing_unit_binding
- table T3: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.895 (17/19 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[theta_k13_category].value` | -0.024 | 0 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q314_category]` |  | 0.336 | only_one_extracted |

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
| C0c_disposition_complete | fail |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['T3:row3:col2'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['T3:row6:col2'] |
| C5_dimension_Q303 | pass | 1 / [time] |  | ['T3:row16:col2', 'T3:row26:col2'] |
| C5_dimension_Q304 | pass | 1 / [time] |  | ['T3:row10:col2', 'T3:row25:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['T3:row23:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['T3:row2:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 13.2 L | ['T3:row23:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 6.47 L | ['T3:row2:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcarprofen%5D%20Carprofen_Munn2022_reference&amp;body=Drug%3A%20carprofen%0ARecord%3A%20Carprofen_Munn2022_reference%0APaper%3A%20Munn_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_carprofen%2FCarprofen_Munn2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 17:52 UTC</sub>
