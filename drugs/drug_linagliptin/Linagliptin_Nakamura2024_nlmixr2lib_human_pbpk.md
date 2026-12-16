<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;linagliptin&quot;,&quot;href&quot;:&quot;drugs/drug_linagliptin/&quot;},{&quot;label&quot;:&quot;Nakamura_2024 \u00b7 nlmixr2lib_human_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# linagliptin — `Linagliptin_Nakamura2024_nlmixr2lib_human_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="linagliptin" model-id="Linagliptin_Nakamura2024_nlmixr2lib_human_pbpk" status="needs_review" stale="false" population="" measured-compound="linagliptin" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Nakamura_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Nakamura_2024_linagliptin_human_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Nakamura_2024_linagliptin_human_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at GIMI = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy adults · condition healthy adults.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 105 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Nakamura_2024_linagliptin_human_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `AR` | 1 |  | as estimated | yes |
| `Fdif_duodenum` | 0.076 |  | as estimated | yes |
| `Fdif_ileum` | 0.529 |  | as estimated | yes |
| `Fdif_jejunum` | 0.395 |  | as estimated | yes |
| `Fpgp_duodenum` | 0.057 |  | as estimated | yes |
| `Fpgp_ileum` | 0.67 |  | as estimated | yes |
| `Fpgp_jejunum` | 0.273 |  | as estimated | yes |
| `Gammaent` | 1 |  | as estimated | yes |
| `Ht` | 0.44 |  | as estimated | yes |
| `RB` | 0.691 |  | as estimated | yes |
| `fVkvesv` | 0.105 |  | as estimated | yes |
| `fVlv` | 0.262 |  | as estimated | yes |
| `fVpanv` | 0.1 |  | as estimated | yes |
| `fVremv` | 0.1 |  | as estimated | yes |
| `fVrepv` | 0.02 |  | as estimated | yes |
| `fVsalv` | 0.1 |  | as estimated | yes |
| `fVserosav` | 0.1 |  | as estimated | yes |
| `fVsplv` | 0.282 |  | as estimated | yes |
| `fVsv` | 0.019 |  | as estimated | yes |
| `fVthyv` | 0.03 |  | as estimated | yes |
| `fbile` | 0.97 |  | as estimated |  |
| `fgut` | 0.232 |  | as estimated | yes |
| `flumen_gut` | 0.56 |  | as estimated |  |
| `flumen_kidney` | 0.447 |  | as estimated |  |
| `fupAlb` | 0.227 |  | as estimated | yes |
| `lAsDPP4` | 31 | nmol | log (shown back-transformed) |  |
| `lAtDPP4` | 2610 | nmol | log (shown back-transformed) |  |
| `lCDPP4_kidney` | 1.2e+04 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_liver` | 715.3 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_lung` | 477.1 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_reproductiveorgans` | 176 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_salivarygland` | 121 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_skin` | 33.99 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_spleen` | 281 | nmol/L | log (shown back-transformed) | yes |
| `lCDPP4_thymus` | 174.6 | nmol/L | log (shown back-transformed) | yes |
| `lCLinth` | 407 | L/h | log (shown back-transformed) |  |
| `lCLreabDPP4` | 0.0228 | L/h | log (shown back-transformed) |  |
| `lCLsecint` | 61.5 | L/h | log (shown back-transformed) |  |
| `lGFR` | 7.5 | L/h | log (shown back-transformed) | yes |
| `lKd` | 0.0259 | nmol/L | log (shown back-transformed) |  |
| `lKmPgp` | 1.87e+05 | nmol/L | log (shown back-transformed) | yes |
| `lKpa_calc` | 0.201 |  | log (shown back-transformed) | yes |
| `lKpgut_calc` | 1.181 |  | log (shown back-transformed) | yes |
| `lKph_calc` | 1.915 |  | log (shown back-transformed) | yes |
| `lKph_vivo` | 13.08 |  | log (shown back-transformed) | yes |
| `lKphrt_calc` | 1.008 |  | log (shown back-transformed) | yes |
| `lKpk_calc` | 2.058 |  | log (shown back-transformed) | yes |
| `lKpl_calc` | 1.59 |  | log (shown back-transformed) | yes |
| `lKpm_calc` | 0.913 |  | log (shown back-transformed) | yes |
| `lKppan_calc` | 0.9229 |  | log (shown back-transformed) | yes |
| `lKprem_vivo` | 1.85 |  | log (shown back-transformed) |  |
| `lKprep_vivo` | 2.129 |  | log (shown back-transformed) | yes |
| `lKps_calc` | 0.726 |  | log (shown back-transformed) | yes |
| `lKpsal_vivo` | 1.635 |  | log (shown back-transformed) | yes |
| `lKpspl_calc` | 1.367 |  | log (shown back-transformed) | yes |
| `lKpthy_calc` | 1.189 |  | log (shown back-transformed) | yes |
| `lLR` | 6.22 |  | log (shown back-transformed) |  |
| `lPSdifentBE` | 1.91 | L/h | log (shown back-transformed) |  |
| `lQduode_muc` | 1.148 | L/h | log (shown back-transformed) | yes |
| `lQh` | 87 | L/h | log (shown back-transformed) | yes |
| `lQha_proper` | 13.72 | L/h | log (shown back-transformed) | yes |
| `lQile_muc` | 5.572 | L/h | log (shown back-transformed) | yes |
| `lQjeju_muc` | 6.3 | L/h | log (shown back-transformed) | yes |
| `lQk` | 74.4 | L/h | log (shown back-transformed) | yes |
| `lQl` | 262 | L/h | log (shown back-transformed) | yes |
| `lQpan` | 3.36 | L/h | log (shown back-transformed) | yes |
| `lQrem` | 155.1 | L/h | log (shown back-transformed) | yes |
| `lQrep` | 1.04 | L/h | log (shown back-transformed) | yes |
| `lQs` | 18 | L/h | log (shown back-transformed) | yes |
| `lQsal` | 0.104 | L/h | log (shown back-transformed) | yes |
| `lQserosa` | 52.08 | L/h | log (shown back-transformed) | yes |
| `lQspl` | 4.62 | L/h | log (shown back-transformed) | yes |
| `lQthy` | 0.201 | L/h | log (shown back-transformed) | yes |
| `lQu` | 0.05833 | L/h | log (shown back-transformed) | yes |
| `lVBlood` | 5.2 | L | log (shown back-transformed) | yes |
| `lVduodenum_enterocyte` | 0.0588 | L | log (shown back-transformed) | yes |
| `lVduodenum_lumen` | 0.0651 | L | log (shown back-transformed) | yes |
| `lVeh` | 0.469 | L | log (shown back-transformed) | yes |
| `lVh` | 1.689 | L | log (shown back-transformed) | yes |
| `lVileum_enterocyte` | 0.2499 | L | log (shown back-transformed) | yes |
| `lVileum_lumen` | 0.2765 | L | log (shown back-transformed) | yes |
| `lVjejunum_enterocyte` | 0.2093 | L | log (shown back-transformed) | yes |
| `lVjejunum_lumen` | 0.2317 | L | log (shown back-transformed) | yes |
| `lVktubule` | 0.127 | L | log (shown back-transformed) | yes |
| `lVkves` | 0.153 | L | log (shown back-transformed) | yes |
| `lVl` | 1.17 | L | log (shown back-transformed) | yes |
| `lVmaxPgp` | 1e+07 | nmol/h | log (shown back-transformed) |  |
| `lVmucosal_blood1` | 0.00791 | L | log (shown back-transformed) | yes |
| `lVmucosal_blood2` | 0.028 | L | log (shown back-transformed) | yes |
| `lVmucosal_blood3` | 0.03339 | L | log (shown back-transformed) | yes |
| `lVpan` | 0.134 | L | log (shown back-transformed) | yes |
| `lVrem` | 65.74 | L | log (shown back-transformed) | yes |
| `lVrep` | 0.0374 | L | log (shown back-transformed) | yes |
| `lVs` | 7.8 | L | log (shown back-transformed) | yes |
| `lVsal` | 0.081 | L | log (shown back-transformed) | yes |
| `lVserosa` | 0.4914 | L | log (shown back-transformed) | yes |
| `lVspl` | 0.192 | L | log (shown back-transformed) | yes |
| `lVthy` | 0.024 | L | log (shown back-transformed) | yes |
| `lkbile` | 0.605 | 1/h | log (shown back-transformed) | yes |
| `lkfeces_duodenum` | 5.12 | 1/h | log (shown back-transformed) | yes |
| `lkfeces_ileum` | 1.21 | 1/h | log (shown back-transformed) | yes |
| `lkfeces_jejunum` | 1.47 | 1/h | log (shown back-transformed) | yes |
| `lkoff` | 0.229 | 1/h | log (shown back-transformed) |  |
| `lrGL` | 59.3 |  | log (shown back-transformed) |  |
| `rAlpha` | 0.694 |  | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states Aehc_1, Aehc_2, Aehc_3, Aserosa, AsDPP4c_serosa, AsDPP4f_serosa, AtDPP4c_serosa, AtDPP4f_serosa …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Nakamura_2024_linagliptin_human_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blinagliptin%5D%20Linagliptin_Nakamura2024_nlmixr2lib_human_pbpk&amp;body=Drug%3A%20linagliptin%0ARecord%3A%20Linagliptin_Nakamura2024_nlmixr2lib_human_pbpk%0APaper%3A%20Nakamura_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_linagliptin%2FLinagliptin_Nakamura2024_nlmixr2lib_human_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
