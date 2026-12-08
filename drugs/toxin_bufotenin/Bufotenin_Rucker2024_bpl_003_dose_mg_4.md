<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;Bufotenin&quot;,&quot;href&quot;:&quot;drugs/toxin_bufotenin/&quot;},{&quot;label&quot;:&quot;Rucker_2024 \u00b7 bpl_003_dose_mg_4&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Bufotenin — `Bufotenin_Rucker2024_bpl_003_dose_mg_4`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> AUC parameters for 5-methoxy-N,N-dimethyltryptamine are listed with mass units (mg) instead of concentration-time, causing a dimension mismatch that blocked publication.

<div class="pk-model-meta" hidden drug="Bufotenin" model-id="Bufotenin_Rucker2024_bpl_003_dose_mg_4" status="rejected" stale="false" population="healthy participants" measured-compound="5-methoxy-N,N-dimethyltryptamine" parameterization="apparent" topology="1C"></div>

## Citation
Rucker JJ, Roberts C, Seynaeve M, Young AH, Suttle B, Yamamoto T et al. Phase 1, placebo-controlled, single ascending dose trial to evaluate the safety, pharmacokinetics and effect on altered states of consciousness of intranasal BPL-003 (5-methoxy-N,N-dimethyltryptamine benzoate) in healthy participants. Journal of psychopharmacology (Oxford, England) 38(8):712–723 (2024).
  ·  DOI: [10.1177/02698811241246857](https://doi.org/10.1177/02698811241246857)

## Population and dosing

**Population:** healthy participants · condition healthy · age group adult · n = 44.

**Dosing:** 1, 2.5, 4, 6, 8, 10, 12 mg, intranasal, single.

**Dosed compound ≠ measured compound:** dosed 5-methoxy-N,N-dimethyltryptamine benzoate, measured 5-methoxy-N,N-dimethyltryptamine.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_5_methoxy_n_n_dimethyltryptamine tmax_5_methoxy_n_n_dimethyltryptamine auc_5_methoxy_n_n_dimethyltryptamine auclast_5_methoxy_n_n_dimethyltryptamine t1_2z_5_methoxy_n_n_dimethyltryptamine cl_f_5_methoxy_n_n_dimethyltryptamine ae_5_methoxy_n_n_dimethyltryptamine fe_5_methoxy_n_n_dimethyltryptamine clr_5_methoxy_n_n_dimethyltryptamine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng/mL) | Cmax | 7.6 | ng/mL |
| tmax (h) | tmax | 0.13 | h |
| AUCinf (h∙ng/mL) | AUC∞ | 4.6 | mg |
| AUClast (h∙ng/mL) | AUClast | 4.1 | mg |
| t½ (h) | t1/2z | 0.4 | h |
| CL/F (L/h) | CL/F | 867 | L/h |
| Ae (µg) | Ae | 9.0 | µg |
| fe (%) | fe | 0.2 | % |
| CLR (L/h) | CLR | 2.8 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_bufotenin/Bufotenin_Rucker2024_bpl_003_dose_mg_4/Bufotenin_Rucker2024_bpl_003_dose_mg_4_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUC parameters for 5-methoxy-N,N-dimethyltryptamine are listed with mass units (mg) instead of concentration-time, causing a dimension mismatch that blocked publication.**

The record specifies AUC∞ and AUClast for 5-methoxy-N,N-dimethyltryptamine as 4.6 and 4.1, respectively, but assigns the unit 'mg' to both. This unit conflicts with the required dimensions for area under the concentration-time curve, which should be time multiplied by concentration. The mismatch prevented conversion to standard units, resulting in a rejection due to invalid parameter definitions. Extracted — 5-methoxy-N,N-dimethyltryptamine: Cmax 7.6 ng/mL, tmax 0.13 h, AUC∞ 4.6 mg, AUClast 4.1 mg, t1/2z 0.4 h, CL/F 867 L/h, Ae 9 µg, fe 0.2 %, … (+1).

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng/mL) | `Q32` · Cmax | 7.6 | ng/mL | 7.6e-06 | kg/m3 | ng/ml | exact (1) | table4-02698811241246857:row3:col4 |
| tmax (h) | `Q56` · tmax | 0.13 | h | 468 | s | h | exact (1) | table4-02698811241246857:row9:col4 |
| AUCinf (h∙ng/mL) | `Q17` · AUC∞ | 4.6 | mg |  |  | mg | exact (1) | table4-02698811241246857:row11:col4 |
| AUClast (h∙ng/mL) | `Q74` · AUClast | 4.1 | mg |  |  | mg | exact (1) | table4-02698811241246857:row16:col4 |
| t½ (h) | `Q57` · t1/2z | 0.4 | h | 1440 | s | h | half_life_rule (0.95) | table4-02698811241246857:row21:col4 |
| CL/F (L/h) | `Q27` · CL/F | 867 | L/h | 0.0002408 | m3/s | l/h | exact (1) | table4-02698811241246857:row25:col4 |
| Ae (µg) | `Q91` · Ae | 9.0 | µg | 9e-09 | kg | µg | exact (1) | table4-02698811241246857:row29:col4 |
| fe (%) | `Q44` · fe | 0.2 | % | 0.002 |  | % | exact (1) | table4-02698811241246857:row31:col4 |
| CLR (L/h) | `Q26` · CLR | 2.8 | L/h | 7.778e-07 | m3/s | l/h | exact (1) | table4-02698811241246857:row33:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Cmax (ng/mL)'; source reconciliation required
- table representations disagree for '%CVb'; source reconciliation required
- table representations disagree for 'tmax (h)'; source reconciliation required
- table representations disagree for 'AUCinf (h∙ng/mL)'; source reconciliation required
- table representations disagree for 'AUClast (h∙ng/mL)'; source reconciliation required
- table representations disagree for 't½ (h)'; source reconciliation required
- table representations disagree for 'Arithmetic mean'; source reconciliation required
- table representations disagree for 'SD (%CVb)'; source reconciliation required
- table representations disagree for 'CL/F (L/h)'; source reconciliation required
- table representations disagree for 'Ae (µg)'; source reconciliation required
- table representations disagree for 'fe (%)'; source reconciliation required
- table representations disagree for 'CLR (L/h)'; source reconciliation required
- dropped unlinked row (NIL): '%CVb' — extend the ontology if this is a real PK parameter (source ['table4-02698811241246857:row4:col4', 'table4-02698811241246857:row12:col4', 'table4-02698811241246857:row17:col4', 'table4-02698811241246857:footnote'])
- unit_dimension_mismatch: 'AUCinf (h∙ng/mL)' → Q17 (unit '[mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUClast (h∙ng/mL)' → Q74 (unit '[mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'Arithmetic mean' — extend the ontology if this is a real PK parameter (source ['table4-02698811241246857:row22:col4', 'table4-02698811241246857:row26:col4'])
- dropped unlinked row (NIL): 'SD (%CVb)' — extend the ontology if this is a real PK parameter (source ['table4-02698811241246857:row23:col4', 'table4-02698811241246857:row27:col4', 'table4-02698811241246857:row30:col4', 'table4-02698811241246857:row32:col4', 'table4-02698811241246857:row34:col4'])
- dropped value-less row: 'Ae'
- dropped value-less row: 'AUC'
- dropped value-less row: 'AUCinf'
- dropped value-less row: 'AUClast'
- dropped value-less row: 'BPL-003'
- dropped value-less row: 'CI'
- dropped value-less row: 'CL/F'
- dropped value-less row: 'CLR'
- dropped value-less row: 'Cmax'
- dropped value-less row: 'fe'
- dropped value-less row: '5-MeO-DMT'
- dropped value-less row: 'n'
- dropped value-less row: 'PK'
- dropped value-less row: 'SD'
- dropped value-less row: 'tmax'
- dropped value-less row: 't½'
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 2 (source ['table4-02698811241246857:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 3 (source ['table4-02698811241246857:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 4 (source ['table4-02698811241246857:footnote']); the table cell was unparseable — needs review
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=5-methoxy-N,N-dimethyltryptamine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'bpl-003 dose (mg) / 4 (n = 4)' subgroup of Rucker_2024 (paper reports 7 populations: bpl-003 dose (mg) / 1 (n = 4), bpl-003 dose (mg) / 10 (n = 5), bpl-003 dose (mg) / 12 (n = 5), bpl-003 dose (mg) / 2.5 (n = 4), bpl-003 dose (mg) / 4 (n = 4), bpl-003 dose (mg) / 6 (n = 4), bpl-003 dose (mg) / 8 (n = 5))
- row roles (LLM): model_class=noncompartmental; 31/31 row label(s) assigned, 0 linked by role; re-tagged parent→5-methoxy-N,N-dimethyltryptamine ×127
- review gap-fill skipped: this record measures '5-methoxy-N,N-dimethyltryptamine', not bufotenin — the review values are the parent's

**Extraction notes:**
- table table4-02698811241246857: unbound_uncertainty
- table table4-02698811241246857: ragged_grid
- table table4-02698811241246857: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | mg ([mass]) | ['table4-02698811241246857:row11:col4'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['table4-02698811241246857:row33:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['table4-02698811241246857:row25:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['table4-02698811241246857:row3:col4'] |
| C5_dimension_Q44 | pass | dimensionless |  | ['table4-02698811241246857:row31:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['table4-02698811241246857:row9:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['table4-02698811241246857:row21:col4'] |
| C5_dimension_Q74 | fail | [mass] * [time] / [length] ** 3 | mg ([mass]) | ['table4-02698811241246857:row16:col4'] |
| C5_dimension_Q91 | pass | [mass] |  | ['table4-02698811241246857:row29:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 867 L/h | ['table4-02698811241246857:row25:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbufotenin%5D%20Bufotenin_Rucker2024_bpl_003_dose_mg_4&amp;body=Drug%3A%20bufotenin%0ARecord%3A%20Bufotenin_Rucker2024_bpl_003_dose_mg_4%0APaper%3A%20Rucker_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_bufotenin%2FBufotenin_Rucker2024_bpl_003_dose_mg_4%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-18 18:11 UTC</sub>
