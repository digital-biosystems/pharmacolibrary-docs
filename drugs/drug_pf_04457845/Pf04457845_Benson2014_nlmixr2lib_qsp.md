<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;PF-04457845&quot;,&quot;href&quot;:&quot;drugs/drug_pf_04457845/&quot;},{&quot;label&quot;:&quot;Benson_2014 \u00b7 nlmixr2lib_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# PF-04457845 — `Pf04457845_Benson2014_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="PF-04457845" model-id="Pf04457845_Benson2014_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="pf-04457845" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Benson N, Metelkin E, Demin O, Li GL, Nichols D, van der Graaf PH. A systems pharmacology perspective on the clinical development of Fatty Acid amide hydrolase inhibitors for pain. CPT: pharmacometrics & systems pharmacology (2014).
  ·  DOI: [10.1038/psp.2013.72](https://doi.org/10.1038/psp.2013.72)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Benson_2014_PF04457845_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Benson_2014_PF04457845_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DOSE = 1, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy adult subjects in the PF-04457845 Phase I clinical trial reported by Li et al. 2012 (Br J Clin Pharmacol 73, 706-716). PF-04457845 was originally being developed for the treatment of pain (subsequently evaluated in osteoarthritis Phase II by Huggins et al. 2012 Pain 153, 1837-1846 with no an · condition Healthy adult subjects in the PF-04457845 Phase I clinical trial reported by Li et al. 2012 (Br J Clin Pharmacol 73, 706-716). PF-04457845 was originally being developed for the treatment of pain (subsequently evaluated in osteoarthritis Phase II by Huggins et al. 2012 Pain 153, 1837-1846 with no an.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 123 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Benson_2014_PF04457845_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `a_faah_a` | 1 |  | as estimated | yes |
| `a_faah_l` | 1.15 |  | as estimated | yes |
| `a_faah_o` | 5.7 |  | as estimated | yes |
| `a_faah_p` | 37.8 |  | as estimated | yes |
| `a_faah_s` | 1 |  | as estimated | yes |
| `a_nat_a` | 1 |  | as estimated | yes |
| `a_nat_l` | 8.6 |  | as estimated | yes |
| `a_nat_o` | 13 |  | as estimated | yes |
| `a_nat_p` | 0.42 |  | as estimated | yes |
| `a_nat_s` | 1 |  | as estimated | yes |
| `b_faah_brain` | 0.197 |  | as estimated | yes |
| `b_faah_gut` | 0.034 |  | as estimated | yes |
| `b_faah_kidney` | 0.069 |  | as estimated | yes |
| `b_faah_leucocytes` | 0 |  | as estimated | yes |
| `b_faah_liver` | 1 |  | as estimated | yes |
| `b_faah_lungs` | 0.032 |  | as estimated | yes |
| `b_faah_mec` | 0.137 |  | as estimated | yes |
| `b_faah_spleen` | 0.03 |  | as estimated | yes |
| `b_faah_testis` | 0.126 |  | as estimated | yes |
| `b_naaa_gut` | 0.2 |  | as estimated | yes |
| `b_naaa_heart` | 0.2 |  | as estimated | yes |
| `b_naaa_kidney` | 0.6 |  | as estimated | yes |
| `b_naaa_liver` | 1 |  | as estimated | yes |
| `b_naaa_lungs` | 14 |  | as estimated | yes |
| `b_naaa_spleen` | 8 |  | as estimated | yes |
| `b_naaa_testis` | 0.6 |  | as estimated | yes |
| `b_naaa_thymus` | 4 |  | as estimated | yes |
| `b_nat_brain` | 1.667 |  | as estimated | yes |
| `b_nat_heart` | 1 |  | as estimated | yes |
| `b_nat_kidney` | 0.667 |  | as estimated | yes |
| `b_nat_leucocytes` | 0 |  | as estimated | yes |
| `b_nat_lungs` | 0.033 |  | as estimated | yes |
| `b_nat_muscles` | 0.333 |  | as estimated | yes |
| `b_nat_pancreas` | 0.333 |  | as estimated | yes |
| `b_nat_testis` | 0.667 |  | as estimated | yes |
| `brain_vol` | 1.45 | L | as estimated | yes |
| `ed50` | 0.53 | mg | as estimated | yes |
| `emax_pfm` | 0.773 |  | as estimated | yes |
| `faah_t` | 78 | nM | as estimated | yes |
| `gut_vol` | 1.65 | L | as estimated | yes |
| `heart_vol` | 0.31 | L | as estimated | yes |
| `k_deg_faah` | 0.0051 | 1/h | as estimated | yes |
| `k_inh` | 1.1 |  | as estimated | yes |
| `k_na_pe` | 202 | 1/h | as estimated | yes |
| `k_nl_pe` | 100 | 1/h | as estimated | yes |
| `k_no_pe` | 230 | 1/h | as estimated | yes |
| `k_np_pe` | 270 | 1/h | as estimated | yes |
| `k_ns_pe` | 280 | 1/h | as estimated | yes |
| `kabs_pfm` | 2.2 | 1/h | as estimated | yes |
| `kcat_faah` | 1.8e+04 | 1/h | as estimated | yes |
| `kcl_a` | 1.74 | 1/h | as estimated | yes |
| `kcl_l` | 1.25 | 1/h | as estimated | yes |
| `kcl_o` | 2.5 | 1/h | as estimated | yes |
| `kcl_p` | 2.61 | 1/h | as estimated | yes |
| `kcl_s` | 1.2 | 1/h | as estimated | yes |
| `kd_cb1_a` | 239.2 | nM | as estimated | yes |
| `ki_a` | 230 | nM | as estimated | yes |
| `ki_l` | 1000 | nM | as estimated | yes |
| `ki_o` | 240 | nM | as estimated | yes |
| `ki_p` | 6700 | nM | as estimated | yes |
| `ki_s` | 840 | nM | as estimated | yes |
| `kidney_vol` | 0.28 | L | as estimated | yes |
| `kin_pfm` | 0.117 | 1/h | as estimated | yes |
| `klinear_pfm` | 0.0803 | 1/h | as estimated | yes |
| `km_faah_a` | 8200 | nM | as estimated | yes |
| `km_faah_l` | 1.08e+04 | nM | as estimated | yes |
| `km_faah_o` | 5.22e+04 | nM | as estimated | yes |
| `km_faah_p` | 5.43e+05 | nM | as estimated | yes |
| `km_faah_s` | 1e+04 | nM | as estimated | yes |
| `km_na_pe` | 2800 | nM | as estimated | yes |
| `km_nl_pe` | 1000 | nM | as estimated | yes |
| `km_no_pe` | 2900 | nM | as estimated | yes |
| `km_np_pe` | 3300 | nM | as estimated | yes |
| `km_ns_pe` | 3400 | nM | as estimated | yes |
| `km_p_m_a` | 1 | nM | as estimated | yes |
| `km_pfm` | 26.1 | ng/L | as estimated | yes |
| `kout_pfm` | 0.18 | 1/h | as estimated | yes |
| `kp_b_pf` | 1.3 |  | as estimated | yes |
| `kp_m_pf` | 1.3 |  | as estimated | yes |
| `kp_r_pf` | 1.5 |  | as estimated | yes |
| `ktr_m_p_a` | 150 | nM/h | as estimated | yes |
| `ktr_m_p_l` | 0 | 1/h | as estimated | yes |
| `ktr_m_p_o` | 10 | 1/h | as estimated | yes |
| `ktr_m_p_p` | 10 | 1/h | as estimated | yes |
| `ktr_m_p_s` | 10 | 1/h | as estimated | yes |
| `ktr_p_m_a` | 1.89 |  | as estimated | yes |
| `ktr_p_m_l` | 2.77 |  | as estimated | yes |
| `ktr_p_m_o` | 9.07 |  | as estimated | yes |
| `ktr_p_m_p` | 2.65 |  | as estimated | yes |
| `ktr_p_m_s` | 30.01 |  | as estimated | yes |
| `ktr_p_r_a` | 0.62 |  | as estimated | yes |
| `ktr_p_r_l` | 0.89 |  | as estimated | yes |
| `ktr_p_r_o` | 2.8 |  | as estimated | yes |
| `ktr_p_r_p` | 0.85 |  | as estimated | yes |
| `ktr_p_r_s` | 9.19 |  | as estimated | yes |
| `ktr_r_p` | 100 |  | as estimated | yes |
| `leucocytes_vol` | 0.025 | L | as estimated | yes |
| `liver_vol` | 1.69 | L | as estimated | yes |
| `lungs_vol` | 1.172 | L | as estimated | yes |
| `m_a` | 347.5 | g/mol | as estimated | yes |
| `m_l` | 323.5 | g/mol | as estimated | yes |
| `m_o` | 325.5 | g/mol | as estimated | yes |
| `m_p` | 299.5 | g/mol | as estimated | yes |
| `m_pf` | 455.4 | g/mol | as estimated | yes |
| `m_s` | 321.5 | g/mol | as estimated | yes |
| `mec_vol` | 1.5e-05 | L | as estimated | yes |
| `muscles_vol` | 35 | L | as estimated | yes |
| `p_a` | 0.051 |  | as estimated | yes |
| `p_l` | 0.016 |  | as estimated | yes |
| `p_o` | 0.098 |  | as estimated | yes |
| `p_p` | 0.615 |  | as estimated | yes |
| `p_s` | 0.191 |  | as estimated | yes |
| `pancreas_vol` | 0.077 | L | as estimated | yes |
| `plasma_vol` | 2.649 | L | as estimated | yes |
| `pld_brain` | 1e+07 | nM | as estimated | yes |
| `pld_rob` | 1e+07 | nM | as estimated | yes |
| `rob_vol` | 65.3 | L | as estimated | yes |
| `spleen_vol` | 0.192 | L | as estimated | yes |
| `testis_vol` | 0.036 | L | as estimated | yes |
| `thymus_vol` | 0.029 | L | as estimated | yes |
| `vm_pfm` | 1511 | ng/h | as estimated | yes |
| `vmax_nat` | 300 | nmol/L/h | as estimated | yes |
| `vss_pf` | 58.33 | L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states aea_brain, oea_brain, pea_brain, lea_brain, sea_brain, nape_brain, nope_brain, nppe_brain …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Benson_2014_PF04457845_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpf_04457845%5D%20Pf04457845_Benson2014_nlmixr2lib_qsp&amp;body=Drug%3A%20pf_04457845%0ARecord%3A%20Pf04457845_Benson2014_nlmixr2lib_qsp%0APaper%3A%20Benson_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pf_04457845%2FPf04457845_Benson2014_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
