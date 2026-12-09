<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C03D&quot;,&quot;href&quot;:&quot;atc/C03D.md&quot;},{&quot;label&quot;:&quot;finerenone&quot;,&quot;href&quot;:&quot;drugs/drug_finerenone/&quot;},{&quot;label&quot;:&quot;Goulooze_2022 \u00b7 nlmixr2lib_egfr&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# finerenone — `Finerenone_Goulooze2022_nlmixr2lib_egfr`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="finerenone" model-id="Finerenone_Goulooze2022_nlmixr2lib_egfr" status="needs_review" stale="false" population="" measured-compound="finerenone" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Goulooze SC, Heerspink HJL, van Noort M, Snelder N, Brinker M, Lippert J et al. Dose-Exposure-Response Analysis of the Nonsteroidal Mineralocorticoid Receptor Antagonist Finerenone on UACR and eGFR: An Analysis from FIDELIO-DKD. Clinical pharmacokinetics 61(7):1013–1025 (2022).
  ·  DOI: [10.1007/s40262-022-01124-3](https://doi.org/10.1007/s40262-022-01124-3)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Goulooze_2022_finerenone_egfr`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Goulooze_2022_finerenone_egfr.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 63, CONMED_SGLT2I = 0, CONMED_SGLT2I_BASE = 0, CRCL = 43, HEPIMP_MOD = 0, POT = 4.4, RACE_ASIAN = 0, RACE_BLACK = 0, RACE_JAPANESE = 0, UACR = 850, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Chronic kidney disease with type 2 diabetes mellitus; baseline eGFR median 42.1-51.3 mL/min/1.73 m^2 and baseline UACR median 661-887 mg/g across treatment groups · condition Chronic kidney disease with type 2 diabetes mellitus; baseline eGFR median 42.1-51.3 mL/min/1.73 m^2 and baseline UACR median 661-887 mg/g across treatment groups · n = 5674.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 36 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Goulooze_2022_finerenone_egfr` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `boxcox_pdecline` | 0.145 |  | as estimated |  |  |
| `boxcox_rbase_egfr` | 7.63 |  | as estimated |  |  |
| `cslope1_uacr` | 7.2e-05 | g/mg/year | as estimated | yes |  |
| `cslope2_uacr` | 0.182 | 1/year | as estimated | yes |  |
| `dpow` | 0.555 |  | as estimated |  |  |
| `e_age_eslope_uacr` | 0.864 |  | as estimated | yes |  |
| `e_conmed_sglt2i_acute` | -0.0558 |  | as estimated |  |  |
| `e_conmed_sglt2i_pdecline` | -0.457 |  | as estimated |  |  |
| `e_conmed_sglt2i_uacr` | -0.212 |  | as estimated | yes |  |
| `e_crcl_pdecline` | 0.387 |  | as estimated |  |  |
| `e_crcl_prog_uacr` | -0.00257 |  | as estimated | yes |  |
| `e_crcl_rbase_egfr` | 0.882 |  | as estimated |  |  |
| `e_crcl_rbase_uacr` | -0.124 |  | as estimated | yes |  |
| `e_crcl_uacr_pdecline` | -0.56 |  | as estimated |  |  |
| `e_hepimp_mod_pdecline` | 1.18 |  | as estimated |  |  |
| `e_hepimp_mod_rbase_uacr` | 0.0943 |  | as estimated | yes |  |
| `e_pot_dslope` | -1.38 |  | as estimated |  |  |
| `e_race_asian_prog_uacr` | 0.0634 | 1/year | as estimated | yes |  |
| `e_race_black_pdecline` | 1.24 |  | as estimated |  |  |
| `e_race_japanese_eslope_uacr` | -0.261 |  | as estimated | yes |  |
| `e_uacr_iiv_pdecline` | 0.306 |  | as estimated |  |  |
| `e_uacr_pdecline` | 0.000859 |  | as estimated |  |  |
| `e_uacr_rbase_uacr` | 0.877 |  | as estimated | yes |  |
| `epow_uacr` | 0.613 |  | as estimated | yes |  |
| `eslope2_uacr` | -0.000166 | g/mg | as estimated | yes |  |
| `eslope_uacr` | -1.42 | L/mg/h | as estimated | yes |  |
| `lcl` | 29.9 | L/h | log (shown back-transformed) | yes |  |
| `ldslope` | 0.0475 | L/mg/h | log (shown back-transformed) |  | 114 |
| `lke0` | 0.0023 | 1/h | log (shown back-transformed) |  |  |
| `lke0_uacr` | 0.000136 | 1/h | log (shown back-transformed) | yes |  |
| `lpint` | 16.12 | mL/min/1.73 m^2 | log (shown back-transformed) | yes | 32.94 |
| `lrbase_egfr` | 43.38 | mL/min/1.73 m^2 | log (shown back-transformed) |  | 6.113 |
| `lrbase_uacr` | 866 | mg/g | log (shown back-transformed) | yes |  |
| `pdecline` | 3.01 | mL/min/1.73 m^2/year | as estimated |  |  |
| `prog_uacr` | 0.137 | 1/year | as estimated | yes |  |
| `pslope` | -0.3 |  | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states egfr, effect1, uacr, effect2), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Goulooze_2022_finerenone_egfr (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfinerenone%5D%20Finerenone_Goulooze2022_nlmixr2lib_egfr&amp;body=Drug%3A%20finerenone%0ARecord%3A%20Finerenone_Goulooze2022_nlmixr2lib_egfr%0APaper%3A%20Goulooze_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_finerenone%2FFinerenone_Goulooze2022_nlmixr2lib_egfr%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
