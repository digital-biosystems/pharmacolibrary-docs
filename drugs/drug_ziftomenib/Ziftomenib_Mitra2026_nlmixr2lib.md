<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;ziftomenib&quot;,&quot;href&quot;:&quot;drugs/drug_ziftomenib/&quot;},{&quot;label&quot;:&quot;Mitra_2026 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ziftomenib — `Ziftomenib_Mitra2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="ziftomenib" model-id="Ziftomenib_Mitra2026_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="ziftomenib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Mitra A, Yang X, Ortiz RH, Jomphe C, Leoni M, Gosselin NH. Population Pharmacokinetics and Exposure-Response Analysis of Ziftomenib in Relapsed or Refractory Acute Myeloid Leukemia Patients With NPM1 Mutation. CPT: pharmacometrics & systems pharmacology (2026).
  ·  DOI: [10.1002/psp4.70244](https://doi.org/10.1002/psp4.70244)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Mitra_2026_ziftomenib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Mitra_2026_ziftomenib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_CYP3A4_INH_STRONG = 0, CONMED_PPI = 0, DIS_HEALTHY = 0, FED = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Pooled cohort of 174 adult patients with relapsed or refractory acute myeloid leukemia (R/R AML; predominantly NPM1-m in Phase 1b/2 and KMT2A-r in Phase 1a of KOMET-001) enrolled in KOMET-001 (NCT04067336; a Phase 1/2 first-in-human study of oral ziftomenib) plus 14 healthy volunteers enrolled in KO · condition Pooled cohort of 174 adult patients with relapsed or refractory acute myeloid leukemia (R/R AML; predominantly NPM1-m in Phase 1b/2 and KMT2A-r in Phase 1a of KOMET-001) enrolled in KOMET-001 (NCT04067336; a Phase 1/2 first-in-human study of oral ziftomenib) plus 14 healthy volunteers enrolled in KO · n = 188.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 27 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Mitra_2026_ziftomenib` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_conmed_cyp3a4_inh_strong_cl` | -0.778 |  | as estimated |  |  |
| `e_conmed_cyp3a4_inh_strong_cl_ko516` | -0.802 |  | as estimated |  |  |
| `e_conmed_cyp3a4_inh_strong_cl_ko739` | -1.64 |  | as estimated |  |  |
| `e_conmed_ppi_ka` | -0.485 |  | as estimated |  |  |
| `e_conmed_ppi_logitfdepot` | -0.52 |  | as estimated |  |  |
| `e_dis_healthy_cl` | 0.95 |  | as estimated |  |  |
| `e_dis_healthy_logitfm` | -1.62 |  | as estimated |  |  |
| `e_dis_healthy_vc_ko516` | -1.87 |  | as estimated |  |  |
| `e_dis_healthy_vc_ko739` | -1.62 |  | as estimated |  |  |
| `e_fed_logitfdepot` | 3.21 |  | as estimated |  |  |
| `e_fed_ltlag` | 0.322 |  | as estimated |  |  |
| `lcl` | 11.6 | L/h | log (shown back-transformed) |  | 47.31 |
| `lcl_ko516` | 21.7 | L/h | log (shown back-transformed) |  | 31.18 |
| `lcl_ko739` | 8.5 | L/h | log (shown back-transformed) |  | 74.66 |
| `lka` | 0.0928 | 1/h | log (shown back-transformed) |  |  |
| `logitfdepot` | -1.91 |  | logit; inverse logit 0.129 | yes |  |
| `logitfm` | 0.14 |  | logit; inverse logit 0.5349 | yes | 56.84 |
| `lq` | 27.7 | L/h | log (shown back-transformed) |  |  |
| `lq_ko516` | 9.55 | L/h | log (shown back-transformed) |  | 118.2 |
| `lq_ko739` | 4.13 | L/h | log (shown back-transformed) |  | 162.3 |
| `ltlag` | 0.325 | h | log (shown back-transformed) |  |  |
| `lvc` | 54.6 | L | log (shown back-transformed) |  | 120.1 |
| `lvc_ko516` | 11.8 | L | log (shown back-transformed) |  | 191.4 |
| `lvc_ko739` | 8.2 | L | log (shown back-transformed) |  | 109.7 |
| `lvp` | 1106 | L | log (shown back-transformed) |  |  |
| `lvp_ko516` | 604 | L | log (shown back-transformed) |  |  |
| `lvp_ko739` | 240 | L | log (shown back-transformed) |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_ko739, peripheral1_ko739, central_ko516, peripheral1_ko516), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Mitra_2026_ziftomenib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bziftomenib%5D%20Ziftomenib_Mitra2026_nlmixr2lib&amp;body=Drug%3A%20ziftomenib%0ARecord%3A%20Ziftomenib_Mitra2026_nlmixr2lib%0APaper%3A%20Mitra_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ziftomenib%2FZiftomenib_Mitra2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
