<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01C&quot;,&quot;href&quot;:&quot;atc/L01C.md&quot;},{&quot;label&quot;:&quot;irinotecan&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/&quot;},{&quot;label&quot;:&quot;Adiwijaya_2017 \u00b7 nlmixr2lib_liposomal&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Irinotecan_Mercier2001_reference&quot;,&quot;label&quot;:&quot;Mercier_2001_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/Irinotecan_Mercier2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Minichmayr_2019_PAGE_ANC&quot;,&quot;label&quot;:&quot;Minichmayr_2019_PAGE \u00b7 ANC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/pd_Minichmayr_2019_PAGE_ANC.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhu_2023_PDTO_volume&quot;,&quot;label&quot;:&quot;Zhu_2023 \u00b7 PDTO volume&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/pd_Zhu_2023_PDTO_volume.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# irinotecan — `Irinotecan_Adiwijaya2017_nlmixr2lib_liposomal`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="irinotecan" model-id="Irinotecan_Adiwijaya2017_nlmixr2lib_liposomal" status="needs_review" stale="false" population="" measured-compound="irinotecan" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Adiwijaya BS, Kim J, Lang I, Csõszi T, Cubillo A, Chen JS et al. Population Pharmacokinetics of Liposomal Irinotecan in Patients With Cancer. Clinical pharmacology and therapeutics 102(6):997–1005 (2017).
  ·  DOI: [10.1002/cpt.720](https://doi.org/10.1002/cpt.720)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Adiwijaya_2017_irinotecan_liposomal`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Adiwijaya_2017_irinotecan_liposomal.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ALB = 4.2, ALT = 25, BSA = 1.7, CONMED_FLUOROURACIL = 0, CRCL = 81.6, LMET = 0, RACE_ASIAN = 0, STUDY_NAPOLI1 = 0, TBILI = None, UGT1A1_STAR28_HOM = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Advanced solid tumours: metastatic pancreatic cancer 73%, gastric and gastroesophageal-junction cancer 10%, solid tumour 11%, colorectal cancer 5% · condition Advanced solid tumours: metastatic pancreatic cancer 73%, gastric and gastroesophageal-junction cancer 10%, solid tumour 11%, colorectal cancer 5% · n = 353.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 30 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Adiwijaya_2017_irinotecan_liposomal` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | IIV (CV%) |
|---|---|---|---|---|
| `e_alb_cl` | -1.79 |  | as estimated |  |
| `e_alb_cl_sn38` | -0.207 |  | as estimated |  |
| `e_alt_cl` | 0.016 |  | as estimated |  |
| `e_alt_cl_sn38` | -1.09e-05 |  | as estimated |  |
| `e_bsa_kmet` | -1.121 | 1/m^2 | as estimated |  |
| `e_bsa_vc` | 0.416 | 1/m^2 | as estimated |  |
| `e_cl_kmet` | 2.095 |  | as estimated |  |
| `e_conmed_fluorouracil_cl` | 0.075 |  | as estimated |  |
| `e_conmed_fluorouracil_cl_sn38` | -0.000153 |  | as estimated |  |
| `e_crcl_cl` | 0.003 |  | as estimated |  |
| `e_crcl_cl_sn38` | -5.64e-05 |  | as estimated |  |
| `e_lmet_cl` | -0.075 |  | as estimated |  |
| `e_lmet_cl_sn38` | -0.002 |  | as estimated |  |
| `e_race_asian_cl` | 0.647 |  | as estimated |  |
| `e_race_asian_cl_sn38` | -0.161 |  | as estimated |  |
| `e_study_napoli1_cl` | -0.189 |  | as estimated |  |
| `e_study_napoli1_fsn38` | -0.615 |  | as estimated |  |
| `e_study_napoli1_kmet` | 3.79e-05 |  | as estimated |  |
| `e_study_napoli1_vc` | -0.172 |  | as estimated |  |
| `e_tbili_cl` | -0.067 |  | as estimated |  |
| `e_tbili_cl_sn38` | -0.852 |  | as estimated |  |
| `e_ugt1a1_star28_hom_cl_sn38` | -1.46e-05 |  | as estimated |  |
| `e_vc_kmet` | -0.867 |  | as estimated |  |
| `lcl` | 13.6 | L/week | log (shown back-transformed) | 115 |
| `lcl_sn38` | 14.2 | L/week | log (shown back-transformed) | 40.95 |
| `lfsn38` | 9e-05 |  | log (shown back-transformed) | 80.54 |
| `lkmet` | 0.00072 | 1/week | log (shown back-transformed) | 44.95 |
| `lq` | 0.471 | L/week | log (shown back-transformed) |  |
| `lvc` | 4.6 | L | log (shown back-transformed) | 26.53 |
| `lvp` | 48.7 | L | log (shown back-transformed) |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_sn38), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates TBILI), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Adiwijaya_2017_irinotecan_liposomal (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Birinotecan%5D%20Irinotecan_Adiwijaya2017_nlmixr2lib_liposomal&amp;body=Drug%3A%20irinotecan%0ARecord%3A%20Irinotecan_Adiwijaya2017_nlmixr2lib_liposomal%0APaper%3A%20Adiwijaya_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_irinotecan%2FIrinotecan_Adiwijaya2017_nlmixr2lib_liposomal%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
