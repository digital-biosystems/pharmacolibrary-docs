<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quercetin&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/&quot;},{&quot;label&quot;:&quot;Boonpawa_2015 \u00b7 male_rat&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_gl&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_gl&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_gl.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_p188&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_p188&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_p188.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quercetin — `Quercetin_Boonpawa2015_male_rat`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> Only volume was extracted — no clearance; v1, V and Km have no unit.

<div class="pk-model-meta" hidden drug="Quercetin" model-id="Quercetin_Boonpawa2015_male_rat" status="needs_review" stale="false" population="individual human subjects (20 donors) and average human" measured-compound="Quercetin-3´-O-glucuronide" parameterization="mechanistic" topology="2C"></div>

## Citation
Boonpawa R, Moradi N, Spenkelink A, Rietjens IM, Punt A. Use of physiologically based kinetic (PBK) modeling to study interindividual human variation and species differences in plasma concentrations of quercetin and its metabolites. Biochemical pharmacology 98(4):690–702 (2015).
  ·  DOI: [10.1016/j.bcp.2015.09.022](https://doi.org/10.1016/j.bcp.2015.09.022)

## Population and dosing

**Population:** individual human subjects (20 donors) and average human · condition healthy · age group adult · n = 20.

**Dosing:** 0.4, 12 mg/kg bw, oral, single.

**Dosed compound ≠ measured compound:** dosed Quercetin (as quercetin glycosides from onion intake), measured Quercetin-3´-O-glucuronide.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_quercetin_3_o_glucuronide v1_quercetin_3_o_glucuronide v_quercetin_3_o_glucuronide km_quercetin_3_o_glucuronide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| BW | equation variable | 0.25 |  |
| VI | V1 | 1.4 |  |
| VK | V | 0.7 |  |
| QK | Km | 14.1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quercetin/Quercetin_Boonpawa2015_male_rat/Quercetin_Boonpawa2015_male_rat_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance; v1, V and Km have no unit.**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. None of the extracted parameters is quercetin's own; they describe Quercetin-3´-O-glucuronide. Extracted — Quercetin-3´-O-glucuronide: V1 1.4, V 0.7, Km 14.1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Quercetin (as quercetin glycosides from onion intake), the second reading Quercetin; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | link | source |
|---|---|---|---|---|---|---|
| BW | `Q900` · equation variable | 0.25 |  | 0.25 | llm (0.6) | Boonpawa_2015_table_4:row0:col3 |
| VI | `Q63` · V1 | 1.4 |  |  | llm (0.6) | Boonpawa_2015_table_4:row3:col3 |
| VK | `Q61` · V | 0.7 |  |  | llm (0.6) | Boonpawa_2015_table_4:row5:col3 |
| QK | `Q1` · Km | 14.1 |  |  | llm (0.6) | Boonpawa_2015_table_4:row13:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'VLu' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_4:row2:col3'])
- dropped unlinked row (NIL): 'VL' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_4:row4:col3'])
- dropped duplicate Q61 ('VR', value '3.2') — already have one for this compound
- dropped unlinked row (NIL): 'VS' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_4:row7:col3'])
- dropped duplicate Q61 ('VB', value '7.4') — already have one for this compound
- dropped duplicate Q900 ('QC', value '5.4') — already have one for this compound
- dropped duplicate Q900 ('QI', value '15.1') — already have one for this compound
- dropped unlinked row (NIL): 'QL' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_4:row12:col3'])
- dropped unlinked row (NIL): 'QR' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_4:row14:col3'])
- dropped unlinked row (NIL): 'QS' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_4:row15:col3'])
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 294 (char 293)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Quercetin-3´-O-glucuronide
- structure disagreement: deterministic 2C vs LLM 1C — review compartment count
- population split: 'male rat' subgroup of Boonpawa_2015 (paper reports 40 populations: 3'-o-methylquercetin, 4'-o-methylquercetin, fu3, h0120, h0164, h0177, h0205, h0208, h0217, h0220, h0236, h0238, h0251, h0270, h0291, h0311, h0420, h0422, h0428, h0432, h0438, h0441, h0442, human, logp1, male rat, male rat‡, pka2, quercetin-3'-o-glucuronide, quercetin-3'-o-sulfate, quercetin-3-o-glucuronide, quercetin-4'-o-glucuronide, quercetin-7-o-glucuronide, quercetin-7-o-sulfate, r4, tissue:blood partition coefficients5 kidney, tissue:blood partition coefficients5 liver, tissue:blood partition coefficients5 rapidly perfused tissue, tissue:blood partition coefficients5 slowly perfused tissue, tissue:blood partition coefficients5 small intestine)
- molar mass: none found for 'Quercetin-3´-O-glucuronide' — its concentrations stay mass-only

**Extraction notes:**
- table Boonpawa_2015_table_10: unknown_column_role
- table Boonpawa_2015_table_10: ragged_grid
- table tab_6: representations disagree; selected evidence retained, not merged
- table Boonpawa_2015_table_4: units_need_context
- companion parameter table 4 transcribed (28 record(s))
- table Boonpawa_2015_table_5: units_need_context
- companion parameter table 5 transcribed (105 record(s))
- transposed table Boonpawa_2015_table_6: logical view retains original source coordinates
- companion parameter table 6 transcribed (36 record(s))
- transposed table Boonpawa_2015_table_7: logical view retains original source coordinates
- companion parameter table 7 transcribed (180 record(s))
- LLM selected parameter table(s) 4, 5, 6, 7

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[biliary excretion]` |  | 16 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bw]` | 0.25 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[glucuronidation of qg or qgm]` |  | 13 | only_one_extracted |
| `gpt-oss-120b` | `parameters[intestinal enterocyte efflux]` |  | 0.17 | only_one_extracted |
| `gpt-oss-120b` | `parameters[qk]` | 14.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[sulfation of qg or qgm]` |  | 2.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[uptake rate of quercetin (h-1) [20]]` |  | 5.32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vi]` | 1.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vk]` | 0.7 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Quercetin (as quercetin glycosides from onion intake) | Quercetin | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Quercetin-3´-O-glucuronide | Quercetin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['Boonpawa_2015_table_4:row13:col3'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 |  | ['Boonpawa_2015_table_4:row5:col3'] |
| C5_unit_missing_Q63 | fail | [length] ** 3 |  | ['Boonpawa_2015_table_4:row3:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquercetin%5D%20Quercetin_Boonpawa2015_male_rat&amp;body=Drug%3A%20quercetin%0ARecord%3A%20Quercetin_Boonpawa2015_male_rat%0APaper%3A%20Boonpawa_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quercetin%2FQuercetin_Boonpawa2015_male_rat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 03:48 UTC</sub>
