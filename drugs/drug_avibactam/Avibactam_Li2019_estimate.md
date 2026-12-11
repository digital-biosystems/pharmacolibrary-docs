<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avibactam&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/&quot;},{&quot;label&quot;:&quot;Li_2019 \u00b7 estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Avibactam_Chen2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Chen2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Dimelow2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dimelow_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Dimelow2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_nonrrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_nonrrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_nonrrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_rrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_rrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_rrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Li2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Li_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Li2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Zhou2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhou_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Zhou2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Avibactam — `Avibactam_Li2019_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> V has no unit.

<div class="pk-model-meta" hidden drug="Avibactam" model-id="Avibactam_Li2019_estimate" status="needs_review" stale="false" population="adults with complicated intra-abdominal infection, complicated urinary tract infection, or pneumonia" measured-compound="avibactam" parameterization="mechanistic" topology="2C"></div>

## Citation
Li J, Lovern M, Green ML, Chiu J, Zhou D, Comisar C et al. Ceftazidime-Avibactam Population Pharmacokinetic Modeling and Pharmacodynamic Target Attainment Across Adult Indications and Patient Subgroups. Clinical and translational science 12(2):151–163 (2019).
  ·  DOI: [10.1111/cts.12585](https://doi.org/10.1111/cts.12585)

## Population and dosing

**Population:** adults with complicated intra-abdominal infection, complicated urinary tract infection, or pneumonia · condition serious bacterial infections · age group adult · n = 4224.

**Dosing:** 500, 2000 mg, iv, multiple, every 8 h.

**Dosed compound ≠ measured compound:** dosed ceftazidime-avibactam, measured avibactam.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 4 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_avibactam v1_avibactam q_avibactam v_avibactam theta_cl_category_avibactam theta_cl_crcl_power_avibactam theta_cl_crcl_avibactam theta_v1_wt_power_avibactam"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| θ1: CL (L/h) | CL | 10.2 | L/h | 1.8 |
| θ2: Vc (L) | V1 | 11.1 | L | 9.9 |
| θ3: Q (L/h) | Q | 5.44 | L/h | 13.9 |
| θ9: Population effect on Vc (cIAI, phase II), Vc*(1 + θ9) | V | 1.92 |  | 25.4 |
| theta_cl_category | theta_cl_category | 0.0678 | L/h | 8.3 |
| theta_cl_crcl_power | theta_cl_crcl_power | 1.05 |  | 2.4 |
| theta_cl_crcl | theta_cl_crcl | 0.00279 |  | 3.7 |
| theta_v1_wt_power | theta_v1_wt_power | 1.08 |  | 7.8 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_avibactam/Avibactam_Li2019_estimate/Avibactam_Li2019_estimate_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Li_2019_avibactam`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Li_2019_avibactam.R) (commit `2a61de6bd8`), imported as [`Avibactam_Li2019_nlmixr2lib`](drugs/drug_avibactam/Avibactam_Li2019_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 10.2 L/h | 10.2 L/h | 1 | ✓ |
| V1 | 11.1 L | 11.1 L | 1 | ✓ |
| Q | 5.44 L/h | 5.44 L/h | 1 | ✓ |
| V2 | — | 6.91 L | — | nlmixr2lib only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.826). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**V has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (theta_cl_category), so that value has no SI equivalent. Extracted — avibactam: CL 10.2 L/h, V1 11.1 L, Q 5.44 L/h, V 1.92.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has ceftazidime-avibactam, the second reading avibactam; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| θ1: CL (L/h) | `Q22` · CL | 10.2 | L/h | 2.833e-06 | m3/s | l/h | 1.8 | llm_confirmed (0.6) | Li_2019_table_p7_2:row0:col1 |
| θ2: Vc (L) | `Q63` · V1 | 11.1 | L | 0.0111 | m3 | l | 9.9 | llm_confirmed (0.6) | Li_2019_table_p7_2:row1:col1 |
| θ3: Q (L/h) | `Q30` · Q | 5.44 | L/h | 1.511e-06 | m3/s | l/h | 13.9 | llm (0.6) | Li_2019_table_p7_2:row2:col1 |
| θ9: Population effect on Vc (cIAI, phase II), Vc*(1 + θ9) | `Q61` · V | 1.92 |  |  |  |  | 25.4 | llm_corrected (0.6) | Li_2019_table_p7_2:row8:col1 |
| theta_cl_category | `Q900` · theta_cl_category | 0.0678 | L/h |  |  |  | 8.3 |  | Li_2019_table_p7_2:row4:col1 |
| theta_cl_crcl_power | `Q900` · theta_cl_crcl_power | 1.05 |  |  |  |  | 2.4 |  | Li_2019_table_p7_2:row6:col1 |
| theta_cl_crcl | `Q900` · theta_cl_crcl | 0.00279 |  |  |  |  | 3.7 |  | Li_2019_table_p7_2:row7:col1 |
| theta_v1_wt_power | `Q900` · theta_v1_wt_power | 1.08 |  |  |  |  | 7.8 |  | Li_2019_table_p7_2:row13:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q63 ('θ4: Vp (L)', value '6.91') — already have one for this compound
- dropped unlinked row (NIL): 'θ10: Population effect on CL (cIAI, phase II), CL*(1 + θ10)' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_p7_2:row9:col1'])
- dropped duplicate Q63 ('θ11: Population effect on Vc (cUTI), Vc*(1 + θ11)', value '0.434') — already have one for this compound
- dropped duplicate Q63 ('θ12: Population effect on Vc (cIAI, phase III, NP), Vc*(1 + θ11)', value '0.329') — already have one for this compound
- dropped 'θ15: APACHE II on CL, CL*(1 + θ15)' → Q22 = -0.197: a clearance of -0.197 is not a parameter value (source ['Li_2019_table_p7_2:row14:col1'])
- dropped 'θ22: ASN on CL, CL*(1 + θ22)' → Q22 = -0.0865: a clearance of -0.0865 is not a parameter value (source ['Li_2019_table_p7_2:row15:col1'])
- dropped duplicate Q63 ('θ28: NPv on Vc, Vc*(1 + θ28)', value '0.175') — already have one for this compound
- routed 'θ18: Additive variability, phase I' → Q313 (IOV) to iov — variability estimate, not a structural parameter
- routed 'θ19: Proportional variability, phase II' → Q316 (prop_error) to residual_error — variability estimate, not a structural parameter
- routed 'θ20: Proportional variability, phase III' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- dropped duplicate covariate effect 'category'/'' on Q22 — ambiguous identity (two shifts cannot share one category)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=avibactam
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'estimate' subgroup of Li_2019 (paper reports 3 populations: auc ss,0-24 geometric mean (cv), m•h/l, avibactam, estimate)

**Extraction notes:**
- table Li_2019_table_3: ragged_grid
- table Li_2019_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (209 record(s))
- table Li_2019_table_4: unknown_column_role
- table Li_2019_table_4: missing_label
- table Li_2019_table_4: unparsed_numeric_cell
- companion parameter table 4 transcribed (62 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.826 (19/23 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[theta_q356_category]` |  | 20.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ4: vp]` |  | 6.91 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ9: population effect on vc (ciai, phase ii), vc*]` | 1.92 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | ceftazidime-avibactam | avibactam | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Li_2019_table_p7_2:row0:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Li_2019_table_p7_2:row2:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Li_2019_table_p7_2:row1:col1'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 |  | ['Li_2019_table_p7_2:row8:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 10.2 | ['Li_2019_table_p7_2:row0:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 10.2 L/h | ['Li_2019_table_p7_2:row0:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 11.1 L | ['Li_2019_table_p7_2:row1:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavibactam%5D%20Avibactam_Li2019_estimate&amp;body=Drug%3A%20avibactam%0ARecord%3A%20Avibactam_Li2019_estimate%0APaper%3A%20Li_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avibactam%2FAvibactam_Li2019_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-09 16:28 UTC</sub>
