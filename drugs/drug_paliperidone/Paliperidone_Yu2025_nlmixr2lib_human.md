<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;paliperidone&quot;,&quot;href&quot;:&quot;drugs/drug_paliperidone/&quot;},{&quot;label&quot;:&quot;Yu_2025 \u00b7 nlmixr2lib_human&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paliperidone_Pilla2013_nlmixr2lib_panss_subscales&quot;,&quot;label&quot;:&quot;Pilla_2013_nlmixr2lib_panss_subscales&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paliperidone/Paliperidone_Pilla2013_nlmixr2lib_panss_subscales.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paliperidone_Kozielska2012_reference&quot;,&quot;label&quot;:&quot;Kozielska_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paliperidone/Paliperidone_Kozielska2012_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Petersson_2009_PAGE_PANSS&quot;,&quot;label&quot;:&quot;Petersson_2009_PAGE \u00b7 PANSS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_paliperidone/pd_Petersson_2009_PAGE_PANSS.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# paliperidone — `Paliperidone_Yu2025_nlmixr2lib_human`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="paliperidone" model-id="Paliperidone_Yu2025_nlmixr2lib_human" status="needs_review" stale="false" population="" measured-compound="paliperidone" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Yu_2025)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Yu_2025_paliperidone_human`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Yu_2025_paliperidone_human.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at FORM_PALIPERIDONE_T1 = 0, FORM_PALIPERIDONE_T2 = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** virtual adults (prediction; disposition from patients with schizophrenia in Samtani 2009) · condition virtual adults (prediction; disposition from patients with schizophrenia in Samtani 2009) · n = 300.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 95 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Yu_2025_paliperidone_human` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `frac_bin1` | 0.02 |  | as estimated | yes |
| `frac_bin10` | 0.1 |  | as estimated | yes |
| `frac_bin11` | 0.1 |  | as estimated | yes |
| `frac_bin12` | 0.1 |  | as estimated | yes |
| `frac_bin2` | 0.03 |  | as estimated | yes |
| `frac_bin3` | 0.05 |  | as estimated | yes |
| `frac_bin4` | 0.1 |  | as estimated | yes |
| `frac_bin5` | 0.1 |  | as estimated | yes |
| `frac_bin6` | 0.1 |  | as estimated | yes |
| `frac_bin7` | 0.1 |  | as estimated | yes |
| `frac_bin8` | 0.1 |  | as estimated | yes |
| `frac_bin9` | 0.1 |  | as estimated | yes |
| `lcltrans` | 7.3 | mL/h | log (shown back-transformed) | yes |
| `ldcoef` | 9.78e-13 | m^2/s | log (shown back-transformed) | yes |
| `lfdepot` | 0 |  | as estimated | yes |
| `lfdepot_t1` | -0.1863 |  | as estimated | yes |
| `lfdepot_t2` | -0.3285 |  | as estimated | yes |
| `lhdl` | 3 | um | log (shown back-transformed) | yes |
| `lkel` | 0.0127 | 1/h | log (shown back-transformed) | yes |
| `lvc` | 391 | L | log (shown back-transformed) | yes |
| `lvregion` | 0.5 | mL | log (shown back-transformed) | yes |
| `rad_bin1` | 0.584 | um | as estimated | yes |
| `rad_bin10` | 8.66 | um | as estimated | yes |
| `rad_bin11` | 11.4 | um | as estimated | yes |
| `rad_bin12` | 17.1 | um | as estimated | yes |
| `rad_bin2` | 1.24 | um | as estimated | yes |
| `rad_bin3` | 1.66 | um | as estimated | yes |
| `rad_bin4` | 2.25 | um | as estimated | yes |
| `rad_bin5` | 3.03 | um | as estimated | yes |
| `rad_bin6` | 3.81 | um | as estimated | yes |
| `rad_bin7` | 4.67 | um | as estimated | yes |
| `rad_bin8` | 5.68 | um | as estimated | yes |
| `rad_bin9` | 6.94 | um | as estimated | yes |
| `rad_t1_bin1` | 0.592 | um | as estimated | yes |
| `rad_t1_bin10` | 7.45 | um | as estimated | yes |
| `rad_t1_bin11` | 9.65 | um | as estimated | yes |
| `rad_t1_bin12` | 14.4 | um | as estimated | yes |
| `rad_t1_bin2` | 1.18 | um | as estimated | yes |
| `rad_t1_bin3` | 1.56 | um | as estimated | yes |
| `rad_t1_bin4` | 2.08 | um | as estimated | yes |
| `rad_t1_bin5` | 2.75 | um | as estimated | yes |
| `rad_t1_bin6` | 3.42 | um | as estimated | yes |
| `rad_t1_bin7` | 4.14 | um | as estimated | yes |
| `rad_t1_bin8` | 4.98 | um | as estimated | yes |
| `rad_t1_bin9` | 6.03 | um | as estimated | yes |
| `rad_t2_bin1` | 0.547 | um | as estimated | yes |
| `rad_t2_bin10` | 7.14 | um | as estimated | yes |
| `rad_t2_bin11` | 9.29 | um | as estimated | yes |
| `rad_t2_bin12` | 13.9 | um | as estimated | yes |
| `rad_t2_bin2` | 1.1 | um | as estimated | yes |
| `rad_t2_bin3` | 1.46 | um | as estimated | yes |
| `rad_t2_bin4` | 1.96 | um | as estimated | yes |
| `rad_t2_bin5` | 2.6 | um | as estimated | yes |
| `rad_t2_bin6` | 3.24 | um | as estimated | yes |
| `rad_t2_bin7` | 3.94 | um | as estimated | yes |
| `rad_t2_bin8` | 4.76 | um | as estimated | yes |
| `rad_t2_bin9` | 5.77 | um | as estimated | yes |
| `rho` | 1.2 | g/cm^3 | as estimated | yes |
| `sol` | 0.00704 | mg/mL | as estimated | yes |
| `tlag_bin1` | 4.8 | h | as estimated | yes |
| `tlag_bin10` | 72 | h | as estimated | yes |
| `tlag_bin11` | 72 | h | as estimated | yes |
| `tlag_bin12` | 72 | h | as estimated | yes |
| `tlag_bin2` | 21.6 | h | as estimated | yes |
| `tlag_bin3` | 33.6 | h | as estimated | yes |
| `tlag_bin4` | 52.8 | h | as estimated | yes |
| `tlag_bin5` | 79.2 | h | as estimated | yes |
| `tlag_bin6` | 84 | h | as estimated | yes |
| `tlag_bin7` | 84 | h | as estimated | yes |
| `tlag_bin8` | 72 | h | as estimated | yes |
| `tlag_bin9` | 72 | h | as estimated | yes |
| `tlag_t1_bin1` | 1.2 | h | as estimated | yes |
| `tlag_t1_bin10` | 72 | h | as estimated | yes |
| `tlag_t1_bin11` | 144 | h | as estimated | yes |
| `tlag_t1_bin12` | 144 | h | as estimated | yes |
| `tlag_t1_bin2` | 4.8 | h | as estimated | yes |
| `tlag_t1_bin3` | 12 | h | as estimated | yes |
| `tlag_t1_bin4` | 19.2 | h | as estimated | yes |
| `tlag_t1_bin5` | 28.8 | h | as estimated | yes |
| `tlag_t1_bin6` | 60 | h | as estimated | yes |
| `tlag_t1_bin7` | 72 | h | as estimated | yes |
| `tlag_t1_bin8` | 72 | h | as estimated | yes |
| `tlag_t1_bin9` | 72 | h | as estimated | yes |
| `tlag_t2_bin1` | 4.8 | h | as estimated | yes |
| `tlag_t2_bin10` | 120 | h | as estimated | yes |
| `tlag_t2_bin11` | 120 | h | as estimated | yes |
| `tlag_t2_bin12` | 120 | h | as estimated | yes |
| `tlag_t2_bin2` | 19.2 | h | as estimated | yes |
| `tlag_t2_bin3` | 28.8 | h | as estimated | yes |
| `tlag_t2_bin4` | 48 | h | as estimated | yes |
| `tlag_t2_bin5` | 64.8 | h | as estimated | yes |
| `tlag_t2_bin6` | 84 | h | as estimated | yes |
| `tlag_t2_bin7` | 96 | h | as estimated | yes |
| `tlag_t2_bin8` | 96 | h | as estimated | yes |
| `tlag_t2_bin9` | 120 | h | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states diss_bin1, diss_bin2, diss_bin3, diss_bin4, diss_bin5, diss_bin6, diss_bin7, diss_bin8 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Yu_2025_paliperidone_human (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaliperidone%5D%20Paliperidone_Yu2025_nlmixr2lib_human&amp;body=Drug%3A%20paliperidone%0ARecord%3A%20Paliperidone_Yu2025_nlmixr2lib_human%0APaper%3A%20Yu_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_paliperidone%2FPaliperidone_Yu2025_nlmixr2lib_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
