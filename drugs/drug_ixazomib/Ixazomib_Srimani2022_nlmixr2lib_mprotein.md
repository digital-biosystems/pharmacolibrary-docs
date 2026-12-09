<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;ixazomib&quot;,&quot;href&quot;:&quot;drugs/drug_ixazomib/&quot;},{&quot;label&quot;:&quot;Srimani_2022 \u00b7 nlmixr2lib_mprotein&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ixazomib_Gupta2015_nlmixr2lib&quot;,&quot;label&quot;:&quot;Gupta_2015_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ixazomib/Ixazomib_Gupta2015_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ixazomib_Gupta2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Gupta_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ixazomib/Ixazomib_Gupta2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Srimani_2022_platelet_count&quot;,&quot;label&quot;:&quot;Srimani_2022 \u00b7 platelet count&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ixazomib/pd_Srimani_2022_platelet_count.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Srimani_2022_M_protein&quot;,&quot;label&quot;:&quot;Srimani_2022 \u00b7 M-protein&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ixazomib/pd_Srimani_2022_M_protein.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ixazomib — `Ixazomib_Srimani2022_nlmixr2lib_mprotein`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="ixazomib" model-id="Ixazomib_Srimani2022_nlmixr2lib_mprotein" status="needs_review" stale="false" population="" measured-compound="ixazomib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Srimani JK, Diderichsen PM, Hanley MJ, Venkatakrishnan K, Labotka R, Gupta N. Population pharmacokinetic/pharmacodynamic joint modeling of ixazomib efficacy and safety using data from the pivotal phase III TOURMALINE-MM1 study in multiple myeloma patients. CPT: pharmacometrics & systems pharmacology 11(8):1085–1099 (2022).
  ·  DOI: [10.1002/psp4.12815](https://doi.org/10.1002/psp4.12815)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Srimani_2022_ixazomib_mprotein`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Srimani_2022_ixazomib_mprotein.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at BSA = 1.87, MCPROT = 23, PRIOR_IMMUNOMODULATORY_DRUG = 0, TUM_CYTOGENETIC_HIGH_RISK = 0, T_MPROTEIN_NADIR = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Relapsed and/or refractory multiple myeloma after 1-3 prior lines of therapy, with measurable serum M-protein (baseline at least 10 g/L and at least 3 M-protein observations for this efficacy dataset). · condition Relapsed and/or refractory multiple myeloma after 1-3 prior lines of therapy, with measurable serum M-protein (baseline at least 10 g/L and at least 3 M-protein observations for this efficacy dataset). · n = 467.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 36 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Srimani_2022_ixazomib_mprotein` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `alpha_ixa_relapse` | 0.0509 | mL/ng | as estimated |  |  |
| `alpha_kr0_relapse` | 0.0509 |  | as estimated |  |  |
| `alpha_kr_relapse` | -2960 | h | as estimated |  |  |
| `e_bsa_vp2` | 2.06 |  | as estimated | yes |  |
| `e_cytohr_kr` | 0.59 |  | as estimated |  |  |
| `e_imidnaive_yss` | -0.427 |  | as estimated |  |  |
| `e_kr_pfs` | 0.798 |  | as estimated |  |  |
| `e_mcprot_pfs` | 0.784 |  | as estimated |  |  |
| `e_yss_pfs` | 0.68 |  | as estimated |  |  |
| `imax` | 0.758 |  | as estimated |  |  |
| `lalpha_bl_drop` | 1.16 |  | log (shown back-transformed) |  |  |
| `lalpha_relapse` | 5.418e+04 | h | log (shown back-transformed) |  |  |
| `lambda_ixa_pfs` | -0.00108 |  | as estimated |  |  |
| `lambda_rss_drop` | 1.25e-05 | 1/h | as estimated |  |  |
| `lbeta_relapse` | 2.555 |  | log (shown back-transformed) |  |  |
| `lcl` | 1.86 | L/h | log (shown back-transformed) | yes | 44 |
| `let50_drop` | 3429 | h | log (shown back-transformed) |  |  |
| `let50_pfs` | 2490 | h | log (shown back-transformed) |  |  |
| `lfdepot` | 0.58 |  | log (shown back-transformed) | yes | 73.01 |
| `lic50` | 3.287 | ng/mL | log (shown back-transformed) |  |  |
| `lka` | 0.34 | 1/h | log (shown back-transformed) | yes |  |
| `lkl` | 5.657e-05 | 1/h | log (shown back-transformed) |  | 167.9 |
| `lkr` | 0.001231 | 1/h | log (shown back-transformed) |  | 96.18 |
| `llambda0_drop` | 4.108e-05 | 1/h | log (shown back-transformed) |  |  |
| `llambda0_pfs` | 0.0001 | 1/h | log (shown back-transformed) |  |  |
| `llambda0_relapse` | 0.2923 |  | log (shown back-transformed) |  |  |
| `llambda_mprot_drop` | 0.00136 | 1/h | log (shown back-transformed) |  |  |
| `lq` | 5.18 | L/h | log (shown back-transformed) | yes |  |
| `lq2` | 26.1 | L/h | log (shown back-transformed) | yes |  |
| `lt0_drop` | 953.4 | h | log (shown back-transformed) |  |  |
| `ltlag` | 0.2167 | h | log (shown back-transformed) | yes |  |
| `lvc` | 13.7 | L | log (shown back-transformed) | yes |  |
| `lvp` | 309 | L | log (shown back-transformed) | yes |  |
| `lvp2` | 205 | L | log (shown back-transformed) | yes | 79 |
| `lyss` | 0.1423 |  | log (shown back-transformed) |  | 314.9 |
| `probit_tnadir0` | -1.67 |  | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states auc_central, mprotein_rel, cumhaz_drop, cumhaz_relapse, cumhaz_pfs), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates T_MPROTEIN_NADIR), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Srimani_2022_ixazomib_mprotein (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bixazomib%5D%20Ixazomib_Srimani2022_nlmixr2lib_mprotein&amp;body=Drug%3A%20ixazomib%0ARecord%3A%20Ixazomib_Srimani2022_nlmixr2lib_mprotein%0APaper%3A%20Srimani_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ixazomib%2FIxazomib_Srimani2022_nlmixr2lib_mprotein%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
