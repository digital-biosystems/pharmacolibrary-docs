<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Chelerythrine&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/&quot;},{&quot;label&quot;:&quot;Basharat_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Chelerythrine_Basharat2022_predicted_value_for_chelerythrine&quot;,&quot;label&quot;:&quot;Basharat_2022_predicted_value_for_chelerythrine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Basharat2022_predicted_value_for_control&quot;,&quot;label&quot;:&quot;Basharat_2022_predicted_value_for_control&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_control.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Zhao2021_reference&quot;,&quot;label&quot;:&quot;Zhao_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Zhao2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Wang2021_che&quot;,&quot;label&quot;:&quot;Wang_2021_che&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Wang2021_che.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Wang2021_chelp&quot;,&quot;label&quot;:&quot;Wang_2021_chelp&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Wang2021_chelp.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chelerythrine — `Chelerythrine_Basharat2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The chelerythrine record was rejected for an unreachable peripheral compartment, while V2 is recorded as 356 L for (2E)-1-(4-nitrophenyl)-2-[(4-nitrophenyl)methylidene]hydrazine.

<div class="pk-model-meta" hidden drug="Chelerythrine" model-id="Chelerythrine_Basharat2022_reference" status="rejected" stale="false" population="unknown" measured-compound="Chelerythrine" parameterization="mechanistic" topology="1C"></div>

## Citation
Basharat Z, Khan K, Jalal K, Alnasser SM, Majeed S, Zehra M. Inferring Therapeutic Targets in Candida albicans and Possible Inhibition through Natural Products: A Binding and Physiological Based Pharmacokinetics Snapshot. Life (Basel, Switzerland) 12(11) (2022).
  ·  DOI: [10.3390/life12111743](https://doi.org/10.3390/life12111743)

## Population and dosing

**Population:** unknown · condition healthy, cirrhosis, and renal impairment.

**Dosing:** 100 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v2_2e_1_4_nitrophenyl_2_4_nitrophenyl_methylidene_hydrazine mw_2e_1_4_nitrophenyl_2_4_nitrophenyl_methylidene_hydrazine fe_2e_1_4_nitrophenyl_2_4_nitrophenyl_methylidene_hydrazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 2 | V2 | 356 | L |
| 6 | MW | 461 | g/mol |
| 44 | fe | 430 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_reference/Chelerythrine_Basharat2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The chelerythrine record was rejected for an unreachable peripheral compartment, while V2 is recorded as 356 L for (2E)-1-(4-nitrophenyl)-2-[(4-nitrophenyl)methylidene]hydrazine.**

The record identifies chelerythrine as the measured compound, but lists V2, the peripheral-compartment volume, under a different compound. A reported unit could not be converted to SI, so a parameter reached the model builder without an SI value; the record does not identify which parameter had that unit. Extracted — (2E)-1-(4-nitrophenyl)-2-[(4-nitrophenyl)methylidene]hydrazine: V2 356 L, MW 461 g/mol, fe 430.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 2 | `Q64` · V2 | 356 | L | 0.356 | m3 | L | llm (0.6) | life-12-01743-t001:row2:col3, life-12-01743-t001:row2:col4 |
| 6 | `Q374` · MW | 461 | g/mol |  |  | g/mol | llm (0.6) | life-12-01743-t001:row6:col3, life-12-01743-t001:row6:col4 |
| 44 | `Q44` · fe | 430 |  |  |  |  | llm (0.6) | life-12-01743-t001:row44:col3, life-12-01743-t001:row44:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'protein name' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '1' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row1:col3', 'life-12-01743-t001:row1:col4'])
- dropped unlinked row (NIL): '3' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row3:col2', 'life-12-01743-t001:row3:col3', 'life-12-01743-t001:row3:col4'])
- dropped unlinked row (NIL): '4' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row4:col3', 'life-12-01743-t001:row4:col4'])
- dropped unlinked row (NIL): '5' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row5:col3', 'life-12-01743-t001:row5:col4'])
- dropped unlinked row (NIL): '7' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row7:col3', 'life-12-01743-t001:row7:col4'])
- dropped unlinked row (NIL): '8' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row8:col3', 'life-12-01743-t001:row8:col4'])
- dropped unlinked row (NIL): '9' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row9:col3', 'life-12-01743-t001:row9:col4'])
- dropped unlinked row (NIL): '10' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row10:col3', 'life-12-01743-t001:row10:col4'])
- dropped unlinked row (NIL): '11' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row11:col3', 'life-12-01743-t001:row11:col4'])
- dropped unlinked row (NIL): '12' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row12:col3', 'life-12-01743-t001:row12:col4'])
- dropped unlinked row (NIL): '13' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row13:col3', 'life-12-01743-t001:row13:col4'])
- dropped unlinked row (NIL): '14' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row14:col3', 'life-12-01743-t001:row14:col4'])
- dropped unlinked row (NIL): '15' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row15:col3', 'life-12-01743-t001:row15:col4'])
- dropped unlinked row (NIL): '16' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row16:col3', 'life-12-01743-t001:row16:col4'])
- dropped unlinked row (NIL): '17' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row17:col3', 'life-12-01743-t001:row17:col4'])
- dropped unlinked row (NIL): '18' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row18:col3', 'life-12-01743-t001:row18:col4'])
- dropped unlinked row (NIL): '19' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row19:col3', 'life-12-01743-t001:row19:col4'])
- dropped unlinked row (NIL): '20' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row20:col3', 'life-12-01743-t001:row20:col4'])
- dropped unlinked row (NIL): '21' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row21:col3', 'life-12-01743-t001:row21:col4'])
- dropped unlinked row (NIL): '22' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row22:col3', 'life-12-01743-t001:row22:col4'])
- dropped unlinked row (NIL): '23' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row23:col3', 'life-12-01743-t001:row23:col4'])
- dropped unlinked row (NIL): '24' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row24:col3', 'life-12-01743-t001:row24:col4'])
- dropped unlinked row (NIL): '25' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row25:col3', 'life-12-01743-t001:row25:col4'])
- dropped unlinked row (NIL): '26' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row26:col3', 'life-12-01743-t001:row26:col4'])
- dropped unlinked row (NIL): '27' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row27:col3', 'life-12-01743-t001:row27:col4'])
- dropped unlinked row (NIL): '28' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row28:col3', 'life-12-01743-t001:row28:col4'])
- dropped unlinked row (NIL): '29' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row29:col3', 'life-12-01743-t001:row29:col4'])
- dropped unlinked row (NIL): '30' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row30:col3', 'life-12-01743-t001:row30:col4'])
- dropped unlinked row (NIL): '31' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row31:col3', 'life-12-01743-t001:row31:col4', 'life-12-01743-t001:row31:col5'])
- dropped unlinked row (NIL): '32' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row32:col3', 'life-12-01743-t001:row32:col4'])
- dropped unlinked row (NIL): '33' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row33:col3', 'life-12-01743-t001:row33:col4'])
- dropped unlinked row (NIL): '34' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row34:col3', 'life-12-01743-t001:row34:col4'])
- dropped unlinked row (NIL): '35' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row35:col3', 'life-12-01743-t001:row35:col4'])
- dropped unlinked row (NIL): '36' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row36:col3', 'life-12-01743-t001:row36:col4'])
- dropped unlinked row (NIL): '37' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row37:col3', 'life-12-01743-t001:row37:col4'])
- dropped unlinked row (NIL): '38' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row38:col3', 'life-12-01743-t001:row38:col4'])
- dropped unlinked row (NIL): '39' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row39:col3', 'life-12-01743-t001:row39:col4'])
- dropped unlinked row (NIL): '40' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row40:col3', 'life-12-01743-t001:row40:col4'])
- dropped unlinked row (NIL): '41' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row41:col3', 'life-12-01743-t001:row41:col4'])
- dropped unlinked row (NIL): '42' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row42:col3', 'life-12-01743-t001:row42:col4'])
- dropped unlinked row (NIL): '43' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row43:col3', 'life-12-01743-t001:row43:col4'])
- dropped duplicate Q374 ('45', value '763') — already have one for this compound
- dropped unlinked row (NIL): '46' — extend the ontology if this is a real PK parameter (source ['life-12-01743-t001:row46:col3', 'life-12-01743-t001:row46:col4'])
- implicit units: '2' → L (from the popPK convention: 'V2 is a peripheral-compartment volume of distribution; volumes are conventionally reported in L, consistent with the val')
- implicit units: '6' → g/mol (from the popPK convention: 'Molecular weight is conventionally reported in g/mol; 461 is a plausible molecular weight in these units.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Chelerythrine
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- base model from table(s) without population columns (Basharat_2022:other_prose, life-12-01743-t001); populations predicted value for chelerythrine, predicted value for control kept as separate records
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table life-12-01743-t001: units_need_context
- table life-12-01743-t001: unparsed_numeric_cell
- companion parameter table 4 transcribed (56 record(s))
- LLM selected parameter table(s) 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['life-12-01743-t001:row6:col3', 'life-12-01743-t001:row6:col4'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['life-12-01743-t001:row2:col3', 'life-12-01743-t001:row2:col4'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q64 | pass | volume within physiological range | 356 L | ['life-12-01743-t001:row2:col3', 'life-12-01743-t001:row2:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchelerythrine%5D%20Chelerythrine_Basharat2022_reference&amp;body=Drug%3A%20chelerythrine%0ARecord%3A%20Chelerythrine_Basharat2022_reference%0APaper%3A%20Basharat_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chelerythrine%2FChelerythrine_Basharat2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 20:04 UTC</sub>
