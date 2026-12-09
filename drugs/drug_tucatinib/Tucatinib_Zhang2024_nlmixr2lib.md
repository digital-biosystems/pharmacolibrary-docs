<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;tucatinib&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/&quot;},{&quot;label&quot;:&quot;Zhang_2024 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tucatinib_Zhang2024_final_population_pk_model_estimate_rse&quot;,&quot;label&quot;:&quot;Zhang_2024_final_population_pk_model_estimate_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/Tucatinib_Zhang2024_final_population_pk_model_estimate_rse.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tucatinib_Zhang2024_healthy_participants_300_mg_bid&quot;,&quot;label&quot;:&quot;Zhang_2024_healthy_participants_300_mg_bid&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/Tucatinib_Zhang2024_healthy_participants_300_mg_bid.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tucatinib_Zhang2024_her2_mcrcn_68&quot;,&quot;label&quot;:&quot;Zhang_2024_her2_mcrcn_68&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tucatinib/Tucatinib_Zhang2024_her2_mcrcn_68.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tucatinib — `Tucatinib_Zhang2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="tucatinib" model-id="Tucatinib_Zhang2024_nlmixr2lib" status="needs_review" stale="false" population="healthy participants and patients with HER2+ metastatic breast or colorectal cancer" measured-compound="tucatinib" parameterization="mechanistic" topology="2C"></div>

## Citation
Zhang D, Taylor A, Zhao JJ, Endres CJ, Topletz-Erickson A. Population Pharmacokinetic Analysis of Tucatinib in Healthy Participants and Patients with Breast Cancer or Colorectal Cancer. Clinical pharmacokinetics 63(10):1477–1487 (2024).
  ·  DOI: [10.1007/s40262-024-01412-0](https://doi.org/10.1007/s40262-024-01412-0)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Zhang_2024_tucatinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Zhang_2024_tucatinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at TUMTP_BREAST = 0, TUMTP_CRC = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Pooled population: healthy participants (151 / 283 = 53.4%); HER2+ metastatic breast cancer (63 / 283 = 22.3%); HER2+ metastatic colorectal cancer (69 / 283 = 24.4%). · condition Pooled population: healthy participants (151 / 283 = 53.4%); HER2+ metastatic breast cancer (63 / 283 = 22.3%); HER2+ metastatic colorectal cancer (69 / 283 = 24.4%). · n = 283.

**Dosing:** oral.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_tucatinib v1_tucatinib q_tucatinib v2_tucatinib kabs_tucatinib tlag_tucatinib fab_tucatinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 112 | L/h |
| vc | V1 | 125 | L |
| q | Q | 89.9 | L/h |
| vp | V2 | 635 | L |
| ka | kabs | 0.424 | 1/h |
| tlag | tlag | 0.392 | h |
| fdepot | Fab | 1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tucatinib/Tucatinib_Zhang2024_nlmixr2lib/Tucatinib_Zhang2024_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — tucatinib: CL 112 L/h, V1 125 L, Q 89.9 L/h, V2 635 L, kabs 0.424 1/h, tlag 0.392 h, Fab 1.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 112 | L/h | 3.111e-05 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 125 | L | 0.125 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 89.9 | L/h | 2.497e-05 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 635 | L | 0.635 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 0.424 | 1/h | 0.0001178 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 0.392 | h | 1411 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |
| fdepot | `Q40` · Fab | 1 |  | 1 |  |  | nlmixr2lib_name (1) | nlmixr2lib:model:fdepot |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Zhang_2024_tucatinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell Tab1:row1:col2 = '112 (105, 119)'
- unparsed cell Tab1:row2:col2 = '104 (62.4, 145)'
- unparsed cell Tab1:row3:col2 = '83.4 (72.4, 97)'
- unparsed cell Tab1:row4:col2 = '659 (594, 740)'
- unparsed cell Tab1:row5:col2 = '0.385 (0.333, 0.453)'
- unparsed cell Tab1:row6:col2 = '0.395 (0.385, 0.445)'
- unparsed cell Tab1:row16:col2 = '0.274 (0.0326, 0.507)'
- unparsed cell Tab1:row18:col2 = '1.06 (0.0693, 1.57)'
- unparsed cell Tab1:row19:col2 = '0.326 (0.309, 0.343)'
- unparsed cell Zhang_2024_table_2:row1:col1 = '5770 [2100, 14,200]'
- unparsed cell Zhang_2024_table_2:row1:col3 = '3230 [1310, 9210]'
- unparsed cell Zhang_2024_table_2:row1:col5 = '2730 [541, 5760]'
- unparsed cell Zhang_2024_table_2:row2:col1 = '759 [221, 1840]'
- unparsed cell Zhang_2024_table_2:row2:col3 = '402 [141, 960]'
- unparsed cell Zhang_2024_table_2:row2:col5 = '480 [59, 1120]'
- unparsed cell Zhang_2024_table_2:row3:col1 = '303 [102, 870]'
- unparsed cell Zhang_2024_table_2:row3:col3 = '188 [42.9, 675]'
- unparsed cell Zhang_2024_table_2:row3:col5 = '88.4 [20.3, 263]'
- unparsed cell Zhang_2024_table_2:row4:col1 = '1.94 [1.36, 4.59]'
- unparsed cell Zhang_2024_table_2:row4:col3 = '2.45 [1.38, 5.32]'
- unparsed cell Zhang_2024_table_2:row4:col5 = '1.34 [1.13, 2.38]'
- unparsed cell Zhang_2024_table_2:row5:col1 = '1.59 [1.14, 3.99]'
- unparsed cell Zhang_2024_table_2:row5:col3 = '1.92 [1.16, 3.53]'
- unparsed cell Zhang_2024_table_2:row5:col5 = '1.19 [1.07, 2.12]'
- unparsed cell Zhang_2024_table_2:row6:col1 = '2.38 [1.49, 5.94]'
- unparsed cell Zhang_2024_table_2:row6:col3 = '2.96 [1.94, 6.81]'
- unparsed cell Zhang_2024_table_2:row6:col5 = '1.57 [1.23, 2.76]'
- unparsed cell Zhang_2024_table_2:row7:col1 = '52 [21.2, 143]'
- unparsed cell Zhang_2024_table_2:row7:col3 = '92.9 [32.6, 230]'
- unparsed cell Zhang_2024_table_2:row7:col5 = '110 [52.1, 555]'
- unparsed cell Zhang_2024_table_2:row8:col1 = '838 [257, 2190]'
- unparsed cell Zhang_2024_table_2:row8:col3 = '2130 [1680, 4690]'
- unparsed cell Zhang_2024_table_2:row8:col5 = '752 [409, 5650]'
- unparsed cell Zhang_2024_table_2:row9:col1 = '16.2 [7.48, 58.9]'
- unparsed cell Zhang_2024_table_2:row9:col3 = '21.3 [11.9, 53.5]'
- unparsed cell Zhang_2024_table_2:row9:col5 = '8.76 [5.22, 21]'
- companion parameter table 2 transcribed (27 record(s))
- LLM selected parameter table(s) 2
- dropped sensitivity-analysis table(s) 1 from the LLM selection — perturbations of a model, not a model

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q83 | pass | [time] |  | ['nlmixr2lib:model:tlag'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 112 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 112 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 125 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 635 L | ['nlmixr2lib:model:vp'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btucatinib%5D%20Tucatinib_Zhang2024_nlmixr2lib&amp;body=Drug%3A%20tucatinib%0ARecord%3A%20Tucatinib_Zhang2024_nlmixr2lib%0APaper%3A%20Zhang_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tucatinib%2FTucatinib_Zhang2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:33 UTC</sub>
