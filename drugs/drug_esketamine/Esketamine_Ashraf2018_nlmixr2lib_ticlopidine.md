<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N01A&quot;,&quot;href&quot;:&quot;atc/N01A.md&quot;},{&quot;label&quot;:&quot;esketamine&quot;,&quot;href&quot;:&quot;drugs/drug_esketamine/&quot;},{&quot;label&quot;:&quot;Ashraf_2018 \u00b7 nlmixr2lib_ticlopidine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Otto_2025_PAGE_VAS_Feeling_High&quot;,&quot;label&quot;:&quot;Otto_2025_PAGE \u00b7 VAS &#x27;Feeling High&#x27;&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_esketamine/pd_Otto_2025_PAGE_VAS_Feeling_High.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# esketamine — `Esketamine_Ashraf2018_nlmixr2lib_ticlopidine`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="esketamine" model-id="Esketamine_Ashraf2018_nlmixr2lib_ticlopidine" status="needs_review" stale="false" population="" measured-compound="esketamine" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Ashraf MW, Peltoniemi MA, Olkkola KT, Neuvonen PJ, Saari TI. Semimechanistic Population Pharmacokinetic Model to Predict the Drug-Drug Interaction Between S-ketamine and Ticlopidine in Healthy Human Volunteers. CPT: pharmacometrics & systems pharmacology 7(10):687–697 (2018).
  ·  DOI: [10.1002/psp4.12346](https://doi.org/10.1002/psp4.12346)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Ashraf_2018_s_ketamine_ticlopidine`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ashraf_2018_s_ketamine_ticlopidine.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_TICLOPIDINE = 0, DOSE_TICLOPIDINE_MG = None, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy, non-smoking adult volunteers; no concomitant drug therapy for at least 14 days before study entry and no CYP-inhibiting or CYP-inducing drugs for 4 weeks before study entry. · condition Healthy, non-smoking adult volunteers; no concomitant drug therapy for at least 14 days before study entry and no CYP-inhibiting or CYP-inducing drugs for 4 weeks before study entry. · n = 41.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 49 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Ashraf_2018_s_ketamine_ticlopidine` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `bp` | 0.5 |  | as estimated | yes |  |
| `bp_snk` | 1 |  | as estimated | yes |  |
| `bp_tic` | 1 |  | as estimated | yes |  |
| `clint_gut_tic` | 0 | L/h | as estimated | yes |  |
| `clperm` | 4.1 | L/h | as estimated | yes |  |
| `dur_iv` | 0.03333 | h | as estimated | yes |  |
| `e_wt_qh` | 0.75 |  | as estimated | yes |  |
| `fm_cyp2b6` | 0.63 |  | as estimated | yes |  |
| `fq_hepatic_artery` | 0.25 |  | as estimated | yes |  |
| `fq_intestinal` | 0.4 |  | as estimated | yes |  |
| `fq_mucosal` | 0.8 |  | as estimated | yes |  |
| `fq_portal` | 0.75 |  | as estimated | yes |  |
| `fq_villous` | 0.6 |  | as estimated | yes |  |
| `fu` | 0.7 |  | as estimated | yes |  |
| `fu_gut` | 1 |  | as estimated | yes |  |
| `fu_gut_snk` | 1 |  | as estimated | yes |  |
| `fu_gut_tic` | 1 |  | as estimated | yes |  |
| `fu_snk` | 0.5 |  | as estimated | yes |  |
| `fu_tic` | 0.02 |  | as estimated | yes |  |
| `kdeg_2b6` | 0.017 | 1/h | as estimated | yes |  |
| `ki_2b6` | 0.57 | umol/L | as estimated | yes |  |
| `kinact_2b6` | 18 | 1/h | as estimated | yes |  |
| `kirev_2b6` | 0.031 | umol/L | as estimated | yes |  |
| `lclint_gut` | 1.19 | L/h | log (shown back-transformed) |  | 267.7 |
| `lclint_gut_snk` | 44.4 | L/h | log (shown back-transformed) |  |  |
| `lclint_liver` | 301 | L/h | log (shown back-transformed) |  | 53.29 |
| `lclint_liver_snk` | 73.5 | L/h | log (shown back-transformed) |  | 32.43 |
| `lclint_liver_tic` | 1505 | L/h | log (shown back-transformed) |  | 35.71 |
| `lka` | 1.76 | 1/h | log (shown back-transformed) |  | 72.25 |
| `lka_tic` | 3.3 | 1/h | log (shown back-transformed) | yes |  |
| `lq` | 287 | L/h | log (shown back-transformed) |  |  |
| `lq2` | 22.4 | L/h | log (shown back-transformed) |  |  |
| `lq_snk` | 19.9 | L/h | log (shown back-transformed) |  |  |
| `lq_tic` | 26.3 | L/h | log (shown back-transformed) |  |  |
| `lvc` | 14.4 | L | log (shown back-transformed) |  |  |
| `lvc_snk` | 88.4 | L | log (shown back-transformed) |  |  |
| `lvc_tic` | 50.3 | L | log (shown back-transformed) |  |  |
| `lvp` | 102 | L | log (shown back-transformed) |  | 21.45 |
| `lvp2` | 180 | L | log (shown back-transformed) |  |  |
| `lvp_snk` | 88.9 | L | log (shown back-transformed) |  |  |
| `lvp_tic` | 191 | L | log (shown back-transformed) |  |  |
| `propSd` | 0.2933 |  | as estimated |  |  |
| `propSd_snk` | 0.249 |  | as estimated |  |  |
| `propSd_snk_ticlo` | 0.253 |  | as estimated |  |  |
| `propSd_ticlo` | 0.255 |  | as estimated |  |  |
| `qh_coef` | 3.75 | L/h/kg^0.75 | as estimated | yes |  |
| `vgut` | 1 | L | as estimated | yes |  |
| `vliver` | 1 | L | as estimated | yes |  |
| `vportal` | 1 | L | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_snk, peripheral1_snk, depot_tic, transit1_tic, transit2_tic, transit3_tic, transit4_tic, gut_tic …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates DOSE_TICLOPIDINE_MG), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Ashraf_2018_s_ketamine_ticlopidine (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Besketamine%5D%20Esketamine_Ashraf2018_nlmixr2lib_ticlopidine&amp;body=Drug%3A%20esketamine%0ARecord%3A%20Esketamine_Ashraf2018_nlmixr2lib_ticlopidine%0APaper%3A%20Ashraf_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_esketamine%2FEsketamine_Ashraf2018_nlmixr2lib_ticlopidine%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
