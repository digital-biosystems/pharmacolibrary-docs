<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;zidovudine&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/&quot;},{&quot;label&quot;:&quot;von_2009 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Zidovudine_Fauchet2013_reference&quot;,&quot;label&quot;:&quot;Fauchet_2013_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/Zidovudine_Fauchet2013_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Zidovudine_Fauchet2013_reference&quot;,&quot;label&quot;:&quot;Fauchet_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/Zidovudine_Fauchet2013_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Tang_2026_AZT&quot;,&quot;label&quot;:&quot;Tang_2026 \u00b7 AZT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/pd_Tang_2026_AZT.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Tang_2026_AZT_DP&quot;,&quot;label&quot;:&quot;Tang_2026 \u00b7 AZT-DP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/pd_Tang_2026_AZT_DP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Tang_2026_AZT_MP&quot;,&quot;label&quot;:&quot;Tang_2026 \u00b7 AZT-MP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/pd_Tang_2026_AZT_MP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Tang_2026_AZT_TP&quot;,&quot;label&quot;:&quot;Tang_2026 \u00b7 AZT-TP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_zidovudine/pd_Tang_2026_AZT_TP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# zidovudine — `Zidovudine_von2009_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C8 unreachable/orphan compartment or unlinked metabolite; parameter(s) whose unit cannot belong to their code left out: 'Vb [L]' 5.4 L ≠ Q54.

<div class="pk-model-meta" hidden drug="zidovudine" model-id="Zidovudine_von2009_reference" status="rejected" stale="false" population="HIV infected patients" measured-compound="zidovudine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
von Kleist M, Huisinga W. Pharmacokinetic-pharmacodynamic relationship of NRTIs and its connection to viral escape: an example based on zidovudine. European journal of pharmaceutical sciences : official journal of the European Federation for Pharmaceutical Sciences 36(4-5):532–543 (2009).
  ·  DOI: [10.1016/j.ejps.2008.12.010](https://doi.org/10.1016/j.ejps.2008.12.010)

## Population and dosing

**Population:** HIV infected patients · condition HIV infection · age group adult.

**Dosing:** 100, 300, 600 mg, oral, multiple, every 4 h.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 3 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_zidovudine fab_zidovudine fu_zidovudine kabs_zidovudine theta_q331_um_zidovudine_monophosphate theta_q321_um_dtmp theta_q1_um_dtmp"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL [L/min] | CL | 1.56 | L/min |
| F | Fab | 0.64 |  |
| fu^P | fu | 0.75 |  |
| k_A [min⁻¹] | kabs | 0.022 | min⁻¹ |
| theta_q331_um | theta_q331_um | 30 |  |
| theta_q321_um | theta_q321_um | 9 |  |
| theta_q1_um | theta_q1_um | 0.32 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_zidovudine/Zidovudine_von2009_reference/Zidovudine_von2009_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.412), qwen3.8-27b (not confirmed, agreement 0.353). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite; parameter(s) whose unit cannot belong to their code left out: 'Vb [L]' 5.4 L ≠ Q54.**

Extracted — zidovudine: CL 1.56 L/min, Fab 0.64, fu 0.75, kabs 0.022 min⁻¹.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has zidovudine, the second reading AZT; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL [L/min] | `Q22` · CL | 1.56 | L/min | 2.6e-05 | m3/s | l/min | llm_confirmed (0.6) | von_2009_table_p4_1:row4:col1, von_2009_table_p4_1:row4:col4 |
| F | `Q40` · Fab | 0.64 |  |  |  |  | exact (1) | von_2009_table_p4_1:row6:col1 |
| fu^P | `Q46` · fu | 0.75 |  | 0.75 |  |  | llm_confirmed (0.6) | von_2009_table_p4_1:row7:col1, von_2009_table_p4_1:row7:col4 |
| k_A [min⁻¹] | `Q49` · kabs | 0.022 | min⁻¹ | 0.0003667 | 1/s | 1/min | llm_confirmed (0.6) | von_2009_table_p4_1:row9:col1, von_2009_table_p4_1:row9:col4 |
| theta_q331_um | `Q900` · theta_q331_um | 30 |  |  |  |  |  | von_2009_table_p4_1:row8:col1, von_2009_table_p4_1:row8:col4 |
| theta_q321_um | `Q900` · theta_q321_um | 9 |  |  |  |  |  | von_2009_table_p4_1:row11:col1, von_2009_table_p4_1:row11:col4 |
| theta_q1_um | `Q900` · theta_q1_um | 0.32 |  |  |  |  |  | von_2009_table_p4_1:row12:col1, von_2009_table_p4_1:row12:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'param.' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Vb [L]' → Q54 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'Vb [L]' left out of the parameters: its unit 'L' cannot be Q54 (Qb) — see dimension_conflicts
- dropped unlinked row (NIL): 'VT-cell [fL/cell]' — extend the ontology if this is a real PK parameter (source ['von_2009_table_p4_1:row2:col1'])
- dropped unlinked row (NIL): 'B:P' — extend the ontology if this is a real PK parameter (source ['von_2009_table_p4_1:row5:col1', 'von_2009_table_p4_1:row5:col4'])
- NIL: refused to back-fill base 'CLb' from footnote/prose loose number 5.4 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 800 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 140 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- covariate effect for Q331 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q321 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q1 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=zidovudine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- pharmacogenetic covariate 'theta_q331_um' (um) — PGx domain
- pharmacogenetic covariate 'theta_q321_um' (um) — PGx domain
- pharmacogenetic covariate 'theta_q1_um' (um) — PGx domain
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 13/13 row label(s) assigned, 8 linked by role; re-tagged parent→zidovudine monophosphate ×2, parent→dTMP ×4
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table von_2009_table_p4_1: unparsed_numeric_cell
- table von_2009_table_1: unknown_column_role
- table von_2009_table_1: ragged_grid
- table von_2009_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (2 record(s))
- table von_2009_table_2: unknown_column_role
- table von_2009_table_2: ragged_grid
- companion parameter table 2 transcribed (3 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.412 (7/17 fields) | 10 |
| `qwen3.8-27b` | not confirmed | 0.353 (6/17 fields) | 11 |

<details><summary>21 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['zidovudine', 'zidovudine monophosphate', 'metabolism'], ['zidovudine monophosphate', 'zidovudine diphosphate', 'metabolism'], ['zidovudine diphosphate', 'zidovudine triphosphate', 'metabolism']] | [['azt', 'azt-mp', 'metabolism'], ['azt-mp', 'azt-dp', 'interconversion'], ['azt-dp', 'azt-tp', 'interconversion']] | mismatch |
| `gpt-oss-120b` | `parameters[b:p].parameter_id` | Q900 | Q410 | mismatch |
| `gpt-oss-120b` | `parameters[fu^p]` |  | 1.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_um]` |  | 2.42 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_um]` | 4.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_um]` | 2.42 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q331_um]` |  | 1.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vt-cell [fl/cell]]` |  | 140 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | zidovudine | AZT | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | zidovudine | AZT | mismatch |
| `qwen3.8-27b` | `model.links` | [['zidovudine (azt)', 'zidovudine monophosphate (azt-mp)', 'metabolism'], ['zidovudine monophosphate (azt-mp)', 'zidovudine diphosphate (azt-dp)', 'metabolism'], ['zidovudine diphosphate (azt-dp)', 'zidovudine triphosphate (azt-tp)', 'metabolism']] | [['zidovudine', 'zidovudine monophosphate', 'metabolism'], ['zidovudine monophosphate', 'zidovudine diphosphate', 'metabolism'], ['zidovudine diphosphate', 'zidovudine triphosphate', 'metabolism']] | mismatch |
| `qwen3.8-27b` | `parameters[b:p]` | 0.071 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[fu^p]` | 1.1 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q1_um]` |  | 1.4 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q1_um]` | 2.42 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q1_um]` | 4.1 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q331_um]` |  | 2.42 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q350_um]` | 1.4 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[vb [l]].parameter_id` | Q61 | Q54 | mismatch |
| `qwen3.8-27b` | `screen.dose_compound` | zidovudine (AZT) | zidovudine | mismatch |
| `qwen3.8-27b` | `screen.primary_analyte` | zidovudine (AZT) | zidovudine | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['von_2009_table_p4_1:row4:col1', 'von_2009_table_p4_1:row4:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['von_2009_table_p4_1:row9:col1', 'von_2009_table_p4_1:row9:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.56 | ['von_2009_table_p4_1:row4:col1', 'von_2009_table_p4_1:row4:col4'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none', 'none'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 93.6 L/h | ['von_2009_table_p4_1:row4:col1', 'von_2009_table_p4_1:row4:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzidovudine%5D%20Zidovudine_von2009_reference&amp;body=Drug%3A%20zidovudine%0ARecord%3A%20Zidovudine_von2009_reference%0APaper%3A%20von_2009%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_zidovudine%2FZidovudine_von2009_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 16:15 UTC</sub>
