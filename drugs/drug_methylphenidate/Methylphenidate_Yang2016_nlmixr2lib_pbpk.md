<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06B&quot;,&quot;href&quot;:&quot;atc/N06B.md&quot;},{&quot;label&quot;:&quot;methylphenidate&quot;,&quot;href&quot;:&quot;drugs/drug_methylphenidate/&quot;},{&quot;label&quot;:&quot;Yang_2016 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Methylphenidate_Gomeni2019_nlmixr2lib_ir&quot;,&quot;label&quot;:&quot;Gomeni_2019_nlmixr2lib_ir&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_methylphenidate/Methylphenidate_Gomeni2019_nlmixr2lib_ir.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methylphenidate_Giorgi2010_reference&quot;,&quot;label&quot;:&quot;Giorgi_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_methylphenidate/Methylphenidate_Giorgi2010_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Teuscher_2018_SKAMP_CS&quot;,&quot;label&quot;:&quot;Teuscher_2018 \u00b7 SKAMP-CS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_methylphenidate/pd_Teuscher_2018_SKAMP_CS.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# methylphenidate — `Methylphenidate_Yang2016_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="methylphenidate" model-id="Methylphenidate_Yang2016_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="methylphenidate" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Yang_2016)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Yang_2016_methylphenidate_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Yang_2016_methylphenidate_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at FED = 0, FORM_METHYLPHENIDATE_MLR = 0, SEXF = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy adult volunteers · condition healthy adult volunteers · n = 266.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 123 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Yang_2016_methylphenidate_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bile_duodenum` | 2.8 | mM | as estimated | yes |
| `bile_duodenum_fed` | 14.44 | mM | as estimated | yes |
| `bile_ileum1` | 1.41 | mM | as estimated | yes |
| `bile_ileum1_fed` | 7.28 | mM | as estimated | yes |
| `bile_ileum2` | 1.16 | mM | as estimated | yes |
| `bile_ileum2_fed` | 5.99 | mM | as estimated | yes |
| `bile_ileum3` | 0.14 | mM | as estimated | yes |
| `bile_ileum3_fed` | 0.73 | mM | as estimated | yes |
| `bile_jejunum1` | 2.33 | mM | as estimated | yes |
| `bile_jejunum1_fed` | 12.02 | mM | as estimated | yes |
| `bile_jejunum2` | 2.03 | mM | as estimated | yes |
| `bile_jejunum2_fed` | 10.46 | mM | as estimated | yes |
| `diffcoeff` | 0.0001 | cm^2/min | as estimated | yes |
| `dlt` | 30 | um | as estimated | yes |
| `esa_cecum` | 1964 | cm^2 | as estimated | yes |
| `esa_colon` | 2961 | cm^2 | as estimated | yes |
| `esa_duodenum` | 2e+04 | cm^2 | as estimated | yes |
| `esa_ileum1` | 6.095e+04 | cm^2 | as estimated | yes |
| `esa_ileum2` | 5.217e+04 | cm^2 | as estimated | yes |
| `esa_ileum3` | 4.391e+04 | cm^2 | as estimated | yes |
| `esa_jejunum1` | 7.748e+04 | cm^2 | as estimated | yes |
| `esa_jejunum2` | 6.922e+04 | cm^2 | as estimated | yes |
| `f_hydrol_gut` | 0.8 |  | as estimated | yes |
| `fq_brain` | 0.11 |  | as estimated | yes |
| `fq_fat` | 0.053 |  | as estimated | yes |
| `fq_fat_f` | 0.091 |  | as estimated | yes |
| `fq_gonad` | 0.00054 |  | as estimated | yes |
| `fq_gonad_f` | 0.00022 |  | as estimated | yes |
| `fq_heart` | 0.038 |  | as estimated | yes |
| `fq_heart_f` | 0.047 |  | as estimated | yes |
| `fq_liver` | 0.255 |  | as estimated | yes |
| `fq_liver_f` | 0.27 |  | as estimated | yes |
| `fq_rich_tot` | 0.76 |  | as estimated | yes |
| `fq_seg` | 0.02375 |  | as estimated | yes |
| `fq_seg_f` | 0.02562 |  | as estimated | yes |
| `fq_slow_tot` | 0.24 |  | as estimated | yes |
| `fv_body` | 0.6 |  | as estimated | yes |
| `fv_brain` | 0.02 |  | as estimated | yes |
| `fv_ent_cecum` | 0.0004 |  | as estimated | yes |
| `fv_ent_colon` | 0.000848 |  | as estimated | yes |
| `fv_ent_colon_f` | 0.00093 |  | as estimated | yes |
| `fv_ent_duodenum` | 0.000767 |  | as estimated | yes |
| `fv_ent_duodenum_f` | 0.000877 |  | as estimated | yes |
| `fv_ent_ileum` | 0.00142 |  | as estimated | yes |
| `fv_ent_ileum_f` | 0.00149 |  | as estimated | yes |
| `fv_ent_jejunum` | 0.00192 |  | as estimated | yes |
| `fv_fat` | 0.213 |  | as estimated | yes |
| `fv_fat_f` | 0.327 |  | as estimated | yes |
| `fv_gonad` | 0.0007 |  | as estimated | yes |
| `fv_gonad_f` | 0.0027 |  | as estimated | yes |
| `fv_heart` | 0.0045 |  | as estimated | yes |
| `fv_heart_f` | 0.0042 |  | as estimated | yes |
| `fv_liver` | 0.026 |  | as estimated | yes |
| `fv_plasma` | 0.0435 |  | as estimated | yes |
| `fv_rich_tot` | 0.33 |  | as estimated | yes |
| `fv_slow_tot` | 0.6 |  | as estimated | yes |
| `hpeff` | 9.63e-05 | cm/s | as estimated | yes |
| `k5_dc` | 0.79 | 1/h/kg^0.75 | as estimated | yes |
| `k5_lc` | 37.8 | 1/h/kg^0.75 | as estimated | yes |
| `km_liver_d` | 2.76e+04 | ug/L | as estimated | yes |
| `km_liver_l` | 1.017e+04 | ug/L | as estimated | yes |
| `kmet_dc` | 0.43 | L/h/kg^0.75 | as estimated | yes |
| `kmet_lc` | 0.43 | L/h/kg^0.75 | as estimated | yes |
| `ku_ra_dc` | 0.305 | L/h/kg^0.75 | as estimated | yes |
| `ku_ra_lc` | 0.168 | L/h/kg^0.75 | as estimated | yes |
| `logp` | 0.2 |  | as estimated | yes |
| `mtt_cecum` | 4.5 | h | as estimated | yes |
| `mtt_colon` | 13.5 | h | as estimated | yes |
| `mtt_duodenum` | 0.26 | h | as estimated | yes |
| `mtt_ileum1` | 0.59 | h | as estimated | yes |
| `mtt_ileum2` | 0.43 | h | as estimated | yes |
| `mtt_ileum3` | 0.31 | h | as estimated | yes |
| `mtt_jejunum1` | 0.95 | h | as estimated | yes |
| `mtt_jejunum2` | 0.76 | h | as estimated | yes |
| `mtt_stomach` | 0.25 | h | as estimated | yes |
| `mtt_stomach_fed` | 1 | h | as estimated | yes |
| `mw` | 233.3 | g/mol | as estimated | yes |
| `mw_ra` | 220 | g/mol | as estimated | yes |
| `mw_water` | 18.02 | g/mol | as estimated | yes |
| `p_brain` | 6.07 |  | as estimated | yes |
| `p_colon` | 5.66 |  | as estimated | yes |
| `p_fat` | 1.79 |  | as estimated | yes |
| `p_gonad` | 3.12 |  | as estimated | yes |
| `p_gut` | 5.66 |  | as estimated | yes |
| `p_heart` | 2.19 |  | as estimated | yes |
| `p_liver` | 5.66 |  | as estimated | yes |
| `p_rich` | 5.66 |  | as estimated | yes |
| `p_slow` | 2.47 |  | as estimated | yes |
| `ph_cecum` | 6.4 |  | as estimated | yes |
| `ph_colon` | 6.8 |  | as estimated | yes |
| `ph_duodenum` | 6 |  | as estimated | yes |
| `ph_duodenum_fed` | 5.4 |  | as estimated | yes |
| `ph_ileum1` | 6.6 |  | as estimated | yes |
| `ph_ileum2` | 6.9 |  | as estimated | yes |
| `ph_ileum3` | 7.4 |  | as estimated | yes |
| `ph_jejunum1` | 6.2 |  | as estimated | yes |
| `ph_jejunum1_fed` | 5.4 |  | as estimated | yes |
| `ph_jejunum2` | 6.4 |  | as estimated | yes |
| `ph_jejunum2_fed` | 6 |  | as estimated | yes |
| `ph_sol_ref` | 10.58 |  | as estimated | yes |
| `ph_stomach` | 1.3 |  | as estimated | yes |
| `ph_stomach_fed` | 4.9 |  | as estimated | yes |
| `pka` | 8.77 |  | as estimated | yes |
| `qcc` | 15.87 | L/h/kg^0.75 | as estimated | yes |
| `rho` | 1 | g/mL | as estimated | yes |
| `rparticle` | 5 | um | as estimated | yes |
| `sol_ref` | 9250 | mg/L | as estimated | yes |
| `tlag_er` | 4 | h | as estimated | yes |
| `vlumen_cecum` | 53 | mL | as estimated | yes |
| `vlumen_colon` | 57 | mL | as estimated | yes |
| `vlumen_duodenum` | 48 | mL | as estimated | yes |
| `vlumen_ileum1` | 109 | mL | as estimated | yes |
| `vlumen_ileum2` | 79 | mL | as estimated | yes |
| `vlumen_ileum3` | 56 | mL | as estimated | yes |
| `vlumen_jejunum1` | 175 | mL | as estimated | yes |
| `vlumen_jejunum2` | 140 | mL | as estimated | yes |
| `vlumen_stomach` | 50 | mL | as estimated | yes |
| `vmax_liver_dc` | 2.583e+04 | ug/h/kg^0.75 | as estimated | yes |
| `vmax_liver_lc` | 5.24e+04 | ug/h/kg^0.75 | as estimated | yes |
| `wb_a` | 0.5 | not stated | as estimated | yes |
| `wb_a_mlr` | 6 | not stated | as estimated | yes |
| `wb_b` | 2 |  | as estimated | yes |
| `wb_b_mlr` | 4 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states stomach_er_d, stomach_ir_d, stomach_lumen_d, duodenum_er_d, duodenum_ir_d, duodenum_lumen_d, duodenum_ent_d, jejunum1_er_d …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Yang_2016_methylphenidate_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethylphenidate%5D%20Methylphenidate_Yang2016_nlmixr2lib_pbpk&amp;body=Drug%3A%20methylphenidate%0ARecord%3A%20Methylphenidate_Yang2016_nlmixr2lib_pbpk%0APaper%3A%20Yang_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_methylphenidate%2FMethylphenidate_Yang2016_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
