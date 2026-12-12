<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Betamethasone phosphate&quot;,&quot;href&quot;:&quot;drugs/drug_betamethasone_phosphate/&quot;},{&quot;label&quot;:&quot;Jobe_2020 \u00b7 i_m_betamethasone_phosphate_plus_betamethasone_acetate&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Betamethasone phosphate — `BetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Betamethasone phosphate" model-id="BetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate" status="rejected" stale="false" population="reproductive age women" measured-compound="betamethasone" parameterization="apparent" topology="general_linear"></div>

## Citation
Jobe AH, Milad MA, Peppard T, Jusko WJ. Pharmacokinetics and Pharmacodynamics of Intramuscular and Oral Betamethasone and Dexamethasone in Reproductive Age Women in India. Clinical and translational science 13(2):391–399 (2020).
  ·  DOI: [10.1111/cts.12724](https://doi.org/10.1111/cts.12724)

## Population and dosing

**Population:** reproductive age women · condition healthy · age group adult.

**Dosing:** 6 mg, im, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed betamethasone phosphate, measured betamethasone.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_dexamethasone_phosphate tmax_dexamethasone_phosphate auct_dexamethasone_phosphate t1_2z_dexamethasone_phosphate clm_f_betamethasone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng/mL) | Cmax | 35.4 | ng/mL |
| Tmax (hour)a | tmax | 3.0 | hour |
| AUC0–24 (ng hour/mL) | AUCt | 473 | ng hour/mL |
| t1/2 (hour) | t1/2z | 59 | hour |
| Dex clearance is | CLm/F | 1.89 | fold greater than Beta |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_betamethasone_phosphate/BetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate/BetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.1). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has betamethasone, the second reading unknown; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng/mL) | `Q32` · Cmax | 35.4 | ng/mL | 3.54e-05 | kg/m3 | ng/ml | exact (1) | Jobe_2020_table_2:row1:col3 |
| Tmax (hour)a | `Q56` · tmax | 3.0 | hour | 1.08e+04 | s | h | llm_confirmed (0.6) | Jobe_2020_table_2:row2:col3 |
| AUC0–24 (ng hour/mL) | `Q19` · AUCt | 473 | ng hour/mL | 1.703 | kg*s/m3 | (h·ng)/ml | llm (0.6) | Jobe_2020_table_2:row3:col3 |
| t1/2 (hour) | `Q57` · t1/2z | 59 | hour | 2.124e+05 | s | h | half_life_rule (0.95) | Jobe_2020_table_2:row7:col3 |
| Dex clearance is | `Q351` · CLm/F | 1.89 | fold greater than Beta |  |  | fold greater than Beta | boundary (0.8) | Jobe_2020:discussion_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Number of PD curves'; source reconciliation required
- table representations disagree for 'Hour 0 fasted (mg/dL)'; source reconciliation required
- table representations disagree for 'Cmax (mg/dL)'; source reconciliation required
- table representations disagree for 'Number censored'; source reconciliation required
- table representations disagree for 'Hour 0 (µg/mL)'; source reconciliation required
- table representations disagree for 'Cmin (µg/mL)'; source reconciliation required
- dropped unlinked row (NIL): 'Number of PD curves' — extend the ontology if this is a real PK parameter (source ['cts12724-tbl-0003:row1:col3'])
- dropped biomarker row 'Hour 0 fasted (mg/dL)' → Q75 (glucose) — the endogenous biomarker's turnover belongs to scholarpd, not the drug's PK model (source ['cts12724-tbl-0003:row3:col3'])
- dropped biomarker row 'Cmax (mg/dL)' → Q32 (glucose) — the endogenous biomarker's turnover belongs to scholarpd, not the drug's PK model (source ['cts12724-tbl-0003:row4:col3'])
- dropped unlinked row (NIL): 'Number censored' — extend the ontology if this is a real PK parameter (source ['cts12724-tbl-0003:row6:col3', 'cts12724-tbl-0003:row13:col3'])
- dropped biomarker row 'Hour 0 (µg/mL)' → Q75 (cortisol) — the endogenous biomarker's turnover belongs to scholarpd, not the drug's PK model (source ['cts12724-tbl-0003:row10:col3'])
- dropped biomarker row 'Cmin (µg/mL)' → Q36 (cortisol) — the endogenous biomarker's turnover belongs to scholarpd, not the drug's PK model (source ['cts12724-tbl-0003:row11:col3'])
- dropped unlinked row (NIL): 'Number of PK curves' — extend the ontology if this is a real PK parameter (source ['Jobe_2020_table_2:row0:col3'])
- dropped duplicate Q19 ('AUC0–96 (ng·hr/mL)', value '701') — already have one for this compound
- salvaged Q22 ('Dex clearance is'=1.89) from results prose — parameter table was unreadable
- implicit units: 'Dex clearance is' — the LLM proposed '1/h', whose dimension does not fit Q22; left unset
- metabolite betamethasone: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=betamethasone
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'i.m. betamethasone phosphate plus betamethasone acetate' subgroup of Jobe_2020 (paper reports 3 populations: i.m. betamethasone phosphate, i.m. betamethasone phosphate plus betamethasone acetate, oral betamethasone phosphate)
- row roles: 10 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=noncompartmental; 12/12 row label(s) assigned, 0 linked by role; re-tagged dexamethasone→glucose ×4, betamethasone→glucose ×6, dexamethasone→cortisol ×4, betamethasone→cortisol ×6, dexamethasone→dexamethasone phosphate ×10, betamethasone→dexamethasone phosphate ×15
- molar mass: none of 1 PubChem candidate(s) is 'dexamethasone' (LLM) — left in mass units
- molar mass: none found for 'dexamethasone' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'betamethasone', not betamethasone_phosphate — the review values are the parent's

**Extraction notes:**
- table cts12724-tbl-0003: unparsed_numeric_cell
- table cts12724-tbl-0003: representations disagree; selected evidence retained, not merged
- table Jobe_2020_table_2: ambiguous_numeric_format
- companion parameter table 2 transcribed (40 record(s))
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.1 (1/10 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['betamethasone phosphate', 'betamethasone', 'hydrolysis'], ['dexamethasone phosphate', 'dexamethasone', 'hydrolysis']] | [['betamethasone phosphate', 'betamethasone', 'hydrolysis'], ['dexamethasone phosphate', 'dexamethasone', 'hydrolysis'], ['betamethasone acetate', 'betamethasone', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[auc0-24]` | 473 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax].value` | 35.4 | 199.9 | mismatch |
| `gpt-oss-120b` | `parameters[cmin]` |  | 4.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[dex clearance is]` | 1.89 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` | 59 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax (hour)a]` | 3.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | betamethasone | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Jobe_2020_table_2:row3:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Jobe_2020_table_2:row1:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['Jobe_2020_table_2:row2:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Jobe_2020_table_2:row7:col3'] |
| C5_unit_missing_Q351 | fail | [length] ** 3 / [time] | fold greater than Beta | ['Jobe_2020:discussion_prose'] |
| C7_apparent_coherence | pass |  |  |  |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbetamethasone_phosphate%5D%20BetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate&amp;body=Drug%3A%20betamethasone_phosphate%0ARecord%3A%20BetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate%0APaper%3A%20Jobe_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_betamethasone_phosphate%2FBetamethasonePhosphate_Jobe2020_i_m_betamethasone_phosphate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 22:23 UTC</sub>
