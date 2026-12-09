<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;levonorgestrel&quot;,&quot;href&quot;:&quot;drugs/drug_levonorgestrel/&quot;},{&quot;label&quot;:&quot;Li_2026 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levonorgestrel_Adeojo2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Adeojo_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levonorgestrel/Levonorgestrel_Adeojo2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# levonorgestrel — `Levonorgestrel_Li2026_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="levonorgestrel" model-id="Levonorgestrel_Li2026_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="levonorgestrel" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Li_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Li_2026_levonorgestrel_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Li_2026_levonorgestrel_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 0.916, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy women using levonorgestrel contraception or emergency contraception · condition healthy women using levonorgestrel contraception or emergency contraception.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 75 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Li_2026_levonorgestrel_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bpr` | 1.07 |  | as estimated | yes |
| `bwfrac_adipose` | 0.327 |  | as estimated | yes |
| `bwfrac_arterial` | 0.019 |  | as estimated | yes |
| `bwfrac_cervical_fluid` | 8.62e-06 |  | as estimated | yes |
| `bwfrac_cervix` | 0.000431 |  | as estimated | yes |
| `bwfrac_gut` | 0.0165 |  | as estimated | yes |
| `bwfrac_kidney` | 0.004 |  | as estimated | yes |
| `bwfrac_liver` | 0.026 |  | as estimated | yes |
| `bwfrac_lung` | 0.008 |  | as estimated | yes |
| `bwfrac_pelvic_blood` | 0.00259 |  | as estimated | yes |
| `bwfrac_spleen` | 0.0026 |  | as estimated | yes |
| `bwfrac_uterine_fluid` | 1.72e-06 |  | as estimated | yes |
| `bwfrac_uterus` | 0.00138 |  | as estimated | yes |
| `bwfrac_vaginal_epithelium` | 0.000151 |  | as estimated | yes |
| `bwfrac_vaginal_lumen` | 8.62e-06 |  | as estimated | yes |
| `bwfrac_vaginal_stroma` | 0.000181 |  | as estimated | yes |
| `bwfrac_venous` | 0.056 |  | as estimated | yes |
| `fu` | 0.015 |  | as estimated | yes |
| `funi_lumen` | 1 |  | as estimated | yes |
| `funi_tissue` | 1 |  | as estimated | yes |
| `hill_sol` | 5 |  | as estimated | yes |
| `k_ce_cf` | 0.212 | 1/h | as estimated | yes |
| `k_ce_cm` | 0.043 | 1/h | as estimated | yes |
| `k_ce_ue` | 0.01 | 1/h | as estimated | yes |
| `k_ce_ve` | 0.0001 | 1/h | as estimated | yes |
| `k_cf_ce` | 2 | 1/h | as estimated | yes |
| `k_cf_uf` | 0.0001 | 1/h | as estimated | yes |
| `k_cf_vl` | 0.0001 | 1/h | as estimated | yes |
| `k_cm_ce` | 0.212 | 1/h | as estimated | yes |
| `k_cm_pb` | 0.043 | 1/h | as estimated | yes |
| `k_cm_um` | 0.0001 | 1/h | as estimated | yes |
| `k_cm_vs` | 0.0001 | 1/h | as estimated | yes |
| `k_pb_cm` | 1 | 1/h | as estimated | yes |
| `k_pb_um` | 3 | 1/h | as estimated | yes |
| `k_pb_vs` | 0.2 | 1/h | as estimated | yes |
| `k_ue_ce` | 0.0001 | 1/h | as estimated | yes |
| `k_ue_uf` | 0.148 | 1/h | as estimated | yes |
| `k_ue_um` | 0.076 | 1/h | as estimated | yes |
| `k_uf_cf` | 0.0001 | 1/h | as estimated | yes |
| `k_uf_ue` | 2 | 1/h | as estimated | yes |
| `k_um_cm` | 0.0001 | 1/h | as estimated | yes |
| `k_um_pb` | 0.076 | 1/h | as estimated | yes |
| `k_um_ue` | 0.097 | 1/h | as estimated | yes |
| `k_ve_ce` | 0.001 | 1/h | as estimated | yes |
| `k_ve_vl` | 0.01 | 1/h | as estimated | yes |
| `k_ve_vs` | 0.43 | 1/h | as estimated | yes |
| `k_ve_vs_active` | 0 | 1/h | as estimated | yes |
| `k_vl_cf` | 0.0001 | 1/h | as estimated | yes |
| `k_vl_ve` | 5 | 1/h | as estimated | yes |
| `k_vs_cm` | 0.0001 | 1/h | as estimated | yes |
| `k_vs_pb` | 0.15 | 1/h | as estimated | yes |
| `k_vs_pb_active` | 0 | 1/h | as estimated | yes |
| `k_vs_ve` | 0.01 | 1/h | as estimated | yes |
| `lcl` | 7.06 | L/h | log (shown back-transformed) | yes |
| `lcl_lumen` | 2.5e-05 | L/h | log (shown back-transformed) | yes |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes |
| `lka` | 1.5 | 1/h | log (shown back-transformed) | yes |
| `lkp_adipose` | 5 |  | log (shown back-transformed) | yes |
| `lkp_cervical_stroma` | 0.01 |  | log (shown back-transformed) | yes |
| `lkp_gut` | 4 |  | log (shown back-transformed) | yes |
| `lkp_kidney` | 1.9 |  | log (shown back-transformed) | yes |
| `lkp_liver` | 2.1 |  | log (shown back-transformed) | yes |
| `lkp_lung` | 2.5 |  | log (shown back-transformed) | yes |
| `lkp_other` | 0.6 |  | log (shown back-transformed) | yes |
| `lkp_spleen` | 1.1 |  | log (shown back-transformed) | yes |
| `lkp_uterine_myometrium` | 0.01 |  | log (shown back-transformed) | yes |
| `lkp_vaginal_stroma` | 0.01 |  | log (shown back-transformed) | yes |
| `q_cardiac` | 294 | L/h | as estimated | yes |
| `q_pelvic` | 2.44 | L/h | as estimated | yes |
| `qfrac_adipose` | 0.11 |  | as estimated | yes |
| `qfrac_gut` | 0.14 |  | as estimated | yes |
| `qfrac_kidney` | 0.15 |  | as estimated | yes |
| `qfrac_liver` | 0.1 |  | as estimated | yes |
| `qfrac_spleen` | 0.03 |  | as estimated | yes |
| `sol_lumen` | 2.05 | mg/L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_vaginal, vaginal_lumen, vaginal_lumen_precip, vaginal_epithelium, vaginal_stroma, pelvic_blood, cervical_fluid, cervical_epithelium …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Li_2026_levonorgestrel_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevonorgestrel%5D%20Levonorgestrel_Li2026_nlmixr2lib_pbpk&amp;body=Drug%3A%20levonorgestrel%0ARecord%3A%20Levonorgestrel_Li2026_nlmixr2lib_pbpk%0APaper%3A%20Li_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levonorgestrel%2FLevonorgestrel_Li2026_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
