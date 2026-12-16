<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quinine&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/&quot;},{&quot;label&quot;:&quot;Michels_2019 \u00b7 non_compartmental_free&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quinine_Kloprogge2014_reference&quot;,&quot;label&quot;:&quot;Kloprogge_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Kloprogge2014_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Verdier1986_reference&quot;,&quot;label&quot;:&quot;Verdier_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Verdier1986_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Adehin2019_reference&quot;,&quot;label&quot;:&quot;Adehin_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Adehin2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Hendriksen2013_reference&quot;,&quot;label&quot;:&quot;Hendriksen_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Hendriksen2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quinine — `Quinine_Michels2019_non_compartmental_free`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q53 unit h−1 (1 / [time]) vs [time]; c9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Quinine" model-id="Quinine_Michels2019_non_compartmental_free" status="rejected" stale="false" population="Plasmodium berghei-infected Wistar rats" measured-compound="quinine" parameterization="mechanistic" topology="1C"></div>

## Citation
Michels LR, Maciel TR, Nakama KA, Teixeira FEG, de Carvalho FB, Gundel A et al. Effects of Surface Characteristics of Polymeric Nanocapsules on the Pharmacokinetics and Efficacy of Antimalarial Quinine. International journal of nanomedicine 14:10165-10178 (2019).
  ·  DOI: [10.2147/ijn.s227914](https://doi.org/10.2147/ijn.s227914)

## Population and dosing

**Population:** Plasmodium berghei-infected Wistar rats · condition P. berghei malaria infection · age group adult · n = 18.

**Dosing:** 1400 mg, iv, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_quinine auc_quinine aumc_quinine cl_quinine t1_2z_quinine kel_quinine mrt_quinine vss_quinine kabs_quinine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0–t (µg.h/mL) | AUCt | 32.4 | µg.h/mL |
| AUC0–∞(µg.h/mL) | AUC∞ | 33.8 | µg.h/mL |
| AUMC0–t (µg.h2/mL) | AUMC | 67.7 | µg.h2/mL |
| CLTot (L/h) | CL | 0.09 | L/h |
| t½ (h) | t1/2z | 1.68 | h |
| Ke (h−1) or β (h−1) | kel | 0.43 | h−1 |
| MRT (h−1) | MRT | 2.10 | h−1 |
| Vdss (mL/kg) | Vss | 0.198 | mL/kg |
| ka (1/h) | kabs | 0.817 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quinine/Quinine_Michels2019_non_compartmental_free/Quinine_Michels2019_non_compartmental_free_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q53 unit h−1 (1 / [time]) vs [time]; c9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

A reported unit could not be converted (AUMC and MRT), so that value has no SI equivalent. Extracted — quinine: AUCt 32.4 µg.h/mL, AUC∞ 33.8 µg.h/mL, AUMC 67.7 µg.h2/mL, CL 0.09 L/h, t1/2z 1.68 h, kel 0.43 h−1, MRT 2.1 h−1, Vss 0.198 mL/kg, … (+1).

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0–t (µg.h/mL) | `Q19` · AUCt | 32.4 | µg.h/mL | 116.6 | kg*s/m3 | (h·µg)/ml | exact (1) | Michels_2019_table_3:row1:col1 |
| AUC0–∞(µg.h/mL) | `Q17` · AUC∞ | 33.8 | µg.h/mL | 121.7 | kg*s/m3 | (h·µg)/ml | exact (1) | Michels_2019_table_3:row2:col1 |
| AUMC0–t (µg.h2/mL) | `Q20` · AUMC | 67.7 | µg.h2/mL |  |  | (µg·h2)/ml | exact (1) | Michels_2019_table_3:row3:col1 |
| CLTot (L/h) | `Q22` · CL | 0.09 | L/h | 2.5e-08 | m3/s | l/h | exact (1) | Michels_2019_table_3:row4:col1 |
| t½ (h) | `Q57` · t1/2z | 1.68 | h | 6048 | s | h | half_life_rule (0.95) | Michels_2019_table_3:row5:col1 |
| Ke (h−1) or β (h−1) | `Q47` · kel | 0.43 | h−1 | 0.0001194 | 1/s | 1/h | llm_confirmed (0.6) | Michels_2019_table_3:row6:col1 |
| MRT (h−1) | `Q53` · MRT | 2.10 | h−1 |  |  | 1/h | exact (1) | Michels_2019_table_3:row7:col1 |
| Vdss (mL/kg) | `Q65` · Vss | 0.198 | mL/kg | 1.386e-05 | m3 | ml/kg | llm (0.6) | Michels_2019_table_3:row8:col1 |
| ka (1/h) | `Q49` · kabs | 0.817 | 1/h | 0.0002269 | 1/s | 1/h | review_gapfill (0.7) | Kloprogge_2014:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'µg.h2/mL' (AUMC)
- unit_dimension_mismatch: 'MRT (h−1)' → Q53 (unit '1 / [time]' vs ontology '[time]') — route to review
- dropped value-less row: 'Table 4. Parameter Estimates of the Final Quinine Population Pharmacokinetic Model Abbreviations: NA, not applicable; RSE, relative standard error (standard error of estimate/estimate × 100); V1, central volume compartment; V2, peripheral compartment volume; Q, intercompartmental clearance.'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=quinine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'non-compartmental / free (n=5)' subgroup of Michels_2019 (paper reports 7 populations: estimate, non-compartmental / free (n=5), non-compartmental / nceud (n=6), non-compartmental / ncp80 (n=4), two-compartmental model / free (n=5), two-compartmental model / nceud (n=6), two-compartmental model / ncp80 (n=4))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- gap-filled Q49 (kabs) from Kloprogge_2014's review values (primary lacked it)

**Extraction notes:**
- table Michels_2019_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (30 record(s))
- LLM selected parameter table(s) 3, 4
- LLM region Michels_2019:results_prose: no JSON records returned

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (12/12 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Michels_2019_table_3:row2:col1'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Michels_2019_table_3:row1:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Michels_2019_table_3:row4:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Michels_2019_table_3:row6:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Kloprogge_2014:review'] |
| C5_dimension_Q53 | fail | [time] | h−1 (1 / [time]) | ['Michels_2019_table_3:row7:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Michels_2019_table_3:row5:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Michels_2019_table_3:row8:col1'] |
| C5_unit_missing_Q20 | fail | [mass] * [time] / [length] ** 3 | µg.h2/mL | ['Michels_2019_table_3:row3:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.09 | ['Michels_2019_table_3:row4:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.09 L/h | ['Michels_2019_table_3:row4:col1'] |
| C9_phys_window_Q65 | fail | volume within physiological range | 0.0139 L | ['Michels_2019_table_3:row8:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinine%5D%20Quinine_Michels2019_non_compartmental_free&amp;body=Drug%3A%20quinine%0ARecord%3A%20Quinine_Michels2019_non_compartmental_free%0APaper%3A%20Michels_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quinine%2FQuinine_Michels2019_non_compartmental_free%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 04:49 UTC</sub>
