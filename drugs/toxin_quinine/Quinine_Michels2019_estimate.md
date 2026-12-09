<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quinine&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/&quot;},{&quot;label&quot;:&quot;Michels_2019 \u00b7 estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quinine_Kloprogge2014_reference&quot;,&quot;label&quot;:&quot;Kloprogge_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Kloprogge2014_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Verdier1986_reference&quot;,&quot;label&quot;:&quot;Verdier_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Verdier1986_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Adehin2019_reference&quot;,&quot;label&quot;:&quot;Adehin_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Adehin2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Hendriksen2013_reference&quot;,&quot;label&quot;:&quot;Hendriksen_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Hendriksen2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quinine — `Quinine_Michels2019_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Q and V2 have no unit.

<div class="pk-model-meta" hidden drug="Quinine" model-id="Quinine_Michels2019_estimate" status="needs_review" stale="false" population="Plasmodium berghei-infected Wistar rats" measured-compound="quinine" parameterization="mechanistic" topology="2C"></div>

## Citation
Michels LR, Maciel TR, Nakama KA, Teixeira FEG, de Carvalho FB, Gundel A et al. Effects of Surface Characteristics of Polymeric Nanocapsules on the Pharmacokinetics and Efficacy of Antimalarial Quinine. International journal of nanomedicine 14:10165-10178 (2019).
  ·  DOI: [10.2147/ijn.s227914](https://doi.org/10.2147/ijn.s227914)

## Population and dosing

**Population:** Plasmodium berghei-infected Wistar rats · condition P. berghei malaria infection · age group adult · n = 18.

**Dosing:** 1400 mg, iv, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted, plus 4 covariate effects.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_quinine theta_v1_catnceud_quinine cl_quinine q_quinine theta_q_catncp80_quinine theta_q_catnceud_quinine v2_quinine theta_v2_ncp80_quinine k12_quinine k21_quinine kabs_quinine"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| V1 (L) | V1 | 0.611 | L | 18.4 |
| theta_v1_catnceud | theta_v1_catnceud | -1.29 |  | 18 |
| CL (L/h) | CL | 0.453 | L/h | 9.01 |
| Q pop | Q | 1.98 |  | 44.1 |
| theta_q_catncp80 | theta_q_catncp80 | -1.71 |  | 32.3 |
| theta_q_catnceud | theta_q_catnceud | -3.59 |  | 15.5 |
| V2 pop | V2 | 0.956 |  | 42 |
| theta_v2_ncp80 | theta_v2_ncp80 | 1.91 |  | 32.3 |
| K12_pop (h−1) * | k12 | 3.24 | h−1 |  |
| K21_pop (h−1) * | k21 | 2.07 | h−1 |  |
| ka (1/h) | kabs | 0.817 | 1/h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quinine/Quinine_Michels2019_estimate/Quinine_Michels2019_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.577). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Q and V2 have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — quinine: V1 0.611 L, CL 0.453 L/h, Q 1.98, V2 0.956, k12 3.24 h−1, k21 2.07 h−1, kabs 0.817 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl].covariate_forms`: this record has none, the second reading ['linear_fractional', 'linear_fractional', 'linear_fractional']; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| V1 (L) | `Q63` · V1 | 0.611 | L | 0.000611 | m3 | l | 18.4 | exact (1) | T0004:row1:col1 |
| theta_v1_catnceud | `Q900` · theta_v1_catnceud | -1.29 |  |  |  |  | 18 |  | T0004:row2:col1 |
| CL (L/h) | `Q22` · CL | 0.453 | L/h | 1.258e-07 | m3/s | l/h | 9.01 | exact (1) | T0004:row3:col1 |
| Q pop | `Q30` · Q | 1.98 |  |  |  |  | 44.1 | llm (0.6) | T0004:row4:col1 |
| theta_q_catncp80 | `Q900` · theta_q_catncp80 | -1.71 |  |  |  |  | 32.3 |  | T0004:row5:col1 |
| theta_q_catnceud | `Q900` · theta_q_catnceud | -3.59 |  |  |  |  | 15.5 |  | T0004:row6:col1 |
| V2 pop | `Q64` · V2 | 0.956 |  |  |  |  | 42 | llm_confirmed (0.6) | T0004:row7:col1 |
| theta_v2_ncp80 | `Q900` · theta_v2_ncp80 | 1.91 |  |  |  |  | 32.3 |  | T0004:row8:col1 |
| K12_pop (h−1) * | `Q301` · k12 | 3.24 | h−1 | 0.0009 | 1/s | 1/h |  | llm (0.6) | T0004:row9:col1 |
| K21_pop (h−1) * | `Q302` · k21 | 2.07 | h−1 | 0.000575 | 1/s | 1/h |  | llm (0.6) | T0004:row12:col1 |
| ka (1/h) | `Q49` · kabs | 0.817 | 1/h | 0.0002269 | 1/s | 1/h |  | review_gapfill (0.7) | Kloprogge_2014:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'Proportional model' routed out of structural estimates ('Residual variability')
- table section residual_error: 'log-likelihood estimate' routed out of structural estimates ('Residual variability')
- 'β_V1_CATNCEUD' is a β covariate effect on _V1_, not Q60 (llm link set aside)
- covariate level 'β_V1_CATNCEUD' → Q900:theta_v1_catnceud = -1.29 (linear_fractional on Q63)
- covariate level 'β_Q_CATNCP80' → Q900:theta_q_catncp80 = -1.71 (linear_fractional on Q30)
- 'β_Q_CATNCEUD' is a β covariate effect on _Q_, not Q68 (llm link set aside)
- covariate level 'β_Q_CATNCEUD' → Q900:theta_q_catnceud = -3.59 (linear_fractional on Q30)
- covariate level 'β_V2_NCP80' → Q900:theta_v2_ncp80 = 1.91 (linear_fractional on Q64)
- dropped duplicate Q301 ('K12_NCP80 (h−1)', value '0.58') — already have one for this compound
- dropped duplicate Q301 ('K12_NCEUD (h−1)', value '0.324') — already have one for this compound
- dropped duplicate Q302 ('K21_NCP80 (h−1)', value '0.055') — already have one for this compound
- dropped duplicate Q302 ('K21_NCEUD (h−1)', value '0.056') — already have one for this compound
- dropped value-less row: 'Table 4. Parameter Estimates of the Final Quinine Population Pharmacokinetic Model Abbreviations: NA, not applicable; RSE, relative standard error (standard error of estimate/estimate × 100); V1, central volume compartment; V2, peripheral compartment volume; Q, intercompartmental clearance.'
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 7 column 4 (char 303)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=quinine
- population split: 'estimate' subgroup of Michels_2019 (paper reports 7 populations: estimate, non-compartmental / free (n=5), non-compartmental / nceud (n=6), non-compartmental / ncp80 (n=4), two-compartmental model / free (n=5), two-compartmental model / nceud (n=6), two-compartmental model / ncp80 (n=4))
- gap-filled Q49 (kabs) from Kloprogge_2014's review values (primary lacked it)

**Extraction notes:**
- table Michels_2019_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (30 record(s))
- LLM selected parameter table(s) 3, 4
- LLM region Michels_2019:results_prose: no JSON records returned

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.577 (15/26 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | [] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[q pop].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[q pop].parameter_id` | Q30 | Q364 | mismatch |
| `gpt-oss-120b` | `parameters[q_catnceud]` |  | -3.59 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q_catncp80]` |  | -1.71 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q_catnceud]` | -3.59 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q_catncp80]` | -1.71 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v2_ncp80]` | 1.91 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1].parameter_id` | Q63 | Q61 | mismatch |
| `gpt-oss-120b` | `parameters[v2 pop]` | 0.956 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2_ncp80]` |  | 1.91 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['T0004:row3:col1'] |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['T0004:row9:col1'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['T0004:row12:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Kloprogge_2014:review'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['T0004:row1:col1'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['T0004:row4:col1'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 |  | ['T0004:row7:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.453 | ['T0004:row3:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.453 L/h | ['T0004:row3:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 0.611 L | ['T0004:row1:col1'] |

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
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinine%5D%20Quinine_Michels2019_estimate&amp;body=Drug%3A%20quinine%0ARecord%3A%20Quinine_Michels2019_estimate%0APaper%3A%20Michels_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quinine%2FQuinine_Michels2019_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 04:49 UTC</sub>
