<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;grazoprevir&quot;,&quot;href&quot;:&quot;drugs/drug_grazoprevir/&quot;},{&quot;label&quot;:&quot;Yoshikado_2025 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# grazoprevir — `Grazoprevir_Yoshikado2025_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="grazoprevir" model-id="Grazoprevir_Yoshikado2025_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="grazoprevir" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Yoshikado_2025)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Yoshikado_2025_grazoprevir_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Yoshikado_2025_grazoprevir_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at SNP_SLCO1B1_RS4149056_HOM = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** chronic hepatitis C (genotype 1 and genotype 3 HCV-infected patients) · condition chronic hepatitis C (genotype 1 and genotype 3 HCV-infected patients).

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 66 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Yoshikado_2025_grazoprevir_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `alpha_transit` | 1 |  | as estimated | yes |
| `apical_ratio` | 1 |  | as estimated | yes |
| `beta_hep` | 0.658 |  | as estimated |  |
| `bw` | 70 | kg | as estimated | yes |
| `cl_r` | 0 | L/h | as estimated | yes |
| `f_bile` | 0.882 |  | as estimated |  |
| `f_cyp_duodenum` | 0.138 |  | as estimated | yes |
| `f_cyp_ileum` | 0.317 |  | as estimated | yes |
| `f_cyp_jejunum` | 0.545 |  | as estimated | yes |
| `f_dif_duodenum` | 0.076 |  | as estimated | yes |
| `f_dif_ileum` | 0.529 |  | as estimated | yes |
| `f_dif_jejunum` | 0.395 |  | as estimated | yes |
| `f_oatp1b1` | 0.197 |  | as estimated |  |
| `f_pgp_duodenum` | 0.057 |  | as estimated | yes |
| `f_pgp_ileum` | 0.67 |  | as estimated | yes |
| `f_pgp_jejunum` | 0.273 |  | as estimated | yes |
| `fu_b` | 0.0241 |  | as estimated | yes |
| `fu_gut` | 0.0197 |  | as estimated | yes |
| `fu_h` | 0.0173 |  | as estimated | yes |
| `gamma_ent` | 0.24 |  | as estimated | yes |
| `gamma_hep` | 0.24 |  | as estimated | yes |
| `k_bile` | 0.605 | 1/h | as estimated | yes |
| `k_stomach` | 2.5 | 1/h | as estimated | yes |
| `kfeces_duodenum` | 5.12 | 1/h | as estimated | yes |
| `kfeces_ileum` | 1.21 | 1/h | as estimated | yes |
| `kfeces_jejunum` | 1.47 | 1/h | as estimated | yes |
| `lcl_int_all` | 1.29e+04 | L/h | log (shown back-transformed) |  |
| `lkm_cyp3a` | 1570 | nmol/L | log (shown back-transformed) |  |
| `lkm_oatp1b1` | 136 | nmol/L | log (shown back-transformed) |  |
| `lkm_pgp` | 347 | nmol/L | log (shown back-transformed) |  |
| `lkp_adipose` | 0.126 |  | log (shown back-transformed) | yes |
| `lkp_gut` | 0.26 |  | log (shown back-transformed) | yes |
| `lkp_muscle` | 0.107 |  | log (shown back-transformed) | yes |
| `lkp_skin` | 0.446 |  | log (shown back-transformed) | yes |
| `lkpuu` | 71.4 |  | log (shown back-transformed) |  |
| `lps_dif_ent_be` | 3.86 | L/h | log (shown back-transformed) |  |
| `lumen_ratio` | 0.668 |  | as estimated |  |
| `q_adipose_kg` | 0.223 | L/h/kg | as estimated | yes |
| `q_duodenum_muc_kg` | 0.0164 | L/h/kg | as estimated | yes |
| `q_hepatic_kg` | 1.24 | L/h/kg | as estimated | yes |
| `q_ileum_muc_kg` | 0.0796 | L/h/kg | as estimated | yes |
| `q_jejunum_muc_kg` | 0.09 | L/h/kg | as estimated | yes |
| `q_muscle_kg` | 0.642 | L/h/kg | as estimated | yes |
| `q_serosa_kg` | 0.744 | L/h/kg | as estimated | yes |
| `q_skin_kg` | 0.257 | L/h/kg | as estimated | yes |
| `r_km` | 0.235 |  | as estimated | yes |
| `ra_oatp1b1_mt` | 0.344 |  | as estimated | yes |
| `sf_kp` | 1 |  | as estimated | yes |
| `v_adipose_kg` | 0.143 | L/kg | as estimated | yes |
| `v_central_kg` | 0.0743 | L/kg | as estimated | yes |
| `v_duodenum_ent_kg` | 0.00084 | L/kg | as estimated | yes |
| `v_duodenum_lumen_kg` | 0.00093 | L/kg | as estimated | yes |
| `v_duodenum_muc_kg` | 0.000113 | L/kg | as estimated | yes |
| `v_ileum_ent_kg` | 0.00357 | L/kg | as estimated | yes |
| `v_ileum_lumen_kg` | 0.00395 | L/kg | as estimated | yes |
| `v_ileum_muc_kg` | 0.000477 | L/kg | as estimated | yes |
| `v_int_liver_kg` | 0.0174 | L/kg | as estimated | yes |
| `v_is_liver_kg` | 0.0067 | L/kg | as estimated | yes |
| `v_jejunum_ent_kg` | 0.00299 | L/kg | as estimated | yes |
| `v_jejunum_lumen_kg` | 0.00331 | L/kg | as estimated | yes |
| `v_jejunum_muc_kg` | 0.0004 | L/kg | as estimated | yes |
| `v_muscle_kg` | 0.429 | L/kg | as estimated | yes |
| `v_serosa_kg` | 0.00702 | L/kg | as estimated | yes |
| `v_skin_kg` | 0.111 | L/kg | as estimated | yes |
| `vmax_ratio_cyp3a` | 0.00741 |  | as estimated | yes |
| `vmax_ratio_pgp` | 0.0365 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states is_liver1, is_liver2, is_liver3, is_liver4, is_liver5, int_liver1, int_liver2, int_liver3 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Yoshikado_2025_grazoprevir_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgrazoprevir%5D%20Grazoprevir_Yoshikado2025_nlmixr2lib_pbpk&amp;body=Drug%3A%20grazoprevir%0ARecord%3A%20Grazoprevir_Yoshikado2025_nlmixr2lib_pbpk%0APaper%3A%20Yoshikado_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_grazoprevir%2FGrazoprevir_Yoshikado2025_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
