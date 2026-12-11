<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Salmeterol&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/&quot;},{&quot;label&quot;:&quot;Kirjavainen_2018 \u00b7 seretide_diskus&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Salmeterol_Himstedt2020_reference&quot;,&quot;label&quot;:&quot;Himstedt_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Himstedt2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Salmeterol_Ng2002_reference&quot;,&quot;label&quot;:&quot;Ng_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Ng2002_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Salmeterol_Sunwoo2017_fts_750_g_sm_150_g_ttp_54_g&quot;,&quot;label&quot;:&quot;Sunwoo_2017_fts_750_g_sm_150_g_ttp_54_g&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Sunwoo2017_fts_750_g_sm_150_g_ttp_54_g.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Salmeterol_Cazzola2002_reference&quot;,&quot;label&quot;:&quot;Cazzola_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Cazzola2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Salmeterol_Kirjavainen2018_easyhaler_b&quot;,&quot;label&quot;:&quot;Kirjavainen_2018_easyhaler_b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_easyhaler_b.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Salmeterol_Kirjavainen2018_seretide_diskus&quot;,&quot;label&quot;:&quot;Kirjavainen_2018_seretide_diskus&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Salmeterol_Manchee1993_reference&quot;,&quot;label&quot;:&quot;Manchee_1993_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salmeterol/Salmeterol_Manchee1993_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Salmeterol — `Salmeterol_Kirjavainen2018_seretide_diskus`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's time of the peak (tmax).

<div class="pk-model-meta" hidden drug="Salmeterol" model-id="Salmeterol_Kirjavainen2018_seretide_diskus" status="needs_review" stale="false" population="healthy volunteers" measured-compound="Salmeterol" parameterization="mechanistic" topology="retention"></div>

## Citation
Kirjavainen M, Mattila L, Vahteristo M, Korhonen J, Lähelmä S. Pharmacokinetics of Salmeterol and Fluticasone Propionate Delivered in Combination via Easyhaler and Diskus Dry Powder Inhalers in Healthy Subjects. Journal of aerosol medicine and pulmonary drug delivery 31(5):290–297 (2018).
  ·  DOI: [10.1089/jamp.2017.1437](https://doi.org/10.1089/jamp.2017.1437)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult · n = 65.

**Dosing:** 50, 500 µg/inhalation, inhaled, single.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_salmeterol auct_salmeterol auc_salmeterol t1_2z_salmeterol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax | Cmax | 319 | pg/mL |
| AUCt | AUCt | 1835 | pg·h/mL |
| AUC∞c | AUC∞ | 1985 | pg·h/mL |
| t½ | t1/2z | 11 | hours |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Cmax and AUC∞), so that value has no SI equivalent. Extracted — salmeterol: Cmax 319 pg/mL, AUCt 1.84e+03 pg·h/mL, AUC∞ 1.98e+03 pg·h/mL, t1/2z 11 hours.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax | `Q32` · Cmax | 319 | pg/mL |  |  | pg/mL | exact (1) | Kirjavainen_2018_table_5:row0:col1, T4:row1:col2, T4:row2:col2, T4:row3:col2, T4:row4:col2, T4:row5:col2, T4:row6:col2, T4:row7:col2, T4:row8:col2, T4:row9:col2, Kirjavainen_2018_table_3:row0:col1, Kirjavainen_2018_table_3:row1:col1, Kirjavainen_2018_table_3:row2:col1, Kirjavainen_2018_table_3:row3:col1 |
| AUCt | `Q19` · AUCt | 1835 | pg·h/mL | 0.006606 | kg*s/m3 | (h·pg)/ml | exact (1) | T4:row1:col5, T4:row2:col5, T4:row3:col5, T4:row4:col5, T4:row5:col5, T4:row6:col5, T4:row7:col5, T4:row8:col5, T4:row9:col5, Kirjavainen_2018_table_3:row0:col4, Kirjavainen_2018_table_3:row1:col4, Kirjavainen_2018_table_3:row2:col4, Kirjavainen_2018_table_3:row3:col4 |
| AUC∞c | `Q17` · AUC∞ | 1985 | pg·h/mL |  |  | pg·h/mL | llm_confirmed (0.6) | T4:row1:col8, T4:row2:col8, T4:row3:col8, T4:row4:col8, T4:row5:col8, T4:row6:col8, T4:row7:col8, T4:row8:col8, T4:row9:col8 |
| t½ | `Q57` · t1/2z | 11 | hours | 3.96e+04 | s | h | half_life_rule (0.95) | Kirjavainen_2018:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t½ (Q57)

**Interpretation flags:**
- substance matrix Kirjavainen_2018_table_2 ('Table 2.. Summary Results of tmax and t1/2 of Salmeterol and Fluticasone Propionate'): no row names this substance — its 4 row(s) (Seretide Diskus, Easyhaler A, Easyhaler B, Easyhaler C) are other substances' values; none taken
- transposed table Kirjavainen_2018_table_5: rows are variants (Seretide Diskus, Easyhaler B), the parameters are the column headers (Cmax) — read one record per variant
- table representations disagree for 'AUCt'; source reconciliation required
- table representations disagree for 'AUC∞c'; source reconciliation required
- table representations disagree for 'CI (%)a'; source reconciliation required
- table representations disagree for 'T/R'; source reconciliation required
- dropped unlinked row (NIL): 'CI (%)a' — extend the ontology if this is a real PK parameter (source ['T4:row2:col1', 'T4:row3:col1', 'T4:row4:col1', 'T4:row6:col1', 'T4:row7:col1', 'T4:row9:col1'])
- dropped unlinked row (NIL): 'T/R' — extend the ontology if this is a real PK parameter (source ['T4:row2:col3', 'T4:row2:col6', 'T4:row2:col9', 'T4:row3:col3', 'T4:row3:col6', 'T4:row3:col9', 'T4:row4:col3', 'T4:row4:col6', 'T4:row4:col9', 'T4:row6:col3', 'T4:row6:col6', 'T4:row6:col9', 'T4:row7:col3', 'T4:row7:col6', 'T4:row7:col9', 'T4:row9:col3', 'T4:row9:col6', 'T4:row9:col9', 'Kirjavainen_2018_table_3:row1:col2', 'Kirjavainen_2018_table_3:row1:col5', 'Kirjavainen_2018_table_3:row1:col8', 'Kirjavainen_2018_table_3:row2:col2', 'Kirjavainen_2018_table_3:row2:col5', 'Kirjavainen_2018_table_3:row2:col8', 'Kirjavainen_2018_table_3:row3:col2', 'Kirjavainen_2018_table_3:row3:col5', 'Kirjavainen_2018_table_3:row3:col8'])
- dropped duplicate Q17 ('AUC∞b', value '464') — already have one for this compound
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number None (source ['T4:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 61 (source ['T4:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'AUC%ext' from footnote/prose loose number 1.2 (source ['T4:footnote']); the table cell was unparseable — needs review
- salvaged Q57 ('t½'=11) from results prose — parameter table was unreadable
- implicit units: 'Cmax' → pg/mL (from the popPK convention: 'The parameter is Cmax (maximum concentration). The paper does not state units for concentration parameters in the provid')
- implicit units: 'AUC∞c' → pg·h/mL (from the popPK convention: 'The parameter is AUC∞ (area under the concentration-time curve). The paper does not state units. AUC units are derived f')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Salmeterol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- estimate-method split: 'Seretide Diskus' is one of 2 estimates of Kirjavainen_2018's substance matrix (Seretide Diskus, Easyhaler B); same population, different estimation method
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table T4: unbound_uncertainty
- transposed table T4: logical view retains original source coordinates
- table T4: representations disagree; selected evidence retained, not merged
- companion parameter table 2 transcribed (16 record(s))
- table Kirjavainen_2018_table_3: unbound_uncertainty
- transposed table Kirjavainen_2018_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (30 record(s))
- table Kirjavainen_2018_table_5: unbound_uncertainty
- table Kirjavainen_2018_table_5: units_need_context
- companion parameter table 5 transcribed (8 record(s))
- LLM selected parameter table(s) 2, 3, 4, 5

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['T4:row1:col8', 'T4:row2:col8', 'T4:row3:col8', 'T4:row4:col8', 'T4:row5:col8', 'T4:row6:col8', 'T4:row7:col8', 'T4:row8:col8', 'T4:row9:col8'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['T4:row1:col5', 'T4:row2:col5', 'T4:row3:col5', 'T4:row4:col5', 'T4:row5:col5', 'T4:row6:col5', 'T4:row7:col5', 'T4:row8:col5', 'T4:row9:col5', 'Kirjavainen_2018_table_3:row0:col4', 'Kirjavainen_2018_table_3:row1:col4', 'Kirjavainen_2018_table_3:row2:col4', 'Kirjavainen_2018_table_3:row3:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Kirjavainen_2018_table_5:row0:col1', 'T4:row1:col2', 'T4:row2:col2', 'T4:row3:col2', 'T4:row4:col2', 'T4:row5:col2', 'T4:row6:col2', 'T4:row7:col2', 'T4:row8:col2', 'T4:row9:col2', 'Kirjavainen_2018_table_3:row0:col1', 'Kirjavainen_2018_table_3:row1:col1', 'Kirjavainen_2018_table_3:row2:col1', 'Kirjavainen_2018_table_3:row3:col1'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Salmeterol) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  | 0.996 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.996 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 11 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 11 | 11 | 0.9999 | reported 11.0 hours→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 11 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | skipped |  | 0.1443 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | fail | 0.06667 | 0.1443 | 2.164 | reported 4.0 minutes→SI vs simulated h |
| T1_tmax | reference | fail | 0.06667 | 0.1443 | 2.164 | reported 4.0 minutes→SI vs simulated h |
| T1_tmax | reference | fail | 1.5 | 0.1443 | 0.0962 | reported 1.5 hours→SI vs simulated h |
| T1_tmax | reference | fail | 2 | 0.1443 | 0.0721 | reported 2.0 hours→SI vs simulated h |
| T1_tmax | reference | fail | 0.08333 | 0.1443 | 1.732 | reported 5.0 minutes→SI vs simulated h |
| T1_tmax | reference | fail | 0.08333 | 0.1443 | 1.732 | reported 5.0 minutes→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_modelica.zip" download>Salmeterol_Kirjavainen2018_seretide_diskus_modelica.zip</a> <span class="pk-size">(5.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_fmi.zip" download>Salmeterol_Kirjavainen2018_seretide_diskus_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_matlab.zip" download>Salmeterol_Kirjavainen2018_seretide_diskus_matlab.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_sbml.zip" download>Salmeterol_Kirjavainen2018_seretide_diskus_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_cellml.zip" download>Salmeterol_Kirjavainen2018_seretide_diskus_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4156 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 3.96e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kirjavainen M, Mattila L, Vahteristo M, Korhonen J, Lähelmä S. Pharmacokinetics of Salmeterol and Fluticasone Propionate Delivered in Combination via Easyhaler and Diskus Dry Powder Inhalers in Healthy Subjects. Journal of aerosol medicine and pulmonary drug delivery 31(5):290–297 (2018). [doi:10.1089/jamp.2017.1437](https://doi.org/10.1089/jamp.2017.1437)

**This record:** Pharmacolibrary, model `Salmeterol_Kirjavainen2018_seretide_diskus`. <https://pharmacolibrary.github.io/#/drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus>

```bibtex
@misc{pharmacolibrary_SalmeterolKirjavainen2018seretidediskus,
  title  = {{Pharmacolibrary model Salmeterol_Kirjavainen2018_seretide_diskus}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus},
  note   = {Parameters from doi:10.1089/jamp.2017.1437},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_salmeterol/Salmeterol_Kirjavainen2018_seretide_diskus/Salmeterol_Kirjavainen2018_seretide_diskus_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Salmeterol_Kirjavainen2018_seretide_diskus_params.json` · controls `Salmeterol_Kirjavainen2018_seretide_diskus_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsalmeterol%5D%20Salmeterol_Kirjavainen2018_seretide_diskus&amp;body=Drug%3A%20salmeterol%0ARecord%3A%20Salmeterol_Kirjavainen2018_seretide_diskus%0APaper%3A%20Kirjavainen_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_salmeterol%2FSalmeterol_Kirjavainen2018_seretide_diskus%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 18:52 UTC</sub>
