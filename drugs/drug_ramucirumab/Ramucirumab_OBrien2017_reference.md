<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;ramucirumab&quot;,&quot;href&quot;:&quot;drugs/drug_ramucirumab/&quot;},{&quot;label&quot;:&quot;OBrien_2017 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ramucirumab_OBrien2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;OBrien_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ramucirumab/Ramucirumab_OBrien2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ramucirumab_OBrien2017_reference&quot;,&quot;label&quot;:&quot;OBrien_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Ramucirumab_Westwood2015_reference&quot;,&quot;label&quot;:&quot;Westwood_2015_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ramucirumab/Ramucirumab_Westwood2015_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ramucirumab_OBrien2015_reference&quot;,&quot;label&quot;:&quot;OBrien_2015_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ramucirumab/Ramucirumab_OBrien2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ramucirumab — `Ramucirumab_OBrien2017_reference`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="ramucirumab" model-id="Ramucirumab_OBrien2017_reference" status="accepted_with_caveats" stale="false" population="cancer patients" measured-compound="ramucirumab" parameterization="mechanistic" topology="2C"></div>

## Citation
O'Brien L, Westwood P, Gao L, Heathman M. Population pharmacokinetic meta-analysis of ramucirumab in cancer patients. British journal of clinical pharmacology 83(12):2741–2751 (2017).
  ·  DOI: [10.1111/bcp.13403](https://doi.org/10.1111/bcp.13403)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** cancer patients · condition cancer · age group adult.

**Dosing:** 560, 700 mg, iv, multiple, every 336 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference.svg" alt="Ramucirumab_OBrien2017_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_ramucirumab v1_ramucirumab q_ramucirumab v2_ramucirumab theta_q23_body_weight_ramucirumab theta_v1_body_weight_ramucirumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Clearance (CL), l h −1 | CL | 0.0148 | l h −1 |
| Central volume of distribution (V 1 ), l | V1 | 3.26 | l |
| Intercompartmental clearance (Q), l h −1 | Q | 0.0102 | l h −1 |
| Peripheral volume of distribution (V 2 ), l | V2 | 2.04 | l |
| theta_q23_body_weight | theta_q23_body_weight | 0.499 |  |
| theta_v1_body_weight | theta_v1_body_weight | 0.556 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.
- see the reviewer checks below

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`OBrien_2017_ramucirumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/OBrien_2017_ramucirumab.R) (commit `2a61de6bd8`), imported as [`Ramucirumab_OBrien2017_nlmixr2lib`](drugs/drug_ramucirumab/Ramucirumab_OBrien2017_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 4 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 171.7 | 171.7 | 1 |
| AUC (mg·h/L) | 3.343e+04 | 3.343e+04 | 0.9999 |

<sub>Dose 560 mg, over 840 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.0148 l h −1 | 0.0148 L/h | 1 | ✓ |
| V1 | 3.26 l | 3.26 L | 1 | ✓ |
| Q | 0.0102 l h −1 | 0.0102 L/h | 1 | ✓ |
| V2 | 2.04 l | 2.04 L | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.818). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated; x1_cross_check (advisory).**

The base model was simulated, not the covariate effects the record defines. Extracted — ramucirumab: CL 0.0148 l h −1, V1 3.26 l, Q 0.0102 l h −1, V2 2.04 l.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has ramucirumab, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Clearance (CL), l h −1 | `Q22` · CL | 0.0148 | l h −1 | 4.111e-09 | m3/s | l/h | space_fold (0.95) | bcp13403-tbl-0004:row2:col1, bcp13403-tbl-0004:row2:col2, bcp13403-tbl-0004:row2:col3 |
| Central volume of distribution (V 1 ), l | `Q63` · V1 | 3.26 | l | 0.00326 | m3 | l | boundary_compartment (0.9) | bcp13403-tbl-0004:row4:col1, bcp13403-tbl-0004:row4:col2, bcp13403-tbl-0004:row4:col3 |
| Intercompartmental clearance (Q), l h −1 | `Q30` · Q | 0.0102 | l h −1 | 2.833e-09 | m3/s | l/h | llm_confirmed (0.6) | bcp13403-tbl-0004:row6:col1, bcp13403-tbl-0004:row6:col2, bcp13403-tbl-0004:row6:col3 |
| Peripheral volume of distribution (V 2 ), l | `Q64` · V2 | 2.04 | l | 0.00204 | m3 | l | boundary_compartment (0.9) | bcp13403-tbl-0004:row7:col1, bcp13403-tbl-0004:row7:col2, bcp13403-tbl-0004:row7:col3 |
| theta_q23_body_weight | `Q900` · theta_q23_body_weight | 0.499 |  |  |  |  |  | bcp13403-tbl-0004:row3:col1, bcp13403-tbl-0004:row3:col2, bcp13403-tbl-0004:row3:col3 |
| theta_v1_body_weight | `Q900` · theta_v1_body_weight | 0.556 |  |  |  |  |  | bcp13403-tbl-0004:row5:col1, bcp13403-tbl-0004:row5:col2, bcp13403-tbl-0004:row5:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'Additive (μg ml −1 )' routed out of structural estimates ('Residual error')
- column 'bootstrap results' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- NIL: refused to back-fill base 'CL' from footnote/prose loose number None (source ['bcp13403-tbl-0004:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V1' from footnote/prose loose number None (source ['bcp13403-tbl-0004:footnote']); the table cell was unparseable — needs review
- covariate effect for Q23 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=ramucirumab
- molar mass: none found for 'ramucirumab' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.818 (9/11 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | ramucirumab | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | ramucirumab | unknown | mismatch |

</details>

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['bcp13403-tbl-0004:row2:col1', 'bcp13403-tbl-0004:row2:col2', 'bcp13403-tbl-0004:row2:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['bcp13403-tbl-0004:row6:col1', 'bcp13403-tbl-0004:row6:col2', 'bcp13403-tbl-0004:row6:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['bcp13403-tbl-0004:row4:col1', 'bcp13403-tbl-0004:row4:col2', 'bcp13403-tbl-0004:row4:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['bcp13403-tbl-0004:row7:col1', 'bcp13403-tbl-0004:row7:col2', 'bcp13403-tbl-0004:row7:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0148 | ['bcp13403-tbl-0004:row2:col1', 'bcp13403-tbl-0004:row2:col2', 'bcp13403-tbl-0004:row2:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0148 L/h | ['bcp13403-tbl-0004:row2:col1', 'bcp13403-tbl-0004:row2:col2', 'bcp13403-tbl-0004:row2:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.26 L | ['bcp13403-tbl-0004:row4:col1', 'bcp13403-tbl-0004:row4:col2', 'bcp13403-tbl-0004:row4:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.04 L | ['bcp13403-tbl-0004:row7:col1', 'bcp13403-tbl-0004:row7:col2', 'bcp13403-tbl-0004:row7:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 4 of 4 shared parameters agree with the nlmixr2lib model |
| T3_output_variable |  | pass | C_central (measured=ramucirumab) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.818 (9 of 11 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.818 | cross-check contradicted by a second reader: verdict disputed; agreement 0.818 (9 of 11 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 3.343e+04 | 3.343e+04 | 0.9999 | this record's Modelica model vs the nlmixr2lib model of the same paper (OBrien_2017_ramucirumab) solved in rxode2, same dose 560 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 171.7 | 171.7 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (OBrien_2017_ramucirumab) solved in rxode2, same dose 560 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_modelica.zip" download>Ramucirumab_OBrien2017_reference_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_fmi.zip" download>Ramucirumab_OBrien2017_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_matlab.zip" download>Ramucirumab_OBrien2017_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_matlab_simbio.zip" download>Ramucirumab_OBrien2017_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_sbml.zip" download>Ramucirumab_OBrien2017_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_cellml.zip" download>Ramucirumab_OBrien2017_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_nlmixr2.zip" download>Ramucirumab_OBrien2017_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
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
| input | dosing | `adminMass` | 0.00056 | kg |
| input | model | `Cl` | 4.111e-09 | m3/s |
| input | model | `VdPerKg` | 4.657e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.914e-05 | m3/kg |
| input | model | `k12` | 2.833e-09 | m3/s |
| input | model | `k21` | 2.833e-09 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): O'Brien L, Westwood P, Gao L, Heathman M. Population pharmacokinetic meta-analysis of ramucirumab in cancer patients. British journal of clinical pharmacology 83(12):2741–2751 (2017). [doi:10.1111/bcp.13403](https://doi.org/10.1111/bcp.13403)

**This record:** Pharmacolibrary, model `Ramucirumab_OBrien2017_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference>

```bibtex
@misc{pharmacolibrary_RamucirumabOBrien2017reference,
  title  = {{Pharmacolibrary model Ramucirumab_OBrien2017_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference},
  note   = {Parameters from doi:10.1111/bcp.13403},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 560 mg infusion over 10 min, single dose. Doses in the paper: 560, 700 mg.

<dbs-fmusim paramsurl="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_ramucirumab/Ramucirumab_OBrien2017_reference/Ramucirumab_OBrien2017_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Ramucirumab_OBrien2017_reference_params.json` · controls `Ramucirumab_OBrien2017_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bramucirumab%5D%20Ramucirumab_OBrien2017_reference&amp;body=Drug%3A%20ramucirumab%0ARecord%3A%20Ramucirumab_OBrien2017_reference%0APaper%3A%20OBrien_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ramucirumab%2FRamucirumab_OBrien2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 19:24 UTC</sub>
