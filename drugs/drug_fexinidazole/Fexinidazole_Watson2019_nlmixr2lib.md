<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P01C&quot;,&quot;href&quot;:&quot;atc/P01C.md&quot;},{&quot;label&quot;:&quot;fexinidazole&quot;,&quot;href&quot;:&quot;drugs/drug_fexinidazole/&quot;},{&quot;label&quot;:&quot;Watson_2019 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fexinidazole_Watson2019_reference&quot;,&quot;label&quot;:&quot;Watson_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fexinidazole/Fexinidazole_Watson2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Verrest_2024_parasite_load&quot;,&quot;label&quot;:&quot;Verrest_2024 \u00b7 parasite load&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_fexinidazole/pd_Verrest_2024_parasite_load.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fexinidazole — `Fexinidazole_Watson2019_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="fexinidazole" model-id="Fexinidazole_Watson2019_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="fexinidazole" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Watson JA, Strub-Wourgraft N, Tarral A, Ribeiro I, Tarning J, White NJ. Pharmacokinetic-Pharmacodynamic Assessment of the Hepatic and Bone Marrow Toxicities of the New Trypanoside Fexinidazole. Antimicrobial agents and chemotherapy 63(4) (2019).
  ·  DOI: [10.1128/AAC.02515-18](https://doi.org/10.1128/AAC.02515-18)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Watson_2019_fexinidazole`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Watson_2019_fexinidazole.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DIS_CHAGAS_CHRONIC = 0, DIS_HAT_GAMBIENSE = 0, WT = 50, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy volunteers (105), g-HAT sleeping sickness (317) and chronic indeterminate Chagas disease (40) · condition healthy volunteers (105), g-HAT sleeping sickness (317) and chronic indeterminate Chagas disease (40) · n = 462.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 53 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Watson_2019_fexinidazole` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e0_log10_peak_alt` | 1.515 | log10 U/L | as estimated |  |  |
| `e0_log10_peak_ast` | 1.54 | log10 U/L | as estimated |  |  |
| `e0_log2_peak_alt_fold` | 0.01828 |  | as estimated |  |  |
| `e0_log2_peak_ast_fold` | 0.7527 |  | as estimated |  |  |
| `e0_nadir_hb` | 14.03 | g/dL | as estimated |  |  |
| `e0_nadir_hb_pct_change` | -8.865 | % | as estimated |  |  |
| `e0_nadir_lymphocyte_count` | 1.491 | 10^3/uL | as estimated |  |  |
| `e0_nadir_lymphocyte_pct_change` | -20.5 | % | as estimated |  |  |
| `e0_nadir_neutrophil_count` | 2.293 | 10^3/uL | as estimated |  |  |
| `e0_nadir_neutrophil_pct_change` | 7.396 | % | as estimated |  |  |
| `e0_nadir_platelet_count` | 246 | 10^3/uL | as estimated |  |  |
| `e0_nadir_platelet_pct_change` | -11.67 | % | as estimated |  |  |
| `e_dis_chagas_chronic_fdepot` | 1.55 |  | as estimated |  |  |
| `e_dis_hat_gambiense_fdepot` | 0.956 |  | as estimated |  |  |
| `e_wt_cl` | 0.75 |  | as estimated | yes |  |
| `e_wt_vc` | 1 |  | as estimated | yes |  |
| `emax_log10_peak_alt` | 0.8042 | log10 U/L | as estimated |  |  |
| `emax_log10_peak_ast` | 0.6182 | log10 U/L | as estimated |  |  |
| `emax_log2_peak_alt_fold` | 4.068 |  | as estimated |  |  |
| `emax_log2_peak_ast_fold` | 2.378 |  | as estimated |  |  |
| `emax_nadir_hb_pct_change` | -5.093 | % | as estimated |  |  |
| `emax_nadir_lymphocyte_count` | -0.2232 | 10^3/uL | as estimated |  |  |
| `emax_nadir_lymphocyte_pct_change` | -16.37 | % | as estimated |  |  |
| `emax_nadir_neutrophil_count` | -1.815 | 10^3/uL | as estimated |  |  |
| `emax_nadir_neutrophil_pct_change` | -45.53 | % | as estimated |  |  |
| `emax_nadir_platelet_count` | -115 | 10^3/uL | as estimated |  |  |
| `emax_nadir_platelet_pct_change` | -31.03 | % | as estimated |  |  |
| `lauc50_log10_peak_alt` | 261.4 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_log10_peak_ast` | 307.4 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_log2_peak_alt_fold` | 275.9 |  | log (shown back-transformed) |  |  |
| `lauc50_log2_peak_ast_fold` | 351.5 |  | log (shown back-transformed) |  |  |
| `lauc50_nadir_hb_pct_change` | 303.8 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_nadir_lymphocyte_count` | 829.6 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_nadir_lymphocyte_pct_change` | 211.8 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_nadir_neutrophil_count` | 299.2 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_nadir_neutrophil_pct_change` | 273.7 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_nadir_platelet_count` | 310.7 | ln nM*day | log (shown back-transformed) |  |  |
| `lauc50_nadir_platelet_pct_change` | 219 | ln nM*day | log (shown back-transformed) |  |  |
| `lcl` | 6.37 | L/h | log (shown back-transformed) |  | 12 |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes | 40.52 |
| `lmtt` | 5.65 | h | log (shown back-transformed) |  | 37.11 |
| `lslope_log10_peak_alt` | 0.01379 | not stated | log (shown back-transformed) |  |  |
| `lslope_log10_peak_ast` | 0.0208 | not stated | log (shown back-transformed) |  |  |
| `lslope_log2_peak_alt_fold` | 0.00714 | not stated | log (shown back-transformed) |  |  |
| `lslope_log2_peak_ast_fold` | 0.02132 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_hb_pct_change` | 0.02347 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_lymphocyte_count` | 0.002252 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_lymphocyte_pct_change` | 0.05014 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_neutrophil_count` | 0.02532 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_neutrophil_pct_change` | 0.02957 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_platelet_count` | 0.009942 | not stated | log (shown back-transformed) |  |  |
| `lslope_nadir_platelet_pct_change` | 0.045 | not stated | log (shown back-transformed) |  |  |
| `lvc` | 239 | L | log (shown back-transformed) |  | 20.69 |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states transit1, transit2, auc_log_central), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Watson_2019_fexinidazole (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfexinidazole%5D%20Fexinidazole_Watson2019_nlmixr2lib&amp;body=Drug%3A%20fexinidazole%0ARecord%3A%20Fexinidazole_Watson2019_nlmixr2lib%0APaper%3A%20Watson_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fexinidazole%2FFexinidazole_Watson2019_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
