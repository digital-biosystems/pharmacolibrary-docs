<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;olaratumab&quot;,&quot;href&quot;:&quot;drugs/drug_olaratumab/&quot;},{&quot;label&quot;:&quot;Mo_2018 \u00b7 final&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Olaratumab_Mo2018_base&quot;,&quot;label&quot;:&quot;Mo_2018_base&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_olaratumab/Olaratumab_Mo2018_base.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Olaratumab_Mo2018_final&quot;,&quot;label&quot;:&quot;Mo_2018_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_olaratumab/Olaratumab_Mo2018_final.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Olaratumab_Mo2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Mo_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_olaratumab/Olaratumab_Mo2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# olaratumab — `Olaratumab_Mo2018_final`

> ## <span class="pk-badge pk-badge--green">Reproduces paper</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="olaratumab" model-id="Olaratumab_Mo2018_final" status="curated_candidate" stale="false" population="patients with advanced and/or metastatic cancer" measured-compound="olaratumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Mo G, Baldwin JR, Luffer-Atlas D, Ilaria RL, Conti I, Heathman M et al. Population Pharmacokinetic Modeling of Olaratumab, an Anti-PDGFRα Human Monoclonal Antibody, in Patients with Advanced and/or Metastatic Cancer. Clinical pharmacokinetics 57(3):355–365 (2018).
  ·  DOI: [10.1007/s40262-017-0562-0](https://doi.org/10.1007/s40262-017-0562-0)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with advanced and/or metastatic cancer · condition advanced and/or metastatic cancer · age group adult.

**Dosing:** 1050, 1400 mg, iv, multiple, every 168 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final.svg" alt="Olaratumab_Mo2018_final diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_olaratumab v1_olaratumab v2_olaratumab q_olaratumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Clearance, CL (L/h) | CL | 0.0233 | L/h |
| Central volume of distribution, V 1 (L) | V1 | 4.16 | L |
| Peripheral volume of distribution, V 2 (L) | V2 | 3.58 | L |
| Intercompartmental clearance, Q (L/h) | Q | 0.0315 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Mo_2018_olaratumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Mo_2018_olaratumab.R) (commit `2a61de6bd8`), imported as [`Olaratumab_Mo2018_nlmixr2lib`](drugs/drug_olaratumab/Olaratumab_Mo2018_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 4 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 252.1 | 252.1 | 1 |
| AUC (mg·h/L) | 3.835e+04 | 3.835e+04 | 0.9999 |

<sub>Dose 1050 mg, over 672 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.0233 L/h | 0.0233 L/h | 1 | ✓ |
| V1 | 4.16 L | 4.16 L | 1 | ✓ |
| Q | 0.0315 L/h | 0.0315 L/h | 1 | ✓ |
| V2 | 3.58 L | 3.58 L | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green">Reproduces paper</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces paper: every check that could be run on this record passed.**

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Clearance, CL (L/h) | `Q22` · CL | 0.0233 | L/h | 6.472e-09 | m3/s | l/h | exact (1) | Tab3:row3:col3 |
| Central volume of distribution, V 1 (L) | `Q63` · V1 | 4.16 | L | 0.00416 | m3 | l | boundary_compartment (0.9) | Tab3:row4:col3 |
| Peripheral volume of distribution, V 2 (L) | `Q64` · V2 | 3.58 | L | 0.00358 | m3 | l | boundary_compartment (0.9) | Tab3:row5:col3 |
| Intercompartmental clearance, Q (L/h) | `Q30` · Q | 0.0315 | L/h | 8.75e-09 | m3/s | l/h | llm_confirmed (0.6) | Tab3:row6:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'Additive (µg/mL)' routed out of structural estimates ('Residual error model')
- dropped unlinked row (NIL): 'WTECL a' — extend the ontology if this is a real PK parameter (source ['Tab3:row11:col3'])
- dropped unlinked row (NIL): '\\documentclass[12pt]{minimal} \\usepackage{amsmath} \\usepackage{wasysym} \\usepackage{amsfonts} \\usepackage{amssymb} \\usepackage{amsbsy} \\usepackage{mathrsfs} \\usepackage{upgreek} \\setlength{\\oddsidemargin}{-69pt} \\begin{document}$$ {\\text{WTE}}_{{V_{ 1} }} $$\\end{document}WTEV1 b' — extend the ontology if this is a real PK parameter (source ['Tab3:row12:col3'])
- dropped unlinked row (NIL): 'TUMRCL a' — extend the ontology if this is a real PK parameter (source ['Tab3:row13:col3'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=olaratumab
- model-stage split: 'final pk model' is the final model of Mo_2018 (paper reports 2 stages: base pk model, final pk model); same population, different model-building step
- molar mass: none found for 'olaratumab' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell Tab3:row3:col2 = '38.2% (15.7)'
- unparsed cell Tab3:row3:col4 = '33.3% (12.9)'
- unparsed cell Tab3:row3:col5 = '0.0233 (0.0215–0.0253)'
- unparsed cell Tab3:row3:col6 = '32.8% (27.7–38.0)'
- unparsed cell Tab3:row4:col2 = '22.2% (18.8)'
- unparsed cell Tab3:row4:col4 = '15.6% (30.1)'
- unparsed cell Tab3:row4:col5 = '4.15 (3.99–4.31)'
- unparsed cell Tab3:row4:col6 = '15.4% (11.4–19.1)'
- unparsed cell Tab3:row5:col5 = '3.66 (2.69–4.90)'
- unparsed cell Tab3:row6:col5 = '0.0335 (0.0196–0.0524)'
- unparsed cell Tab3:row8:col5 = '11.4 (3.56–31.5)'
- unparsed cell Tab3:row11:col5 = '0.433 (0.216–0.654)'
- unparsed cell Tab3:row12:col5 = '0.611 (0.476–0.760)'
- unparsed cell Tab3:row13:col5 = '0.00159 (0.000817–0.00252)'
- LLM selected parameter table(s) 3
- LLM region Mo_2018:other_prose: no JSON records returned

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (8/8 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab3:row3:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab3:row6:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab3:row4:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab3:row5:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0233 | ['Tab3:row3:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0233 L/h | ['Tab3:row3:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.16 L | ['Tab3:row4:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 3.58 L | ['Tab3:row5:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 4 of 4 shared parameters agree with the nlmixr2lib model |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=olaratumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | pass |  | verdict confirmed; agreement 1.0 (8 of 8 compared fields agree); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 1 | a second reader did not contradict the extraction |
| T1_nlmixr2lib_agreement_auc | reference | pass | 3.835e+04 | 3.835e+04 | 0.9999 | this record's Modelica model vs the nlmixr2lib model of the same paper (Mo_2018_olaratumab) solved in rxode2, same dose 1050 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 252.1 | 252.1 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Mo_2018_olaratumab) solved in rxode2, same dose 1050 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_modelica.zip" download>Olaratumab_Mo2018_final_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_fmi.zip" download>Olaratumab_Mo2018_final_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_matlab.zip" download>Olaratumab_Mo2018_final_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_matlab_simbio.zip" download>Olaratumab_Mo2018_final_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_sbml.zip" download>Olaratumab_Mo2018_final_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_cellml.zip" download>Olaratumab_Mo2018_final_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_nlmixr2.zip" download>Olaratumab_Mo2018_final_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00105 | kg |
| input | model | `Cl` | 6.472e-09 | m3/s |
| input | model | `VdPerKg` | 5.943e-05 | m3/kg |
| input | model | `VdpPerKg` | 5.114e-05 | m3/kg |
| input | model | `k12` | 8.75e-09 | m3/s |
| input | model | `k21` | 8.75e-09 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Mo G, Baldwin JR, Luffer-Atlas D, Ilaria RL, Conti I, Heathman M et al. Population Pharmacokinetic Modeling of Olaratumab, an Anti-PDGFRα Human Monoclonal Antibody, in Patients with Advanced and/or Metastatic Cancer. Clinical pharmacokinetics 57(3):355–365 (2018). [doi:10.1007/s40262-017-0562-0](https://doi.org/10.1007/s40262-017-0562-0)

**This record:** Pharmacolibrary, model `Olaratumab_Mo2018_final`. <https://pharmacolibrary.github.io/#/drugs/drug_olaratumab/Olaratumab_Mo2018_final>

```bibtex
@misc{pharmacolibrary_OlaratumabMo2018final,
  title  = {{Pharmacolibrary model Olaratumab_Mo2018_final}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_olaratumab/Olaratumab_Mo2018_final},
  note   = {Parameters from doi:10.1007/s40262-017-0562-0},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 1050 mg infusion over 10 min, single dose. Doses in the paper: 1050, 1400 mg.

<dbs-fmusim paramsurl="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_olaratumab/Olaratumab_Mo2018_final/Olaratumab_Mo2018_final_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Olaratumab_Mo2018_final_params.json` · controls `Olaratumab_Mo2018_final_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bolaratumab%5D%20Olaratumab_Mo2018_final&amp;body=Drug%3A%20olaratumab%0ARecord%3A%20Olaratumab_Mo2018_final%0APaper%3A%20Mo_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_olaratumab%2FOlaratumab_Mo2018_final%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 18:57 UTC</sub>
