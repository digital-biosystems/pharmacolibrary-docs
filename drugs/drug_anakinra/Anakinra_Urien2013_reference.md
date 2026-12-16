<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;anakinra&quot;,&quot;href&quot;:&quot;drugs/drug_anakinra/&quot;},{&quot;label&quot;:&quot;Urien_2013 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Anakinra_Urien2013_nlmixr2lib&quot;,&quot;label&quot;:&quot;Urien_2013_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_anakinra/Anakinra_Urien2013_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Anakinra_Urien2013_reference&quot;,&quot;label&quot;:&quot;Urien_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_anakinra/Anakinra_Urien2013_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Anakinra_Ngo2020_reference&quot;,&quot;label&quot;:&quot;Ngo_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_anakinra/Anakinra_Ngo2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# anakinra — `Anakinra_Urien2013_reference`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="anakinra" model-id="Anakinra_Urien2013_reference" status="accepted_with_caveats" stale="false" population="children and adolescents with systemic-onset juvenile idiopathic arthritis and autoinflammatory syndromes" measured-compound="anakinra" parameterization="apparent" topology="1C"></div>

## Citation
Urien S, Bardin C, Bader-Meunier B, Mouy R, Compeyrot-Lacassagne S, Foissac F et al. Anakinra pharmacokinetics in children and adolescents with systemic-onset juvenile idiopathic arthritis and autoinflammatory syndromes. BMC pharmacology & toxicology 14:40 (2013).
  ·  DOI: [10.1186/2050-6511-14-40](https://doi.org/10.1186/2050-6511-14-40)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** children and adolescents with systemic-onset juvenile idiopathic arthritis and autoinflammatory syndromes · condition systemic-onset juvenile idiopathic arthritis and autoinflammatory syndromes · age group mixed.

**Dosing:** 140, 700 mg, subcutaneous, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference.svg" alt="Anakinra_Urien2013_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_anakinra cl_tv_cl_bw_70_cl_anakinra v_f_anakinra v_tv_v_bw_70_v_anakinra kabs_anakinra"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L h-1 70 kg-1) | CL/F | 6.24 | L h-1 70 kg-1 | 8 |
| cl_tv_cl_bw_70_cl | cl_tv_cl_bw_70_cl | 0.47 |  | 14 |
| V/F (L) | V/F | 65.2 | L | 12 |
| v_tv_v_bw_70_v | v_tv_v_bw_70_v | 0.76 |  | 16 |
| Ka (h-1) | kabs | 0.38 | h-1 | 19 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.
- see the reviewer checks below

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Urien_2013_anakinra`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Urien_2013_anakinra.R) (commit `2a61de6bd8`), imported as [`Anakinra_Urien2013_nlmixr2lib`](drugs/drug_anakinra/Anakinra_Urien2013_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 3 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 1.35 | 1.35 | 1 |
| AUC (mg·h/L) | 22.03 | 22.03 | 0.9998 |

<sub>Dose 140 mg, over 45 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 6.24 L h-1 70 kg-1 | 6.24 L/h | 1 | ✓ |
| V1 | 65.2 L | 65.2 L | 1 | ✓ |
| ka | 0.38 h-1 | 0.38 1/h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--orange" title="re-read by kimi-k3.1-pro (partly confirmed, agreement 0.667), gpt-oss-120b (partly confirmed, agreement 0.667). Primary extraction retained.">cross-check: partial 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated; x1_cross_check (advisory).**

The base model was simulated, not the covariate effects the record defines. Extracted — anakinra: CL/F 6.24 L h-1 70 kg-1, V/F 65.2 L, kabs 0.38 h-1.

A second, independent reading of the paper (`kimi-k3.1-pro`) disagrees on `parameters[cl/f].rse_percent`: this record has 8, the second reading none; it also differs on 4 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L h-1 70 kg-1) | `Q27` · CL/F | 6.24 | L h-1 70 kg-1 | 1.733e-06 | m3/s | l/(h·70kg) | 8 | exact (1) | T1:row1:col1, T1:row1:col2 |
| cl_tv_cl_bw_70_cl | `Q900` · cl_tv_cl_bw_70_cl | 0.47 |  |  |  |  | 14 |  | T1:row2:col1, T1:row2:col2 |
| V/F (L) | `Q76` · V/F | 65.2 | L | 0.0652 | m3 | l | 12 | exact (1) | T1:row3:col1, T1:row3:col2 |
| v_tv_v_bw_70_v | `Q900` · v_tv_v_bw_70_v | 0.76 |  |  |  |  | 16 |  | T1:row4:col1, T1:row4:col2 |
| Ka (h-1) | `Q49` · kabs | 0.38 | h-1 | 0.0001056 | 1/s | 1/h | 19 | exact (1) | T1:row5:col1, T1:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- 'βCL, TV(CL)∙(BW/70)βCL' is a β covariate effect on CL, not Q22 (llm_confirmed link set aside)
- covariate level 'βCL, TV(CL)∙(BW/70)βCL' → Q900:cl_tv_cl_bw_70_cl = 0.47 (linear_fractional on Q27)
- 'βV, TV(V)∙(BW/70)βV' is a β covariate effect on V, not Q319 (llm link set aside)
- covariate level 'βV, TV(V)∙(BW/70)βV' → Q900:v_tv_v_bw_70_v = 0.76 (linear_fractional on Q27)
- routed 'ϵ, mg/L' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=anakinra
- molar mass: none found for 'anakinra' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `kimi-k3.1-pro` | partly confirmed | 0.667 (10/15 fields) | 5 |
| `gpt-oss-120b` | partly confirmed | 0.667 (10/15 fields) | 5 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f].rse_percent` | 8 |  | mismatch |
| `gpt-oss-120b` | `parameters[cl_tv_cl_bw_70_cl].rse_percent` | 14 |  | mismatch |
| `gpt-oss-120b` | `parameters[ka].rse_percent` | 19 |  | mismatch |
| `gpt-oss-120b` | `parameters[v/f].rse_percent` | 12 |  | mismatch |
| `gpt-oss-120b` | `parameters[v_tv_v_bw_70_v].rse_percent` | 16 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[cl/f].rse_percent` | 8 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[cl_tv_cl_bw_70_cl].rse_percent` | 14 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[ka].rse_percent` | 19 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[v/f].rse_percent` | 12 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[v_tv_v_bw_70_v].rse_percent` | 16 |  | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['T1:row1:col1', 'T1:row1:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['T1:row5:col1', 'T1:row5:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['T1:row3:col1', 'T1:row3:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 6.24 L/h | ['T1:row1:col1', 'T1:row1:col2'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 65.2 L | ['T1:row3:col1', 'T1:row3:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 3 of 3 shared parameters agree with the nlmixr2lib model |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=anakinra) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.667 (20 of 30 compared fields agree); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) | 0.667 | cross-check contradicted by a second reader: verdict disputed; agreement 0.667 (20 of 30 compared fields agree); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 22.03 | 22.03 | 0.9998 | this record's Modelica model vs the nlmixr2lib model of the same paper (Urien_2013_anakinra) solved in rxode2, same dose 140 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 1.35 | 1.35 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Urien_2013_anakinra) solved in rxode2, same dose 140 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_modelica.zip" download>Anakinra_Urien2013_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_fmi.zip" download>Anakinra_Urien2013_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_matlab.zip" download>Anakinra_Urien2013_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_matlab_simbio.zip" download>Anakinra_Urien2013_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_sbml.zip" download>Anakinra_Urien2013_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_cellml.zip" download>Anakinra_Urien2013_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_nlmixr2.zip" download>Anakinra_Urien2013_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00014 | kg |
| input | model | `Cl` | 1.733e-06 | m3/s |
| input | model | `VdPerKg` | 0.0009314 | m3/kg |
| input | model | `ka` | 0.0001056 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Urien S, Bardin C, Bader-Meunier B, Mouy R, Compeyrot-Lacassagne S, Foissac F et al. Anakinra pharmacokinetics in children and adolescents with systemic-onset juvenile idiopathic arthritis and autoinflammatory syndromes. BMC pharmacology & toxicology 14:40 (2013). [doi:10.1186/2050-6511-14-40](https://doi.org/10.1186/2050-6511-14-40)

**This record:** Pharmacolibrary, model `Anakinra_Urien2013_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_anakinra/Anakinra_Urien2013_reference>

```bibtex
@misc{pharmacolibrary_AnakinraUrien2013reference,
  title  = {{Pharmacolibrary model Anakinra_Urien2013_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_anakinra/Anakinra_Urien2013_reference},
  note   = {Parameters from doi:10.1186/2050-6511-14-40},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 140 mg, single dose, first-order absorption (ka 0.38 /h, F 1). Doses in the paper: 140–700 mg.

<dbs-fmusim paramsurl="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_anakinra/Anakinra_Urien2013_reference/Anakinra_Urien2013_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Anakinra_Urien2013_reference_params.json` · controls `Anakinra_Urien2013_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banakinra%5D%20Anakinra_Urien2013_reference&amp;body=Drug%3A%20anakinra%0ARecord%3A%20Anakinra_Urien2013_reference%0APaper%3A%20Urien_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_anakinra%2FAnakinra_Urien2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 23:37 UTC</sub>
