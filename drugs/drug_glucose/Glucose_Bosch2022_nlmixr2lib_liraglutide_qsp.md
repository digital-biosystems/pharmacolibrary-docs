<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B05C&quot;,&quot;href&quot;:&quot;atc/B05C.md&quot;},{&quot;label&quot;:&quot;glucose&quot;,&quot;href&quot;:&quot;drugs/drug_glucose/&quot;},{&quot;label&quot;:&quot;Bosch_2022 \u00b7 nlmixr2lib_liraglutide_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# glucose — `Glucose_Bosch2022_nlmixr2lib_liraglutide_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="glucose" model-id="Glucose_Bosch2022_nlmixr2lib_liraglutide_qsp" status="needs_review" stale="false" population="" measured-compound="glucose" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Bosch_2022)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Bosch_2022_liraglutide_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Bosch_2022_liraglutide_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DIS_DIAB = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Pooled healthy volunteers, healthy obese volunteers, and adults with type 2 diabetes mellitus from 12 published clinical studies used as development data (10 studies: Silber 2007 IVGTT +/- insulin in HV and T2DM; Jauslin 2011 24-h meal profiles in T2DM; Landersdorfer 2011 24-h meal profiles in T2DM; · condition Pooled healthy volunteers, healthy obese volunteers, and adults with type 2 diabetes mellitus from 12 published clinical studies used as development data (10 studies: Silber 2007 IVGTT +/- insulin in HV and T2DM; Jauslin 2011 24-h meal profiles in T2DM; Landersdorfer 2011 24-h meal profiles in T2DM;.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 54 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Bosch_2022_liraglutide_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `e_dis_diab0_lclglc` | -1.137 |  | as estimated | yes |
| `e_dis_diab0_lclglci` | -1.034 |  | as estimated | yes |
| `ec50_1` | 26.6 | pmol/L | as estimated |  |
| `ec50_2` | 144 | pmol/L | as estimated |  |
| `ec50_3` | 99.5 | pmol/L | as estimated |  |
| `ec50_4` | 98.5 | pmol/L | as estimated | yes |
| `ec50_endo_glp_in_vitro` | 1.919 | pmol/L | as estimated | yes |
| `ec50_lira_in_vitro` | 6 | pmol/L | as estimated | yes |
| `emax_1` | 10.7 |  | as estimated |  |
| `emax_2` | 1 |  | as estimated | yes |
| `emax_3` | 1 |  | as estimated | yes |
| `emax_4` | 6.73 |  | as estimated |  |
| `fdgip` | 0.0343 | 1/mmol | as estimated |  |
| `fdglg` | 0.00329 | 1/mmol | as estimated |  |
| `fdglp` | 0.0102 | 1/mmol | as estimated |  |
| `fdglp_2` | 3.88 | 1/mmol | as estimated | yes |
| `fu_lira` | 0.005 |  | as estimated | yes |
| `glcins_s` | 2.46 |  | as estimated |  |
| `hill_1` | 1.79 |  | as estimated |  |
| `hill_2` | 1 |  | as estimated | yes |
| `hill_3` | 1 |  | as estimated | yes |
| `hill_4` | 1 |  | as estimated | yes |
| `lbslgip` | 5 | pmol/L | log (shown back-transformed) |  |
| `lbslglc` | 4.65 | mmol/L | log (shown back-transformed) |  |
| `lbslglg` | 8.85 | pmol/L | log (shown back-transformed) |  |
| `lbslglp` | 4.61 | pmol/L | log (shown back-transformed) |  |
| `lbslins` | 49.1 | pmol/L | log (shown back-transformed) |  |
| `lcldrug_kg` | 0.013 | L/h/kg | log (shown back-transformed) | yes |
| `lclgip` | 86.8 | L/h | log (shown back-transformed) | yes |
| `lclglc_t2dm` | 1.72 | L/h | log (shown back-transformed) | yes |
| `lclglci_t2dm` | 0.0256 |  | log (shown back-transformed) | yes |
| `lclglg` | 453 | L/h | log (shown back-transformed) |  |
| `lclins` | 73.2 | L/h | log (shown back-transformed) | yes |
| `lkadrug` | 0.154 | 1/h | log (shown back-transformed) | yes |
| `lkaglc` | 0.853 | 1/h | log (shown back-transformed) |  |
| `lke0ins` | 0.85 | 1/h | log (shown back-transformed) |  |
| `lkeglc` | 0.281 | 1/h | log (shown back-transformed) |  |
| `lkelglc` | 1.93 | 1/h | log (shown back-transformed) |  |
| `lkmglp` | 136 | pmol/L | log (shown back-transformed) |  |
| `lqgip` | 49.4 | L/h | log (shown back-transformed) | yes |
| `lqglc` | 26.5 | L/h | log (shown back-transformed) | yes |
| `lvcdrug_kg` | 0.16 | L/kg | log (shown back-transformed) | yes |
| `lvcgip` | 9.21 | L | log (shown back-transformed) | yes |
| `lvcglc` | 9.33 | L | log (shown back-transformed) | yes |
| `lvcglg` | 64.6 | L | log (shown back-transformed) |  |
| `lvcglp` | 16 | L | log (shown back-transformed) |  |
| `lvcins` | 6.09 | L | log (shown back-transformed) | yes |
| `lvmglp` | 2893 | pmol/L*h | log (shown back-transformed) |  |
| `lvpgip` | 22.8 | L | log (shown back-transformed) | yes |
| `lvpglc` | 8.56 | L | log (shown back-transformed) | yes |
| `pow_2h` | 0.925 |  | as estimated |  |
| `pow_2l` | 0.327 |  | as estimated | yes |
| `pow_3` | 0.286 |  | as estimated | yes |
| `pow_4` | 0.109 |  | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states glc_dose, glc_buffer, glc_gut1, glc_gut2, glc_gut3, glc_central, glc_peripheral, ins_central …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Bosch_2022_liraglutide_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglucose%5D%20Glucose_Bosch2022_nlmixr2lib_liraglutide_qsp&amp;body=Drug%3A%20glucose%0ARecord%3A%20Glucose_Bosch2022_nlmixr2lib_liraglutide_qsp%0APaper%3A%20Bosch_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glucose%2FGlucose_Bosch2022_nlmixr2lib_liraglutide_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
