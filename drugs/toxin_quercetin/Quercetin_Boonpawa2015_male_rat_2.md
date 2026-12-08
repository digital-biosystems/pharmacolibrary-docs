<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quercetin&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/&quot;},{&quot;label&quot;:&quot;Boonpawa_2015 \u00b7 male_rat_2&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_gl&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_gl&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_gl.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_p188&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_p188&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_p188.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quercetin — `Quercetin_Boonpawa2015_male_rat_2`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Quercetin" model-id="Quercetin_Boonpawa2015_male_rat_2" status="rejected" stale="false" population="individual human subjects (20 donors) and average human" measured-compound="Quercetin-3´-O-glucuronide" parameterization="mechanistic" topology="1C"></div>

## Citation
Boonpawa R, Moradi N, Spenkelink A, Rietjens IM, Punt A. Use of physiologically based kinetic (PBK) modeling to study interindividual human variation and species differences in plasma concentrations of quercetin and its metabolites. Biochemical pharmacology 98(4):690–702 (2015).
  ·  DOI: [10.1016/j.bcp.2015.09.022](https://doi.org/10.1016/j.bcp.2015.09.022)

## Population and dosing

**Population:** individual human subjects (20 donors) and average human · condition healthy · age group adult · n = 20.

**Dosing:** 0.4, 12 mg/kg bw, oral, single.

**Dosed compound ≠ measured compound:** dosed Quercetin (as quercetin glycosides from onion intake), measured Quercetin-3´-O-glucuronide.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kuptake_quercetin_3_o_glucuronide kexcr_quercetin_3_o_glucuronide equation_variable_quercetin_3_o_glucuronide kmet_quercetin_3_o_glucuronide v_quercetin_3_o_glucuronide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Uptake rate of quercetin (h-1) [20] | kuptake | 5.32 |  |
| Biliary excretion (h-1) | kexcr | 16 | h-1 |
| quercetin-3-O-glucuronide | equation variable | 0.34 |  |
| glucuronidation of QG or QGM | kmet | 13 |  |
| blood (approximately) | V | 250.0 | µL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quercetin/Quercetin_Boonpawa2015_male_rat_2/Quercetin_Boonpawa2015_male_rat_2_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.455). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

None of the extracted parameters is quercetin's own; they describe Quercetin-3´-O-glucuronide. Extracted — Quercetin-3´-O-glucuronide: kuptake 5.32, kexcr 16 h-1, kmet 13, V 250 µL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Quercetin (as quercetin glycosides from onion intake), the second reading Quercetin; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Uptake rate of quercetin (h-1) [20] | `Q349` · kuptake | 5.32 |  |  |  |  | llm (0.6) | Boonpawa_2015_table_10:row0:col2 |
| Biliary excretion (h-1) | `Q50` · kexcr | 16 | h-1 | 0.004444 | 1/s | 1/h | llm_corrected (0.6) | Boonpawa_2015_table_10:row1:col2 |
| quercetin-3-O-glucuronide | `Q900` · equation variable | 0.34 |  | 0.34 |  |  | llm (0.6) | Boonpawa_2015_table_10:row7:col2, Boonpawa_2015_table_10:row14:col2 |
| glucuronidation of QG or QGM | `Q51` · kmet | 13 |  |  |  |  | llm (0.6) | Boonpawa_2015_table_10:row24:col2, Boonpawa_2015_table_10:row29:col2 |
| blood (approximately) | `Q61` · V | 250.0 | µL | 2.5e-07 | m3 | L | review_gapfill (0.7) | Domínguez_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Uptake rate of quercetin (h-1) [20]'; source reconciliation required
- table representations disagree for 'Biliary excretion (h-1)'; source reconciliation required
- table representations disagree for 'Urinary excretion (h-1)'; source reconciliation required
- table representations disagree for 'Intestinal enterocyte efflux (L/h)'; source reconciliation required
- table representations disagree for 'quercetin-7-O-glucuronide'; source reconciliation required
- table representations disagree for 'quercetin-3-O-glucuronide'; source reconciliation required
- table representations disagree for "quercetin-3'-O-glucuronide"; source reconciliation required
- table representations disagree for "quercetin-4'-O-glucuronide"; source reconciliation required
- table representations disagree for 'quercetin-7-O-sulfate'; source reconciliation required
- table representations disagree for "quercetin-3'-O-sulfate"; source reconciliation required
- table representations disagree for "3'-O-methylquercetin"; source reconciliation required
- table representations disagree for "4'-O-methylquercetin"; source reconciliation required
- table representations disagree for 'sulfation of QG or QGM'; source reconciliation required
- table representations disagree for 'methylation of QG or QGS'; source reconciliation required
- table representations disagree for 'glucuronidation of QG or QGM'; source reconciliation required
- table representations disagree for 'methylation of QdiG'; source reconciliation required
- dropped duplicate Q50 ('Urinary excretion (h-1)', value '6.5') — already have one for this compound
- dropped PD-category row 'Intestinal enterocyte efflux (L/h)' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Boonpawa_2015_table_10:row3:col2'])
- dropped unlinked row (NIL): 'quercetin-7-O-glucuronide' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row6:col2', 'Boonpawa_2015_table_10:row13:col2'])
- dropped duplicate Q900 ("quercetin-3'-O-glucuronide", value '0.61') — already have one for this compound
- dropped unlinked row (NIL): "quercetin-4'-O-glucuronide" — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row9:col2'])
- dropped unlinked row (NIL): 'quercetin-7-O-sulfate' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row10:col2'])
- dropped unlinked row (NIL): "quercetin-3'-O-sulfate" — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row11:col2', 'Boonpawa_2015_table_10:row18:col2'])
- dropped unlinked row (NIL): "3'-O-methylquercetin" — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row19:col2'])
- dropped unlinked row (NIL): "4'-O-methylquercetin" — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row20:col2'])
- dropped duplicate Q900 ('sulfation of QG or QGM', value '2.2') — already have one for this compound
- dropped unlinked row (NIL): 'methylation of QG or QGS' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_10:row23:col2', 'Boonpawa_2015_table_10:row28:col2'])
- dropped duplicate Q51 ('methylation of QdiG', value '87') — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 297)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Quercetin-3´-O-glucuronide
- status held at "Needs review" — not promoted
- population split: 'male rat‡' subgroup of Boonpawa_2015 (paper reports 40 populations: 3'-o-methylquercetin, 4'-o-methylquercetin, fu3, h0120, h0164, h0177, h0205, h0208, h0217, h0220, h0236, h0238, h0251, h0270, h0291, h0311, h0420, h0422, h0428, h0432, h0438, h0441, h0442, human, logp1, male rat, male rat‡, pka2, quercetin-3'-o-glucuronide, quercetin-3'-o-sulfate, quercetin-3-o-glucuronide, quercetin-4'-o-glucuronide, quercetin-7-o-glucuronide, quercetin-7-o-sulfate, r4, tissue:blood partition coefficients5 kidney, tissue:blood partition coefficients5 liver, tissue:blood partition coefficients5 rapidly perfused tissue, tissue:blood partition coefficients5 slowly perfused tissue, tissue:blood partition coefficients5 small intestine)
- molar mass: none found for 'Quercetin-3´-O-glucuronide' — its concentrations stay mass-only
- gap-filled Q61 (V) from Domínguez_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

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
| `gpt-oss-120b` | not confirmed | 0.455 (5/11 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[glucuronidation of qg or qgm].parameter_id` | Q51 | Q45 | mismatch |
| `gpt-oss-120b` | `parameters[intestinal enterocyte efflux]` |  | 0.17 | only_one_extracted |
| `gpt-oss-120b` | `parameters[quercetin-3-o-glucuronide]` | 0.34 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[sulfation of qg or qgm]` |  | 2.2 | only_one_extracted |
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
| C5_dimension_Q50 | pass | 1 / [time] |  | ['Boonpawa_2015_table_10:row1:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Domínguez_2021:review'] |
| C5_unit_missing_Q349 | fail | 1 / [time] |  | ['Boonpawa_2015_table_10:row0:col2'] |
| C5_unit_missing_Q51 | fail | 1 / [time] |  | ['Boonpawa_2015_table_10:row24:col2', 'Boonpawa_2015_table_10:row29:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.00025 L | ['Domínguez_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquercetin%5D%20Quercetin_Boonpawa2015_male_rat_2&amp;body=Drug%3A%20quercetin%0ARecord%3A%20Quercetin_Boonpawa2015_male_rat_2%0APaper%3A%20Boonpawa_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quercetin%2FQuercetin_Boonpawa2015_male_rat_2%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 03:48 UTC</sub>
