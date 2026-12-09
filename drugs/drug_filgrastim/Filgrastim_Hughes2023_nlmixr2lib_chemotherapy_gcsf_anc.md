<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L03A&quot;,&quot;href&quot;:&quot;atc/L03A.md&quot;},{&quot;label&quot;:&quot;filgrastim&quot;,&quot;href&quot;:&quot;drugs/drug_filgrastim/&quot;},{&quot;label&quot;:&quot;Hughes_2023 \u00b7 nlmixr2lib_chemotherapy_gcsf_anc&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Filgrastim_Krzyzanski2009_reference&quot;,&quot;label&quot;:&quot;Krzyzanski_2009_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_filgrastim/Filgrastim_Krzyzanski2009_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Filgrastim_Nikravesh2022_reference&quot;,&quot;label&quot;:&quot;Nikravesh_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_filgrastim/Filgrastim_Nikravesh2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Krzyzanski_2009_PAGE_ANC&quot;,&quot;label&quot;:&quot;Krzyzanski_2009_PAGE \u00b7 ANC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_filgrastim/pd_Krzyzanski_2009_PAGE_ANC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# filgrastim — `Filgrastim_Hughes2023_nlmixr2lib_chemotherapy_gcsf_anc`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="filgrastim" model-id="Filgrastim_Hughes2023_nlmixr2lib_chemotherapy_gcsf_anc" status="needs_review" stale="false" population="" measured-compound="filgrastim" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Hughes_2023)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Hughes_2023_chemotherapy_gcsf_anc`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Hughes_2023_chemotherapy_gcsf_anc.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 57.2, ALB = 10, FORM_GCSF_PEG = 0, NEUT = None, TRT_CARBOPLATIN_ETOPOSIDE = 0, TRT_CARBOPLATIN_PACLITAXEL = 0, TRT_CARBOPLATIN_PEMETREXED = 0, TRT_CISPLATIN_PEMETREXED = 0, TRT_CYCLOPHOSPHAMIDE_DOXORUBICIN = 0, TRT_CYCLOPHOSPHAMIDE_FLUOROURACIL_METHOTREXATE = 0, TRT_DOCETAXEL = 0, TRT_GEMCITABINE = 0, TRT_PACLITAXEL = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Metastatic breast cancer (52%), metastatic thoracic cancer (NSCLC, SCLC or mesothelioma; 35%) or lymphoma (DLBCL or follicular; 14%) treated with chemotherapy at Memorial Sloan Kettering Cancer Center, 2016-2020 · condition Metastatic breast cancer (52%), metastatic thoracic cancer (NSCLC, SCLC or mesothelioma; 35%) or lymphoma (DLBCL or follicular; 14%) treated with chemotherapy at Memorial Sloan Kettering Cancer Center, 2016-2020 · n = 5952.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 29 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Hughes_2023_chemotherapy_gcsf_anc` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_age_slope` | 0.7517 |  | as estimated |  |  |
| `e_age_stm1` | 0.1601 |  | as estimated |  |  |
| `e_alb_mtt` | 0.3257 |  | as estimated |  |  |
| `e_peg_cl` | -1.355 |  | as estimated | yes |  |
| `e_peg_fdepot` | -0.437 |  | as estimated | yes |  |
| `e_peg_ka` | -1.878 |  | as estimated | yes |  |
| `e_trt_carboplatin_etoposide_slope` | 0.362 |  | as estimated |  |  |
| `e_trt_carboplatin_paclitaxel_slope` | -0.3815 |  | as estimated |  |  |
| `e_trt_carboplatin_pemetrexed_mtt` | 0.5372 |  | as estimated |  |  |
| `e_trt_carboplatin_pemetrexed_slope` | 0.3457 |  | as estimated |  |  |
| `e_trt_cisplatin_pemetrexed_mtt` | 0.6365 |  | as estimated |  |  |
| `e_trt_cisplatin_pemetrexed_slope` | 0.5557 |  | as estimated |  |  |
| `e_trt_cyclophosphamide_doxorubicin_mtt` | -0.7817 |  | as estimated |  |  |
| `e_trt_cyclophosphamide_doxorubicin_slope` | 0.52 |  | as estimated |  |  |
| `e_trt_cyclophosphamide_fluorouracil_methotrexate_mtt` | 0.4504 |  | as estimated |  |  |
| `e_trt_cyclophosphamide_fluorouracil_methotrexate_slope` | -0.9362 |  | as estimated |  |  |
| `e_trt_docetaxel_slope` | -1.314 |  | as estimated |  |  |
| `e_trt_gemcitabine_slope` | -0.876 |  | as estimated |  |  |
| `e_trt_paclitaxel_slope` | -0.8752 |  | as estimated |  |  |
| `lcl` | 13.3 | L/h | log (shown back-transformed) | yes |  |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes |  |
| `lgamma` | 0.16 |  | log (shown back-transformed) | yes |  |
| `lka` | 0.123 | 1/h | log (shown back-transformed) | yes |  |
| `lkel` | 0.1 | 1/h | log (shown back-transformed) | yes |  |
| `lmtt` | 126.2 | h | log (shown back-transformed) |  | 33.84 |
| `lslope` | 106.7 | L | log (shown back-transformed) |  | 91.49 |
| `lstm1` | 0.9601 |  | log (shown back-transformed) |  | 10.01 |
| `lstm2` | 0.7012 |  | log (shown back-transformed) |  |  |
| `lvc` | 50 | L | log (shown back-transformed) | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_kpd, prol, transit1, transit2, transit3, circ), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates NEUT), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Hughes_2023_chemotherapy_gcsf_anc (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C7_apparent_coherence | pass |  |
| C8_topology | fail |  |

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfilgrastim%5D%20Filgrastim_Hughes2023_nlmixr2lib_chemotherapy_gcsf_anc&amp;body=Drug%3A%20filgrastim%0ARecord%3A%20Filgrastim_Hughes2023_nlmixr2lib_chemotherapy_gcsf_anc%0APaper%3A%20Hughes_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_filgrastim%2FFilgrastim_Hughes2023_nlmixr2lib_chemotherapy_gcsf_anc%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
