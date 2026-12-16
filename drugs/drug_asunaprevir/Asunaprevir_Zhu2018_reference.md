<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;asunaprevir&quot;,&quot;href&quot;:&quot;drugs/drug_asunaprevir/&quot;},{&quot;label&quot;:&quot;Zhu_2018 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Asunaprevir_Zhu2018_reference&quot;,&quot;label&quot;:&quot;Zhu_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Asunaprevir_Zhu2014_reference&quot;,&quot;label&quot;:&quot;Zhu_2014_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_asunaprevir/Asunaprevir_Zhu2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# asunaprevir — `Asunaprevir_Zhu2018_reference`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="asunaprevir" model-id="Asunaprevir_Zhu2018_reference" status="simulated" stale="false" population="adults with chronic HCV infection" measured-compound="asunaprevir" parameterization="apparent" topology="2C"></div>

## Citation
Zhu L, Li H, Chan P, Eley T, Gandhi Y, Bifano M et al. Population Pharmacokinetic Analysis of Asunaprevir in Subjects with Hepatitis C Virus Infection. Infectious diseases and therapy 7(2):261–275 (2018).
  ·  DOI: [10.1007/s40121-018-0197-y](https://doi.org/10.1007/s40121-018-0197-y)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with chronic HCV infection · condition chronic hepatitis C virus infection · age group adult · n = 1239.

**Dosing:** 100, 200, 600 mg, oral, multiple.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference.svg" alt="Asunaprevir_Zhu2018_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_asunaprevir v1_f_asunaprevir kabs_asunaprevir q_f_asunaprevir v2_f_asunaprevir d1_asunaprevir frel_asunaprevir theta_q64_weight_power_asunaprevir theta_q22_race_power_asunaprevir"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L/h) | CL/F | 50.8 | L/h | 4.1 |
| Vc/F (L) | V1/F | 47.6 | L | 5.3 |
| Ka (1/h) | kabs | 0.484 | 1/h | 0.036 |
| Q/F (L/h) | Q/F | 21.6 | L/h | 1.9 |
| Vp/F (L) | V2/F | 561 | L | 45 |
| D1 (h) | D1 | 1.12 | h | 0.07 |
| Relative F1 ~ 600 mg | Frel | 0.65 |  | 0.09 |
| theta_q64_weight_power | theta_q64_weight_power | 1.42 |  | 0.416 |
| theta_q22_race_power | theta_q22_race_power | 0.0386 |  | 0.071 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 50.8 | L/h | 1.411e-05 | m3/s | l/h | 4.1 | exact (1) | Tab2:row2:col1, Tab2:row2:col2 |
| Vc/F (L) | `Q290` · V1/F | 47.6 | L | 0.0476 | m3 | l | 5.3 | exact (1) | Tab2:row3:col1, Tab2:row3:col2 |
| Ka (1/h) | `Q49` · kabs | 0.484 | 1/h | 0.0001344 | 1/s | 1/h | 0.036 | exact (1) | Tab2:row4:col1, Tab2:row4:col2 |
| Q/F (L/h) | `Q69` · Q/F | 21.6 | L/h | 6e-06 | m3/s | l/h | 1.9 | exact (1) | Tab2:row5:col1, Tab2:row5:col2 |
| Vp/F (L) | `Q82` · V2/F | 561 | L | 0.561 | m3 | l | 45 | exact (1) | Tab2:row6:col1, Tab2:row6:col2 |
| D1 (h) | `Q310` · D1 | 1.12 | h | 4032 | s | h | 0.07 | exact (1) | Tab2:row7:col1, Tab2:row7:col2 |
| Relative F1 ~ 600 mg | `Q87` · Frel | 0.65 |  |  |  |  | 0.09 | llm_corrected (0.6) | Tab2:row23:col1, Tab2:row23:col2 |
| theta_q64_weight_power | `Q900` · theta_q64_weight_power | 1.42 |  |  |  |  | 0.416 |  | Tab2:row14:col1, Tab2:row14:col2 |
| theta_q22_race_power | `Q900` · theta_q22_race_power | 0.0386 |  |  |  |  | 0.071 |  | Tab2:row15:col1, Tab2:row15:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section residual_error: 'ε' routed out of structural estimates ('Residual errorc')
- dropped duplicate Q27 ('CL/F ~ induction', value '0.355') — already have one for this compound
- dropped value-less row: 'Relative F ~ tablet'
- dropped duplicate Q310 ('D1 ~ tablet', value '0.864') — already have one for this compound
- dropped value-less row: 'CL ~ age'
- dropped value-less row: 'Vc ~ female'
- dropped value-less row: 'CL ~ female'
- dropped value-less row: 'CL ~ Asian Race'
- dropped value-less row: 'CL ~ Other Race'
- dropped value-less row: 'CL ~ baseline AST'
- dropped value-less row: 'CL ~ AST'
- dropped value-less row: 'Vc ~ cirrhosis'
- dropped value-less row: 'CL ~ cirrhosis'
- dropped value-less row: 'Ka ~ tablet'
- dropped duplicate Q27 ('CL/F', value '0.168') — already have one for this compound
- dropped duplicate Q290 ('Vc/F', value '2.19') — already have one for this compound
- dropped duplicate Q49 ('Ka', value '0.300') — already have one for this compound
- dropped duplicate Q82 ('Vp/F', value '0.777') — already have one for this compound
- dropped value-less row: 'aEstimates referenced to a non-cirrhotic, male, 70-kg, 55-year-old White subject with baseline AST of 60 IU/L receiving the soft-gel prior to induction'
- dropped value-less row: 'bBootstrap statistics derived from 449 out of 500 samples. RSE equals estimate/mean × 100 for non-transformed parameters, and equals SE × 100 for log-transformed parameters'
- covariate effect for Q64 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q22 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Ka (1/h)' → 1/h (from the popPK convention: 'The paper does not state a unit for Ka. As a first-order absorption rate constant in population PK, Ka is conventionally')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=asunaprevir
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row2:col3 = '43.3, 59.1'
- unparsed cell Tab2:row3:col3 = '39.4, 60.3'
- unparsed cell Tab2:row4:col3 = '0.42, 0.563'
- unparsed cell Tab2:row5:col3 = '18.3, 25.8'
- unparsed cell Tab2:row6:col3 = '483, 661'
- unparsed cell Tab2:row7:col3 = '1.00, 1.28'
- unparsed cell Tab2:row8:col3 = '0.199, 0.5'
- unparsed cell Tab2:row9:col1 = '− 0.215'
- unparsed cell Tab2:row9:col3 = '− 0.265, − 0.154'
- unparsed cell Tab2:row10:col3 = '0.7, 1.03'
- unparsed cell Tab2:row11:col1 = '− 0.341'
- unparsed cell Tab2:row11:col3 = '− 0.477, − 0.203'
- unparsed cell Tab2:row12:col1 = '− 0.608'
- unparsed cell Tab2:row12:col3 = '− 0.857, − 0.36'
- unparsed cell Tab2:row13:col1 = '− 0.117'
- unparsed cell Tab2:row13:col3 = '− 0.168, − 0.058'
- unparsed cell Tab2:row14:col3 = '0.686, 2.242'
- unparsed cell Tab2:row15:col3 = '− 0.095, 0.188'
- unparsed cell Tab2:row16:col1 = '− 0.255'
- unparsed cell Tab2:row16:col3 = '− 0.32, − 0.198'
- unparsed cell Tab2:row17:col1 = '− 0.0678'
- unparsed cell Tab2:row17:col3 = '− 0.276, 0.123'
- unparsed cell Tab2:row18:col1 = '− 0.46'
- unparsed cell Tab2:row18:col3 = '− 0.512, − 0.403'
- unparsed cell Tab2:row19:col1 = '− − 0.29'
- unparsed cell Tab2:row19:col3 = '− 0.325, − 0.251'
- unparsed cell Tab2:row20:col1 = '− 0.835'
- unparsed cell Tab2:row20:col3 = '− 1.251, − 0.475'
- unparsed cell Tab2:row21:col1 = '− 0.378'
- unparsed cell Tab2:row21:col3 = '− 0.447, − 0.298'
- unparsed cell Tab2:row22:col1 = '− 0.503'
- unparsed cell Tab2:row22:col3 = '− 0.635, − 0.356'
- unparsed cell Tab2:row23:col3 = '0.473, 0.825'
- unparsed cell Tab2:row25:col3 = '0.145, 0.186'
- unparsed cell Tab2:row26:col3 = '1.877, 2.519'
- unparsed cell Tab2:row27:col3 = '0.229, 0.395'
- unparsed cell Tab2:row28:col3 = '0.444, 1.101'
- unparsed cell Tab2:row30:col3 = '0.36, 0.407'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (22/22 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C5_dimension_Q310 | pass | [time] |  | ['Tab2:row7:col1', 'Tab2:row7:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row4:col1', 'Tab2:row4:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Tab2:row5:col1', 'Tab2:row5:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Tab2:row6:col1', 'Tab2:row6:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 50.8 L/h | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 47.6 L | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 561 L | ['Tab2:row6:col1', 'Tab2:row6:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=asunaprevir) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict confirmed; agreement 1.0 (22 of 22 compared fields agree); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 1 | a second reader did not contradict the extraction |
| T1_cmin_ss | reference | skipped | 55 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 16 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 19 |  |  | no simulated metric for this quantity (single reference sim) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_modelica.zip" download>Asunaprevir_Zhu2018_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_fmi.zip" download>Asunaprevir_Zhu2018_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_matlab.zip" download>Asunaprevir_Zhu2018_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_matlab_simbio.zip" download>Asunaprevir_Zhu2018_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_sbml.zip" download>Asunaprevir_Zhu2018_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_cellml.zip" download>Asunaprevir_Zhu2018_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_nlmixr2.zip" download>Asunaprevir_Zhu2018_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.7483 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.411e-05 | m3/s |
| input | model | `VdPerKg` | 0.00068 | m3/kg |
| input | model | `VdpPerKg` | 0.008014 | m3/kg |
| input | model | `k12` | 6e-06 | m3/s |
| input | model | `k21` | 6e-06 | m3/s |
| input | model | `ka` | 0.0001344 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Zhu L, Li H, Chan P, Eley T, Gandhi Y, Bifano M et al. Population Pharmacokinetic Analysis of Asunaprevir in Subjects with Hepatitis C Virus Infection. Infectious diseases and therapy 7(2):261–275 (2018). [doi:10.1007/s40121-018-0197-y](https://doi.org/10.1007/s40121-018-0197-y)

**This record:** Pharmacolibrary, model `Asunaprevir_Zhu2018_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference>

```bibtex
@misc{pharmacolibrary_AsunaprevirZhu2018reference,
  title  = {{Pharmacolibrary model Asunaprevir_Zhu2018_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference},
  note   = {Parameters from doi:10.1007/s40121-018-0197-y},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.484 /h, F 1). Doses in the paper: 100, 200, 600 mg.

<dbs-fmusim paramsurl="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_asunaprevir/Asunaprevir_Zhu2018_reference/Asunaprevir_Zhu2018_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Asunaprevir_Zhu2018_reference_params.json` · controls `Asunaprevir_Zhu2018_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basunaprevir%5D%20Asunaprevir_Zhu2018_reference&amp;body=Drug%3A%20asunaprevir%0ARecord%3A%20Asunaprevir_Zhu2018_reference%0APaper%3A%20Zhu_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_asunaprevir%2FAsunaprevir_Zhu2018_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:17 UTC</sub>
