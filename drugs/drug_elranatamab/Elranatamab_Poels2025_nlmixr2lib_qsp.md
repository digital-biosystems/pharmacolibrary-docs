<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;elranatamab&quot;,&quot;href&quot;:&quot;drugs/drug_elranatamab/&quot;},{&quot;label&quot;:&quot;Poels_2025 \u00b7 nlmixr2lib_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# elranatamab — `Elranatamab_Poels2025_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="elranatamab" model-id="Elranatamab_Poels2025_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="elranatamab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Poels_2025)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Poels_2025_elranatamab_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Poels_2025_elranatamab_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Relapsed or refractory multiple myeloma (RRMM); triple-class refractory and BCMA-treatment naive · condition Relapsed or refractory multiple myeloma (RRMM); triple-class refractory and BCMA-treatment naive · n = 120 virtual patients per virtual populat.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 55 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Poels_2025_elranatamab_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `cr_ec50` | 0.5 | pM | as estimated | yes |
| `cr_emax` | 8.059e+04 | pg/mL/h | as estimated | yes |
| `cr_ic50` | 1e+04 | pg/mL*h | as estimated | yes |
| `cr_imax` | 1 |  | as estimated | yes |
| `cr_n` | 1 |  | as estimated | yes |
| `cr_n_ih` | 2.5 |  | as estimated | yes |
| `cytokine0_central` | 2.857 | pg/mL | as estimated | yes |
| `eps_kill` | 1e-06 | cells/uL | as estimated | yes |
| `imax_tc` | 1 |  | as estimated | yes |
| `kdeg_flc` | 0.1733 | 1/h | as estimated | yes |
| `kdeg_mprotein` | 0.0021 | 1/h | as estimated | yes |
| `kdeg_sbcma` | 0.01925 | 1/h | as estimated | yes |
| `kel_tc` | 0.1046 | 1/h | as estimated | yes |
| `koff_bcma` | 0.162 | 1/h | as estimated | yes |
| `koff_cd3` | 82.17 | 1/h | as estimated | yes |
| `kon_bcma` | 0.0054 | 1/pM/h | as estimated | yes |
| `kon_cd3` | 0.00198 | 1/pM/h | as estimated | yes |
| `ktr_sbcma_bm_c` | 0.1 | 1/h | as estimated | yes |
| `lalpha_kill` | 0.02 | 1/h | log (shown back-transformed) |  |
| `lalpha_resis` | 0.5 |  | log (shown back-transformed) |  |
| `lbcma_density` | 1.259e+04 | receptors/cell | log (shown back-transformed) |  |
| `lbeta_prod` | 1 | pg/mL/h | log (shown back-transformed) |  |
| `lbeta_resis` | 0.1 | 1/h | log (shown back-transformed) |  |
| `lcd3_density` | 6e+04 | receptors/cell | log (shown back-transformed) |  |
| `lcl` | 0.01396 | L/h | log (shown back-transformed) | yes |
| `lfdepot` | 0.511 |  | log (shown back-transformed) | yes |
| `lflc0` | 400.9 | mg/L | log (shown back-transformed) |  |
| `lka` | 0.006167 | 1/h | log (shown back-transformed) | yes |
| `lkdeg_cyt` | 0.5 | 1/h | log (shown back-transformed) |  |
| `lkg0` | 0.000332 | 1/h | log (shown back-transformed) |  |
| `lkg1` | 1500 | cells/uL/h | log (shown back-transformed) |  |
| `lkm_kill` | 0.000425 |  | log (shown back-transformed) |  |
| `lksat_tc` | 150 | pg/mL | log (shown back-transformed) |  |
| `lksat_trimer_tc` | 0.02 | pM | log (shown back-transformed) |  |
| `lktc_bm_c` | 0.3893 | 1/h | log (shown back-transformed) |  |
| `lktc_c_bm` | 0.2 | 1/h | log (shown back-transformed) |  |
| `lktr_ab_bm_c` | 0.3 | 1/h | log (shown back-transformed) |  |
| `lktr_ab_c_bm` | 0.1 | 1/h | log (shown back-transformed) |  |
| `lktr_cyt` | 0.625 | 1/h | log (shown back-transformed) |  |
| `lmm0` | 2.25e+05 | cells/uL | log (shown back-transformed) |  |
| `lmm_max` | 3e+06 | cells/uL | log (shown back-transformed) |  |
| `lmprotein0` | 18.7 | g/L | log (shown back-transformed) |  |
| `ln_cytokine_tc` | 2 |  | log (shown back-transformed) |  |
| `ln_kill` | 0.8 |  | log (shown back-transformed) |  |
| `ln_trimer_tc` | 1.5 |  | log (shown back-transformed) |  |
| `lq` | 0.008416 | L/h | log (shown back-transformed) | yes |
| `lsbcma0_central` | 5329 | pM | log (shown back-transformed) |  |
| `ltau_mm` | 24 | h | log (shown back-transformed) |  |
| `ltau_resis` | 600 | h | log (shown back-transformed) |  |
| `ltcell0_central` | 203 | cells/uL | log (shown back-transformed) |  |
| `lvc` | 4.25 | L | log (shown back-transformed) | yes |
| `lvp` | 7.8 | L | log (shown back-transformed) | yes |
| `psi_switch` | 20 |  | as estimated | yes |
| `sbcma_pm_per_ngml` | 185 |  | as estimated | yes |
| `vbm` | 1.75 | L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states target, complex, drug_cd3_central, tcell_central, cytokine_central, mprotein, flc, bonemarrow …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Poels_2025_elranatamab_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Belranatamab%5D%20Elranatamab_Poels2025_nlmixr2lib_qsp&amp;body=Drug%3A%20elranatamab%0ARecord%3A%20Elranatamab_Poels2025_nlmixr2lib_qsp%0APaper%3A%20Poels_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_elranatamab%2FElranatamab_Poels2025_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
