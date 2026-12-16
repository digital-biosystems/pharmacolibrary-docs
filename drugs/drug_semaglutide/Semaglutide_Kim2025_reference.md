<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;semaglutide&quot;,&quot;href&quot;:&quot;drugs/drug_semaglutide/&quot;},{&quot;label&quot;:&quot;Kim_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Semaglutide_Carlsson2018_base&quot;,&quot;label&quot;:&quot;Carlsson_2018_base&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_semaglutide/Semaglutide_Carlsson2018_base.md&quot;,&quot;status&quot;:&quot;Curated (human-checked)&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Semaglutide_Jensen2017_reference&quot;,&quot;label&quot;:&quot;Jensen_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_semaglutide/Semaglutide_Jensen2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Semaglutide_Guo2023_reference&quot;,&quot;label&quot;:&quot;Guo_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_semaglutide/Semaglutide_Guo2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Petri_2018_Pulse_rate&quot;,&quot;label&quot;:&quot;Petri_2018 \u00b7 Pulse rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_semaglutide/pd_Petri_2018_Pulse_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# semaglutide — `Semaglutide_Kim2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="semaglutide" model-id="Semaglutide_Kim2025_reference" status="rejected" stale="false" population="mice, rats, and dogs" measured-compound="semaglutide" parameterization="mechanistic" topology="2C"></div>

## Citation
Kim J, Kim K, Lee TS, Cho H, Yoo SD, Kim TH et al. Prediction of the pharmacokinetics of the GLP-1 receptor agonist semaglutide in humans via a population pharmacokinetic model integrating interspecies scaling. Journal of Pharmaceutical Investigation 55(6):827-835 (2025).
  ·  DOI: [10.1007/s40005-024-00717-3](https://doi.org/10.1007/s40005-024-00717-3)

## Population and dosing

**Population:** mice, rats, and dogs · condition healthy.

**Dosing:** 3.5, 14 mg, iv, single.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_semaglutide v2_semaglutide cl_semaglutide q_semaglutide vss_semaglutide t1_2z_semaglutide"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| V₁ | V1 | 0.0479 | L | 18.25 (None% RSE) |
| V₂ | V2 | 0.0334 | L | 35.51 (None% RSE) |
| CL | CL | 0.0029 | L/h | 18.66 (None% RSE) |
| CLD | Q | 0.0104 | L/h | 40.33 (None% RSE) |
| Vss (L) | Vss | 6.23 | L |  |
| t1/2 (h) | t1/2z | 116.34 | h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_semaglutide/Semaglutide_Kim2025_reference/Semaglutide_Kim2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — semaglutide: V1 0.0479 L, V2 0.0334 L, CL 0.0029 L/h, Q 0.0104 L/h, Vss 6.23 L, t1/2z 116 h.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| V₁ | `Q63` · V1 | 0.0479 | L | 4.79e-05 | m3 | L | exact (1) | Kim_2025_table_2:row0:col2 | 18.25 (None% RSE) |
| V₂ | `Q64` · V2 | 0.0334 | L | 3.34e-05 | m3 | L | exact (1) | Kim_2025_table_2:row2:col2 | 35.51 (None% RSE) |
| CL | `Q22` · CL | 0.0029 | L/h | 8.056e-10 | m3/s | L/h | exact (1) | Kim_2025_table_2:row4:col2 | 18.66 (None% RSE) |
| CLD | `Q30` · Q | 0.0104 | L/h | 2.889e-09 | m3/s | L/h | exact (1) | Kim_2025_table_2:row6:col2 | 40.33 (None% RSE) |
| Vss (L) | `Q65` · Vss | 6.23 | L | 0.00623 | m3 | l | exact (1) | Kim_2025_table_3:row2:col1, Kim_2025_table_3:row2:col2 |  |
| t1/2 (h) | `Q57` · t1/2z | 116.34 | h | 4.188e+05 | s | h | half_life_rule (0.95) | Kim_2025_table_3:row3:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'V₁' routed out of structural estimates ('BSV (%)')
- table section iiv: 'V₂' routed out of structural estimates ('BSV (%)')
- table section iiv: 'CL' routed out of structural estimates ('BSV (%)')
- table section iiv: 'CLD' routed out of structural estimates ('BSV (%)')
- column 'overgaard et al. (2019)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'BW (kg)' — extend the ontology if this is a real PK parameter (source ['Kim_2025_table_3:row0:col1', 'Kim_2025_table_3:row0:col2'])
- dropped duplicate Q22 ('CL (L/h)', value '0.0397') — already have one for this compound
- implicit units: 'V₁' → L (from the paper text: "The text states: 'For humans, the model-predicted median clearance (CL) and volume of distribution (V ss ) of semaglutid")
- implicit units: 'V₂' → L (from the paper text: "The text states: 'For humans, the model-predicted median clearance (CL) and volume of distribution (V ss ) of semaglutid")
- implicit units: 'CL' → L/h (from the paper text: "The text states: 'For humans, the model-predicted median clearance (CL) and volume of distribution (V ss ) of semaglutid")
- implicit units: 'CLD' → L/h (from the popPK convention: 'CLD is an intercompartmental clearance (Q). In population PK, intercompartmental clearances are standardly expressed in ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=semaglutide

**Extraction notes:**
- table Kim_2025_table_2: missing_label
- companion parameter table 3 transcribed (7 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kim_2025_table_2:row4:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Kim_2025_table_2:row6:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kim_2025_table_3:row3:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Kim_2025_table_2:row0:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Kim_2025_table_2:row2:col2'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Kim_2025_table_3:row2:col1', 'Kim_2025_table_3:row2:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0029 | ['Kim_2025_table_2:row4:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0029 L/h | ['Kim_2025_table_2:row4:col2'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.0479 L | ['Kim_2025_table_2:row0:col2'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.0334 L | ['Kim_2025_table_2:row2:col2'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 6.23 L | ['Kim_2025_table_3:row2:col1', 'Kim_2025_table_3:row2:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsemaglutide%5D%20Semaglutide_Kim2025_reference&amp;body=Drug%3A%20semaglutide%0ARecord%3A%20Semaglutide_Kim2025_reference%0APaper%3A%20Kim_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_semaglutide%2FSemaglutide_Kim2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 18:34 UTC</sub>
