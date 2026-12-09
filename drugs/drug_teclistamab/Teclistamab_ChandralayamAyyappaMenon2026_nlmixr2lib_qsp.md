<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;teclistamab&quot;,&quot;href&quot;:&quot;drugs/drug_teclistamab/&quot;},{&quot;label&quot;:&quot;ChandralayamAyyappaMenon_2026 \u00b7 nlmixr2lib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Teclistamab_Miao2023_reference&quot;,&quot;label&quot;:&quot;Miao_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_teclistamab/Teclistamab_Miao2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# teclistamab — `Teclistamab_ChandralayamAyyappaMenon2026_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="teclistamab" model-id="Teclistamab_ChandralayamAyyappaMenon2026_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="teclistamab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem ChandralayamAyyappaMenon_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`ChandralayamAyyappaMenon_2026_teclistamab_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/ChandralayamAyyappaMenon_2026_teclistamab_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Relapsed and/or refractory multiple myeloma (RRMM) · condition Relapsed and/or refractory multiple myeloma (RRMM) · n = Not reported in this source: the teclist.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 44 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `ChandralayamAyyappaMenon_2026_teclistamab_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `ba` | 0.85 |  | as estimated | yes |
| `bcma_per_cell` | 2000 | molecule/cell | as estimated | yes |
| `cd38_per_cell` | 1.205e+05 | molecule/cell | as estimated | yes |
| `cd38_per_monocyte` | 1.2e+04 | molecule/cell | as estimated | yes |
| `cd38_per_neutrophil` | 1800 | molecule/cell | as estimated | yes |
| `cd38_per_nk` | 2.2e+04 | molecule/cell | as estimated | yes |
| `cd3_per_cell` | 1e+05 | molecule/cell | as estimated | yes |
| `kai` | 1 |  | as estimated | yes |
| `kd_bcma` | 0.5 | nM | as estimated | yes |
| `kd_cd3` | 20.8 | nM | as estimated | yes |
| `kd_cd38` | 1 | nM | as estimated | yes |
| `kint_bcma` | 0.35 | 1/h | as estimated | yes |
| `kint_cd3` | 0.173 | 1/h | as estimated | yes |
| `kint_cd38` | 0.35 | 1/h | as estimated | yes |
| `kint_crosslinked` | 0 | 1/h | as estimated | yes |
| `koff_bcma` | 0.000766 | 1/s | as estimated | yes |
| `koff_cd3` | 0.0056 | 1/s | as estimated | yes |
| `koff_cd38` | 0 | 1/s | as estimated | yes |
| `lcl` | 0.6 | L/day | log (shown back-transformed) | yes |
| `lflow` | 2.9 | L/day | as estimated | yes |
| `lflow1` | 0.96 | L/day | as estimated | yes |
| `lflow2` | 1.95 | L/day | as estimated | yes |
| `lka` | 0.2 | 1/day | log (shown back-transformed) | yes |
| `lvp` | 2.81 | L | log (shown back-transformed) | yes |
| `n_cd4_bonemarrow` | 9e+08 | cells | as estimated | yes |
| `n_cd4_plasma` | 5.25e+09 | cells | as estimated | yes |
| `n_cd8_bonemarrow` | 9e+08 | cells | as estimated | yes |
| `n_cd8_plasma` | 2.69e+09 | cells | as estimated | yes |
| `n_monocyte_plasma` | 2.62e+09 | cells | as estimated | yes |
| `n_neutrophil_plasma` | 2.02e+10 | cells | as estimated | yes |
| `n_nk_plasma` | 1.08e+09 | cells | as estimated | yes |
| `n_tumor_bonemarrow` | 6.55e+09 | cells | as estimated | yes |
| `n_tumor_plasma` | 0 | cells | as estimated | yes |
| `sbcma_bonemarrow` | 15 | nM | as estimated | yes |
| `sbcma_plasma` | 15 | nM | as estimated | yes |
| `scd38_bonemarrow` | 0.01 | nM | as estimated | yes |
| `scd38_plasma` | 0.01 | nM | as estimated | yes |
| `sigma_l` | 0.2 |  | as estimated | yes |
| `sigma_leaky` | 0.697 |  | as estimated | yes |
| `sigma_tight` | 0.945 |  | as estimated | yes |
| `vbonemarrow` | 0.37 | L | as estimated | yes |
| `vleaky_wo_bm` | 4 | L | as estimated | yes |
| `vlymph` | 5.2 | L | as estimated | yes |
| `vtight` | 8.1 | L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states plasma, drug_cd3cd4, drug_cd3cd8, drug_bcma, drug_cd38, trimer_cd3cd8_cd38, trimer_cd3cd8_bcma, trimer_cd3cd4_bcma …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model ChandralayamAyyappaMenon_2026_teclistamab_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bteclistamab%5D%20Teclistamab_ChandralayamAyyappaMenon2026_nlmixr2lib_qsp&amp;body=Drug%3A%20teclistamab%0ARecord%3A%20Teclistamab_ChandralayamAyyappaMenon2026_nlmixr2lib_qsp%0APaper%3A%20ChandralayamAyyappaMenon_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_teclistamab%2FTeclistamab_ChandralayamAyyappaMenon2026_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
