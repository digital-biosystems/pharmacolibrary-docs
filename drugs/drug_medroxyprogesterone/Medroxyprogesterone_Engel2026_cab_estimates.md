<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;medroxyprogesterone&quot;,&quot;href&quot;:&quot;drugs/drug_medroxyprogesterone/&quot;},{&quot;label&quot;:&quot;Engel_2026 \u00b7 cab_estimates&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Medroxyprogesterone_Engel2026_cab_estimates&quot;,&quot;label&quot;:&quot;Engel_2026_cab_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Medroxyprogesterone_Engel2026_mpa_estimates&quot;,&quot;label&quot;:&quot;Engel_2026_mpa_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_mpa_estimates.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Medroxyprogesterone_Francis2021_reference&quot;,&quot;label&quot;:&quot;Francis_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_medroxyprogesterone/Medroxyprogesterone_Francis2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# medroxyprogesterone — `Medroxyprogesterone_Engel2026_cab_estimates`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The model does not reproduce the paper's time of the peak (tmax) (paper 6, model 0.0481).

<div class="pk-model-meta" hidden drug="medroxyprogesterone" model-id="Medroxyprogesterone_Engel2026_cab_estimates" status="needs_review" stale="false" population="female BALB/c mice" measured-compound="medroxyprogesterone acetate" parameterization="mechanistic" topology="retention"></div>

## Citation
Engel N, Oliveira D, Sykes C, Schauer AP, King JL, Le T et al. Intravenous and Subcutaneous Pharmacokinetic Modeling to Support the Development of Long-Acting Multipurpose Prevention Technology for HIV and Pregnancy. Biomedicines 14(4) (2026).
  ·  DOI: [10.3390/biomedicines14040873](https://doi.org/10.3390/biomedicines14040873)

## Population and dosing

**Population:** female BALB/c mice · condition healthy.

**Dosing:** 0.06, 0.065, 0.066 mg, iv, sc, single.

**Dosed compound ≠ measured compound:** dosed cabotegravir, medroxyprogesterone acetate, measured medroxyprogesterone acetate.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="a1_medroxyprogesterone_acetate 1_medroxyprogesterone_acetate kel_medroxyprogesterone_acetate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| A (ng/mL) | A1 | 16621 | ng/mL |
| α (h−1) | λ1 | 4.5 | h−1 |
| β (h−1) | kel | 0.053 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax) (paper 6, model 0.0481).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (A1), so that value has no SI equivalent. Extracted — medroxyprogesterone: A1 1.66e+04 ng/mL, λ1 4.5 h−1, kel 0.053 h−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has cabotegravir, medroxyprogesterone acetate, the second reading medroxyprogesterone; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| A (ng/mL) | `Q415` · A1 | 16621 | ng/mL |  |  | ng/ml | llm (0.6) | biomedicines-14-00873-t002:row2:col5, biomedicines-14-00873-t002:row2:col6 |
| α (h−1) | `Q67` · λ1 | 4.5 | h−1 | 0.00125 | 1/s | 1/h | exact (1) | biomedicines-14-00873-t002:row4:col5, biomedicines-14-00873-t002:row4:col6 |
| β (h−1) | `Q47` · kel | 0.053 | h−1 | 1.472e-05 | 1/s | 1/h | exact (1) | biomedicines-14-00873-t002:row5:col5, biomedicines-14-00873-t002:row5:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: coefficients in ng/mL normalised to their sum — the pools describe the measured curve's shape, C(t)/C(0), not a share of the intake; half-times: pool 1 from α (h−1) (Q67)

**Interpretation flags:**
- dropped unlinked row (NIL): 'B (ng/mL)' — extend the ontology if this is a real PK parameter (source ['biomedicines-14-00873-t002:row3:col5', 'biomedicines-14-00873-t002:row3:col6'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=medroxyprogesterone acetate
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- population split: 'cab estimates' subgroup of Engel_2026 (paper reports 2 populations: cab estimates, mpa estimates)
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell biomedicines-14-00873-t002:row2:col4 = '(1519, 3303)'
- unparsed cell biomedicines-14-00873-t002:row2:col8 = '(6256, 26,985)'
- unparsed cell biomedicines-14-00873-t002:row3:col4 = '(335, 602)'
- unparsed cell biomedicines-14-00873-t002:row3:col8 = '(27,083, 33,328)'
- unparsed cell biomedicines-14-00873-t002:row4:col4 = '(3.85, 13.6)'
- unparsed cell biomedicines-14-00873-t002:row4:col8 = '(4.0, 5.0)'
- unparsed cell biomedicines-14-00873-t002:row5:col4 = '(0.58, 0.75)'
- unparsed cell biomedicines-14-00873-t002:row5:col8 = '(0.040, 0.066)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a].parameter_id` | Q900 | Q86 | mismatch |
| `gpt-oss-120b` | `parameters[a].value` | 29 | 2506 | mismatch |
| `gpt-oss-120b` | `parameters[α].value` | 5.4 | 10.5 | mismatch |
| `gpt-oss-120b` | `parameters[β].value` | 11 | 0.65 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | cabotegravir, medroxyprogesterone acetate | medroxyprogesterone | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | medroxyprogesterone acetate, cabotegravir | medroxyprogesterone | mismatch |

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
| C5_dimension_Q47 | pass | 1 / [time] |  | ['biomedicines-14-00873-t002:row5:col5', 'biomedicines-14-00873-t002:row5:col6'] |
| C5_dimension_Q67 | pass | 1 / [time] |  | ['biomedicines-14-00873-t002:row4:col5', 'biomedicines-14-00873-t002:row4:col6'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=medroxyprogesterone acetate) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_tmax | reference | fail | 6 | 0.0481 | 0.008 | reported 6.0 h→SI vs simulated h |
| T1_tmax | reference | fail | 1 | 0.0481 | 0.0481 | reported 1.0 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_modelica.zip" download>Medroxyprogesterone_Engel2026_cab_estimates_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_fmi.zip" download>Medroxyprogesterone_Engel2026_cab_estimates_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_matlab.zip" download>Medroxyprogesterone_Engel2026_cab_estimates_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −30.4 %, AUC −24.8 %</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_sbml.zip" download>Medroxyprogesterone_Engel2026_cab_estimates_sbml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −30.4 %, AUC −24.8 %</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_cellml.zip" download>Medroxyprogesterone_Engel2026_cab_estimates_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −30.4 %, AUC −24.8 %</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_nlmixr2.zip" download>Medroxyprogesterone_Engel2026_cab_estimates_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −30.4 %, AUC −24.8 %</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3865 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 6e-08 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 554.5 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Engel N, Oliveira D, Sykes C, Schauer AP, King JL, Le T et al. Intravenous and Subcutaneous Pharmacokinetic Modeling to Support the Development of Long-Acting Multipurpose Prevention Technology for HIV and Pregnancy. Biomedicines 14(4) (2026). [doi:10.3390/biomedicines14040873](https://doi.org/10.3390/biomedicines14040873)

**This record:** Pharmacolibrary, model `Medroxyprogesterone_Engel2026_cab_estimates`. <https://pharmacolibrary.github.io/#/drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates>

```bibtex
@misc{pharmacolibrary_MedroxyprogesteroneEngel2026cabestimates,
  title  = {{Pharmacolibrary model Medroxyprogesterone_Engel2026_cab_estimates}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates},
  note   = {Parameters from doi:10.3390/biomedicines14040873},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/drug_medroxyprogesterone/Medroxyprogesterone_Engel2026_cab_estimates/Medroxyprogesterone_Engel2026_cab_estimates_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Medroxyprogesterone_Engel2026_cab_estimates_params.json` · controls `Medroxyprogesterone_Engel2026_cab_estimates_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmedroxyprogesterone%5D%20Medroxyprogesterone_Engel2026_cab_estimates&amp;body=Drug%3A%20medroxyprogesterone%0ARecord%3A%20Medroxyprogesterone_Engel2026_cab_estimates%0APaper%3A%20Engel_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_medroxyprogesterone%2FMedroxyprogesterone_Engel2026_cab_estimates%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:46 UTC</sub>
