<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C02C&quot;,&quot;href&quot;:&quot;atc/C02C.md&quot;},{&quot;label&quot;:&quot;doxazosin&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/&quot;},{&quot;label&quot;:&quot;Li_2015 \u00b7 s_doxazosin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Doxazosin_Kaye1986_man&quot;,&quot;label&quot;:&quot;Kaye_1986_man&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/Doxazosin_Kaye1986_man.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxazosin_Kaye1986_rat&quot;,&quot;label&quot;:&quot;Kaye_1986_rat&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/Doxazosin_Kaye1986_rat.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxazosin_Young1988_reference&quot;,&quot;label&quot;:&quot;Young_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/Doxazosin_Young1988_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxazosin_unknown2023_reference&quot;,&quot;label&quot;:&quot;unknown_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/Doxazosin_unknown2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Vincent_1983_SBP&quot;,&quot;label&quot;:&quot;Vincent_1983 \u00b7 SBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/pd_Vincent_1983_SBP.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Meredith_1988_SBP&quot;,&quot;label&quot;:&quot;Meredith_1988 \u00b7 SBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/pd_Meredith_1988_SBP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Reid_1990_SBP&quot;,&quot;label&quot;:&quot;Reid_1990 \u00b7 SBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxazosin/pd_Reid_1990_SBP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# doxazosin — `Doxazosin_Li2015_s_doxazosin`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> No value for doxazosin's clearance, volume of distribution and absorption lag time — all 13 extracted parameters describe (+)-(S)-doxazosin and doxazosin enantiomers, not doxazosin; t6_deviations.

<div class="pk-model-meta" hidden drug="doxazosin" model-id="Doxazosin_Li2015_s_doxazosin" status="model_quarantined" stale="false" population="rats" measured-compound="doxazosin enantiomers" parameterization="apparent" topology="1C"></div>

## Citation
Li Q, Kong D, Du Q, Zhao J, Zhen Y, Li T et al. Enantioselective pharmacokinetics of doxazosin and pharmacokinetic interaction between the isomers in rats. Chirality 27(10):738–744 (2015).
  ·  DOI: [10.1002/chir.22483](https://doi.org/10.1002/chir.22483)

## Population and dosing

**Population:** rats · condition healthy.

**Dosing:** 210, 420 mg, oral, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 13 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_s_doxazosin t1_2z_s_doxazosin tmax_s_doxazosin cmax_s_doxazosin auct_s_doxazosin auc_s_doxazosin mrt_s_doxazosin v_f_s_doxazosin cl_f_s_doxazosin fab_s_doxazosin cl_s_doxazosin vss_s_doxazosin kabs_doxazosin_enantiomers"></div>

| label | parameter | value | unit |
|---|---|---|---|
| λ (1/min) | kel | 0.0060 | 1/min |
| T1/2 (min) | t1/2z | 120 | min |
| Tmax (min) | tmax | 125 | min |
| Cmax (ng/mL) | Cmax | 235.7 | ng/mL |
| AUC0-t (min×ng/mL) | AUCt | 90334 | min×ng/mL |
| AUC0-∞ (min×ng/mL) | AUC∞ | 91569 | min×ng/mL |
| MRT0-t (min) | MRT | 272 | min |
| VD/F (mL/kg) | V/F | 6170 | mL/kg |
| Cl/F (mL/min/kg) | CL/F | 34.7 | mL/min/kg |
| F | Fab | 60.9 |  |
| Cl (mL/min/kg) | CL | 14.8 | mL/min/kg |
| Vss (mL/kg) | Vss | 2214 | mL/kg |
| ka | kabs | 0.077 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_doxazosin/Doxazosin_Li2015_s_doxazosin/Doxazosin_Li2015_s_doxazosin_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.882). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No value for doxazosin's clearance, volume of distribution and absorption lag time — all 13 extracted parameters describe (+)-(S)-doxazosin and doxazosin enantiomers, not doxazosin; t6_deviations.**

The model was built, but doxazosin's clearance, volume of distribution and absorption lag time had no value, so a library placeholder stood in and the model was held back rather than published with an invented number. Extracted — (+)-(S)-doxazosin: kel 0.006 1/min, t1/2z 120 min, tmax 125 min, Cmax 236 ng/mL, AUCt 9.03e+04 min×ng/mL, AUC∞ 9.16e+04 min×ng/mL, MRT 272 min, V/F 6.17e+03 mL/kg, … (+4); doxazosin enantiomers: kabs 0.077 h-1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has doxazosin enantiomers, the second reading doxazosin; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| λ (1/min) | `Q47` · kel | 0.0060 | 1/min | 0.0001 | 1/s | 1/min | exact (1) | Li_2015_table_1:row0:col2, Li_2015_table_1:row0:col4, Li_2015_table_3:row0:col2, Li_2015_table_3:row0:col4 |
| T1/2 (min) | `Q57` · t1/2z | 120 | min | 7200 | s | min | half_life_rule (0.95) | Li_2015_table_1:row1:col2, Li_2015_table_3:row1:col2, Li_2015_table_3:row1:col4 |
| Tmax (min) | `Q56` · tmax | 125 | min | 7500 | s | min | exact (1) | Li_2015_table_1:row2:col2, Li_2015_table_1:row2:col4 |
| Cmax (ng/mL) | `Q32` · Cmax | 235.7 | ng/mL | 0.0002357 | kg/m3 | ng/ml | exact (1) | Li_2015_table_1:row3:col2, Li_2015_table_1:row3:col4, Li_2015_table_3:row2:col2, Li_2015_table_3:row2:col4 |
| AUC0-t (min×ng/mL) | `Q19` · AUCt | 90334 | min×ng/mL | 5.42 | m3/s | (min·ng)/ml | exact (1) | Li_2015_table_1:row4:col2, Li_2015_table_1:row4:col4, Li_2015_table_3:row3:col2, Li_2015_table_3:row3:col4 |
| AUC0-∞ (min×ng/mL) | `Q17` · AUC∞ | 91569 | min×ng/mL | 5.494 | m3/s | (min·ng)/ml | exact (1) | Li_2015_table_1:row5:col2, Li_2015_table_1:row5:col4, Li_2015_table_3:row4:col2, Li_2015_table_3:row4:col4 |
| MRT0-t (min) | `Q53` · MRT | 272 | min | 1.632e+04 | s | min | exact (1) | Li_2015_table_1:row6:col2, Li_2015_table_1:row6:col4, Li_2015_table_3:row5:col2, Li_2015_table_3:row5:col4 |
| VD/F (mL/kg) | `Q76` · V/F | 6170 | mL/kg | 0.4319 | m3 | ml/kg | exact (1) | Li_2015_table_1:row8:col2, Li_2015_table_1:row8:col4 |
| Cl/F (mL/min/kg) | `Q27` · CL/F | 34.7 | mL/min/kg | 4.048e-05 | m3/s | ml/(min·kg) | exact (1) | Li_2015_table_1:row9:col2, Li_2015_table_1:row9:col4 |
| F | `Q40` · Fab | 60.9 |  |  |  |  | exact (1) | Li_2015_table_1:row10:col4 |
| Cl (mL/min/kg) | `Q22` · CL | 14.8 | mL/min/kg | 1.727e-05 | m3/s | ml/(min·kg) | exact (1) | Li_2015_table_3:row7:col2, Li_2015_table_3:row7:col4 |
| Vss (mL/kg) | `Q65` · Vss | 2214 | mL/kg | 0.155 | m3 | ml/kg | exact (1) | Li_2015_table_3:row8:col2, Li_2015_table_3:row8:col4 |
| ka | `Q49` · kabs | 0.077 | h-1 | 2.139e-05 | 1/s | 1/h | review_gapfill (0.7) | unknown_2023:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'min×ng/mL' (AUCt)
- unit_dimension_unknown: 'min×ng/mL' (AUC∞)
- dropped duplicate Q53 ('MRT0-∞ (min)', value '284') — already have one for this compound
- dropped value-less row: 'P &lt; 0.05'
- dropped value-less row: 'P &lt; 0.01'
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=doxazosin enantiomers
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: '(+)-(s)-doxazosin' subgroup of Li_2015 (paper reports 3 populations: (+)-(s)-doxazosin, (-)-(r)-doxazosin, racemic doxazosin (6.0 mg/kg))
- molar mass: none found for 'doxazosin enantiomers' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- gap-filled Q49 (kabs) from unknown_2023's review values (primary lacked it)

**Extraction notes:**
- table tab_1: unparsed_numeric_cell
- table Li_2015_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (40 record(s))
- table Li_2015_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (33 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.882 (15/17 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | doxazosin enantiomers | doxazosin | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | doxazosin enantiomers | doxazosin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 12 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Li_2015_table_3:row7:col2', 'Li_2015_table_3:row7:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Li_2015_table_1:row9:col2', 'Li_2015_table_1:row9:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Li_2015_table_1:row3:col2', 'Li_2015_table_1:row3:col4', 'Li_2015_table_3:row2:col2', 'Li_2015_table_3:row2:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Li_2015_table_1:row0:col2', 'Li_2015_table_1:row0:col4', 'Li_2015_table_3:row0:col2', 'Li_2015_table_3:row0:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['unknown_2023:review'] |
| C5_dimension_Q53 | pass | [time] |  | ['Li_2015_table_1:row6:col2', 'Li_2015_table_1:row6:col4', 'Li_2015_table_3:row5:col2', 'Li_2015_table_3:row5:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['Li_2015_table_1:row2:col2', 'Li_2015_table_1:row2:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Li_2015_table_1:row1:col2', 'Li_2015_table_3:row1:col2', 'Li_2015_table_3:row1:col4'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Li_2015_table_3:row8:col2', 'Li_2015_table_3:row8:col4'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Li_2015_table_1:row8:col2', 'Li_2015_table_1:row8:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 62.2 L/h | ['Li_2015_table_3:row7:col2', 'Li_2015_table_3:row7:col4'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 146 L/h | ['Li_2015_table_1:row9:col2', 'Li_2015_table_1:row9:col4'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 155 L | ['Li_2015_table_3:row8:col2', 'Li_2015_table_3:row8:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 432 L | ['Li_2015_table_1:row8:col2', 'Li_2015_table_1:row8:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped | 53.2 |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped | 110.5 |  | no simulated metric for this quantity (single reference sim) |
| T1_cmax | reference | skipped |  |  | no simulated metric for this quantity (single reference sim) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bdoxazosin%5D%20Doxazosin_Li2015_s_doxazosin&body=Drug%3A%20doxazosin%0ARecord%3A%20Doxazosin_Li2015_s_doxazosin%0APaper%3A%20Li_2015%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_doxazosin/Doxazosin_Li2015_s_doxazosin%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 10:28 UTC</sub>
