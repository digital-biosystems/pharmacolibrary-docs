<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;obinutuzumab&quot;,&quot;href&quot;:&quot;drugs/drug_obinutuzumab/&quot;},{&quot;label&quot;:&quot;Jamois_2019 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Obinutuzumab_Gibiansky2016_reference&quot;,&quot;label&quot;:&quot;Gibiansky_2016_PAGE_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# obinutuzumab — `Obinutuzumab_Jamois2019_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> nonlinear topology; nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl).

<div class="pk-model-meta" hidden drug="obinutuzumab" model-id="Obinutuzumab_Jamois2019_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="obinutuzumab" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Jamois C, Gibiansky E, Gibiansky L, Buchheit V, Sahin D, Cartron G et al. Role of obinutuzumab exposure on clinical outcome of follicular lymphoma treated with first-line immunochemotherapy. British journal of clinical pharmacology 85(7):1495–1506 (2019).
  ·  DOI: [10.1111/bcp.13920](https://doi.org/10.1111/bcp.13920)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Jamois_2019_obinutuzumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Jamois_2019_obinutuzumab.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ADA_POS = 0, AGE = 65, ALB = 40, CONMED_BENDAMUSTINE = 0, CONMED_CHOP = 0, CONMED_FC = 0, SEXF = 0, TUMSZ = 3000, TUMTP_CLL = 0, TUMTP_MCL = 0, TUMTP_MZL = 0, TUMTP_SLL = 0, WT = 75, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** CD20+ B-cell malignancies: the obinutuzumab population PK dataset of Gibiansky 2014 (678 patients with CLL, follicular and other indolent NHL, DLBCL or MCL from GAUGUIN, GAUDI, GAUSS and CLL11) plus 408 patients with previously untreated advanced follicular lymphoma from the phase III GALLIUM trial · condition CD20+ B-cell malignancies: the obinutuzumab population PK dataset of Gibiansky 2014 (678 patients with CLL, follicular and other indolent NHL, DLBCL or MCL from GAUGUIN, GAUDI, GAUSS and CLL11) plus 408 patients with previously untreated advanced follicular lymphoma from the phase III GALLIUM trial.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 mapped to a Modelica template; the nlmixr2lib model has 30 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_obinutuzumab v1_obinutuzumab q_obinutuzumab v2_obinutuzumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 0.0126439 | L/h |
| vc | V1 | 3.0821 | L |
| q | Q | 0.055 | L/h |
| vp | V2 | 1.47 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_obinutuzumab/Obinutuzumab_Jamois2019_nlmixr2lib/Obinutuzumab_Jamois2019_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Jamois_2019_obinutuzumab` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | IIV (CV%) |
|---|---|---|---|---|
| `e_ada_cl_exp_component` | 1.128 |  | as estimated |  |
| `e_ada_cl_exp_kdes` | 0.5539 |  | as estimated |  |
| `e_age_cl_exp_inf` | -0.211 |  | as estimated |  |
| `e_alb_cl_exp_inf` | -0.493 |  | as estimated |  |
| `e_cll_cl_exp_component` | 0.8242 |  | as estimated |  |
| `e_cll_cl_exp_inf` | 0.3716 |  | as estimated |  |
| `e_conmed_bendamustine_cl_exp_kdes` | -0.7636 |  | as estimated |  |
| `e_conmed_chop_cl_exp_kdes` | -1.255 |  | as estimated |  |
| `e_conmed_fc_cl_exp_kdes` | 1.058 |  | as estimated |  |
| `e_mcl_cl_exp_component` | 1.092 |  | as estimated |  |
| `e_mcl_cl_exp_inf` | 0.7129 |  | as estimated |  |
| `e_mzl_cl_exp_component` | 0.3365 |  | as estimated |  |
| `e_sex_cl_exp_component` | 0.392 |  | as estimated |  |
| `e_sex_cl_exp_inf` | 0.1655 |  | as estimated |  |
| `e_sex_vc` | 0.174 |  | as estimated |  |
| `e_sll_cl_exp_inf` | 0.3221 |  | as estimated |  |
| `e_tumsz_cl_exp_component` | 0.345 |  | as estimated |  |
| `e_tumsz_cl_exp_inf` | 0.0596 |  | as estimated |  |
| `e_wt_cl_exp_inf` | 0.721 |  | as estimated |  |
| `e_wt_vc` | 0.437 |  | as estimated |  |
| `e_wt_vp` | 0.776 |  | as estimated |  |
| `lcl_exp_component` | 0.145 | L/day | log (shown back-transformed) | 140.5 |
| `lcl_exp_inf` | 0.0753 | L/day | log (shown back-transformed) | 42.08 |
| `lcl_exp_kdes` | 0.112 | 1/day | log (shown back-transformed) | 112.8 |
| `lq` | 1.32 | L/day | log (shown back-transformed) |  |
| `lvc` | 2.59 | L | log (shown back-transformed) |  |
| `lvp` | 1.47 | L | log (shown back-transformed) |  |
| `sd50` | 7.55 | ug/mL | as estimated |  |
| `sdH` | 0.121 |  | as estimated |  |
| `sdL` | 1.59 |  | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**nonlinear topology; nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl).**

Extracted — obinutuzumab: CL 0.0126 L/h, V1 3.08 L, Q 0.055 L/h, V2 1.47 L.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 0.0126439 | L/h | 3.512e-09 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 3.0821 | L | 0.003082 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 0.055 | L/h | 1.528e-08 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 1.47 | L | 0.00147 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Jamois_2019_obinutuzumab (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.01264 | ['nlmixr2lib:model:cl'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0126 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.08 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.47 L | ['nlmixr2lib:model:vp'] |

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bobinutuzumab%5D%20Obinutuzumab_Jamois2019_nlmixr2lib&amp;body=Drug%3A%20obinutuzumab%0ARecord%3A%20Obinutuzumab_Jamois2019_nlmixr2lib%0APaper%3A%20Jamois_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_obinutuzumab%2FObinutuzumab_Jamois2019_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
