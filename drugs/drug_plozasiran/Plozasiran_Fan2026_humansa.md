<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;plozasiran&quot;,&quot;href&quot;:&quot;drugs/drug_plozasiran/&quot;},{&quot;label&quot;:&quot;Fan_2026 \u00b7 humansa&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# plozasiran — `Plozasiran_Fan2026_humansa`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="plozasiran" model-id="Plozasiran_Fan2026_humansa" status="rejected" stale="false" population="adults with transthyretin amyloid cardiomyopathy" measured-compound="plozasiran" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Fan X, Xiao Y, Cao K, Zhang R, Yan X. A computational model-powered platform to inform the development of GalNAc-conjugated siRNA therapeutics. Molecular therapy. Nucleic acids 37(2):102936 (2026).
  ·  DOI: [10.1016/j.omtn.2026.102936](https://doi.org/10.1016/j.omtn.2026.102936)

## Population and dosing

**Population:** adults with transthyretin amyloid cardiomyopathy · condition transthyretin amyloid cardiomyopathy · age group adult.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_plozasiran kel_plozasiran km_plozasiran koff_plozasiran fe_plozasiran kint_plozasiran t1_2_plozasiran"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| ka (1/h) | kabs | 0.23 | 1/h | 14.58 |
| KDEGD (1/h) | kel | 0.014 | 1/h | 35.72 |
| Km (×10-5 nM) | Km | 97.75 |  | 24.86 |
| koff (1/h) | koff | 0.023 | 1/h | 22.93 |
| fesc | fe | 0.037 | nM-1·h-1 | 22.9 |
| kint (1/h) | kint | 4.69 | 1/h | 15.56 |
| γ1 | t1/2γ | 0.074 | h | 27 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_plozasiran/Plozasiran_Fan2026_humansa/Plozasiran_Fan2026_humansa_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.739). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has plozasiran → transthyretin mrna (interconversion); transthyretin mrna → transthyretin protein (interconversion), the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| ka (1/h) | `Q49` · kabs | 0.23 | 1/h | 6.389e-05 | 1/s | 1/h | 14.58 | exact (1) | Fan_2026_table_p3_1:row1:col5 |
| KDEGD (1/h) | `Q47` · kel | 0.014 | 1/h | 3.889e-06 | 1/s | 1/h | 35.72 | llm (0.6) | Fan_2026_table_p3_1:row6:col5 |
| Km (×10-5 nM) | `Q1` · Km | 97.75 |  |  |  |  | 24.86 | exact (1) | Fan_2026_table_p3_1:row9:col5 |
| koff (1/h) | `Q330` · koff | 0.023 | 1/h | 6.389e-06 | 1/s | 1/h | 22.93 | exact (1) | Fan_2026_table_p3_1:row10:col5 |
| fesc | `Q44` · fe | 0.037 | nM-1·h-1 |  |  | (l·nM)/h | 22.9 | route_fold (0.9) | Fan_2026_table_p3_1:row12:col5 |
| kint (1/h) | `Q334` · kint | 4.69 | 1/h | 0.001303 | 1/s | 1/h | 15.56 | exact (1) | Fan_2026_table_p3_1:row13:col5 |
| γ1 | `Q89` · t1/2γ | 0.074 | h | 266.4 | s | h | 27 | llm (0.6) | Fan_2026_table_p3_1:row26:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Fe (1/h)' → Q44 (unit '1 / [time]' vs ontology 'dimensionless') — route to review
- 'Fe (1/h)' left out of the parameters: its unit '1/h' cannot be Q44 (fe) — see dimension_conflicts
- dropped unlinked row (NIL): 'PSliver (L/h)' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row3:col5'])
- dropped unlinked row (NIL): 'KPliver' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row4:col5'])
- dropped unlinked row (NIL): 'KPRem' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row5:col5'])
- dropped PD-category row 'RTOTo (nM)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fan_2026_table_p3_1:row7:col5'])
- unit_dimension_mismatch: 'Vm (nmol/h)' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- 'Vm (nmol/h)' left out of the parameters: its unit 'nmol/h' cannot be Q66 (Vmax) — see dimension_conflicts
- unit_dimension_unknown: 'nM-1·h-1' (fe)
- dropped unlinked row (NIL): 'Kass (×10-6 h-1)' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row18:col5'])
- dropped unlinked row (NIL): 'Kdis (×10-3 h-1)' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row19:col5'])
- dropped duplicate Q47 ('KDEGE (×10-6 h-1)', value '0.0076') — already have one for this compound
- dropped duplicate Q47 ('kdeg. m (1/h)', value '0.00016') — already have one for this compound
- dropped duplicate Q47 ('kdeg. p (1/h)', value '0.037') — already have one for this compound
- dropped unlinked row (NIL): 'Smax' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row24:col5'])
- dropped PD-category row 'SC50 (nM)' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fan_2026_table_p3_1:row25:col5'])
- dropped unlinked row (NIL): 'γ2' — extend the ontology if this is a real PK parameter (source ['Fan_2026_table_p3_1:row27:col5'])
- implicit units: 'Km (×10-5 nM)' — the LLM proposed 'nM', whose dimension does not fit Q1; left unset
- implicit units: 'γ1' → h (from the popPK convention: 'γ1 is described as related to the half-life (t1/2γ) of the terminal elimination phase. Half-lives and their components i')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=plozasiran
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- population split: 'humansa' subgroup of Fan_2026 (paper reports 4 populations: humansa, micea, monkeysc, ratsb)
- molar mass: none found for 'plozasiran' — its concentrations stay mass-only

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- table Fan_2026_table_p3_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.739 (17/23 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['plozasiran', 'transthyretin mrna', 'interconversion'], ['transthyretin mrna', 'transthyretin protein', 'interconversion']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[kdis]` |  | 0.0061 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kpliver]` |  | 0.18 | only_one_extracted |
| `gpt-oss-120b` | `parameters[psliver]` |  | 144.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[γ1].parameter_id` | Q89 | Q67 | mismatch |
| `gpt-oss-120b` | `parameters[γ2]` |  | 0.72 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q330 | pass | 1 / [time] |  | ['Fan_2026_table_p3_1:row10:col5'] |
| C5_dimension_Q334 | pass | 1 / [time] |  | ['Fan_2026_table_p3_1:row13:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Fan_2026_table_p3_1:row6:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Fan_2026_table_p3_1:row1:col5'] |
| C5_dimension_Q89 | pass | [time] |  | ['Fan_2026_table_p3_1:row26:col5'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['Fan_2026_table_p3_1:row9:col5'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplozasiran%5D%20Plozasiran_Fan2026_humansa&amp;body=Drug%3A%20plozasiran%0ARecord%3A%20Plozasiran_Fan2026_humansa%0APaper%3A%20Fan_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_plozasiran%2FPlozasiran_Fan2026_humansa%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 05:07 UTC</sub>
