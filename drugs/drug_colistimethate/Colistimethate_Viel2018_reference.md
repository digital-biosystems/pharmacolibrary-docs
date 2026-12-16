<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Colistimethate&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/&quot;},{&quot;label&quot;:&quot;Viel_2018 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Colistimethate_De2024_reference&quot;,&quot;label&quot;:&quot;De_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_De2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Lee2024_reference&quot;,&quot;label&quot;:&quot;Lee_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Lee2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Zamri2025_reference&quot;,&quot;label&quot;:&quot;Zamri_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Zamri2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Colistimethate — `Colistimethate_Viel2018_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Colistimethate" model-id="Colistimethate_Viel2018_reference" status="rejected" stale="false" population="pigs" measured-compound="colistimethate" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Viel A, Henri J, Bouchène S, Laroche J, Rolland JG, Manceau J et al. A Population WB-PBPK Model of Colistin and its Prodrug CMS in Pigs: Focus on the Renal Distribution and Excretion. Pharmaceutical research 35(5):92 (2018).
  ·  DOI: [10.1007/s11095-018-2379-4](https://doi.org/10.1007/s11095-018-2379-4)

## Population and dosing

**Population:** pigs · condition healthy.

**Dosing:** 25000 UI/kg, im, multiple, every 9 h.

> **Species: pig.** This record comes from an animal study (pig), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kint_colistimethate kabs_colistimethate kp_colistimethate cl_colistimethate kel_colistin kabs_colistin cl_colistin v_colistimethate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| K_hyd_CMS (h-1) | kint | 0.262 | h-1 |
| K_IM_CMS (h-1) | kabs | 1.78 | h-1 |
| K_pmix_CMS (unitless) | Kp | 0.217 | unitless |
| CL_sec_CMS (L.h-1) | CL | 8.39 | L.h-1 |
| K_deg_COLI (h-1) | kel | 0.389 | h-1 |
| K_IM_COLI (h-1) | kabs | 5.99 | h-1 |
| CL_reabs_COLI (L.h-1) | CL | 106 | L.h-1 |
| Vd | V | 126.37 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_colistimethate/Colistimethate_Viel2018_reference/Colistimethate_Viel2018_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.615). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has colistimethate, the second reading colistimethate sodium (CMS); it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| K_hyd_CMS (h-1) | `Q334` · kint | 0.262 | h-1 | 7.278e-05 | 1/s | 1/h | llm (0.6) | Viel_2018_table_4:row1:col1 |
| K_IM_CMS (h-1) | `Q49` · kabs | 1.78 | h-1 | 0.0004944 | 1/s | 1/h | exact (1) | Viel_2018_table_4:row2:col1 |
| K_pmix_CMS (unitless) | `Q410` · Kp | 0.217 | unitless |  |  | unitless | llm (0.6) | Viel_2018_table_4:row3:col1 |
| CL_sec_CMS (L.h-1) | `Q22` · CL | 8.39 | L.h-1 | 2.331e-06 | m3/s | l/h | exact (1) | Viel_2018_table_4:row4:col1, Viel_2018_table_4:row4:col2 |
| K_deg_COLI (h-1) | `Q47` · kel | 0.389 | h-1 | 0.0001081 | 1/s | 1/h | exact (1) | Viel_2018_table_4:row6:col1, Viel_2018_table_4:row6:col2 |
| K_IM_COLI (h-1) | `Q49` · kabs | 5.99 | h-1 | 0.001664 | 1/s | 1/h | exact (1) | Viel_2018_table_4:row7:col1 |
| CL_reabs_COLI (L.h-1) | `Q22` · CL | 106 | L.h-1 | 2.944e-05 | m3/s | l/h | exact (1) | Viel_2018_table_4:row12:col1 |
| Vd | `Q61` · V | 126.37 | L | 0.1264 | m3 | L | review_gapfill (0.7) | De_2024:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'RV_plas_CMS' routed out of structural estimates ('Residual errors (proportional)')
- table section residual_error: 'RV_plas_COLI' routed out of structural estimates ('Residual errors (proportional)')
- table section residual_error: 'Common RV term of CMS and colistin in plasma' routed out of structural estimates ('Residual errors (proportional)')
- table section residual_error: 'RV_tissue_CMS' routed out of structural estimates ('Residual errors (proportional)')
- table section residual_error: 'RV_KID' routed out of structural estimates ('Residual errors (proportional)')
- table section residual_error: 'RV_URINE' routed out of structural estimates ('Residual errors (proportional)')
- unit_dimension_unknown: 'unitless' (Kp)
- unit_dimension_mismatch: 'K_DEEP_COLI (h-1)' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'K_DEEP_COLI (h-1)' left out of the parameters: its unit 'h-1' cannot be Q30 (Q) — see dimension_conflicts
- unit_dimension_mismatch: 'K_DEEP_OUT_COLI (h-1)' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'K_DEEP_OUT_COLI (h-1)' left out of the parameters: its unit 'h-1' cannot be Q30 (Q) — see dimension_conflicts
- unit_dimension_mismatch: 'K_ON_COLI (h-1)' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'K_ON_COLI (h-1)' left out of the parameters: its unit 'h-1' cannot be Q30 (Q) — see dimension_conflicts
- unit_dimension_mismatch: 'K_OFF_COLI (h-1)' → Q30 (unit '1 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'K_OFF_COLI (h-1)' left out of the parameters: its unit 'h-1' cannot be Q30 (Q) — see dimension_conflicts
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL_sec_CMS (L.h-1)); Q22 (CL_reabs_COLI (L.h-1))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=colistimethate
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 17/17 row label(s) assigned, 11 linked by role; re-tagged parent→colistin ×9
- molar mass: none of 1 PubChem candidate(s) is 'colistin' (LLM) — left in mass units
- molar mass: none found for 'colistin' — its concentrations stay mass-only
- gap-filled Q61 (V) from De_2024's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table iv is not among the extracted tables)
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.615 (8/13 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['colistimethate', 'colistin', 'hydrolysis']] | [['colistimethate sodium (cms)', 'colistin', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[k_hyd_cms].parameter_id` | Q334 | Q305 | mismatch |
| `gpt-oss-120b` | `parameters[k_off_coli]` |  | 0.0145 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | colistimethate | colistimethate sodium (CMS) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | colistimethate | colistimethate sodium (CMS) | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Viel_2018_table_4:row4:col1', 'Viel_2018_table_4:row4:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Viel_2018_table_4:row12:col1'] |
| C5_dimension_Q334 | pass | 1 / [time] |  | ['Viel_2018_table_4:row1:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Viel_2018_table_4:row6:col1', 'Viel_2018_table_4:row6:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Viel_2018_table_4:row2:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Viel_2018_table_4:row7:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['De_2024:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 8.39 | ['Viel_2018_table_4:row4:col1', 'Viel_2018_table_4:row4:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['Khyd_CMS'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 8.39 L/h | ['Viel_2018_table_4:row4:col1', 'Viel_2018_table_4:row4:col2'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 106 L/h | ['Viel_2018_table_4:row12:col1'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 126 L | ['De_2024:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcolistimethate%5D%20Colistimethate_Viel2018_reference&amp;body=Drug%3A%20colistimethate%0ARecord%3A%20Colistimethate_Viel2018_reference%0APaper%3A%20Viel_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_colistimethate%2FColistimethate_Viel2018_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 05:37 UTC</sub>
