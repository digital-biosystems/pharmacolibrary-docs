<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Selenic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_selenic_acid/&quot;},{&quot;label&quot;:&quot;Willhite_1990 \u00b7 plasma&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SelenicAcid_Lanctt2017_sevi&quot;,&quot;label&quot;:&quot;Lanct\u00f4t_2017_sevi&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_selenic_acid/SelenicAcid_Lanctt2017_sevi.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SelenicAcid_Jger20162_reference&quot;,&quot;label&quot;:&quot;J\u00e4ger_2016_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_selenic_acid/SelenicAcid_Jger20162_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SelenicAcid_Lanctt2017_seiv&quot;,&quot;label&quot;:&quot;Lanct\u00f4t_2017_seiv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_selenic_acid/SelenicAcid_Lanctt2017_seiv.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Selenic acid — `SelenicAcid_Willhite1990_plasma`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q32 unit μmol/kg ([substance]) vs [mass] / [length] ** 3; Q88 unit μmol·hr/kg ([substance] * [time]) vs [mass] * [time] / [length] ** 3; Q22 unit g/hr ([mass] / [time]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="Selenic acid" model-id="SelenicAcid_Willhite1990_plasma" status="rejected" stale="false" population="Pregnant golden Syrian hamsters" measured-compound="Selenium (element Se)" parameterization="mechanistic" topology="1C"></div>

## Citation
Willhite CC, Ferm VH, Zeise L. Route-dependent pharmacokinetics, distribution, and placental permeability of organic and inorganic selenium in hamsters. Teratology 42(4):359–371 (1990).
  ·  DOI: [10.1002/tera.1420420405](https://doi.org/10.1002/tera.1420420405)

## Population and dosing

**Population:** Pregnant golden Syrian hamsters · condition healthy · age group adult · n = 16-24.

**Dosing:** 11.3, 60 pmol/kg, oral, iv, single.

**Dosed compound ≠ measured compound:** dosed Sodium selenate, L-selenomethionine, measured Selenium (element Se).

> **Species: other animal.** This record comes from an animal study (other animal), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_selenium_75se auc_selenium_75se v_selenium_75se kel_selenium_75se t1_2z_selenium_75se cl_selenium_75se e_selenium_75se"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (μmol/kg) | Cmax | 169 | μmol/kg |
| AUC (μmol·hr/kg) | AUC | 323 | μmol·hr/kg |
| Vd (ml) | V | 530 | ml |
| Ke (hr⁻¹) | kel | 0.52 | hr⁻¹ |
| t1/2 (hr) | t1/2z | 1.32 | hr |
| Clearance (g/hr) | CL | 275 | g/hr |
| Extraction ratio | E | 0.59 | μmol/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_selenic_acid/SelenicAcid_Willhite1990_plasma/SelenicAcid_Willhite1990_plasma_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q32 unit μmol/kg ([substance]) vs [mass] / [length] ** 3; Q88 unit μmol·hr/kg ([substance] * [time]) vs [mass] * [time] / [length] ** 3; Q22 unit g/hr ([mass] / [time]) vs [length] ** 3 / [time].**

A reported unit could not be converted (Cmax, AUC, CL and E), so that value has no SI equivalent. None of the extracted parameters is selenic acid's own; they describe Selenium (75Se). Extracted — Selenium (75Se): Cmax 169 μmol/kg, AUC 323 μmol·hr/kg, V 530 ml, kel 0.52 hr⁻¹, t1/2z 1.32 hr, CL 275 g/hr, E 0.59 μmol/kg.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (μmol/kg) | `Q32` · Cmax | 169 | μmol/kg |  |  | (µM·ol)/kg | exact (1) | Willhite_1990_table_1:row1:col1, Willhite_1990_table_1:row9:col1 |
| AUC (μmol·hr/kg) | `Q88` · AUC | 323 | μmol·hr/kg |  |  | (h·µM·ol)/kg | exact (1) | Willhite_1990_table_1:row2:col1, Willhite_1990_table_1:row10:col1 |
| Vd (ml) | `Q61` · V | 530 | ml | 0.00053 | m3 | ml | exact (1) | Willhite_1990_table_1:row3:col1, Willhite_1990_table_2:row3:col1 |
| Ke (hr⁻¹) | `Q47` · kel | 0.52 | hr⁻¹ | 0.0001444 | 1/s | 1/h | exact (1) | Willhite_1990_table_1:row4:col1, Willhite_1990_table_1:row11:col1, Willhite_1990_table_2:row4:col1, Willhite_1990_table_2:row11:col1 |
| t1/2 (hr) | `Q57` · t1/2z | 1.32 | hr | 4752 | s | h | half_life_rule (0.95) | Willhite_1990_table_1:row5:col1, Willhite_1990_table_1:row12:col1, Willhite_1990_table_2:row5:col1, Willhite_1990_table_2:row12:col1 |
| Clearance (g/hr) | `Q22` · CL | 275 | g/hr |  |  | g/h | exact (1) | Willhite_1990_table_1:row6:col1, Willhite_1990_table_2:row6:col1 |
| Extraction ratio | `Q38` · E | 0.59 | μmol/kg |  |  | (µM·ol)/kg | exact (1) | Willhite_1990_table_1:row7:col1, Willhite_1990_table_2:row7:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Cmax (μmol/kg)' → Q32 (unit '[substance]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC (μmol·hr/kg)' → Q88 (unit '[substance] * [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'Clearance (g/hr)' → Q22 (unit '[mass] / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'Cmax (µmol/kg)' → Q32 (unit '[substance]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q32 ('Cmax (µmol/kg)', value '74') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Selenium (element Se)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'plasma' subgroup of Willhite_1990 (paper reports 5 populations: erythrocyte, kidney, liver, placenta, plasma)
- molar mass: no plausible PubChem entry for 'Selenium (element Se)' ('Selenium (element Se)') — left in mass units
- molar mass: none found for 'Selenium (element Se)' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Selenium (element Se)', not selenic_acid — the review values are the parent's

**Extraction notes:**
- table Willhite_1990_table_1: ambiguous_numeric_format
- table Willhite_1990_table_2: ambiguous_numeric_format
- table Willhite_1990_table_2: ragged_grid
- companion parameter table 2 transcribed (44 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | fail | [length] ** 3 / [time] | g/hr ([mass] / [time]) | ['Willhite_1990_table_1:row6:col1', 'Willhite_1990_table_2:row6:col1'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | μmol/kg ([substance]) | ['Willhite_1990_table_1:row1:col1', 'Willhite_1990_table_1:row9:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Willhite_1990_table_1:row4:col1', 'Willhite_1990_table_1:row11:col1', 'Willhite_1990_table_2:row4:col1', 'Willhite_1990_table_2:row11:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Willhite_1990_table_1:row5:col1', 'Willhite_1990_table_1:row12:col1', 'Willhite_1990_table_2:row5:col1', 'Willhite_1990_table_2:row12:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Willhite_1990_table_1:row3:col1', 'Willhite_1990_table_2:row3:col1'] |
| C5_dimension_Q88 | fail | [mass] * [time] / [length] ** 3 | μmol·hr/kg ([substance] * [time]) | ['Willhite_1990_table_1:row2:col1', 'Willhite_1990_table_1:row10:col1'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 275 | ['Willhite_1990_table_1:row6:col1', 'Willhite_1990_table_2:row6:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 0.53 L | ['Willhite_1990_table_1:row3:col1', 'Willhite_1990_table_2:row3:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bselenic_acid%5D%20SelenicAcid_Willhite1990_plasma&amp;body=Drug%3A%20selenic_acid%0ARecord%3A%20SelenicAcid_Willhite1990_plasma%0APaper%3A%20Willhite_1990%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_selenic_acid%2FSelenicAcid_Willhite1990_plasma%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-08 22:46 UTC</sub>
