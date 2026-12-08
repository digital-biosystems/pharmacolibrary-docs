<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pollutants&quot;,&quot;href&quot;:&quot;toxins/POLL.md&quot;},{&quot;label&quot;:&quot;Perfluorooctanesulfonic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/&quot;},{&quot;label&quot;:&quot;Dean_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Vaccari2024_reference&quot;,&quot;label&quot;:&quot;Vaccari_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Vaccari2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Inauen2026_sheep&quot;,&quot;label&quot;:&quot;Inauen_2026_sheep&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Niu2026_reference&quot;,&quot;label&quot;:&quot;Niu_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Niu2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Perfluorooctanesulfonic acid — `PerfluorooctanesulfonicAcid_Dean2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> The clearance of 0.06 mL/kg/day for perfluorooctanesulfonic acid is outside the physiological window, indicating an implausible magnitude.

<div class="pk-model-meta" hidden drug="Perfluorooctanesulfonic acid" model-id="PerfluorooctanesulfonicAcid_Dean2025_reference" status="rejected" stale="false" population="humans (nonhuman primates used for fitting)" measured-compound="Perfluorooctanesulfonic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Dean KJ, Pouillot R, Van Doren JM, Santillana Farakos SM. Adapting existing toxicokinetic models to relate perfluoroalkyl and polyfluoroalkyl intake to biomarkers in humans. Toxicological sciences : an official journal of the Society of Toxicology 207(1):139–147 (2025).
  ·  DOI: [10.1093/toxsci/kfaf087](https://doi.org/10.1093/toxsci/kfaf087)

## Population and dosing

**Population:** humans (nonhuman primates used for fitting) · condition chronic dietary exposure · age group adult.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_perfluorooctanesulfonic_acid cl_perfluorooctanesulfonic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| half-life | t1/2z | 3.4 | year |
| clearance | CL | 0.06 | mL/kg/day |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Dean2025_reference/PerfluorooctanesulfonicAcid_Dean2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.4). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance of 0.06 mL/kg/day for perfluorooctanesulfonic acid is outside the physiological window, indicating an implausible magnitude.**

The recorded clearance of 0.06 mL/kg/day is physiologically implausible given the terminal half-life of 3.4 years. This inconsistency suggests a unit or scale extraction error rather than a valid pharmacokinetic estimate. Extracted — perfluorooctanesulfonic acid: t1/2z 3.4 year, CL 0.06 mL/kg/day.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of chemical-specific: this record has none, the second reading 0.9; it also differs on 5 more fields. That field does not shape the model.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| half-life | `Q57` · t1/2z | 3.4 | year | 1.073e+08 | s | h | half_life_rule (0.95) | Dean_2025:prose |
| clearance | `Q22` · CL | 0.06 | mL/kg/day | 4.861e-11 | m3/s | L/h | exact (1) | Dean_2025:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'PFOS'; source reconciliation required
- column 'effect' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Steenland et al. (2009)'; source reconciliation required
- column 'outcome' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'study' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Lin et al. (2019)'; source reconciliation required
- table representations disagree for 'Hepatic'; source reconciliation required
- table representations disagree for 'Nian et al. (2019)'; source reconciliation required
- table representations disagree for 'Increased individual cell necrosis'; source reconciliation required
- table representations disagree for 'PFOA'; source reconciliation required
- table representations disagree for 'Darrow et al. (2016)'; source reconciliation required
- table representations disagree for 'Increased focal necrosis'; source reconciliation required
- table representations disagree for 'Increased hepatocyte single cell death'; source reconciliation required
- table representations disagree for 'Increased necrosis'; source reconciliation required
- column 'name' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mean (95% ci) / pfos' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- dropped unlinked row (NIL): 'PFOS' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row1:col4', 'kfaf087-T2:row1:col5', 'kfaf087-T2:row1:col6'])
- dropped unlinked row (NIL): 'Steenland et al. (2009)' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row2:col1', 'kfaf087-T2:row2:col2', 'kfaf087-T2:row2:col3', 'kfaf087-T2:row8:col1', 'kfaf087-T2:row8:col2', 'kfaf087-T2:row8:col3'])
- dropped unlinked row (NIL): 'Lin et al. (2019)' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row3:col1', 'kfaf087-T2:row3:col2', 'kfaf087-T2:row3:col3', 'kfaf087-T2:row9:col1', 'kfaf087-T2:row9:col2', 'kfaf087-T2:row9:col3'])
- dropped unlinked row (NIL): 'Hepatic' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row4:col3', 'kfaf087-T2:row4:col4', 'kfaf087-T2:row4:col5', 'kfaf087-T2:row10:col3', 'kfaf087-T2:row10:col4', 'kfaf087-T2:row10:col5'])
- dropped unlinked row (NIL): 'Nian et al. (2019)' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row5:col1', 'kfaf087-T2:row5:col2', 'kfaf087-T2:row5:col3', 'kfaf087-T2:row12:col1', 'kfaf087-T2:row12:col2', 'kfaf087-T2:row12:col3'])
- dropped unlinked row (NIL): 'Increased individual cell necrosis' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row6:col2', 'kfaf087-T2:row6:col3', 'kfaf087-T2:row6:col4', 'kfaf087-T2:row14:col2', 'kfaf087-T2:row14:col3', 'kfaf087-T2:row14:col4'])
- dropped unlinked row (NIL): 'PFOA' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row7:col4', 'kfaf087-T2:row7:col5', 'kfaf087-T2:row7:col6'])
- dropped unlinked row (NIL): 'Darrow et al. (2016)' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row11:col1', 'kfaf087-T2:row11:col2', 'kfaf087-T2:row11:col3'])
- dropped unlinked row (NIL): 'Increased focal necrosis' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row13:col2', 'kfaf087-T2:row13:col3', 'kfaf087-T2:row13:col4'])
- dropped unlinked row (NIL): 'Increased hepatocyte single cell death' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row15:col2', 'kfaf087-T2:row15:col3', 'kfaf087-T2:row15:col4'])
- dropped unlinked row (NIL): 'Increased necrosis' — extend the ontology if this is a real PK parameter (source ['kfaf087-T2:row16:col2', 'kfaf087-T2:row16:col3', 'kfaf087-T2:row16:col4'])
- dropped unlinked row (NIL): 'Chemical-specific' — extend the ontology if this is a real PK parameter (source ['Dean_2025_table_1:row6:col3', 'Dean_2025_table_1:row6:col4', 'Dean_2025_table_1:row17:col3', 'Dean_2025_table_1:row17:col4', 'Dean_2025_table_3:row5:col3', 'Dean_2025_table_3:row16:col3'])
- table mostly unlinked (12/12 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q57 ('half-life'=3.4) from results prose — parameter table was unreadable
- salvaged Q22 ('clearance'=0.06) from results prose — parameter table was unreadable
- implicit units: 'clearance' → mL/kg/day (from the paper text: 'The text explicitly states: "...the human model is associated with a clearance of approximately 0.06 mL/kg-day for a 70 ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Perfluorooctanesulfonic acid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table kfaf087-T2: ragged_grid
- table kfaf087-T2: representations disagree; selected evidence retained, not merged
- table Dean_2025_table_1: missing_label
- table Dean_2025_table_1: units_need_context
- table Dean_2025_table_1: ragged_grid
- table Dean_2025_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (4 record(s))
- table Dean_2025_table_3: missing_label
- table Dean_2025_table_3: units_need_context
- table Dean_2025_table_3: ragged_grid
- companion parameter table 3 transcribed (2 record(s))
- LLM selected parameter table(s) 1, 3
- toxin: the located table(s) gave no kinetic value — 15 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.4 (4/10 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[chemical-specific]` |  | 0.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance of approximately]` |  | 0.06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` | 0.06 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life]` | 3.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[hepatic]` |  | 3.25E-06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[lin et al.]` |  | 0.067 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Dean_2025:prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.06 | ['Dean_2025:prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 0.000175 L/h | ['Dean_2025:prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bperfluorooctanesulfonic_acid%5D%20PerfluorooctanesulfonicAcid_Dean2025_reference&amp;body=Drug%3A%20perfluorooctanesulfonic_acid%0ARecord%3A%20PerfluorooctanesulfonicAcid_Dean2025_reference%0APaper%3A%20Dean_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_perfluorooctanesulfonic_acid%2FPerfluorooctanesulfonicAcid_Dean2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 09:48 UTC</sub>
