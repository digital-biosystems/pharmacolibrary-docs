<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;tepotinib&quot;,&quot;href&quot;:&quot;drugs/drug_tepotinib/&quot;},{&quot;label&quot;:&quot;Xiong_2022 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tepotinib_Hu2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hu_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tepotinib/Tepotinib_Hu2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tepotinib_Xiong2022_reference&quot;,&quot;label&quot;:&quot;Xiong_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tepotinib/Tepotinib_Xiong2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tepotinib — `Tepotinib_Xiong2022_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="tepotinib" model-id="Tepotinib_Xiong2022_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="tepotinib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Xiong W, Papasouliotis O, Jonsson EN, Strotmann R, Girard P. Population pharmacokinetic analysis of tepotinib, an oral MET kinase inhibitor, including data from the VISION study. Cancer chemotherapy and pharmacology 89(5):655–669 (2022).
  ·  DOI: [10.1007/s00280-022-04423-5](https://doi.org/10.1007/s00280-022-04423-5)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Xiong_2022_tepotinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Xiong_2022_tepotinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 59, ALB = 40, CONMED_OPIOID = 0, CRCL = 97.28, DIS_HEALTHY = 0, DOSE = 500, FED = 0, FED_HIGHFAT = 0, FORM_TEPOTINIB_CF1 = 0, FORM_TEPOTINIB_TF1 = 0, FORM_TEPOTINIB_TF1FINE = 0, FORM_TEPOTINIB_TF3 = 0, HEPIMP = 0, INR_BASE = 1.06, RACE_ASIAN_NORTHEAST = 0, STUDY_MS200095_0028 = 0, TUMTP_CRC = 0, TUMTP_HCC = 0, TUMTP_NSCLC = 0, WT = 72, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** 438 patients with cancer (NSCLC including MET exon 14 skipping NSCLC from the pivotal VISION study, hepatocellular carcinoma, colorectal, renal cell, gastroesophageal and other solid tumours) and 175 healthy participants, some with mild or moderate hepatic impairment. · condition 438 patients with cancer (NSCLC including MET exon 14 skipping NSCLC from the pivotal VISION study, hepatocellular carcinoma, colorectal, renal cell, gastroesophageal and other solid tumours) and 175 healthy participants, some with mild or moderate hepatic impairment. · n = 613.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 42 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Xiong_2022_tepotinib` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_age_vc` | 0.219 |  | as estimated |  |  |
| `e_alb_q` | 4.14 |  | as estimated |  |  |
| `e_conmed_opioid_cl` | -0.167 |  | as estimated |  |  |
| `e_crcl_cl` | 0.199 |  | as estimated |  |  |
| `e_crcl_cl_msc2571109a` | 0.311 |  | as estimated |  |  |
| `e_dis_healthy_vp` | -0.81 |  | as estimated |  |  |
| `e_dis_healthy_vp_msc2571109a` | 2.31 |  | as estimated |  |  |
| `e_dose_fdepot` | -0.0412 |  | as estimated |  |  |
| `e_fasted_d1` | -0.37 |  | as estimated |  |  |
| `e_fasted_fdepot` | -0.209 |  | as estimated |  |  |
| `e_fasted_ka` | -0.561 |  | as estimated |  |  |
| `e_fed_highfat_fdepot` | 0.32 |  | as estimated |  |  |
| `e_form_cf1_fdepot` | -0.656 |  | as estimated |  |  |
| `e_form_cf1_ka` | -0.442 |  | as estimated |  |  |
| `e_form_tf1_ka` | 0.305 |  | as estimated |  |  |
| `e_form_tf1fine_ka` | 0.674 |  | as estimated |  |  |
| `e_form_tf3_fdepot` | 0.154 |  | as estimated |  |  |
| `e_hepimp_d1` | -0.332 |  | as estimated |  |  |
| `e_hepimp_fdepot` | -0.0729 |  | as estimated |  |  |
| `e_hepimp_vc_msc2571109a` | 0.52 |  | as estimated |  |  |
| `e_inr_q` | 3.81 |  | as estimated |  |  |
| `e_race_asian_northeast_q_msc2571109a` | 1.4 |  | as estimated |  |  |
| `e_study_0028_cl` | -0.115 |  | as estimated |  |  |
| `e_tumtp_crc_cl` | -0.281 |  | as estimated |  |  |
| `e_tumtp_hcc_cl` | 0.13 |  | as estimated |  |  |
| `e_tumtp_hcc_fm` | -0.398 |  | as estimated |  |  |
| `e_tumtp_nsclc_cl_msc2571109a` | 0.498 |  | as estimated |  |  |
| `e_tumtp_nsclc_vc` | -0.232 |  | as estimated |  |  |
| `e_wt_cl_msc2571109a` | -0.696 |  | as estimated |  |  |
| `e_wt_fdepot` | -0.475 |  | as estimated |  |  |
| `lcl` | 20.4 | L/h | log (shown back-transformed) |  | 34.46 |
| `lcl_msc2571109a` | 40.2 | L/h | log (shown back-transformed) |  | 57.69 |
| `ld1` | 4.09 | h | log (shown back-transformed) |  | 72.78 |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes | 28.88 |
| `lfm` | 1 |  | log (shown back-transformed) | yes | 0 |
| `lka` | 0.278 | 1/h | log (shown back-transformed) |  | 72.92 |
| `lq` | 1.32 | L/h | log (shown back-transformed) |  |  |
| `lq_msc2571109a` | 106 | L/h | log (shown back-transformed) |  | 93.25 |
| `lvc` | 1020 | L | log (shown back-transformed) |  |  |
| `lvc_msc2571109a` | 131 | L | log (shown back-transformed) |  | 104.5 |
| `lvp` | 1180 | L | log (shown back-transformed) |  |  |
| `lvp_msc2571109a` | 152 | L | log (shown back-transformed) |  | 25.19 |


## Compared with the nlmixr2lib model

This pipeline also extracted this paper: record [`Tepotinib_Xiong2022_reference`](drugs/drug_tepotinib/Tepotinib_Xiong2022_reference.md). Its Modelica model is compared with this nlmixr2lib model's rxode2 solve.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 20.4 L/h | — | — | pipeline only |
| V1 | 1020 L | — | — | pipeline only |
| Q | 1.32 L/h | — | — | pipeline only |
| V2 | 1180 L | — | — | pipeline only |
| ka | 0.278 h−1 | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_msc2571109a, peripheral1_msc2571109a), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Xiong_2022_tepotinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btepotinib%5D%20Tepotinib_Xiong2022_nlmixr2lib&amp;body=Drug%3A%20tepotinib%0ARecord%3A%20Tepotinib_Xiong2022_nlmixr2lib%0APaper%3A%20Xiong_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tepotinib%2FTepotinib_Xiong2022_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
