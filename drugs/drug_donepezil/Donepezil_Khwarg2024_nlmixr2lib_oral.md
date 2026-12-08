<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;donepezil&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/&quot;},{&quot;label&quot;:&quot;Khwarg_2024 \u00b7 nlmixr2lib_oral&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Donepezil_Khwarg2024_nlmixr2lib_oral&quot;,&quot;label&quot;:&quot;Khwarg_2024_nlmixr2lib_oral&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Donepezil_Jeon2017_reference&quot;,&quot;label&quot;:&quot;Jeon_2017_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Jeon2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Lee2022_ir&quot;,&quot;label&quot;:&quot;Lee_2022_ir&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Lee2022_ir.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Lee2022_sr_1&quot;,&quot;label&quot;:&quot;Lee_2022_sr_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Lee2022_sr_1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Park2025_reference&quot;,&quot;label&quot;:&quot;Park_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Park2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Tsyplakova2021_reference&quot;,&quot;label&quot;:&quot;Tsyplakova_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Tsyplakova2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# donepezil — `Donepezil_Khwarg2024_nlmixr2lib_oral`

> ## <span class="pk-badge pk-badge--green">Reproduces paper</span>

<div class="pk-model-meta" hidden drug="donepezil" model-id="Donepezil_Khwarg2024_nlmixr2lib_oral" status="curated_candidate" stale="false" population="healthy adults" measured-compound="donepezil" parameterization="mechanistic" topology="2C"></div>

## Citation
Khwarg J, Lee H, Yu KS, Seol E, Chung JY. Population Pharmacokinetic Modeling and Simulation for Dose Optimization of GB-5001, a Long-Acting Intramuscular Injection of Donepezil, in Healthy Participants. Neurology and therapy 13(5):1453–1466 (2024).
  ·  DOI: [10.1007/s40120-024-00643-4](https://doi.org/10.1007/s40120-024-00643-4)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Khwarg_2024_donepezil_oral`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Khwarg_2024_donepezil_oral.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** healthy · condition healthy · n = 12.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral.svg" alt="Donepezil_Khwarg2024_nlmixr2lib_oral diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_donepezil v1_donepezil q_donepezil v2_donepezil kabs_donepezil tlag_donepezil fab_donepezil"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 14.3 | L/h |
| vc | V1 | 39.5 | L |
| q | Q | 84.9 | L/h |
| vp | V2 | 1080 | L |
| ka | kabs | 0.203 | 1/h |
| tlag | tlag | 0.931 | h |
| fdepot | Fab | 1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green">Reproduces paper</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces paper: every check that could be run on this record passed.**

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 14.3 | L/h | 3.972e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 39.5 | L | 0.0395 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 84.9 | L/h | 2.358e-05 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 1080 | L | 1.08 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 0.203 | 1/h | 5.639e-05 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 0.931 | h | 3352 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |
| fdepot | `Q40` · Fab | 1 |  | 1 |  |  | nlmixr2lib_name (1) | nlmixr2lib:model:fdepot |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Khwarg_2024_donepezil_oral (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell Tab2:row2:col2 = 'F1'
- unparsed cell Tab2:row3:col2 = '0.203 h−1'
- unparsed cell Tab2:row3:col3 = '11.40%'
- unparsed cell Tab2:row4:col3 = '6.50%'
- unparsed cell Tab2:row5:col1 = 'V2'
- unparsed cell Tab2:row5:col2 = '39.5 L'
- unparsed cell Tab2:row5:col3 = '36.50%'
- unparsed cell Tab2:row6:col3 = '9.60%'
- unparsed cell Tab2:row7:col1 = 'V3'
- unparsed cell Tab2:row7:col2 = '1080 L'
- unparsed cell Tab2:row7:col3 = '5.90%'
- unparsed cell Tab2:row8:col1 = 'ALAG1'
- unparsed cell Tab2:row8:col3 = '1.70%'
- unparsed cell Tab2:row9:col2 = '0.0475 (22.1%)b'
- unparsed cell Tab2:row9:col3 = '39.20%'
- unparsed cell Tab2:row9:col4 = '48.30%'
- unparsed cell Tab2:row10:col2 = '1.59 (197.6%)b'
- unparsed cell Tab2:row10:col3 = '31.10%'
- unparsed cell Tab2:row10:col4 = '45.60%'
- unparsed cell Tab2:row12:col2 = '0.0153 (12.4%)b'
- unparsed cell Tab2:row12:col3 = '44.10%'
- unparsed cell Tab2:row12:col4 = '61%'
- unparsed cell Tab2:row13:col2 = '0.0162 (12.8%)b'
- unparsed cell Tab2:row13:col3 = '28.60%'
- unparsed cell Tab2:row13:col4 = '50.70%'
- unparsed cell Tab2:row14:col3 = '11.50%'
- unparsed cell Tab2:row15:col3 = '13%'
- unparsed cell Tab2:row16:col2 = 'F4'
- unparsed cell Tab2:row16:col4 = '1.90%'
- unparsed cell Tab2:row17:col1 = 'F5'
- unparsed cell Tab2:row17:col3 = '11.20%'
- unparsed cell Tab2:row18:col1 = 'KA4'
- unparsed cell Tab2:row18:col2 = '0.00402 h−1'
- unparsed cell Tab2:row18:col3 = '6.70%'
- unparsed cell Tab2:row19:col1 = 'KA5'
- unparsed cell Tab2:row19:col2 = '0.0134 h−1'
- unparsed cell Tab2:row19:col3 = '17.20%'
- unparsed cell Tab2:row19:col6 = '(0.011—0.034)'
- unparsed cell Tab2:row20:col3 = '6.10%'
- unparsed cell Tab2:row21:col1 = 'V2'
- unparsed cell Tab2:row21:col2 = '503 L'
- unparsed cell Tab2:row21:col3 = '29%'
- unparsed cell Tab2:row22:col3 = '18.10%'
- unparsed cell Tab2:row23:col1 = 'V3'
- unparsed cell Tab2:row23:col2 = '1160 L'
- unparsed cell Tab2:row23:col3 = '8.30%'
- unparsed cell Tab2:row24:col1 = 'D2'
- unparsed cell Tab2:row24:col3 = '0.20%'
- unparsed cell Tab2:row25:col1 = 'ALAG4'
- unparsed cell Tab2:row25:col3 = '0.50%'
- unparsed cell Tab2:row26:col1 = 'ALAG5'
- unparsed cell Tab2:row26:col3 = '0.20%'
- unparsed cell Tab2:row27:col2 = '0.0936 (31.3%)b'
- unparsed cell Tab2:row27:col3 = '24%'
- unparsed cell Tab2:row27:col4 = '18.10%'
- unparsed cell Tab2:row28:col2 = '1.13 (144.8%)b'
- unparsed cell Tab2:row28:col3 = '39.70%'
- unparsed cell Tab2:row28:col4 = '20.70%'
- unparsed cell Tab2:row29:col3 = '55.20%'
- unparsed cell Tab2:row29:col6 = '(− 0.02–0.239)'
- unparsed cell Tab2:row30:col3 = '5%'
- unparsed cell Tab2:row31:col3 = '14.40%'
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q83 | pass | [time] |  | ['nlmixr2lib:model:tlag'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14.3 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 14.3 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 39.5 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.08e+03 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=donepezil) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped | 1.012 | 1.273e-05 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped |  | 1.273e-05 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 1.273e-05 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_auc | reference | pass | 0.1566 | 0.1565 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 7.5 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.01273 | 0.01273 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 7.5 mg and pulse), over the Modelica run |
| T1_t_half_beta | reference | skipped |  | 35.15 |  | the transcribed record carries no number for this value |
| T1_t_half_beta | reference | skipped |  | 35.15 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | skipped |  | 2.255 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_modelica.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_modelica.zip</a> <span class="pk-size">(3.7 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_fmi.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_matlab.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_matlab_simbio.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_sbml.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_cellml.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_nlmixr2.zip" download>Donepezil_Khwarg2024_nlmixr2lib_oral_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3795 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 3352 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7.5e-06 | kg |
| input | model | `Cl` | 3.972e-06 | m3/s |
| input | model | `VdPerKg` | 0.0005643 | m3/kg |
| input | model | `VdpPerKg` | 0.01543 | m3/kg |
| input | model | `k12` | 2.358e-05 | m3/s |
| input | model | `k21` | 2.358e-05 | m3/s |
| input | model | `ka` | 5.639e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Khwarg J, Lee H, Yu KS, Seol E, Chung JY. Population Pharmacokinetic Modeling and Simulation for Dose Optimization of GB-5001, a Long-Acting Intramuscular Injection of Donepezil, in Healthy Participants. Neurology and therapy 13(5):1453–1466 (2024). [doi:10.1007/s40120-024-00643-4](https://doi.org/10.1007/s40120-024-00643-4)

**This record:** Pharmacolibrary, model `Donepezil_Khwarg2024_nlmixr2lib_oral`. <https://pharmacolibrary.github.io/#/drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral>

```bibtex
@misc{pharmacolibrary_DonepezilKhwarg2024nlmixr2liboral,
  title  = {{Pharmacolibrary model Donepezil_Khwarg2024_nlmixr2lib_oral}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral},
  note   = {Parameters from doi:10.1007/s40120-024-00643-4},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 7.5 mg, single dose, first-order absorption (ka 0.203 /h, lag 55.9 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 7.5 mg oral (N06DA02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral/Donepezil_Khwarg2024_nlmixr2lib_oral_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Donepezil_Khwarg2024_nlmixr2lib_oral_params.json` · controls `Donepezil_Khwarg2024_nlmixr2lib_oral_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdonepezil%5D%20Donepezil_Khwarg2024_nlmixr2lib_oral&amp;body=Drug%3A%20donepezil%0ARecord%3A%20Donepezil_Khwarg2024_nlmixr2lib_oral%0APaper%3A%20Khwarg_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_donepezil%2FDonepezil_Khwarg2024_nlmixr2lib_oral%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 01:30 UTC</sub>
