<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B06A&quot;,&quot;href&quot;:&quot;atc/B06A.md&quot;},{&quot;label&quot;:&quot;lanadelumab&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/&quot;},{&quot;label&quot;:&quot;Wang_2020 \u00b7 nlmixr2lib_conmed_antiinflammatory&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lanadelumab_Wang2020_final&quot;,&quot;label&quot;:&quot;Wang_2020_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/Lanadelumab_Wang2020_final.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Lanadelumab_Chang2018_reference&quot;,&quot;label&quot;:&quot;Chang_2018_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/Lanadelumab_Chang2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Chang_2018_ACoP_cHMWK&quot;,&quot;label&quot;:&quot;Chang_2018_ACoP \u00b7 cHMWK&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Chang_2018_ACoP_cHMWK.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2020_cHMWK&quot;,&quot;label&quot;:&quot;Wang_2020 \u00b7 cHMWK&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Wang_2020_cHMWK.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2020_HAE_attack_rate&quot;,&quot;label&quot;:&quot;Wang_2020 \u00b7 HAE attack rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Wang_2020_HAE_attack_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# lanadelumab — `Lanadelumab_Wang2020_nlmixr2lib_conmed_antiinflammatory`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: no central compartment (+1 more).

<div class="pk-model-meta" hidden drug="lanadelumab" model-id="Lanadelumab_Wang2020_nlmixr2lib_conmed_antiinflammatory" status="needs_review" stale="false" population="healthy subjects and patients with hereditary angioedema" measured-compound="lanadelumab" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Wang Y, Marier JF, Kassir N, Chang C, Martin P. Pharmacokinetics, Pharmacodynamics, and Exposure-Response of Lanadelumab for Hereditary Angioedema. Clinical and translational science 13(6):1208–1216 (2020).
  ·  DOI: [10.1111/cts.12806](https://doi.org/10.1111/cts.12806)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Wang_2020_lanadelumab_conmed_antiinflammatory`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Wang_2020_lanadelumab_conmed_antiinflammatory.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AUC_LANADELUMAB_SS = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Type I or II hereditary angioedema · condition Type I or II hereditary angioedema · n = 212.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: no central compartment (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Wang_2020_lanadelumab_conmed_antiinflammatory (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- transposed table cts12806-tbl-0001: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- unparsed cell cts12806-tbl-0001:row0:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row0:col5 = '0.0278 (0.0173–0.0458)'
- unparsed cell cts12806-tbl-0001:row0:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row0:col9 = '0.0292 (0.0168–0.0583)'
- unparsed cell cts12806-tbl-0001:row0:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row0:col13 = '0.0295 (0.0188–0.0822)'
- unparsed cell cts12806-tbl-0001:row1:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row1:col5 = '14.8 (9.03–19.3)'
- unparsed cell cts12806-tbl-0001:row1:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row1:col9 = '14.9 (8.39–27.7)'
- unparsed cell cts12806-tbl-0001:row1:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row1:col13 = '15.2 (10.2–31.3)'
- unparsed cell cts12806-tbl-0001:row2:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row2:col5 = '218 (132–346)'
- unparsed cell cts12806-tbl-0001:row2:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row2:col9 = '425 (217–740)'
- unparsed cell cts12806-tbl-0001:row2:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row2:col13 = '422 (140–625)'
- unparsed cell cts12806-tbl-0001:row3:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row3:col5 = '7.77 (4.73–12.3)'
- unparsed cell cts12806-tbl-0001:row3:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row3:col9 = '15.2 (7.74–26.4)'
- unparsed cell cts12806-tbl-0001:row3:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row3:col13 = '30.1 (10.0–44.6)'
- unparsed cell cts12806-tbl-0001:row4:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row4:col5 = '11.4 (7.22–17.6)'
- unparsed cell cts12806-tbl-0001:row4:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row4:col9 = '22.3 (11.1–40.4)'
- unparsed cell cts12806-tbl-0001:row4:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row4:col13 = '35.5 (12.1–53.7)'
- unparsed cell cts12806-tbl-0001:row5:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row5:col5 = '4.47 (2.42–7.75)'
- unparsed cell cts12806-tbl-0001:row5:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row5:col9 = '8.66 (2.97–14.7)'
- unparsed cell cts12806-tbl-0001:row5:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row5:col13 = '24.0 (8.56–42.4)'
- unparsed cell cts12806-tbl-0001:row6:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row6:col5 = '120 (96.0–217)'
- unparsed cell cts12806-tbl-0001:row6:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row6:col9 = '121 (73.0–191)'
- unparsed cell cts12806-tbl-0001:row6:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row6:col13 = '97.4 (74.3–121)'
- unparsed cell cts12806-tbl-0001:row7:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row7:col5 = '351 (291–443)'
- unparsed cell cts12806-tbl-0001:row7:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row7:col9 = '340 (234–416)'
- unparsed cell cts12806-tbl-0001:row7:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row7:col13 = '352 (258–507)'
- companion parameter table S7 transcribed (5 record(s), model stage 'base')
- unparsed cell Wang_2020_table_S13:row1:col3 = '45.1%'
- unparsed cell Wang_2020_table_S13:row2:col3 = '9.5%'
- unparsed cell Wang_2020_table_S13:row5:col3 = '23.6%'
- companion parameter table S13 transcribed (35 record(s), model stage 'final')
- transposed table Wang_2020_table_S14: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- companion parameter table S14 transcribed (121 record(s))
- LLM selected parameter table(s) 1, S7, S13, S14

## Validation

**Scholar closed-form checks:**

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blanadelumab%5D%20Lanadelumab_Wang2020_nlmixr2lib_conmed_antiinflammatory&amp;body=Drug%3A%20lanadelumab%0ARecord%3A%20Lanadelumab_Wang2020_nlmixr2lib_conmed_antiinflammatory%0APaper%3A%20Wang_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lanadelumab%2FLanadelumab_Wang2020_nlmixr2lib_conmed_antiinflammatory%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 01:16 UTC</sub>
