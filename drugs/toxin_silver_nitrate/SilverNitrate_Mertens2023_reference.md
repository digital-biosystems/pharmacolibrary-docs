<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Industrial and workplace toxins&quot;,&quot;href&quot;:&quot;toxins/IND.md&quot;},{&quot;label&quot;:&quot;Silver nitrate&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/&quot;},{&quot;label&quot;:&quot;Mertens_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SilverNitrate_Khodaparast2023_reference&quot;,&quot;label&quot;:&quot;Khodaparast_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Khodaparast2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SilverNitrate_Santos2023_reference&quot;,&quot;label&quot;:&quot;Santos_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Santos2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SilverNitrate_Straub2001_reference&quot;,&quot;label&quot;:&quot;Straub_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Straub2001_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SilverNitrate_Andriamasinoro2023_reference&quot;,&quot;label&quot;:&quot;Andriamasinoro_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Andriamasinoro2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SilverNitrate_Mertens2023_agac&quot;,&quot;label&quot;:&quot;Mertens_2023_agac&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Mertens2023_agac.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SilverNitrate_Mertens2023_agno3&quot;,&quot;label&quot;:&quot;Mertens_2023_agno3&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Mertens2023_agno3.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SilverNitrate_Mertens2023_agnp&quot;,&quot;label&quot;:&quot;Mertens_2023_agnp&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_nitrate/SilverNitrate_Mertens2023_agnp.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Silver nitrate — `SilverNitrate_Mertens2023_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record contains only exposure metrics (AUC and dose-normalized AUC) for silver nitrate, lacking essential kinetic parameters such as clearance, volume, or rate constants.

<div class="pk-model-meta" hidden drug="Silver nitrate" model-id="SilverNitrate_Mertens2023_reference" status="rejected" stale="false" population="male and female Sprague-Dawley rats" measured-compound="Silver (total Ag)" parameterization="mechanistic" topology="1C"></div>

## Citation
Mertens J, Alami A, Arijs K. Comparative in vivo toxicokinetics of silver powder, nanosilver and soluble silver compounds after oral administration to rats. Archives of toxicology 97(7):1859–1872 (2023).
  ·  DOI: [10.1007/s00204-023-03511-6](https://doi.org/10.1007/s00204-023-03511-6)

## Population and dosing

**Population:** male and female Sprague-Dawley rats · condition healthy.

**Dosing:** 2520, 3850, 8750, 70000 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Silver nitrate, measured Silver (total Ag).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_silver_nitrate auc_dose_silver_nitrate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0-t (ng.h/mL) M | AUCt | 5470 | ng.h/mL |
| DN AUC0-t (ng.h/mL)/(mg/kg bw/d) M | AUC/dose | 476 | ng.h/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_silver_nitrate/SilverNitrate_Mertens2023_reference/SilverNitrate_Mertens2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record contains only exposure metrics (AUC and dose-normalized AUC) for silver nitrate, lacking essential kinetic parameters such as clearance, volume, or rate constants.**

The extracted parameters include only total area under the curve (5470 ng.h/mL) and its dose-normalized form (476 (ng.h/mL)/(mg/kg bw/d)). No values for half-life, elimination rate constants, volume of distribution, or clearance were identified. Consequently, the paper is characterized as an exposure/outcome study rather than a source of mechanistic pharmacokinetic data. Extracted — silver nitrate: AUCt 5.47e+03 ng.h/mL, AUC/dose 476 ng.h/mL.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0-t (ng.h/mL) M | `Q19` · AUCt | 5470 | ng.h/mL | 19.69 | kg*s/m3 | (h·ng)/ml | llm_confirmed (0.6) | Mertens_2023_table_4:row0:col1, Mertens_2023_table_4:row0:col6 |
| DN AUC0-t (ng.h/mL)/(mg/kg bw/d) M | `Q189` · AUC/dose | 476 | ng.h/mL | 1.714 | kg*s/m3 | (h·ng)/ml | llm_corrected (0.6) | Mertens_2023_table_4:row0:col3, Mertens_2023_table_4:row0:col8, Mertens_2023_table_4:row1:col3, Mertens_2023_table_4:row1:col8, Mertens_2023_table_4:row2:col3, Mertens_2023_table_4:row2:col8 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q19 ('DN AUC0-t (ng.h/mL)/(mg/kg bw/d) F', value '601') — already have one for this compound
- dropped unlinked row (NIL): 'AgNO3 Dose level' — extend the ontology if this is a real PK parameter (source ['Mertens_2023_table_4:row0:col5', 'Mertens_2023_table_4:row1:col5', 'Mertens_2023_table_4:row2:col5'])
- dropped duplicate Q19 ('AUC0-t (ng.h/mL) F', value '7690') — already have one for this compound
- dropped value-less row: 'Table 3. Selected TK parameters following single oral administration of the Ag test items'
- dropped value-less row: 'Mean values for TK parameters are reported (based on a sub-group size of 4 animals per sex; M = male, F = female).'
- dropped value-less row: 'Dose levels are stated as mg/kg bw with Ag equivalent dose levels added in square parentheses for AgAc and AgNO3a'
- dropped value-less row: 'TK parameters: maximum observed Ag in whole blood concentration (Cmax);'
- dropped value-less row: 'time of Cmax (Tmax);'
- dropped value-less row: 'calculated elimination half-time (t1/2);'
- dropped value-less row: 'Area Under the Curve (AUC) and dose-normalised AUC (DN AUC) from 0–24 h [DN AUC0-24], and from time 0 to the last measurement [DN AUC0-t];'
- dropped value-less row: 'bND Parameter not determinable'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Silver (total Ag)
- base model from table(s) without population columns (Mertens_2023:other_prose, Mertens_2023_table_4, Tab3:footnote); populations agac, agno3, agnp kept as separate records
- molar mass: no plausible PubChem entry for 'Silver (total Ag)' ('silver (total Ag)') — left in mass units
- molar mass: none found for 'Silver (total Ag)' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Silver (total Ag)', not silver_nitrate — the review values are the parent's

**Extraction notes:**
- table Mertens_2023_table_3: ambiguous_numeric_format
- transposed table Mertens_2023_table_3: logical view retains original source coordinates
- table Mertens_2023_table_4: ambiguous_numeric_format
- transposed table Mertens_2023_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (27 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q189 | pass | [mass] * [time] / [length] ** 3 |  | ['Mertens_2023_table_4:row0:col3', 'Mertens_2023_table_4:row0:col8', 'Mertens_2023_table_4:row1:col3', 'Mertens_2023_table_4:row1:col8', 'Mertens_2023_table_4:row2:col3', 'Mertens_2023_table_4:row2:col8'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Mertens_2023_table_4:row0:col1', 'Mertens_2023_table_4:row0:col6'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsilver_nitrate%5D%20SilverNitrate_Mertens2023_reference&amp;body=Drug%3A%20silver_nitrate%0ARecord%3A%20SilverNitrate_Mertens2023_reference%0APaper%3A%20Mertens_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_silver_nitrate%2FSilverNitrate_Mertens2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 13:27 UTC</sub>
