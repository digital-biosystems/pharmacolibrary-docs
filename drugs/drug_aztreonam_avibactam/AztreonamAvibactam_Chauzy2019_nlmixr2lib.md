<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;aztreonam;avibactam&quot;,&quot;href&quot;:&quot;drugs/drug_aztreonam_avibactam/&quot;},{&quot;label&quot;:&quot;Chauzy_2019 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# aztreonam;avibactam — `AztreonamAvibactam_Chauzy2019_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="aztreonam;avibactam" model-id="AztreonamAvibactam_Chauzy2019_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="aztreonam;avibactam" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Chauzy_2019)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Chauzy_2019_aztreonam_avibactam`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Chauzy_2019_aztreonam_avibactam.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at BACT = 0, CONC_AVIBACTAM_MGL = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Four multidrug-resistant Enterobacteriaceae clinical isolates from International Health Management Associates (Schaumburg, IL), each producing several beta-lactamases including the metallo-beta-lactamase NDM-1 or NDM-5 (Table 1). Aztreonam MICs 32-512 mg/L alone and 0.125-4 mg/L with 4 mg/L avibacta · condition Four multidrug-resistant Enterobacteriaceae clinical isolates from International Health Management Associates (Schaumburg, IL), each producing several beta-lactamases including the metallo-beta-lactamase NDM-1 or NDM-5 (Table 1). Aztreonam MICs 32-512 mg/L alone and 0.125-4 mg/L with 4 mg/L avibacta · n = 4.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 74 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Chauzy_2019_aztreonam_avibactam` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `addSd_log_cfu_s1` | 0.97 | log10 CFU/mL | as estimated |  |
| `addSd_log_cfu_s12` | 0.708 | log10 CFU/mL | as estimated |  |
| `addSd_log_cfu_s15` | 0.845 | log10 CFU/mL | as estimated |  |
| `addSd_log_cfu_s16` | 0.782 | log10 CFU/mL | as estimated |  |
| `alpha_s1` | 0.42 | L/mg | as estimated |  |
| `alpha_s12` | 37.2 | L/mg | as estimated |  |
| `alpha_s15` | 25.9 | L/mg | as estimated |  |
| `alpha_s16` | 42.3 | L/mg | as estimated |  |
| `beta_s1` | 0 | L/mg | as estimated | yes |
| `beta_s12` | 0.548 | L/mg | as estimated |  |
| `beta_s15` | 0.602 | L/mg | as estimated |  |
| `beta_s16` | 0.412 | L/mg | as estimated |  |
| `degmin_s1` | 0 | 1/h | as estimated | yes |
| `degmin_s12` | 0.00462 | 1/h | as estimated |  |
| `degmin_s15` | 0.000129 | 1/h | as estimated |  |
| `degmin_s16` | 0.000166 | 1/h | as estimated |  |
| `ec50_avi_s1` | 14.5 | mg/L | as estimated |  |
| `ec50_avi_s12` | 17.3 | mg/L | as estimated |  |
| `ec50_avi_s15` | 14.8 | mg/L | as estimated |  |
| `ec50_avi_s16` | 12 | mg/L | as estimated |  |
| `ec50a_atm_s1` | 31.8 | mg/L | as estimated |  |
| `ec50a_atm_s12` | 99.1 | mg/L | as estimated |  |
| `ec50a_atm_s15` | 2.94 | mg/L | as estimated |  |
| `ec50a_atm_s16` | 67.9 | mg/L | as estimated |  |
| `ec50b_atm_s1` | 0 | mg/L | as estimated | yes |
| `ec50b_atm_s12` | 0.494 | mg/L | as estimated |  |
| `ec50b_atm_s15` | 0.241 | mg/L | as estimated |  |
| `ec50b_atm_s16` | 0.402 | mg/L | as estimated |  |
| `emax_atm_s1` | 2.62 | 1/h | as estimated |  |
| `emax_atm_s12` | 1.76 | 1/h | as estimated |  |
| `emax_atm_s15` | 1.6 | 1/h | as estimated |  |
| `emax_atm_s16` | 1.86 | 1/h | as estimated |  |
| `emax_avi_s1` | 2.28 | 1/h | as estimated |  |
| `emax_avi_s12` | 1.29 | 1/h | as estimated |  |
| `emax_avi_s15` | 1.69 | 1/h | as estimated |  |
| `emax_avi_s16` | 2.14 | 1/h | as estimated |  |
| `fmut_s1` | 1e-05 |  | as estimated | yes |
| `fmut_s12` | 1e-05 |  | as estimated | yes |
| `fmut_s15` | 2e-05 |  | as estimated | yes |
| `fmut_s16` | 1e-07 |  | as estimated | yes |
| `hill_atm_s1` | 1.48 |  | as estimated |  |
| `hill_atm_s12` | 1.42 |  | as estimated |  |
| `hill_atm_s15` | 2.65 |  | as estimated |  |
| `hill_atm_s16` | 1.52 |  | as estimated |  |
| `hill_avi_s1` | 12.9 |  | as estimated |  |
| `hill_avi_s12` | 4.63 |  | as estimated |  |
| `hill_avi_s15` | 2.1 |  | as estimated |  |
| `hill_avi_s16` | 8.91 |  | as estimated |  |
| `hill_inh_s1` | 1 |  | as estimated | yes |
| `hill_inh_s12` | 0.207 |  | as estimated |  |
| `hill_inh_s15` | 0.522 |  | as estimated |  |
| `hill_inh_s16` | 1.48 |  | as estimated |  |
| `ic50_avi_s1` | 1 | mg/L | as estimated | yes |
| `ic50_avi_s12` | 2.13e-05 | mg/L | as estimated |  |
| `ic50_avi_s15` | 0.000185 | mg/L | as estimated |  |
| `ic50_avi_s16` | 0.0128 | mg/L | as estimated |  |
| `kg_s1` | 0.907 | 1/h | as estimated |  |
| `kg_s12` | 1.1 | 1/h | as estimated |  |
| `kg_s15` | 1.15 | 1/h | as estimated |  |
| `kg_s16` | 1.24 | 1/h | as estimated |  |
| `log10bmax` | 8.44 | log10 CFU/mL | as estimated |  |
| `log10inoc` | 6.01 | log10 CFU/mL | as estimated |  |
| `propSd_s1` | 0.101 |  | as estimated |  |
| `propSd_s12` | 0.494 |  | as estimated |  |
| `propSd_s15` | 0.244 |  | as estimated |  |
| `propSd_s16` | 0.333 |  | as estimated |  |
| `psi_s1` | 1 |  | as estimated | yes |
| `psi_s12` | 0.563 |  | as estimated |  |
| `psi_s15` | 1 |  | as estimated | yes |
| `psi_s16` | 1 |  | as estimated | yes |
| `resfac_s1` | 8.09 |  | as estimated |  |
| `resfac_s12` | 9.39 |  | as estimated |  |
| `resfac_s15` | 18 |  | as estimated |  |
| `resfac_s16` | 29.1 |  | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states bact_susceptible_susceptible, bact_intermediate_resistant), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates CONC_AVIBACTAM_MGL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Chauzy_2019_aztreonam_avibactam (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baztreonam_avibactam%5D%20AztreonamAvibactam_Chauzy2019_nlmixr2lib&amp;body=Drug%3A%20aztreonam_avibactam%0ARecord%3A%20AztreonamAvibactam_Chauzy2019_nlmixr2lib%0APaper%3A%20Chauzy_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aztreonam_avibactam%2FAztreonamAvibactam_Chauzy2019_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
