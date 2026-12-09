<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;fitusiran&quot;,&quot;href&quot;:&quot;drugs/drug_fitusiran/&quot;},{&quot;label&quot;:&quot;Sten_2023 \u00b7 nlmixr2lib_mpbpk_human&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fitusiran — `Fitusiran_Sten2023_nlmixr2lib_mpbpk_human`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">human + animal</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="fitusiran" model-id="Fitusiran_Sten2023_nlmixr2lib_mpbpk_human" status="needs_review" stale="false" population="" measured-compound="fitusiran" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Sten S, Cardilin T, Antonsson M, Gennemark P. Plasma Pharmacokinetics of N-Acetylgalactosamine-Conjugated Small-Interfering Ribonucleic Acids (GalNAc-Conjugated siRNAs). Clinical pharmacokinetics 62(12):1661-1672 (2023).
  ·  DOI: [10.1007/s40262-023-01314-7](https://doi.org/10.1007/s40262-023-01314-7)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Sten_2023_fitusiran_mpbpk_human`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Sten_2023_fitusiran_mpbpk_human.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Not applicable (mechanistic parameterization; Ayyar 2021 calibrated it on published fitusiran data) · condition Not applicable (mechanistic parameterization; Ayyar 2021 calibrated it on published fitusiran data).

**Dosing:** oral.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 50 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Sten_2023_fitusiran_mpbpk_human` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bw` | 71 | kg | as estimated | yes |
| `bw_ref` | 0.028 | kg | as estimated | yes |
| `clup_eff_ref` | 0.0025 | mL/h | as estimated | yes |
| `clup_in_ref` | 207.2 | mL/h | as estimated | yes |
| `e_bw_cl` | 0.75 |  | as estimated | yes |
| `e_bw_kint` | -0.25 |  | as estimated | yes |
| `fesc` | 0.01 |  | as estimated | yes |
| `fu` | 0.15 |  | as estimated | yes |
| `fuk` | 0.07 |  | as estimated | yes |
| `gamma_prot` | 1.5 |  | as estimated | yes |
| `gfr` | 7200 | mL/h | as estimated | yes |
| `kassk` | 9.9 | 1/h | as estimated | yes |
| `kassl` | 0.0032 | 1/h | as estimated | yes |
| `kcle` | 1.32 | 1/h | as estimated | yes |
| `kdeg` | 0.04 | 1/h | as estimated | yes |
| `kdeg_endo` | 0.012 | 1/h | as estimated | yes |
| `kdeg_mrna` | 0.04 | 1/h | as estimated | yes |
| `kdeg_protein` | 0.0096 | 1/h | as estimated | yes |
| `kdeg_rendo` | 1.53 | 1/h | as estimated | yes |
| `kdeg_risc` | 0.0007 | 1/h | as estimated | yes |
| `kdegc` | 0.1 | 1/h | as estimated | yes |
| `kdisk` | 0.026 | 1/h | as estimated | yes |
| `kdisl` | 0.0034 | 1/h | as estimated | yes |
| `kint_ref` | 2.4 | 1/h | as estimated | yes |
| `koff` | 1.32 | 1/h | as estimated | yes |
| `koff_risc` | 1e-07 | 1/h | as estimated | yes |
| `kon` | 0.53 |  | as estimated | yes |
| `kon_risc` | 0.00023 |  | as estimated | yes |
| `kpremainder` | 0.1 |  | as estimated | yes |
| `krec` | 13.8 | 1/h | as estimated | yes |
| `lfdepot` | 0.28 |  | log (shown back-transformed) | yes |
| `lka` | 0.06 | 1/h | log (shown back-transformed) | yes |
| `mrna0` | 100 | % | as estimated | yes |
| `mw` | 1.5e+04 | g/mol | as estimated | yes |
| `protein0` | 100 | % | as estimated | yes |
| `ps_ref` | 49.6 | mL/h | as estimated | yes |
| `qkid` | 3.64e+04 | mL/h | as estimated | yes |
| `qliver` | 4.784e+04 | mL/h | as estimated | yes |
| `qremainder` | 9.768e+04 | mL/h | as estimated | yes |
| `risctot` | 30 | nM | as estimated | yes |
| `rtot` | 340 | nM | as estimated | yes |
| `sc50` | 3.4 | nM | as estimated | yes |
| `smax` | 14.2 |  | as estimated | yes |
| `vk` | 296 | mL | as estimated | yes |
| `vkvas` | 18.2 | mL | as estimated | yes |
| `vlc` | 1371 | mL | as estimated | yes |
| `vlisf` | 429 | mL | as estimated | yes |
| `vlvas` | 183 | mL | as estimated | yes |
| `vplasma` | 3126 | mL | as estimated | yes |
| `vremainder` | 1.239e+04 | mL | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states remainder, kidney_vas, kidney, kidney_deep, liver_vas, is_liver, liver_deep, target …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Sten_2023_fitusiran_mpbpk_human (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfitusiran%5D%20Fitusiran_Sten2023_nlmixr2lib_mpbpk_human&amp;body=Drug%3A%20fitusiran%0ARecord%3A%20Fitusiran_Sten2023_nlmixr2lib_mpbpk_human%0APaper%3A%20Sten_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fitusiran%2FFitusiran_Sten2023_nlmixr2lib_mpbpk_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
