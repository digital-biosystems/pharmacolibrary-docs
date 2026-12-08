<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Selegiline&quot;,&quot;href&quot;:&quot;drugs/toxin_selegiline/&quot;},{&quot;label&quot;:&quot;Puttrevu_2020 \u00b7 dms&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Selegiline_Barrett1996v3_reference&quot;,&quot;label&quot;:&quot;Barrett_1996_3_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_selegiline/Selegiline_Barrett1996v3_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Selegiline_Mahmood1994_reference&quot;,&quot;label&quot;:&quot;Mahmood_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_selegiline/Selegiline_Mahmood1994_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Selegiline_Mahmood1997_reference&quot;,&quot;label&quot;:&quot;Mahmood_1997_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_selegiline/Selegiline_Mahmood1997_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Selegiline — `Selegiline_Puttrevu2020_dms`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Selegiline metabolites Methamphetamine and Desmethyl selegiline are unlinked compartments with no parameter values, causing rejection due to disconnected model topology.

<div class="pk-model-meta" hidden drug="Selegiline" model-id="Selegiline_Puttrevu2020_dms" status="rejected" stale="false" population="Healthy adults, elderly, renal/hepatic impaired, adolescents (virtual populations)" measured-compound="Selegiline" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Puttrevu SK, Arora S, Polak S, Patel NK. Physiologically Based Pharmacokinetic Modeling of Transdermal Selegiline and Its Metabolites for the Evaluation of Disposition Differences between Healthy and Special Populations. Pharmaceutics 12(10) (2020).
  ·  DOI: [10.3390/pharmaceutics12100942](https://doi.org/10.3390/pharmaceutics12100942)

## Population and dosing

**Population:** Healthy adults, elderly, renal/hepatic impaired, adolescents (virtual populations) · condition healthy | special populations (renal impairment, hepatic impairment) · age group mixed.

**Dosing:** 6, 7.5, 9, 12, 20, 30 mg, transdermal, multiple, every 24 h.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_selegiline q_selegiline qh_selegiline fu_selegiline auct_selegiline auclast_selegiline kd_selegiline auc_selegiline auc_dose_selegiline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Hepatic Intrinsic Clearance (L/h) | CL | 350.19 | L/h |
| Cardiac Output (L/h) | Q | 0.47 | L/h |
| Hepatic Blood Flow (L/h) | QH | 35.36 | L/h |
| Fraction Unbound (fu) | fu | 0.9504 | fu |
| Healthy / AUC0–24 h | AUCt | 8.14 | ng·h/mL |
| Healthy / AUCLast Dose | AUClast | 115.26 | ng·h/mL |
| SRI / AR | KD | 40.58 |  |
| CP-C / AUC0–24 h | AUC | 3.81 | ng·h/mL |
| CP-C / AUCLast Dose | AUC/dose | 258.65 | ng·h/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_selegiline/Selegiline_Puttrevu2020_dms/Selegiline_Puttrevu2020_dms_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Selegiline metabolites Methamphetamine and Desmethyl selegiline are unlinked compartments with no parameter values, causing rejection due to disconnected model topology.**

Methamphetamine and Desmethyl selegiline are recorded with zero compartments (n_cmt: 0), meaning they exist as nodes without a defined PK structure. Although metabolism links from Selegiline to these metabolites are listed, the lack of compartment definitions renders them unreachable from the dose input. This structural defect means the model cannot simulate metabolite kinetics despite the presence of clearance parameters for the parent drug. Extracted — selegiline: CL 350 L/h, Q 0.47 L/h, QH 35.4 L/h, fu 0.95 fu, AUCt 8.14 ng·h/mL, AUClast 115 ng·h/mL, KD 40.6, AUC 3.81 ng·h/mL, … (+1).

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Hepatic Intrinsic Clearance (L/h) | `Q22` · CL | 350.19 | L/h | 9.728e-05 | m3/s | l/h | boundary_llm_dim_refused (0.8) | pharmaceutics-12-00942-t003:row3:col2, pharmaceutics-12-00942-t003:row7:col2, pharmaceutics-12-00942-t003:row11:col2, pharmaceutics-12-00942-t003:row15:col2 |
| Cardiac Output (L/h) | `Q30` · Q | 0.47 | L/h | 1.306e-07 | m3/s | l/h | llm (0.6) | pharmaceutics-12-00942-t003:row3:col3, pharmaceutics-12-00942-t003:row7:col3, pharmaceutics-12-00942-t003:row11:col3, pharmaceutics-12-00942-t003:row15:col3 |
| Hepatic Blood Flow (L/h) | `Q369` · QH | 35.36 | L/h | 9.822e-06 | m3/s | l/h | exact (1) | pharmaceutics-12-00942-t003:row3:col4, pharmaceutics-12-00942-t003:row7:col4, pharmaceutics-12-00942-t003:row11:col4, pharmaceutics-12-00942-t003:row15:col4 |
| Fraction Unbound (fu) | `Q46` · fu | 0.9504 | fu |  |  | fu | exact (1) | pharmaceutics-12-00942-t003:row3:col5, pharmaceutics-12-00942-t003:row7:col5, pharmaceutics-12-00942-t003:row11:col5, pharmaceutics-12-00942-t003:row15:col5 |
| Healthy / AUC0–24 h | `Q19` · AUCt | 8.14 | ng·h/mL |  |  | ng·h/mL | llm (0.6) | Puttrevu_2020_table_4:row3:col1 |
| Healthy / AUCLast Dose | `Q74` · AUClast | 115.26 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | Puttrevu_2020_table_4:row3:col2 |
| SRI / AR | `Q331` · KD | 40.58 |  |  |  |  | llm (0.6) | Puttrevu_2020_table_4:row3:col6 |
| CP-C / AUC0–24 h | `Q88` · AUC | 3.81 | ng·h/mL |  |  | ng·h/mL | llm (0.6) | Puttrevu_2020_table_4:row3:col7 |
| CP-C / AUCLast Dose | `Q189` · AUC/dose | 258.65 | ng·h/mL |  |  | ng·h/mL | llm_corrected (0.6) | Puttrevu_2020_table_4:row3:col8 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Moiety'; source reconciliation required
- table representations disagree for 'Hepatic Intrinsic Clearance (L/h)'; source reconciliation required
- table representations disagree for 'Cardiac Output (L/h)'; source reconciliation required
- table representations disagree for 'Hepatic Blood Flow (L/h)'; source reconciliation required
- table representations disagree for 'Fraction Unbound (fu)'; source reconciliation required
- dropped unlinked row (NIL): 'Moiety' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-00942-t003:row3:col1', 'pharmaceutics-12-00942-t003:row7:col1', 'pharmaceutics-12-00942-t003:row11:col1', 'pharmaceutics-12-00942-t003:row15:col1'])
- dropped unlinked row (NIL): 'Healthy / AR' — extend the ontology if this is a real PK parameter (source ['Puttrevu_2020_table_4:row3:col3'])
- dropped unlinked row (NIL): 'SRI / AUC0–24 h' — extend the ontology if this is a real PK parameter (source ['Puttrevu_2020_table_4:row3:col4'])
- dropped duplicate Q74 ('SRI / AUCLast Dose', value '384.40') — already have one for this compound
- dropped unlinked row (NIL): 'CP-C / AR' — extend the ontology if this is a real PK parameter (source ['Puttrevu_2020_table_4:row3:col9'])
- implicit units: 'Healthy / AUC0–24 h' → ng·h/mL (from the popPK convention: 'The paper discusses pharmacokinetic parameters (Cmax, AUC) for Selegiline and metabolites. While the text does not expli')
- implicit units: 'Healthy / AUCLast Dose' → ng·h/mL (from the popPK convention: 'Consistent with parameter 1, AUCLast represents the area under the concentration-time curve to the last measurable conce')
- implicit units: 'CP-C / AUC0–24 h' → ng·h/mL (from the popPK convention: 'AUC0-24h for CP-C subjects. Following the convention established in parameters 1 and 2 and standard literature for Seleg')
- implicit units: 'CP-C / AUCLast Dose' → ng·h/mL (from the popPK convention: 'AUCLast Dose for CP-C subjects. Consistent with other AUC parameters in this table (1, 2, 4) and standard PBPK reporting')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Selegiline
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q369)')
- status held at "Needs review" — not promoted
- population split: 'dms' subgroup of Puttrevu_2020 (paper reports 7 populations: adolescents, amp, dms, healthy, map, sel, sri)
- row roles: 2 per-group rows of Selegiline clearance but 2 reference group(s) — kept as printed
- row roles: 9 per-group rows of Selegiline summary_statistic but 3 reference group(s) — kept as printed
- row roles (LLM): model_class=pbpk; 17/17 row label(s) assigned, 40 linked by role; re-tagged Selegiline→parent ×76
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table pharmaceutics-12-00942-t003: ragged_grid
- transposed table pharmaceutics-12-00942-t003: logical view retains original source coordinates
- table pharmaceutics-12-00942-t003: representations disagree; selected evidence retained, not merged
- table Puttrevu_2020_table_4: units_need_context
- transposed table Puttrevu_2020_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (36 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q189 | pass | [mass] * [time] / [length] ** 3 |  | ['Puttrevu_2020_table_4:row3:col8'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Puttrevu_2020_table_4:row3:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-12-00942-t003:row3:col2', 'pharmaceutics-12-00942-t003:row7:col2', 'pharmaceutics-12-00942-t003:row11:col2', 'pharmaceutics-12-00942-t003:row15:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-12-00942-t003:row3:col3', 'pharmaceutics-12-00942-t003:row7:col3', 'pharmaceutics-12-00942-t003:row11:col3', 'pharmaceutics-12-00942-t003:row15:col3'] |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-12-00942-t003:row3:col4', 'pharmaceutics-12-00942-t003:row7:col4', 'pharmaceutics-12-00942-t003:row11:col4', 'pharmaceutics-12-00942-t003:row15:col4'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  | ['Puttrevu_2020_table_4:row3:col2'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Puttrevu_2020_table_4:row3:col7'] |
| C5_unit_missing_Q331 | fail | [mass] / [length] ** 3 |  | ['Puttrevu_2020_table_4:row3:col6'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['CYP2D6-mediated conversion', 'CYP2B6/CYP3A4-mediated conversion'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 350 L/h | ['pharmaceutics-12-00942-t003:row3:col2', 'pharmaceutics-12-00942-t003:row7:col2', 'pharmaceutics-12-00942-t003:row11:col2', 'pharmaceutics-12-00942-t003:row15:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bselegiline%5D%20Selegiline_Puttrevu2020_dms&amp;body=Drug%3A%20selegiline%0ARecord%3A%20Selegiline_Puttrevu2020_dms%0APaper%3A%20Puttrevu_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_selegiline%2FSelegiline_Puttrevu2020_dms%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 19:27 UTC</sub>
