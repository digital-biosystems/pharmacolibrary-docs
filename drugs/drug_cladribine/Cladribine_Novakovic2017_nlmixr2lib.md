<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01B&quot;,&quot;href&quot;:&quot;atc/L01B.md&quot;},{&quot;label&quot;:&quot;cladribine&quot;,&quot;href&quot;:&quot;drugs/drug_cladribine/&quot;},{&quot;label&quot;:&quot;Novakovic_2017 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cladribine_Lindemalm2005_reference&quot;,&quot;label&quot;:&quot;Lindemalm_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cladribine/Cladribine_Lindemalm2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cladribine — `Cladribine_Novakovic2017_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="cladribine" model-id="Cladribine_Novakovic2017_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="cladribine" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Novakovic_2017)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Novakovic_2017_cladribine`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/ddmore/Novakovic_2017_cladribine.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CD = None, CRCL = 150, TRT = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Adults with relapsing-remitting multiple sclerosis (RRMS). The model was developed using pooled data from the CLARITY (cladribine) phase III trial program. · condition Adults with relapsing-remitting multiple sclerosis (RRMS). The model was developed using pooled data from the CLARITY (cladribine) phase III trial program..

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 60 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Novakovic_2017_cladribine` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | IIV (CV%) |
|---|---|---|---|---|
| `a_amb` | 3.71 |  | as estimated |  |
| `a_bb` | 1.25 |  | as estimated |  |
| `a_bs` | 1.02 |  | as estimated |  |
| `a_cer` | 2.81 |  | as estimated |  |
| `a_men` | 0.907 |  | as estimated |  |
| `a_pyr` | 3.16 |  | as estimated |  |
| `a_sen` | 0.98 |  | as estimated |  |
| `a_vis` | 0.424 |  | as estimated |  |
| `age_mean` | 38.6 | year | as estimated |  |
| `b_amb_1` | 1.14 |  | as estimated |  |
| `b_amb_2` | 0.243 |  | as estimated |  |
| `b_amb_3` | 0.225 |  | as estimated |  |
| `b_amb_4` | 0.423 |  | as estimated |  |
| `b_amb_5` | 0.439 |  | as estimated |  |
| `b_amb_6` | 0.477 |  | as estimated |  |
| `b_amb_7` | 0.139 |  | as estimated |  |
| `b_amb_8` | 0.257 |  | as estimated |  |
| `b_amb_9` | 0.349 |  | as estimated |  |
| `b_bb_1` | -0.151 |  | as estimated |  |
| `b_bb_2` | 1.9 |  | as estimated |  |
| `b_bb_3` | 1.54 |  | as estimated |  |
| `b_bb_4` | 3.03 |  | as estimated |  |
| `b_bb_5` | 0.962 |  | as estimated |  |
| `b_bs_1` | -0.121 |  | as estimated |  |
| `b_bs_2` | 1.74 |  | as estimated |  |
| `b_bs_3` | 2.02 |  | as estimated |  |
| `b_bs_4` | 2.81 |  | as estimated |  |
| `b_cer_1` | -0.929 |  | as estimated |  |
| `b_cer_2` | 0.979 |  | as estimated |  |
| `b_cer_3` | 1.03 |  | as estimated |  |
| `b_cer_4` | 1.64 |  | as estimated |  |
| `b_cer_5` | 1.11 |  | as estimated |  |
| `b_men_1` | 0.4 |  | as estimated |  |
| `b_men_2` | 1.12 |  | as estimated |  |
| `b_men_3` | 4.17 |  | as estimated |  |
| `b_men_4` | 2.9 |  | as estimated |  |
| `b_pyr_1` | -1.57 |  | as estimated |  |
| `b_pyr_2` | 1.27 |  | as estimated |  |
| `b_pyr_3` | 0.823 |  | as estimated |  |
| `b_pyr_4` | 1.43 |  | as estimated |  |
| `b_pyr_5` | 1.31 |  | as estimated |  |
| `b_sen_1` | -0.799 |  | as estimated |  |
| `b_sen_2` | 1.2 |  | as estimated |  |
| `b_sen_3` | 1.97 |  | as estimated |  |
| `b_sen_4` | 2.39 |  | as estimated |  |
| `b_sen_5` | 3.02 |  | as estimated |  |
| `b_sen_6` | 2.35 |  | as estimated |  |
| `b_vis_1` | 0.0351 |  | as estimated |  |
| `b_vis_2` | 3.87 |  | as estimated |  |
| `b_vis_3` | 2.76 |  | as estimated |  |
| `b_vis_4` | 1.76 |  | as estimated |  |
| `b_vis_5` | 1.77 |  | as estimated |  |
| `b_vis_6` | 1.75 |  | as estimated |  |
| `ec50` | 407 |  | as estimated |  |
| `exnb_mean` | 1.35 | events/year | as estimated |  |
| `lemax` | 0.171 |  | log (shown back-transformed) | 283.3 |
| `msd_mean` | 8.74 | month | as estimated |  |
| `prog_power` | 0.707 |  | as estimated |  |
| `prog_slope` | 0.087 | not stated | as estimated |  |
| `prot_eff` | 0.228 |  | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates CD), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Novakovic_2017_cladribine (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcladribine%5D%20Cladribine_Novakovic2017_nlmixr2lib&amp;body=Drug%3A%20cladribine%0ARecord%3A%20Cladribine_Novakovic2017_nlmixr2lib%0APaper%3A%20Novakovic_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cladribine%2FCladribine_Novakovic2017_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
