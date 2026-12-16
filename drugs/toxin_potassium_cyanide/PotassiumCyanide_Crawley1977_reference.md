<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Potassium cyanide&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_cyanide/&quot;},{&quot;label&quot;:&quot;Crawley_1977 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PotassiumCyanide_Thompson2012_reference&quot;,&quot;label&quot;:&quot;Thompson_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_cyanide/PotassiumCyanide_Thompson2012_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PotassiumCyanide_Sousa2003_goats&quot;,&quot;label&quot;:&quot;Sousa_2003_goats&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_cyanide/PotassiumCyanide_Sousa2003_goats.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PotassiumCyanide_Sousa2003_pigs&quot;,&quot;label&quot;:&quot;Sousa_2003_pigs&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_cyanide/PotassiumCyanide_Sousa2003_pigs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PotassiumCyanide_Sousa2003_rats&quot;,&quot;label&quot;:&quot;Sousa_2003_rats&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_cyanide/PotassiumCyanide_Sousa2003_rats.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Potassium cyanide — `PotassiumCyanide_Crawley1977_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q368 unit days ([time]) vs [length] ** 3.

<div class="pk-model-meta" hidden drug="Potassium cyanide" model-id="PotassiumCyanide_Crawley1977_reference" status="rejected" stale="false" population="Rats" measured-compound="Carbon-14 (14C)" parameterization="mechanistic" topology="retention"></div>

## Citation
Crawley FE, Goddard EA. Internal dose from carbon-14 labelled compounds. The metabolism of carbon-14 labelled potassium cyanide in the rat. Health physics 32(3):135–142 (1977).
  ·  DOI: [10.1097/00004032-197703000-00001](https://doi.org/10.1097/00004032-197703000-00001)

## Population and dosing

**Population:** Rats · condition Experimental exposure (acute).

**Dosed compound ≠ measured compound:** dosed Potassium cyanide, measured Carbon-14 (14C).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vh_carbon_14 body_burden_carbon_14 fe_carbon_14 t1_2z_carbon_14_14c t1_2_carbon_14_14c t1_2_carbon_14_14c_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Bone | VH | 35 | days |
| Total in tissues | body_burden | 1.36 |  |
| Total excretion | fe | 95.4 |  |
| half-life of exhalation of the carbon-14 | t1/2z | 1.5 | days |
| half-life of initial transfer of the carbon-14 | t1/2α | 1.5 | days |
| Lung Second component half-life (days) | t1/2β | 1.5 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_potassium_cyanide/PotassiumCyanide_Crawley1977_reference/PotassiumCyanide_Crawley1977_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q368 unit days ([time]) vs [length] ** 3.**

A reported unit could not be converted (VH), so that value has no SI equivalent. None of the extracted parameters is potassium cyanide's own; they describe Carbon-14 and Carbon-14 (14C). Extracted — Carbon-14: VH 35 days, body_burden 1.36, fe 95.4; Carbon-14 (14C): t1/2z 1.5 days, t1/2α 1.5 days, t1/2β 1.5 days.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Bone | `Q368` · VH | 35 | days |  |  | d | llm (0.6) | Crawley_1977_table_2:row9:col1, Crawley_1977_table_2:row9:col2, Crawley_1977_table_2:row9:col3, Crawley_1977_table_2:row9:col4, Crawley_1977_table_2:row9:col5, Crawley_1977_table_2:row9:col6, Crawley_1977_table_2:row9:col7 |
| Total in tissues | `Q414` · body_burden | 1.36 |  |  |  |  | llm (0.6) | Crawley_1977_table_2:row12:col1, Crawley_1977_table_2:row12:col2, Crawley_1977_table_2:row12:col3, Crawley_1977_table_2:row12:col4, Crawley_1977_table_2:row12:col5, Crawley_1977_table_2:row12:col6 |
| Total excretion | `Q44` · fe | 95.4 |  | 0.954 |  |  | llm_confirmed (0.6) | Crawley_1977_table_2:row13:col3, Crawley_1977_table_2:row13:col4, Crawley_1977_table_2:row13:col5, Crawley_1977_table_2:row13:col6 |
| half-life of exhalation of the carbon-14 | `Q57` · t1/2z | 1.5 | days | 1.296e+05 | s | h | toxin_unit_relink (0.85) | Crawley_1977:other_prose |
| half-life of initial transfer of the carbon-14 | `Q59` · t1/2α | 1.5 | days | 1.296e+05 | s | h | toxin_unit_relink (0.85) | Crawley_1977:other_prose |
| Lung Second component half-life (days) | `Q60` · t1/2β | 1.5 | days | 1.296e+05 | s | h | toxin_unit_relink (0.85) | Crawley_1977:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Lung' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row0:col1', 'Crawley_1977_table_2:row0:col2', 'Crawley_1977_table_2:row0:col3', 'Crawley_1977_table_2:row0:col4', 'Crawley_1977_table_2:row0:col5', 'Crawley_1977_table_2:row0:col6', 'Crawley_1977_table_2:row0:col7'])
- dropped unlinked row (NIL): 'Kidneys' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row1:col1', 'Crawley_1977_table_2:row1:col2', 'Crawley_1977_table_2:row1:col3', 'Crawley_1977_table_2:row1:col4', 'Crawley_1977_table_2:row1:col5', 'Crawley_1977_table_2:row1:col6', 'Crawley_1977_table_2:row1:col7'])
- dropped unlinked row (NIL): 'Ovaries' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row2:col1', 'Crawley_1977_table_2:row2:col2', 'Crawley_1977_table_2:row2:col3', 'Crawley_1977_table_2:row2:col4', 'Crawley_1977_table_2:row2:col5', 'Crawley_1977_table_2:row2:col6', 'Crawley_1977_table_2:row2:col7'])
- dropped unlinked row (NIL): 'Adrenals' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row3:col1', 'Crawley_1977_table_2:row3:col2', 'Crawley_1977_table_2:row3:col3', 'Crawley_1977_table_2:row3:col4', 'Crawley_1977_table_2:row3:col5', 'Crawley_1977_table_2:row3:col6', 'Crawley_1977_table_2:row3:col7'])
- dropped unlinked row (NIL): 'Spleen' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row4:col1', 'Crawley_1977_table_2:row4:col2', 'Crawley_1977_table_2:row4:col3', 'Crawley_1977_table_2:row4:col4', 'Crawley_1977_table_2:row4:col5', 'Crawley_1977_table_2:row4:col6', 'Crawley_1977_table_2:row4:col7'])
- dropped unlinked row (NIL): 'Heart' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row5:col1', 'Crawley_1977_table_2:row5:col2', 'Crawley_1977_table_2:row5:col3', 'Crawley_1977_table_2:row5:col4', 'Crawley_1977_table_2:row5:col5', 'Crawley_1977_table_2:row5:col6', 'Crawley_1977_table_2:row5:col7'])
- dropped unlinked row (NIL): 'Brain' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row6:col1', 'Crawley_1977_table_2:row6:col2', 'Crawley_1977_table_2:row6:col3', 'Crawley_1977_table_2:row6:col4', 'Crawley_1977_table_2:row6:col5', 'Crawley_1977_table_2:row6:col6', 'Crawley_1977_table_2:row6:col7'])
- dropped unlinked row (NIL): 'Liver' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row7:col1', 'Crawley_1977_table_2:row7:col2', 'Crawley_1977_table_2:row7:col3', 'Crawley_1977_table_2:row7:col4', 'Crawley_1977_table_2:row7:col5', 'Crawley_1977_table_2:row7:col6', 'Crawley_1977_table_2:row7:col7'])
- dropped unlinked row (NIL): 'Fat' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row8:col1', 'Crawley_1977_table_2:row8:col2', 'Crawley_1977_table_2:row8:col3', 'Crawley_1977_table_2:row8:col4', 'Crawley_1977_table_2:row8:col5', 'Crawley_1977_table_2:row8:col6', 'Crawley_1977_table_2:row8:col7'])
- unit_dimension_mismatch: 'Bone' → Q368 (unit '[time]' vs ontology '[length] ** 3') — route to review
- dropped unlinked row (NIL): 'Muscle' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row10:col1', 'Crawley_1977_table_2:row10:col2', 'Crawley_1977_table_2:row10:col3', 'Crawley_1977_table_2:row10:col4', 'Crawley_1977_table_2:row10:col5', 'Crawley_1977_table_2:row10:col6', 'Crawley_1977_table_2:row10:col7'])
- dropped unlinked row (NIL): 'GI tract' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row11:col1', 'Crawley_1977_table_2:row11:col2', 'Crawley_1977_table_2:row11:col3', 'Crawley_1977_table_2:row11:col4', 'Crawley_1977_table_2:row11:col5', 'Crawley_1977_table_2:row11:col6', 'Crawley_1977_table_2:row11:col7'])
- 'Total excretion' → Q44: printed without a unit and above 1 — read as a percentage
- dropped unlinked row (NIL): 'Total' — extend the ontology if this is a real PK parameter (source ['Crawley_1977_table_2:row14:col3', 'Crawley_1977_table_2:row14:col4', 'Crawley_1977_table_2:row14:col5', 'Crawley_1977_table_2:row14:col6'])
- salvaged Q57 ('half-life of exhalation of the carbon-14'=1.5) from results prose — parameter table was unreadable
- salvaged Q59 ('half-life of initial transfer of the carbon-14'=1.5) from results prose — parameter table was unreadable
- salvaged Q60 ('Lung Second component half-life (days)'=1.5) from results prose — parameter table was unreadable
- implicit units: 'Total in tissues' — the LLM proposed '%', whose dimension does not fit Q414; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Carbon-14 (14C)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record measures 'Carbon-14 (14C)', not potassium_cyanide — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q368 | fail | [length] ** 3 | days ([time]) | ['Crawley_1977_table_2:row9:col1', 'Crawley_1977_table_2:row9:col2', 'Crawley_1977_table_2:row9:col3', 'Crawley_1977_table_2:row9:col4', 'Crawley_1977_table_2:row9:col5', 'Crawley_1977_table_2:row9:col6', 'Crawley_1977_table_2:row9:col7'] |
| C5_unit_missing_Q414 | fail | [mass] |  | ['Crawley_1977_table_2:row12:col1', 'Crawley_1977_table_2:row12:col2', 'Crawley_1977_table_2:row12:col3', 'Crawley_1977_table_2:row12:col4', 'Crawley_1977_table_2:row12:col5', 'Crawley_1977_table_2:row12:col6'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpotassium_cyanide%5D%20PotassiumCyanide_Crawley1977_reference&amp;body=Drug%3A%20potassium_cyanide%0ARecord%3A%20PotassiumCyanide_Crawley1977_reference%0APaper%3A%20Crawley_1977%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_potassium_cyanide%2FPotassiumCyanide_Crawley1977_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 09:39 UTC</sub>
