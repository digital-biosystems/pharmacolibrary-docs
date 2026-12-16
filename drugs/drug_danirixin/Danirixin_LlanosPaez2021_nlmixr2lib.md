<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Danirixin&quot;,&quot;href&quot;:&quot;drugs/drug_danirixin/&quot;},{&quot;label&quot;:&quot;LlanosPaez_2021 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Danirixin — `Danirixin_LlanosPaez2021_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Danirixin" model-id="Danirixin_LlanosPaez2021_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="danirixin" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Llanos-Paez C, Ambery C, Yang S, Tabberer M, Beerahee M, Plan EL et al. Improved Decision-Making Confidence Using Item-Based Pharmacometric Model: Illustration with a Phase II Placebo-Controlled Trial. The AAPS journal (2021).
  ·  DOI: [10.1208/s12248-021-00600-1](https://doi.org/10.1208/s12248-021-00600-1)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`LlanosPaez_2021_danirixin`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/LlanosPaez_2021_danirixin.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at TRT_DANIRIXIN = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Symptomatic chronic obstructive pulmonary disease with mild (GOLD 1; 20.4 percent) or moderate (GOLD 2; 79.6 percent) airflow limitation, at risk of exacerbations; 73.1 percent smokers at study start. · condition Symptomatic chronic obstructive pulmonary disease with mild (GOLD 1; 20.4 percent) or moderate (GOLD 2; 79.6 percent) airflow limitation, at risk of exacerbations; 73.1 percent smokers at study start. · n = 93.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 72 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `LlanosPaez_2021_danirixin` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `a_exact1` | 1.05 |  | as estimated | yes |  |
| `a_exact10` | 3.25 |  | as estimated | yes |  |
| `a_exact11` | 2.3 |  | as estimated | yes |  |
| `a_exact12` | 1.24 |  | as estimated | yes |  |
| `a_exact13` | 0.56 |  | as estimated | yes |  |
| `a_exact14` | 1.05 |  | as estimated | yes |  |
| `a_exact2` | 0.868 |  | as estimated | yes |  |
| `a_exact3` | 0.505 |  | as estimated | yes |  |
| `a_exact4` | 1.07 |  | as estimated | yes |  |
| `a_exact5` | 1.68 |  | as estimated | yes |  |
| `a_exact6` | 1.78 |  | as estimated | yes |  |
| `a_exact7` | 3.73 |  | as estimated | yes |  |
| `a_exact8` | 1.91 |  | as estimated | yes |  |
| `a_exact9` | 2.84 |  | as estimated | yes |  |
| `b1_exact1` | -1.54 |  | as estimated | yes |  |
| `b1_exact10` | -0.48 |  | as estimated | yes |  |
| `b1_exact11` | -0.82 |  | as estimated | yes |  |
| `b1_exact12` | -0.93 |  | as estimated | yes |  |
| `b1_exact13` | -0.83 |  | as estimated | yes |  |
| `b1_exact14` | 0.15 |  | as estimated | yes |  |
| `b1_exact2` | -3 |  | as estimated | yes |  |
| `b1_exact3` | -3.11 |  | as estimated | yes |  |
| `b1_exact4` | -0.62 |  | as estimated | yes |  |
| `b1_exact5` | 0.02 |  | as estimated | yes |  |
| `b1_exact6` | 0.07 |  | as estimated | yes |  |
| `b1_exact7` | -1.04 |  | as estimated | yes |  |
| `b1_exact8` | -1.24 |  | as estimated | yes |  |
| `b1_exact9` | 0.14 |  | as estimated | yes |  |
| `db2_exact1` | 2.75 |  | as estimated | yes |  |
| `db2_exact10` | 1.43 |  | as estimated | yes |  |
| `db2_exact11` | 1.45 |  | as estimated | yes |  |
| `db2_exact12` | 2.28 |  | as estimated | yes |  |
| `db2_exact13` | 3.68 |  | as estimated | yes |  |
| `db2_exact14` | 1.88 |  | as estimated | yes |  |
| `db2_exact2` | 3.14 |  | as estimated | yes |  |
| `db2_exact3` | 9.35 |  | as estimated | yes |  |
| `db2_exact4` | 1.83 |  | as estimated | yes |  |
| `db2_exact5` | 1.62 |  | as estimated | yes |  |
| `db2_exact6` | 1.53 |  | as estimated | yes |  |
| `db2_exact7` | 1.67 |  | as estimated | yes |  |
| `db2_exact8` | 2.14 |  | as estimated | yes |  |
| `db2_exact9` | 1.1 |  | as estimated | yes |  |
| `db3_exact1` | 2.84 |  | as estimated | yes |  |
| `db3_exact10` | 1.36 |  | as estimated | yes |  |
| `db3_exact11` | 1.38 |  | as estimated | yes |  |
| `db3_exact12` | 1.68 |  | as estimated | yes |  |
| `db3_exact13` | 3.79 |  | as estimated | yes |  |
| `db3_exact14` | 2.41 |  | as estimated | yes |  |
| `db3_exact2` | 2.76 |  | as estimated | yes |  |
| `db3_exact3` | 7.36 |  | as estimated | yes |  |
| `db3_exact4` | 1.91 |  | as estimated | yes |  |
| `db3_exact5` | 2.26 |  | as estimated | yes |  |
| `db3_exact6` | 2.01 |  | as estimated | yes |  |
| `db3_exact7` | 1.76 |  | as estimated | yes |  |
| `db3_exact8` | 1.52 |  | as estimated | yes |  |
| `db3_exact9` | 1.44 |  | as estimated | yes |  |
| `db4_exact1` | 3.08 |  | as estimated | yes |  |
| `db4_exact12` | 1.58 |  | as estimated | yes |  |
| `db4_exact13` | 4.95 |  | as estimated | yes |  |
| `db4_exact2` | 4.47 |  | as estimated | yes |  |
| `db4_exact4` | 1.97 |  | as estimated | yes |  |
| `db4_exact5` | 2.53 |  | as estimated | yes |  |
| `db4_exact6` | 2.35 |  | as estimated | yes |  |
| `db4_exact7` | 1.59 |  | as estimated | yes |  |
| `db4_exact9` | 2.19 |  | as estimated | yes |  |
| `lmet_end` | 3.09 | day | log (shown back-transformed) |  | 208.9 |
| `lmet_start` | 1.23 | day | log (shown back-transformed) |  | 65.83 |
| `ltr_danirixin` | 54.8 | day | log (shown back-transformed) |  | 212.8 |
| `ltr_pbo` | 51.1 | day | log (shown back-transformed) |  | 739.6 |
| `psi0` | 0 |  | as estimated | yes |  |
| `rmax_danirixin` | -0.16 |  | as estimated |  |  |
| `rmax_pbo` | 0.18 |  | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states prob0_exact1, prob1_exact1, prob2_exact1, prob3_exact1, prob4_exact1, prob0_exact2, prob1_exact2, prob2_exact2 …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model LlanosPaez_2021_danirixin (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdanirixin%5D%20Danirixin_LlanosPaez2021_nlmixr2lib&amp;body=Drug%3A%20danirixin%0ARecord%3A%20Danirixin_LlanosPaez2021_nlmixr2lib%0APaper%3A%20LlanosPaez_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_danirixin%2FDanirixin_LlanosPaez2021_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
