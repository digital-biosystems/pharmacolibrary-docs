<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M05B&quot;,&quot;href&quot;:&quot;atc/M05B.md&quot;},{&quot;label&quot;:&quot;denosumab&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/&quot;},{&quot;label&quot;:&quot;Hasegawa_2018 \u00b7 nlmixr2lib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Denosumab_Choi2025_reference&quot;,&quot;label&quot;:&quot;Choi_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Choi2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Denosumab_Choi2025_reference&quot;,&quot;label&quot;:&quot;Choi_2025_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Choi2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Denosumab_Ding2023_reference&quot;,&quot;label&quot;:&quot;Ding_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Ding2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Denosumab_Sutjandra2011_reference&quot;,&quot;label&quot;:&quot;Sutjandra_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Sutjandra2011_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# denosumab — `Denosumab_Hasegawa2018_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="denosumab" model-id="Denosumab_Hasegawa2018_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="denosumab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Hasegawa_2018)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Hasegawa_2018_denosumab_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Hasegawa_2018_denosumab_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Postmenopausal women with low bone mineral density · condition Postmenopausal women with low bone mineral density · n = 190.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 50 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Hasegawa_2018_denosumab_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `a_cmx_oc` | 3.803 |  | as estimated | yes |
| `e_wt_ka` | -0.577 |  | as estimated | yes |
| `emax_tgf_oc` | 2 |  | as estimated | yes |
| `emax_tgf_rob` | 3.974 |  | as estimated | yes |
| `f_sob` | 0.06 |  | as estimated | yes |
| `frho_tgf_oc` | 0.8782 |  | as estimated | yes |
| `frho_tgf_rob` | 0.8838 |  | as estimated | yes |
| `gam_cmx_oc` | 3.09 |  | as estimated | yes |
| `gam_ob_bmd` | 0.0739 |  | as estimated | yes |
| `gam_oc_bmd` | 0.0779 |  | as estimated | yes |
| `gam_tgf_oc` | 1 |  | as estimated | yes |
| `gam_tgf_rob` | 1.81 |  | as estimated | yes |
| `lcl` | 0.00306 | L/h | log (shown back-transformed) | yes |
| `ld_fob` | 0.01 | 1/h | log (shown back-transformed) | yes |
| `ld_lumped1` | 0.97 | 1/h | log (shown back-transformed) | yes |
| `ld_lumped2` | 0.0011 | 1/h | log (shown back-transformed) | yes |
| `ld_oc` | 0.0898 | 1/h | log (shown back-transformed) |  |
| `ld_rankl` | 0.0029 | 1/h | log (shown back-transformed) | yes |
| `ld_sob` | 1e-06 | 1/h | log (shown back-transformed) | yes |
| `ld_tgf` | 0.0298 | 1/h | log (shown back-transformed) | yes |
| `lfdepot` | 0.638 |  | log (shown back-transformed) | yes |
| `lk_cmx_l` | 0.112 | 1/h | log (shown back-transformed) | yes |
| `lk_lumped2_cmx` | 1.9e-05 | 1/h | log (shown back-transformed) | yes |
| `lk_lumped2_lumped1` | 160 | 1/h | log (shown back-transformed) | yes |
| `lk_ob_lumped1` | 55.3 | 1/h | log (shown back-transformed) | yes |
| `lk_ob_rankl` | 0.234 | 1/h | log (shown back-transformed) | yes |
| `lk_rob_ob` | 0.003 | 1/h | log (shown back-transformed) | yes |
| `lka` | 0.008833 | 1/h | log (shown back-transformed) | yes |
| `lkdeg` | 0.00148 | 1/h | log (shown back-transformed) | yes |
| `lkint` | 0.00795 | 1/h | log (shown back-transformed) | yes |
| `lkout` | 0.000533 | 1/h | log (shown back-transformed) |  |
| `lkss` | 1380 | ng/mL | log (shown back-transformed) | yes |
| `lkss_rankl` | 63.4 | ng/mL | log (shown back-transformed) |  |
| `lq` | 0.0379 | L/h | log (shown back-transformed) | yes |
| `lr_lumped1` | 75 | not stated | log (shown back-transformed) | yes |
| `lr_lumped2` | 0.00337 | not stated | log (shown back-transformed) |  |
| `lr_oc` | 2.98e-06 | not stated | log (shown back-transformed) | yes |
| `lr_rob` | 3e-06 | not stated | log (shown back-transformed) | yes |
| `lrbase_target` | 614 | ng/mL | log (shown back-transformed) | yes |
| `lumped10` | 3.008e+04 | not stated | as estimated | yes |
| `lumped20` | 1.4 | not stated | as estimated | yes |
| `lvc` | 2.49 | L | log (shown back-transformed) | yes |
| `lvp` | 1.36 | L | log (shown back-transformed) | yes |
| `ob_fast0` | 0.004 | not stated | as estimated | yes |
| `ob_slow0` | 0.001 | not stated | as estimated | yes |
| `oc0` | 0.0012 | not stated | as estimated | yes |
| `rank_rankl0` | 0.0002228 | not stated | as estimated | yes |
| `rho_cmx_oc` | 0.4698 |  | as estimated | yes |
| `rob0` | 0.001 | not stated | as estimated | yes |
| `tgfb_act0` | 0.2281 | not stated | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states total_target, ob_fast, ob_slow, oc, rob, lumped2, tgfb_act, rank_rankl …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Hasegawa_2018_denosumab_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdenosumab%5D%20Denosumab_Hasegawa2018_nlmixr2lib_qsp&amp;body=Drug%3A%20denosumab%0ARecord%3A%20Denosumab_Hasegawa2018_nlmixr2lib_qsp%0APaper%3A%20Hasegawa_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_denosumab%2FDenosumab_Hasegawa2018_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
