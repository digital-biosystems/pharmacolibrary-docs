<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;osimertinib&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/&quot;},{&quot;label&quot;:&quot;vanderGaag_2025 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Osimertinib_Rodier2021_reference&quot;,&quot;label&quot;:&quot;Rodier_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Rodier2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Osimertinib_Rodier2022_reference&quot;,&quot;label&quot;:&quot;Rodier_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Rodier2022_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Osimertinib_Westra2025_reference&quot;,&quot;label&quot;:&quot;Westra_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Westra2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Osimertinib_Jones2023_reference&quot;,&quot;label&quot;:&quot;Jones_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/Osimertinib_Jones2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Jones_2023_pEGFR&quot;,&quot;label&quot;:&quot;Jones_2023 \u00b7 pEGFR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_osimertinib/pd_Jones_2023_pEGFR.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# osimertinib — `Osimertinib_vanderGaag2025_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="osimertinib" model-id="Osimertinib_vanderGaag2025_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="osimertinib" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem vanderGaag_2025)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`vanderGaag_2025_osimertinib_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/vanderGaag_2025_osimertinib_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** advanced-stage (stage 3-4) non-small cell lung cancer with an activating EGFR mutation (exon 19 deletion or exon 21 L858R) and progression on a first-generation EGFR-TKI; the tumor compartment assumes a 50/50 mix of wild-type and L858R/T790M-mutated EGFR alleles · condition advanced-stage (stage 3-4) non-small cell lung cancer with an activating EGFR mutation (exon 19 deletion or exon 21 L858R) and progression on a first-generation EGFR-TKI; the tumor compartment assumes a 50/50 mix of wild-type and L858R/T790M-mutated EGFR alleles · n = 4.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 66 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `vanderGaag_2025_osimertinib_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bp` | 0.77 |  | as estimated | yes |
| `fu` | 0.0535 |  | as estimated | yes |
| `kabc` | 38.5 |  | as estimated | yes |
| `lclint` | 217.8 | L/h | log (shown back-transformed) | yes |
| `lclr` | 0.2352 | L/h | log (shown back-transformed) | yes |
| `legfr_adipose` | 1.82 | nM | log (shown back-transformed) | yes |
| `legfr_gut` | 40.6 | nM | log (shown back-transformed) | yes |
| `legfr_heart` | 48.4 | nM | log (shown back-transformed) | yes |
| `legfr_kidney` | 205 | nM | log (shown back-transformed) | yes |
| `legfr_liver` | 235 | nM | log (shown back-transformed) | yes |
| `legfr_lung` | 1616 | nM | log (shown back-transformed) | yes |
| `legfr_muscle` | 67.7 | nM | log (shown back-transformed) | yes |
| `legfr_pancreas` | 281 | nM | log (shown back-transformed) | yes |
| `legfr_skin` | 120 | nM | log (shown back-transformed) | yes |
| `legfr_tumor` | 382 | nM | log (shown back-transformed) | yes |
| `lfdepot` | 0.7 |  | log (shown back-transformed) | yes |
| `lka` | 0.24 | 1/h | log (shown back-transformed) | yes |
| `lkoff` | 9720 | 1/h | log (shown back-transformed) | yes |
| `lkoff_tumor` | 5166 | 1/h | log (shown back-transformed) | yes |
| `lkon` | 10.44 |  | log (shown back-transformed) | yes |
| `lkon_tumor` | 10.8 |  | log (shown back-transformed) | yes |
| `logd` | 3.2 |  | as estimated | yes |
| `logpv` | 2.22 |  | as estimated | yes |
| `lq_adipose` | 19.8 | L/h | log (shown back-transformed) | yes |
| `lq_brain` | 46.8 | L/h | log (shown back-transformed) | yes |
| `lq_gut` | 58.8 | L/h | log (shown back-transformed) | yes |
| `lq_heart` | 15.6 | L/h | log (shown back-transformed) | yes |
| `lq_hepatic_artery` | 25.2 | L/h | log (shown back-transformed) | yes |
| `lq_kidney` | 74.4 | L/h | log (shown back-transformed) | yes |
| `lq_liver` | 95.4 | L/h | log (shown back-transformed) | yes |
| `lq_lung` | 378.6 | L/h | log (shown back-transformed) | yes |
| `lq_muscle` | 66.6 | L/h | log (shown back-transformed) | yes |
| `lq_other` | 14.4 | L/h | log (shown back-transformed) | yes |
| `lq_pancreas` | 19.2 | L/h | log (shown back-transformed) | yes |
| `lq_skin` | 19.8 | L/h | log (shown back-transformed) | yes |
| `lq_spleen` | 12 | L/h | log (shown back-transformed) | yes |
| `lq_tumor` | 12 | L/h | log (shown back-transformed) | yes |
| `lv_adipose` | 10.4 | L | log (shown back-transformed) | yes |
| `lv_arterial` | 1.867 | L | log (shown back-transformed) | yes |
| `lv_brain` | 1.49 | L | log (shown back-transformed) | yes |
| `lv_gut` | 1.5 | L | log (shown back-transformed) | yes |
| `lv_heart` | 0.31 | L | log (shown back-transformed) | yes |
| `lv_kidney` | 0.31 | L | log (shown back-transformed) | yes |
| `lv_liver` | 2.52 | L | log (shown back-transformed) | yes |
| `lv_lung` | 0.87 | L | log (shown back-transformed) | yes |
| `lv_muscle` | 33.9 | L | log (shown back-transformed) | yes |
| `lv_other` | 15.4 | L | log (shown back-transformed) | yes |
| `lv_pancreas` | 0.21 | L | log (shown back-transformed) | yes |
| `lv_skin` | 5.63 | L | log (shown back-transformed) | yes |
| `lv_spleen` | 0.2 | L | log (shown back-transformed) | yes |
| `lv_tumor` | 0.05 | L | log (shown back-transformed) | yes |
| `lv_venous` | 3.733 | L | log (shown back-transformed) | yes |
| `lviw_adipose` | 0.18 | L | log (shown back-transformed) | yes |
| `lviw_gut` | 0.71 | L | log (shown back-transformed) | yes |
| `lviw_heart` | 0.14 | L | log (shown back-transformed) | yes |
| `lviw_kidney` | 0.14 | L | log (shown back-transformed) | yes |
| `lviw_liver` | 1.41 | L | log (shown back-transformed) | yes |
| `lviw_lung` | 0.38 | L | log (shown back-transformed) | yes |
| `lviw_muscle` | 21.4 | L | log (shown back-transformed) | yes |
| `lviw_pancreas` | 0.14 | L | log (shown back-transformed) | yes |
| `lviw_skin` | 1.64 | L | log (shown back-transformed) | yes |
| `lviw_tumor` | 0.02 | L | log (shown back-transformed) | yes |
| `ph_ew_tumor` | 6.7 |  | as estimated | yes |
| `ph_iw` | 7 |  | as estimated | yes |
| `ph_plasma` | 7.4 |  | as estimated | yes |
| `pka` | 9 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states gut_lumen, venous, arterial, brain, spleen, other, adipose, adipose_complex …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model vanderGaag_2025_osimertinib_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bosimertinib%5D%20Osimertinib_vanderGaag2025_nlmixr2lib_pbpk&amp;body=Drug%3A%20osimertinib%0ARecord%3A%20Osimertinib_vanderGaag2025_nlmixr2lib_pbpk%0APaper%3A%20vanderGaag_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_osimertinib%2FOsimertinib_vanderGaag2025_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
