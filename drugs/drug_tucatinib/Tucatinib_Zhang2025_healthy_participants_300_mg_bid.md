<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;tucatinib&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/&quot;},{&quot;label&quot;:&quot;Zhang_2025 \u00b7 healthy_participants_300_mg_bid&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tucatinib_Zhang2024_final_population_pk_model_estimate_rse&quot;,&quot;label&quot;:&quot;Zhang_2024_final_population_pk_model_estimate_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/Tucatinib_Zhang2024_final_population_pk_model_estimate_rse.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tucatinib_Zhang2024_healthy_participants_300_mg_bid&quot;,&quot;label&quot;:&quot;Zhang_2024_healthy_participants_300_mg_bid&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/Tucatinib_Zhang2024_healthy_participants_300_mg_bid.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tucatinib_Zhang2024_her2_mcrcn_68&quot;,&quot;label&quot;:&quot;Zhang_2024_her2_mcrcn_68&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/Tucatinib_Zhang2024_her2_mcrcn_68.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tucatinib — `Tucatinib_Zhang2025_healthy_participants_300_mg_bid`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (model/paper ratio 0.29); c2_base_Q18 failed (ratio 1.0664) (+4 more).

<div class="pk-model-meta" hidden drug="tucatinib" model-id="Tucatinib_Zhang2025_healthy_participants_300_mg_bid" status="needs_review" stale="false" population="healthy participants and patients with HER2-positive metastatic breast or colorectal cancer" measured-compound="tucatinib" parameterization="apparent" topology="1C"></div>

## Citation
Zhang D, Taylor A, Zhao JJ, Endres CJ, Topletz-Erickson A. Correction: Population Pharmacokinetic Analysis of Tucatinib in Healthy Participants and Patients with Breast Cancer or Colorectal Cancer. Clinical pharmacokinetics 64(1):171–172 (2025).
  ·  DOI: [10.1007/s40262-024-01458-0](https://doi.org/10.1007/s40262-024-01458-0)

## Population and dosing

**Population:** healthy participants and patients with HER2-positive metastatic breast or colorectal cancer · condition healthy; HER2-positive metastatic breast cancer or colorectal cancer · age group adult · n = 248.

**Dosing:** 300 mg, oral, multiple, every 12 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="aucss_tucatinib cmax_tucatinib ctrough_tucatinib auc_ratio_tucatinib cmax_ratio_tucatinib cl_f_tucatinib v_f_tucatinib t1_2_tucatinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUCss (ng·h/mL) | AUCSS | 2560 | ng·h/mL |
| Cmax,ss (ng/mL) | Cmax | 447 | ng/mL |
| Ctrough,ss (ng/mL) | Ctrough | 84 | ng/mL |
| Rac, AUC | AUC ratio | 1.35 |  |
| Rac, Cmax | Cmax_ratio | 1.21 |  |
| CL/F (L/h) | CL/F | 117 | L/h |
| Vss/F (L) | V/F | 793 | L |
| T1/2, β (h) | t1/2β | 9.16 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tucatinib/Tucatinib_Zhang2025_healthy_participants_300_mg_bid/Tucatinib_Zhang2025_healthy_participants_300_mg_bid_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (model/paper ratio 0.29); c2_base_Q18 failed (ratio 1.0664) (+4 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (AUCSS, Cmax and Ctrough), so that value has no SI equivalent. Extracted — tucatinib: AUCSS 2.56e+03 ng·h/mL, Cmax 447 ng/mL, Ctrough 84 ng/mL, AUC ratio 1.35, Cmax_ratio 1.21, CL/F 117 L/h, V/F 793 L, t1/2β 9.16 h.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of rac, auc: this record has 1.35, the second reading none; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUCss (ng·h/mL) | `Q18` · AUCSS | 2560 | ng·h/mL |  |  | (h·ng)/ml | exact (1) | Tab1:row2:col6 |
| Cmax,ss (ng/mL) | `Q32` · Cmax | 447 | ng/mL |  |  | ng/ml | llm_confirmed (0.6) | Tab1:row3:col6 |
| Ctrough,ss (ng/mL) | `Q37` · Ctrough | 84 | ng/mL |  |  | ng/ml | llm_confirmed (0.6) | Tab1:row4:col6 |
| Rac, AUC | `Q21` · AUC ratio | 1.35 |  |  |  |  | llm_corrected (0.6) | Tab1:row5:col6 |
| Rac, Cmax | `Q33` · Cmax_ratio | 1.21 |  |  |  |  | llm_corrected (0.6) | Tab1:row6:col6 |
| CL/F (L/h) | `Q27` · CL/F | 117 | L/h | 3.25e-05 | m3/s | l/h | exact (1) | Tab1:row8:col6 |
| Vss/F (L) | `Q76` · V/F | 793 | L | 0.793 | m3 | l | llm (0.6) | Tab1:row9:col6 |
| T1/2, β (h) | `Q60` · t1/2β | 9.16 | h | 3.298e+04 | s | h | llm_corrected (0.6) | Tab1:row10:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q37 ('Rac, Ctrough', value '1.63') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=tucatinib
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'healthy participants (300 mg bid)n = 128' subgroup of Zhang_2025 (paper reports 3 populations: healthy participants (300 mg bid)n = 128, her2+ mbcn = 52, her2+ mcrcn = 68)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell Tab1:row2:col1 = '5770 [2100, 14,200]'
- unparsed cell Tab1:row2:col3 = '3230 [1310, 9210]'
- unparsed cell Tab1:row2:col5 = '2730 [541, 5760]'
- unparsed cell Tab1:row3:col1 = '759 [221, 1840]'
- unparsed cell Tab1:row3:col3 = '402 [141, 960]'
- unparsed cell Tab1:row3:col5 = '480 [59, 1120]'
- unparsed cell Tab1:row4:col1 = '303 [102, 870]'
- unparsed cell Tab1:row4:col3 = '188 [42.9, 675]'
- unparsed cell Tab1:row4:col5 = '88.4 [20.3, 263]'
- unparsed cell Tab1:row5:col1 = '1.94 [1.36, 4.59]'
- unparsed cell Tab1:row5:col3 = '2.45 [1.38, 5.32]'
- unparsed cell Tab1:row5:col5 = '1.34 [1.13, 2.38]'
- unparsed cell Tab1:row6:col1 = '1.59 [1.14, 3.99]'
- unparsed cell Tab1:row6:col3 = '1.92 [1.16, 3.53]'
- unparsed cell Tab1:row6:col5 = '1.19 [1.07, 2.12]'
- unparsed cell Tab1:row7:col1 = '2.38 [1.49, 5.94]'
- unparsed cell Tab1:row7:col3 = '2.96 [1.94, 6.81]'
- unparsed cell Tab1:row7:col5 = '1.57 [1.23, 2.76]'
- unparsed cell Tab1:row8:col1 = '52 [21.2, 143]'
- unparsed cell Tab1:row8:col3 = '92.9 [32.6, 230]'
- unparsed cell Tab1:row8:col5 = '110 [52.1, 555]'
- unparsed cell Tab1:row9:col1 = '838 [257, 2190]'
- unparsed cell Tab1:row9:col3 = '2130 [1680, 4690]'
- unparsed cell Tab1:row9:col5 = '752 [409, 5650]'
- unparsed cell Tab1:row10:col1 = '16.2 [7.48, 58.9]'
- unparsed cell Tab1:row10:col3 = '21.3 [11.9, 53.5]'
- unparsed cell Tab1:row10:col5 = '8.76 [5.22, 21]'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.714 (10/14 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[rac, auc]` | 1.35 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[rac, cmax]` | 1.21 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[rac, ctrough]` |  | 1.63 | only_one_extracted |
| `qwen3.8-27b` | `parameters[vss/f].parameter_id` | Q76 | Q65 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | fail | 16.2 | 4.698 | 0.29 | 0.25 | reported t½β |
| C2_base_Q18 | fail | 2560 | 2730 | 1.066 | 0.05 | footnote reference category |
| C2_base_Q21 | pass | 1.35 | 1.34 | 0.9926 | 0.05 | footnote reference category |
| C2_base_Q27 | fail | 117 | 110 | 0.9402 | 0.05 | footnote reference category |
| C2_base_Q32 | fail | 447 | 480 | 1.074 | 0.05 | footnote reference category |
| C2_base_Q33 | pass | 1.21 | 1.19 | 0.9835 | 0.05 | footnote reference category |
| C2_base_Q37 | fail | 84 | 88.4 | 1.052 | 0.05 | footnote reference category |
| C2_base_Q60 | pass | 9.16 | 8.76 | 0.9563 | 0.05 | footnote reference category |
| C2_base_Q76 | fail | 793 | 752 | 0.9483 | 0.05 | footnote reference category |
| C5_dimension_Q18 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Tab1:row2:col6'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Tab1:row8:col6'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Tab1:row3:col6'] |
| C5_dimension_Q37 | pass | [mass] / [length] ** 3 |  |  |  | ['Tab1:row4:col6'] |
| C5_dimension_Q60 | pass | [time] |  |  |  | ['Tab1:row10:col6'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  |  |  | ['Tab1:row9:col6'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 117 L/h |  |  | ['Tab1:row8:col6'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 793 L |  |  | ['Tab1:row9:col6'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btucatinib%5D%20Tucatinib_Zhang2025_healthy_participants_300_mg_bid&amp;body=Drug%3A%20tucatinib%0ARecord%3A%20Tucatinib_Zhang2025_healthy_participants_300_mg_bid%0APaper%3A%20Zhang_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tucatinib%2FTucatinib_Zhang2025_healthy_participants_300_mg_bid%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:33 UTC</sub>
