<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;aducanumab&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/&quot;},{&quot;label&quot;:&quot;Lin_2022 \u00b7 nlmixr2lib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Aducanumab_Kandadi2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Kandadi_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Aducanumab_Kandadi2018_reference&quot;,&quot;label&quot;:&quot;Kandadi_2018_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/Aducanumab_Kandadi2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kandadi_2022_SUVR&quot;,&quot;label&quot;:&quot;Kandadi_2022 \u00b7 SUVR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/pd_Kandadi_2022_SUVR.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# aducanumab — `Aducanumab_Lin2022_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="aducanumab" model-id="Aducanumab_Lin2022_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="aducanumab" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Lin_2022)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Lin_2022_aducanumab_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Lin_2022_aducanumab_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Mild-to-moderate Alzheimer's disease (single-ascending-dose study) and prodromal or mild Alzheimer's disease with amyloid-PET-positive scans (phase Ib PRIME multiple-ascending-dose study, including its long-term extension and dose-titration cohort) · condition Mild-to-moderate Alzheimer's disease (single-ascending-dose study) and prodromal or mild Alzheimer's disease with amyloid-PET-positive scans (phase Ib PRIME multiple-ascending-dose study, including its long-term extension and dose-titration cohort).

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 69 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Lin_2022_aducanumab_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `lk12` | 0.216 | 1/day | log (shown back-transformed) |  |
| `lk13abeta` | 0.0001488 | 1/day | log (shown back-transformed) | yes |
| `lk13aolig` | 0.0001488 | 1/day | log (shown back-transformed) | yes |
| `lk13bace` | 0.0001488 | 1/day | log (shown back-transformed) | yes |
| `lk13mab` | 0.0001488 | 1/day | log (shown back-transformed) | yes |
| `lk13mix` | 0.0001488 | 1/day | log (shown back-transformed) | yes |
| `lk14abeta` | 12.8 | 1/day | log (shown back-transformed) | yes |
| `lk14aolig` | 0.128 | 1/day | log (shown back-transformed) |  |
| `lk14bace` | 0.001733 | 1/day | log (shown back-transformed) |  |
| `lk14mab` | 0.1386 | 1/day | log (shown back-transformed) |  |
| `lk14mix` | 0.1386 | 1/day | log (shown back-transformed) | yes |
| `lk21` | 0.0864 | 1/day | log (shown back-transformed) |  |
| `lk31abeta` | 3.6 | 1/day | log (shown back-transformed) | yes |
| `lk31aolig` | 3.6 | 1/day | log (shown back-transformed) | yes |
| `lk31bace` | 3.6 | 1/day | log (shown back-transformed) | yes |
| `lk31mab` | 3.6 | 1/day | log (shown back-transformed) | yes |
| `lk31mix` | 3.6 | 1/day | log (shown back-transformed) | yes |
| `lk41abeta` | 1.28 | 1/day | log (shown back-transformed) |  |
| `lk41aolig` | 0.00128 | 1/day | log (shown back-transformed) |  |
| `lk41bace` | 6.932 | 1/day | log (shown back-transformed) |  |
| `lk41mab` | 276.5 | 1/day | log (shown back-transformed) |  |
| `lk41mix` | 0.00128 | 1/day | log (shown back-transformed) | yes |
| `lk43abeta` | 1.34 | 1/day | log (shown back-transformed) |  |
| `lk43aolig` | 0.00201 | 1/day | log (shown back-transformed) |  |
| `lk43bace` | 1.34 | 1/day | log (shown back-transformed) | yes |
| `lk43mab` | 1.34 | 1/day | log (shown back-transformed) |  |
| `lk43mix` | 0.00201 | 1/day | log (shown back-transformed) | yes |
| `lkcatadcp` | 311 | 1/day | log (shown back-transformed) |  |
| `lkcatbace` | 622.1 | 1/day | log (shown back-transformed) | yes |
| `lkcatgamma` | 146.9 | 1/day | log (shown back-transformed) | yes |
| `lkclearabeta_bisf` | 1.664 | 1/day | log (shown back-transformed) | yes |
| `lkclearabeta_plasma` | 8.318 | 1/day | log (shown back-transformed) | yes |
| `lkclearaolig_bisf` | 0.001904 | 1/day | log (shown back-transformed) |  |
| `lkclearaolig_plasma` | 8.318 | 1/day | log (shown back-transformed) | yes |
| `lkclearaplaq` | 0.0003809 | 1/day | log (shown back-transformed) | yes |
| `lkclearapp` | 4.159 | 1/day | log (shown back-transformed) |  |
| `lkclearbace` | 1.04 | 1/day | log (shown back-transformed) | yes |
| `lkclearbaces` | 5.545 | 1/day | log (shown back-transformed) |  |
| `lkclearfcr` | 16.64 | 1/day | log (shown back-transformed) | yes |
| `lkcleargamma` | 16.64 | 1/day | log (shown back-transformed) |  |
| `lkclearmab` | 0.126 | 1/day | log (shown back-transformed) |  |
| `lkcleave` | 0.01728 | 1/day | log (shown back-transformed) |  |
| `lkg2m_bisf` | 0.00121 | 1/day | log (shown back-transformed) |  |
| `lkg2m_csf` | 241.9 | 1/day | log (shown back-transformed) |  |
| `lkg2m_plasma` | 1.21e+10 | 1/day | log (shown back-transformed) | yes |
| `lkg2p` | 0.006048 | 1/day | log (shown back-transformed) |  |
| `lkm2g` | 1.21 | 1/day | log (shown back-transformed) | yes |
| `lkoffbace` | 1.037e+07 | 1/day | log (shown back-transformed) | yes |
| `lkoffgamma` | 1.866e+07 | 1/day | log (shown back-transformed) | yes |
| `lkoffma0` | 8.64e+05 | 1/day | log (shown back-transformed) |  |
| `lkoffma1` | 1728 | 1/day | log (shown back-transformed) | yes |
| `lkoffma2` | 1728 | 1/day | log (shown back-transformed) |  |
| `lkoffpf` | 8.64e+05 | 1/day | log (shown back-transformed) | yes |
| `lkonpd` | 86.4 | 1/nM/day | log (shown back-transformed) | yes |
| `lkonpf` | 86.4 | 1/nM/day | log (shown back-transformed) | yes |
| `lkonpp` | 86.4 | 1/nM/day | log (shown back-transformed) | yes |
| `lkp2g_bisf` | 6.048e-06 | 1/day | log (shown back-transformed) | yes |
| `lksynthapp_bisf` | 21.71 | nmol/day | log (shown back-transformed) | yes |
| `lksynthapp_plasma` | 124.8 | nmol/day | log (shown back-transformed) | yes |
| `lksynthbace_bisf` | 8.955 | nmol/day | log (shown back-transformed) |  |
| `lksynthbace_plasma` | 93.58 | nmol/day | log (shown back-transformed) |  |
| `lksynthfcr_bisf` | 4.342 | nmol/day | log (shown back-transformed) | yes |
| `lksynthgamma_bisf` | 2.171e+05 | nmol/day | log (shown back-transformed) |  |
| `lksynthgamma_plasma` | 2.495e+06 | nmol/day | log (shown back-transformed) |  |
| `lvbisf` | 0.261 | L | log (shown back-transformed) | yes |
| `lvc` | 3 | L | log (shown back-transformed) | yes |
| `lvcsf` | 0.139 | L | log (shown back-transformed) | yes |
| `mw_abeta` | 4330 | g/mol | as estimated | yes |
| `mw_adu` | 1.5e+05 | g/mol | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states app_plasma, bace_plasma, app_bace_plasma, ctfb_plasma, gamma_plasma, ctfb_gamma_plasma, baces_plasma, abeta_plasma …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Lin_2022_aducanumab_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baducanumab%5D%20Aducanumab_Lin2022_nlmixr2lib_qsp&amp;body=Drug%3A%20aducanumab%0ARecord%3A%20Aducanumab_Lin2022_nlmixr2lib_qsp%0APaper%3A%20Lin_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aducanumab%2FAducanumab_Lin2022_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
