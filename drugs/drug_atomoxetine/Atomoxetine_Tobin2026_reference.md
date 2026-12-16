<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06B&quot;,&quot;href&quot;:&quot;atc/N06B.md&quot;},{&quot;label&quot;:&quot;atomoxetine&quot;,&quot;href&quot;:&quot;drugs/drug_atomoxetine/&quot;},{&quot;label&quot;:&quot;Tobin_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Atomoxetine_Li2012_reference&quot;,&quot;label&quot;:&quot;Li_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atomoxetine/Atomoxetine_Li2012_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atomoxetine_Tobin2026_reference&quot;,&quot;label&quot;:&quot;Tobin_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pgx_Tobin_2026_CYP2D6_Q27&quot;,&quot;label&quot;:&quot;Tobin_2026 \u00b7 CYP2D6&quot;,&quot;group&quot;:&quot;PGx&quot;,&quot;href&quot;:&quot;drugs/drug_atomoxetine/pgx_Tobin_2026_CYP2D6_Q27.md&quot;,&quot;status&quot;:&quot;Simulated \u00b7 quantitative&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# atomoxetine — `Atomoxetine_Tobin2026_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0004, model 0.00019); the covariate scenarios were not simulated.

<div class="pk-model-meta" hidden drug="atomoxetine" model-id="Atomoxetine_Tobin2026_reference" status="needs_review" stale="false" population="children and adolescents with ADHD" measured-compound="atomoxetine" parameterization="apparent" topology="1C"></div>

## Citation
Tobin KV, Pritchett A, Leeder JS, Gobburu J, Dunn A. Understanding Atomoxetine Exposure Variability in Children and Adolescents With ADHD Through Population Pharmacokinetics. Journal of clinical pharmacology 66(4):e70168 (2026).
  ·  DOI: [10.1002/jcph.70168](https://doi.org/10.1002/jcph.70168)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** children and adolescents with ADHD · condition ADHD · age group mixed · n = 86.

**Dosing:** 35 mg, oral, single.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference.svg" alt="Atomoxetine_Tobin2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_atomoxetine v_f_atomoxetine cl_f_atomoxetine ecyp2d6_pm_atomoxetine theta_q87_pm_atomoxetine theta_q87_im_atomoxetine theta_q87_pm_atomoxetine_2"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| ka | kabs | 27.35 | 1/h | 10.1 | 182.7 (None% RSE) |
| Vc/F | V/F | 175.94 | L | 9.46 | 64.52 (None% RSE) |
| CL/F | CL/F | 39.03 | L/h | 8.14 | 75.48 (None% RSE) |
| ecyp2d6_pm | ecyp2d6_pm | -0.81 |  | 1.95 |  |
| theta_q87_pm | theta_q87_pm | 3.02 |  | 11.67 |  |
| theta_q87_im | theta_q87_im | 1.33 |  | 20.97 |  |
| theta_q87_pm | theta_q87_pm | 2.32 |  | 18.27 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0004, model 0.00019); the covariate scenarios were not simulated.**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — atomoxetine: kabs 27.4 1/h, V/F 176 L, CL/F 39 L/h.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| ka | `Q49` · kabs | 27.35 | 1/h | 0.007597 | 1/s | 1/h | 10.1 | exact (1) | jcph70168-tbl-0003:row2:col2, jcph70168-tbl-0003:row2:col4 | 182.7 (None% RSE) |
| Vc/F | `Q76` · V/F | 175.94 | L | 0.1759 | m3 | L | 9.46 | exact (1) | jcph70168-tbl-0003:row3:col2, jcph70168-tbl-0003:row3:col4 | 64.52 (None% RSE) |
| CL/F | `Q27` · CL/F | 39.03 | L/h | 1.084e-05 | m3/s | L/h | 8.14 | exact (1) | jcph70168-tbl-0003:row4:col2, jcph70168-tbl-0003:row4:col4 | 75.48 (None% RSE) |
| ecyp2d6_pm | `Q900` · ecyp2d6_pm | -0.81 |  |  |  |  | 1.95 |  | jcph70168-tbl-0003:row5:col2, jcph70168-tbl-0003:row5:col4 |  |
| theta_q87_pm | `Q900` · theta_q87_pm | 3.02 |  |  |  |  | 11.67 |  | jcph70168-tbl-0003:row6:col2, jcph70168-tbl-0003:row6:col4 |  |
| theta_q87_im | `Q900` · theta_q87_im | 1.33 |  |  |  |  | 20.97 |  | jcph70168-tbl-0003:row7:col2, jcph70168-tbl-0003:row7:col4 |  |
| theta_q87_pm | `Q900` · theta_q87_pm | 2.32 |  |  |  |  | 18.27 |  | jcph70168-tbl-0003:row8:col2, jcph70168-tbl-0003:row8:col4 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'Ω2 dur' routed out of structural estimates ('Between‐Subject Variability (BSV)')
- table section iiv: 'Ω2 ka' routed out of structural estimates ('Between‐Subject Variability (BSV)')
- table section iiv: 'Ω2 Vc/F' routed out of structural estimates ('Between‐Subject Variability (BSV)')
- table section iiv: 'Ω2 CL/F' routed out of structural estimates ('Between‐Subject Variability (BSV)')
- table section residual_error: 'σ2 add' routed out of structural estimates ('Residual Unexplained Variability (RUV)')
- table section residual_error: 'σ2 prop' routed out of structural estimates ('Residual Unexplained Variability (RUV)')
- table section residual_error: 'Covariate Equations Vc/Fi=Vc/Ftv·(wti70)1.0·(1FrelCYP2D6)·(1FrelCYP2C19)·eηVc/F,i CL/Fi=CL/Ftv·(wti10)0.75·(1FrelCYP2D6)·(1FrelCYP2C19)·(1+ECYP2D6,PM)·eηCL/F,i' routed out of structural estimates ('Residual Unexplained Variability (RUV)')
- dropped unlinked row (NIL): 'Dur' — extend the ontology if this is a real PK parameter (source ['jcph70168-tbl-0003:row1:col2', 'jcph70168-tbl-0003:row1:col4'])
- covariate level 'ECYP2D6,PM' → Q900:ecyp2d6_pm = -0.81 (linear_fractional on Q27)
- dropped value-less row: 'Table 3. Covariate Model Parameter and Uncertainty Estimates. CI: Confidence Interval; RSE: Relative Standard Error. Covariates were Applied on Apparent Central Volume and Apparent Central Clearance using the Equations'
- covariate effect for Q87 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'ka' → 1/h (from the paper text: 'The first-order rate constant of atomoxetine entering the systemic circulation was estimated to be 27/h.')
- implicit units: 'Vc/F' → L (from the paper text: 'The estimated typical values for Vc/F (98.96 L) and CL/F (23.45 L/h) are both similar to the previously reported distrib')
- implicit units: 'CL/F' → L/h (from the paper text: 'The estimated typical values for Vc/F (98.96 L) and CL/F (23.45 L/h) are both similar to the previously reported distrib')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=atomoxetine
- 1C volume normalization: Q290→Q76 (single-compartment model has no central/peripheral split; 'Vc/F' is the general volume)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell jcph70168-tbl-0003:row1:col3 = '[0.64,0.88]'
- unparsed cell jcph70168-tbl-0003:row2:col1 = 'First−order Absorption Rate Constant (hr−1)'
- unparsed cell jcph70168-tbl-0003:row2:col3 = '[22.44,32.77]'
- unparsed cell jcph70168-tbl-0003:row3:col3 = '[148.48,217.50]'
- unparsed cell jcph70168-tbl-0003:row4:col3 = '[33.90,46.33]'
- unparsed cell jcph70168-tbl-0003:row5:col1 = 'Effect of CYP2D6 PM on Clearance'
- unparsed cell jcph70168-tbl-0003:row5:col3 = '[−0.84,−0.78]'
- unparsed cell jcph70168-tbl-0003:row6:col1 = 'Relative Bioavailability of CYP2D6 PMs'
- unparsed cell jcph70168-tbl-0003:row6:col3 = '[2.38,3.77]'
- unparsed cell jcph70168-tbl-0003:row7:col1 = 'Relative Bioavailability of CYP2D6 IMs'
- unparsed cell jcph70168-tbl-0003:row7:col3 = '[0.95,2.01]'
- unparsed cell jcph70168-tbl-0003:row8:col1 = 'Relative Bioavailability of CYP2C19 PMs'
- unparsed cell jcph70168-tbl-0003:row8:col3 = '[1.65,3.24]'
- unparsed cell jcph70168-tbl-0003:row10:col3 = '[100.64,150.30]'
- unparsed cell jcph70168-tbl-0003:row11:col3 = '[146.09,244.82]'
- unparsed cell jcph70168-tbl-0003:row12:col3 = '[45.08,76.48]'
- unparsed cell jcph70168-tbl-0003:row13:col3 = '[45.82,93.55]'
- unparsed cell jcph70168-tbl-0003:row15:col3 = '[0.38,1.21]'
- unparsed cell jcph70168-tbl-0003:row16:col3 = '[19.36,23.63]'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (17/17 fields) | none |

_All readers agree on the compared fields of this record._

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['jcph70168-tbl-0003:row4:col2', 'jcph70168-tbl-0003:row4:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['jcph70168-tbl-0003:row2:col2', 'jcph70168-tbl-0003:row2:col4'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['jcph70168-tbl-0003:row3:col2', 'jcph70168-tbl-0003:row3:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 39 L/h | ['jcph70168-tbl-0003:row4:col2', 'jcph70168-tbl-0003:row4:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 176 L | ['jcph70168-tbl-0003:row3:col2', 'jcph70168-tbl-0003:row3:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | the phenotype scenarios were simulated, but not the covariates im |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=atomoxetine) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict confirmed; agreement 1.0 (17 of 17 compared fields agree); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 1 | a second reader did not contradict the extraction |
| T2_pgx_Poor | pgx:Poor | pass |  |  |  | Poor vs Normal: central.C auc +104 %, central.C cmax +2 % (PK_1C_enteral.fmu, 2 phenotypes) |
| T1_cmax | reference | fail | 0.0004 | 0.0001901 | 0.4752 | reported 400.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped |  | 0.0001901 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | fail | 0.000362 | 0.0001901 | 0.5251 | reported 362.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000626 | 0.0001901 | 0.3037 | reported 626.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000444 | 0.0001901 | 0.4281 | reported 444.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000452 | 0.0001901 | 0.4206 | reported 452.0 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | skipped |  | 3.124 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | skipped | 400 | 0.3053 |  | unresolved time unit 'ng/mL' |
| T1_tmax | reference | skipped |  | 0.3053 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_modelica.zip" download>Atomoxetine_Tobin2026_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_fmi.zip" download>Atomoxetine_Tobin2026_reference_fmi.zip</a> <span class="pk-size">(4.6 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_matlab.zip" download>Atomoxetine_Tobin2026_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_matlab_simbio.zip" download>Atomoxetine_Tobin2026_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_sbml.zip" download>Atomoxetine_Tobin2026_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_cellml.zip" download>Atomoxetine_Tobin2026_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_nlmixr2.zip" download>Atomoxetine_Tobin2026_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2554 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 3.5e-05 | kg |
| input | model | `Cl` | 1.084e-05 | m3/s |
| input | model | `VdPerKg` | 0.002513 | m3/kg |
| input | model | `ka` | 0.007597 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Tobin KV, Pritchett A, Leeder JS, Gobburu J, Dunn A. Understanding Atomoxetine Exposure Variability in Children and Adolescents With ADHD Through Population Pharmacokinetics. Journal of clinical pharmacology 66(4):e70168 (2026). [doi:10.1002/jcph.70168](https://doi.org/10.1002/jcph.70168)

**This record:** Pharmacolibrary, model `Atomoxetine_Tobin2026_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference>

```bibtex
@misc{pharmacolibrary_AtomoxetineTobin2026reference,
  title  = {{Pharmacolibrary model Atomoxetine_Tobin2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference},
  note   = {Parameters from doi:10.1002/jcph.70168},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 35 mg, single dose, first-order absorption (ka 27.4 /h, F 1). Dose in the paper: 35 mg.

<dbs-fmusim paramsurl="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_atomoxetine/Atomoxetine_Tobin2026_reference/Atomoxetine_Tobin2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Atomoxetine_Tobin2026_reference_params.json` · controls `Atomoxetine_Tobin2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batomoxetine%5D%20Atomoxetine_Tobin2026_reference&amp;body=Drug%3A%20atomoxetine%0ARecord%3A%20Atomoxetine_Tobin2026_reference%0APaper%3A%20Tobin_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atomoxetine%2FAtomoxetine_Tobin2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 00:13 UTC</sub>
