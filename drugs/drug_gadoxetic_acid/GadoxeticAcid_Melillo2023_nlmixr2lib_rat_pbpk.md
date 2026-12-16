<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V08C&quot;,&quot;href&quot;:&quot;atc/V08C.md&quot;},{&quot;label&quot;:&quot;gadoxetic acid&quot;,&quot;href&quot;:&quot;drugs/drug_gadoxetic_acid/&quot;},{&quot;label&quot;:&quot;Melillo_2023 \u00b7 nlmixr2lib_rat_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# gadoxetic acid — `GadoxeticAcid_Melillo2023_nlmixr2lib_rat_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="gadoxetic acid" model-id="GadoxeticAcid_Melillo2023_nlmixr2lib_rat_pbpk" status="needs_review" stale="false" population="" measured-compound="gadoxetic acid" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Melillo N, Scotcher D, Kenna JG, Green C, Hines CDG, Laitinen I et al. Use of In Vivo Imaging and Physiologically-Based Kinetic Modelling to Predict Hepatic Transporter Mediated Drug-Drug Interactions in Rats. Pharmaceutics 15(3):896 (2023).
  ·  DOI: [10.3390/pharmaceutics15030896](https://doi.org/10.3390/pharmaceutics15030896)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Melillo_2023_gadoxetate_rat_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Melillo_2023_gadoxetate_rat_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy · condition healthy · n = 34.

**Dosing:** iv.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 45 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Melillo_2023_gadoxetate_rat_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `fu_asv` | 0.012 |  | as estimated | yes |
| `fu_bosentan` | 0.02 |  | as estimated | yes |
| `fu_ciclosporin` | 0.1 |  | as estimated | yes |
| `fu_liver_cell` | 0.648 |  | as estimated | yes |
| `fu_pioglitazone` | 0.01 |  | as estimated | yes |
| `fu_rif` | 0.2 |  | as estimated | yes |
| `hct` | 0.4183 |  | as estimated | yes |
| `kd_ciclosporin` | 0.158 | ug/mL | as estimated | yes |
| `ki_mrp2_asv` | 11 | umol/L | as estimated | yes |
| `ki_mrp2_ciclosporin` | 2.7 | umol/L | as estimated | yes |
| `ki_mrp2_pioglitazone` | 133 | umol/L | as estimated | yes |
| `ki_mrp2_rif` | 20 | umol/L | as estimated | yes |
| `ki_oatp_asv` | 0.3 | umol/L | as estimated | yes |
| `ki_oatp_bosentan` | 5 | umol/L | as estimated | yes |
| `ki_oatp_ciclosporin` | 0.014 | umol/L | as estimated | yes |
| `ki_oatp_pioglitazone` | 5.09 | umol/L | as estimated | yes |
| `ki_oatp_rif` | 0.79 | umol/L | as estimated | yes |
| `lbmax_ciclosporin` | 4.64 | ug/mL | log (shown back-transformed) | yes |
| `lcl_bile` | 0.07 | L/h | log (shown back-transformed) |  |
| `lcl_renal` | 0.17 | L/h | log (shown back-transformed) | yes |
| `lfdepot_pioglitazone` | 0.66 |  | log (shown back-transformed) |  |
| `lk12_asv` | 3.71 | 1/h | log (shown back-transformed) |  |
| `lk12_bosentan` | 3.8 | 1/h | log (shown back-transformed) |  |
| `lk12_ciclosporin` | 13.8 | 1/h | log (shown back-transformed) |  |
| `lk13_ciclosporin` | 4.64 | 1/h | log (shown back-transformed) |  |
| `lk21_asv` | 1.6 | 1/h | log (shown back-transformed) |  |
| `lk21_bosentan` | 3.5 | 1/h | log (shown back-transformed) |  |
| `lk21_ciclosporin` | 14.6 | 1/h | log (shown back-transformed) |  |
| `lk31_ciclosporin` | 0.715 | 1/h | log (shown back-transformed) |  |
| `lka_pioglitazone` | 1.2 | 1/h | log (shown back-transformed) |  |
| `lkel_asv` | 6.79 | 1/h | log (shown back-transformed) |  |
| `lkel_bosentan` | 5 | 1/h | log (shown back-transformed) |  |
| `lkel_ciclosporin` | 0.881 | 1/h | log (shown back-transformed) |  |
| `lkel_pioglitazone` | 0.17 | 1/h | log (shown back-transformed) |  |
| `lkel_rif` | 0.294 | 1/h | log (shown back-transformed) |  |
| `lps_act_inf` | 2.17 | L/h | log (shown back-transformed) |  |
| `lps_dif` | 0.014 | L/h | log (shown back-transformed) | yes |
| `lps_remainder` | 0.62 | L/h | log (shown back-transformed) |  |
| `lvc_asv` | 0.096 | L | log (shown back-transformed) |  |
| `lvc_bosentan` | 0.032 | L | log (shown back-transformed) |  |
| `lvc_ciclosporin` | 0.0635 | L | log (shown back-transformed) |  |
| `lvc_pioglitazone` | 0.088 | L | log (shown back-transformed) |  |
| `lvc_rif` | 0.1821 | L | log (shown back-transformed) |  |
| `mw_ciclosporin` | 1203 | g/mol | as estimated | yes |
| `qc` | 6.62 | L/h | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states blood, vp_remainder, is_remainder, is_spleen, is_splanchnic, is_liver, int_liver, urine …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Melillo_2023_gadoxetate_rat_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgadoxetic_acid%5D%20GadoxeticAcid_Melillo2023_nlmixr2lib_rat_pbpk&amp;body=Drug%3A%20gadoxetic_acid%0ARecord%3A%20GadoxeticAcid_Melillo2023_nlmixr2lib_rat_pbpk%0APaper%3A%20Melillo_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gadoxetic_acid%2FGadoxeticAcid_Melillo2023_nlmixr2lib_rat_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
