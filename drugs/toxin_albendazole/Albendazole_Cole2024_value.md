<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Albendazole&quot;,&quot;href&quot;:&quot;drugs/toxin_albendazole/&quot;},{&quot;label&quot;:&quot;Cole_2024 \u00b7 value&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Albendazole_Castro2009_reference&quot;,&quot;label&quot;:&quot;Castro_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_albendazole/Albendazole_Castro2009_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Albendazole_Dai2025_reference&quot;,&quot;label&quot;:&quot;Dai_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_albendazole/Albendazole_Dai2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Albendazole_Fimbo2023_reference&quot;,&quot;label&quot;:&quot;Fimbo_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_albendazole/Albendazole_Fimbo2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Albendazole_Shah2023_value&quot;,&quot;label&quot;:&quot;Shah_2023_value&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_albendazole/Albendazole_Shah2023_value.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Albendazole — `Albendazole_Cole2024_value`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit pmol/min/mg ([substance] / [time] / [mass]) vs [mass] / [time].

<div class="pk-model-meta" hidden drug="Albendazole" model-id="Albendazole_Cole2024_value" status="rejected" stale="false" population="healthy adult volunteers, children, and breastfeeding women" measured-compound="Albendazole sulfoxide" parameterization="mechanistic" topology="1C"></div>

## Citation
Cole S, Malamatari M, Butler A, Arshad M, Kerwash E. Investigation of a fully mechanistic physiologically based pharmacokinetics model of absorption to support predictions of milk concentrations in breastfeeding women and the exposure of infants: A case study for albendazole. CPT: pharmacometrics & systems pharmacology 13(11):1990–2001 (2024).
  ·  DOI: [10.1002/psp4.13260](https://doi.org/10.1002/psp4.13260)

## Population and dosing

**Population:** healthy adult volunteers, children, and breastfeeding women · condition healthy · age group mixed.

**Dosed compound ≠ measured compound:** dosed Albendazole, measured Albendazole sulfoxide.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_albendazole_sulfoxide equation_variable_albendazole_sulfoxide kp_albendazole_sulfoxide fu_albendazole_sulfoxide v_albendazole_sulfoxide km_albendazole_sulfoxide vmax_albendazole_sulfoxide clr_albendazole_sulfoxide theta_vmax_cyp3a4_albendazole_sulfoxide theta_q3_cyp3a4_albendazole_sulfoxide kabs_albendazole_sulfoxide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Molecular weight | MW | 281.34 |  |
| Log P | equation variable | 1.15 |  |
| Blood/Plasma | Kp | 0.77 |  |
| PPB (Fu) | fu | 0.3 | Fu |
| V d (L/kg) | V | 1.0 | L/kg |
| Km μM | Km | 3.59 |  |
| FMO3 V max pmol/min/mg | Vmax | 768 | pmol/min/mg |
| Clrenal (L/h) | CLR | 0.49 | L/h |
| theta_vmax_cyp3a4 | theta_vmax_cyp3a4 | 2200 |  |
| theta_q3_cyp3a4 | theta_q3_cyp3a4 | 0.0823 |  |
| Ka | kabs | 0.7082 | /h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_albendazole/Albendazole_Cole2024_value/Albendazole_Cole2024_value_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.13). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit pmol/min/mg ([substance] / [time] / [mass]) vs [mass] / [time].**

A reported unit could not be converted (fu and Vmax), so that value has no SI equivalent. None of the extracted parameters is albendazole's own; they describe Albendazole sulfoxide. Extracted — Albendazole sulfoxide: MW 281, Kp 0.77, fu 0.3 Fu, V 1 L/kg, Km 3.59, Vmax 768 pmol/min/mg, CLR 0.49 L/h, kabs 0.708 /h.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which molecule was measured: this record has Albendazole sulfoxide, the second reading albendazole; it also differs on 19 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Molecular weight | `Q374` · MW | 281.34 |  |  |  |  | exact (1) | psp413260-tbl-0001:row2:col1, psp413260-tbl-0001:row30:col1 |
| Log P | `Q900` · equation variable | 1.15 |  | 1.15 |  |  | llm (0.6) | psp413260-tbl-0001:row3:col1, psp413260-tbl-0001:row31:col1 |
| Blood/Plasma | `Q410` · Kp | 0.77 |  |  |  |  | llm (0.6) | psp413260-tbl-0001:row6:col1, psp413260-tbl-0001:row34:col1 |
| PPB (Fu) | `Q46` · fu | 0.3 | Fu |  |  | fu | llm (0.6) | psp413260-tbl-0001:row7:col1, psp413260-tbl-0001:row35:col1 |
| V d (L/kg) | `Q61` · V | 1.0 | L/kg | 0.07 | m3 | l/kg | space_fold (0.95) | psp413260-tbl-0001:row21:col1, psp413260-tbl-0001:row39:col1 |
| Km μM | `Q1` · Km | 3.59 |  |  |  |  | llm_confirmed (0.6) | psp413260-tbl-0001:row25:col1, psp413260-tbl-0001:row27:col1 |
| FMO3 V max pmol/min/mg | `Q66` · Vmax | 768 | pmol/min/mg |  |  | pM/(min·mg) | llm (0.6) | psp413260-tbl-0001:row26:col1 |
| Clrenal (L/h) | `Q26` · CLR | 0.49 | L/h | 1.361e-07 | m3/s | l/h | llm (0.6) | psp413260-tbl-0001:row44:col1 |
| theta_vmax_cyp3a4 | `Q900` · theta_vmax_cyp3a4 | 2200 |  |  |  |  |  | psp413260-tbl-0001:row24:col1 |
| theta_q3_cyp3a4 | `Q900` · theta_q3_cyp3a4 | 0.0823 |  |  |  |  |  | psp413260-tbl-0001:row42:col1 |
| Ka | `Q49` · kabs | 0.7082 | /h | 0.0001967 | 1/s | 1/h | review_gapfill (0.7) | Fimbo_2023:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Molecular weight'; source reconciliation required
- table representations disagree for 'Log P'; source reconciliation required
- table representations disagree for 'Blood/Plasma'; source reconciliation required
- table representations disagree for 'PPB (Fu)'; source reconciliation required
- table representations disagree for 'Papps ×10−4 cm s−1'; source reconciliation required
- table representations disagree for 'Solubility @pH 6.8 μg/mL'; source reconciliation required
- table representations disagree for 'Bile micelle partition coefficients'; source reconciliation required
- table representations disagree for 'Supersaturation ratio'; source reconciliation required
- table representations disagree for 'Particle size (μm)'; source reconciliation required
- table representations disagree for 'V d (L/kg)'; source reconciliation required
- table representations disagree for 'Milk/plasma'; source reconciliation required
- table representations disagree for 'CYP3A4 V max pmol/min/mg'; source reconciliation required
- table representations disagree for 'Km μM'; source reconciliation required
- table representations disagree for 'FMO3 V max pmol/min/mg'; source reconciliation required
- table representations disagree for 'Microsome binding fu'; source reconciliation required
- table representations disagree for 'Kps method'; source reconciliation required
- table representations disagree for 'CYP3A4 Clint μL/min/рmol'; source reconciliation required
- table representations disagree for 'Microsome binding Fu'; source reconciliation required
- table representations disagree for 'Clrenal (L/h)'; source reconciliation required
- dropped unlinked row (NIL): 'Papps ×10−4 cm s−1' — extend the ontology if this is a real PK parameter (source ['psp413260-tbl-0001:row10:col1'])
- dropped unlinked row (NIL): 'Solubility @pH 6.8 μg/mL' — extend the ontology if this is a real PK parameter (source ['psp413260-tbl-0001:row11:col1'])
- dropped unlinked row (NIL): 'Bile micelle partition coefficients' — extend the ontology if this is a real PK parameter (source ['psp413260-tbl-0001:row12:col1'])
- dropped unlinked row (NIL): 'Supersaturation ratio' — extend the ontology if this is a real PK parameter (source ['psp413260-tbl-0001:row14:col1'])
- dropped unlinked row (NIL): 'Particle size (μm)' — extend the ontology if this is a real PK parameter (source ['psp413260-tbl-0001:row16:col1'])
- dropped unlinked row (NIL): 'Milk/plasma' — extend the ontology if this is a real PK parameter (source ['psp413260-tbl-0001:row22:col1', 'psp413260-tbl-0001:row40:col1'])
- unit_dimension_mismatch: 'FMO3 V max pmol/min/mg' → Q66 (unit '[substance] / [time] / [mass]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q46 ('Microsome binding fu', value '0.89') — already have one for this compound
- dropped duplicate Q410 ('Kps method', value '3') — already have one for this compound
- dropped duplicate Q46 ('Microsome binding Fu', value '1.0') — already have one for this compound
- covariate effect for Q3 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Albendazole sulfoxide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- pharmacogenetic covariate 'theta_vmax_cyp3a4' (cyp3a4) — PGx domain
- pharmacogenetic covariate 'theta_q3_cyp3a4' (cyp3a4) — PGx domain
- status held at "Needs review" — not promoted
- population split: 'value' subgroup of Cole_2024 (paper reports 6 populations: albendazole, albendazole sulfoxide, observed27, observed28, observed29, value)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Fimbo_2023's review values (primary lacked it)

**Extraction notes:**
- table psp413260-tbl-0001: unparsed_numeric_cell
- table psp413260-tbl-0001: representations disagree; selected evidence retained, not merged
- table Cole_2024_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (13 record(s))
- table Cole_2024_table_3: multiple_interval_summaries
- table Cole_2024_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (14 record(s))
- table Cole_2024_table_5: unparsed_numeric_cell
- transposed table Cole_2024_table_5: logical view retains original source coordinates
- companion parameter table 5 transcribed (8 record(s))
- LLM selected parameter table(s) 1, 2, 3, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.13 (3/23 fields) | 20 |

<details><summary>20 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[blood/plasma]` | 0.77 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clrenal]` | 0.49 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clrenal]` |  | 0.49 | only_one_extracted |
| `gpt-oss:120b` | `parameters[fmo3 v max]` | 768 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[fmo3 v max]` |  | 768 | only_one_extracted |
| `gpt-oss:120b` | `parameters[km um]` | 3.59 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[km um]` |  | 3.59 | only_one_extracted |
| `gpt-oss:120b` | `parameters[log p]` | 1.15 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[log p]` |  | 1.15 | only_one_extracted |
| `gpt-oss:120b` | `parameters[molecular weight]` | 281.34 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[molecular weight]` |  | 281.34 | only_one_extracted |
| `gpt-oss:120b` | `parameters[ppb]` | 0.3 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[ppb]` |  | 0.3 | only_one_extracted |
| `gpt-oss:120b` | `parameters[theta_q3_cyp3a4]` | 0.0823 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[theta_q3_cyp3a4]` |  | 0.0823 | only_one_extracted |
| `gpt-oss:120b` | `parameters[theta_vmax_cyp3a4]` | 2200 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[theta_vmax_cyp3a4]` |  | 2200 | only_one_extracted |
| `gpt-oss:120b` | `parameters[v d]` | 1.0 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[v d]` |  | 1.0 | only_one_extracted |
| `gpt-oss:120b` | `screen.primary_analyte` | Albendazole sulfoxide | albendazole | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['psp413260-tbl-0001:row44:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Fimbo_2023:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['psp413260-tbl-0001:row21:col1', 'psp413260-tbl-0001:row39:col1'] |
| C5_dimension_Q66 | fail | [mass] / [time] | pmol/min/mg ([substance] / [time] / [mass]) | ['psp413260-tbl-0001:row26:col1'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['psp413260-tbl-0001:row25:col1', 'psp413260-tbl-0001:row27:col1'] |
| C5_unit_missing_Q374 | fail | [mass] / [substance] |  | ['psp413260-tbl-0001:row2:col1', 'psp413260-tbl-0001:row30:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 70 L | ['psp413260-tbl-0001:row21:col1', 'psp413260-tbl-0001:row39:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balbendazole%5D%20Albendazole_Cole2024_value&amp;body=Drug%3A%20albendazole%0ARecord%3A%20Albendazole_Cole2024_value%0APaper%3A%20Cole_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_albendazole%2FAlbendazole_Cole2024_value%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 16:27 UTC</sub>
