<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R03B&quot;,&quot;href&quot;:&quot;atc/R03B.md&quot;},{&quot;label&quot;:&quot;revefenacin&quot;,&quot;href&quot;:&quot;drugs/drug_revefenacin/&quot;},{&quot;label&quot;:&quot;Lo_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Revefenacin_Lo2021_reference&quot;,&quot;label&quot;:&quot;Lo_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_revefenacin/Revefenacin_Lo2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Revefenacin_Lo2018_reference&quot;,&quot;label&quot;:&quot;Lo_2018_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_revefenacin/Revefenacin_Lo2018_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# revefenacin — `Revefenacin_Lo2021_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> Ka use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+4 more).

<div class="pk-model-meta" hidden drug="revefenacin" model-id="Revefenacin_Lo2021_reference" status="needs_review" stale="false" population="patients with chronic obstructive pulmonary disease" measured-compound="revefenacin" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Lo A, Borin MT, Bourdet DL. Population Pharmacokinetics of Revefenacin in Patients with Chronic Obstructive Pulmonary Disease. Clinical pharmacokinetics 60(3):391–401 (2021).
  ·  DOI: [10.1007/s40262-020-00938-3](https://doi.org/10.1007/s40262-020-00938-3)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with chronic obstructive pulmonary disease · condition chronic obstructive pulmonary disease · age group adult.

**Dosing:** 0.022, 0.7 mg, inhaled, multiple, every 24 h.

## Model

**Structure:** parent–metabolite model: parent with 2 compartment(s); metabolite THRX-195518: 1 compartment(s); formed from the central compartment; oral dose — template `PK_3M_9C`.  
**Parameterization:** Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference.svg" alt="Revefenacin_Lo2021_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_revefenacin v1_f_revefenacin q_f_revefenacin v2_f_revefenacin weight_effect_on_q_f_revefenacin cl_thrx_195518 v1_f_thrx_195518 fm_thrx_195518"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Revefenacin | CL | 668 | L/h | 3.17 | 56.2 (None% RSE) |
| V1/F, L | V1/F | 26.9 | L |  |  |
| Q/F, L/h | Q/F | 31.0 | L/h |  |  |
| V2/F, L | V2/F | 52.2 | L |  |  |
| weight_effect_on_q_f | weight_effect_on_q_f | 0.485 |  |  |  |
| THRX-195518 | CL | 53.2 | L/h | 1.84 | 36.0 (None% RSE) |
| V3/F, L | V1/F | 52.1 | L |  |  |
| Fmet | fm | 0 |  |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.136). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Ka use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+4 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. The base model was simulated, not the covariate effects the record defines. Extracted — revefenacin: CL 668 L/h, V1/F 26.9 L, Q/F 31 L/h, V2/F 52.2 L; THRX-195518: CL 53.2 L/h, V1/F 52.1 L, fm 0.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has revefenacin, the second reading unknown; it also differs on 18 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Revefenacin | `Q22` · CL | 668 | L/h | 0.0001856 | m3/s | L/h | 3.17 | exact (1) | Tab2:row1:col2 | 56.2 (None% RSE) |
| V1/F, L | `Q290` · V1/F | 26.9 | L | 0.0269 | m3 | l |  | exact (1) | Tab2:row2:col1, Tab2:row2:col2 |  |
| Q/F, L/h | `Q69` · Q/F | 31.0 | L/h | 8.611e-06 | m3/s | l/h |  | exact (1) | Tab2:row3:col1, Tab2:row3:col2 |  |
| V2/F, L | `Q82` · V2/F | 52.2 | L | 0.0522 | m3 | l |  | exact (1) | Tab2:row4:col1, Tab2:row4:col2 |  |
| weight_effect_on_q_f | `Q900` · weight_effect_on_q_f | 0.485 |  |  |  |  |  |  | Tab2:row9:col1 |  |
| THRX-195518 | `Q22` · CL | 53.2 | L/h | 1.478e-05 | m3/s | L/h | 1.84 | exact (1) | Tab2:row10:col2 | 36.0 (None% RSE) |
| V3/F, L | `Q290` · V1/F | 52.1 | L | 0.0521 | m3 | l |  | exact (1) | Tab2:row11:col1, Tab2:row11:col2 |  |
| Fmet | `Q45` · fm | 0 |  | 0 |  |  |  | exact (1) | Tab2:row14:col1, Tab2:row14:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- table section iiv: 'Revefenacin' routed out of structural estimates ('Inter-individual variability (%)')
- table section iiv: 'THRX-195518' routed out of structural estimates ('Inter-individual variability (%)')
- column 'description' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- linked 'Revefenacin' as 'CL' → Q22 (CL) for  — compound marker removed
- dropped 'Ka, L/h' → Q49 = 0: a rate of 0 is not a parameter value (source ['Tab2:row5:col1', 'Tab2:row5:col2'])
- dropped unlinked row (NIL): 'Study 1 effect on F1' — extend the ontology if this is a real PK parameter (source ['Tab2:row6:col1', 'Tab2:row6:col2'])
- dropped unlinked row (NIL): 'Dose effect on F1' — extend the ontology if this is a real PK parameter (source ['Tab2:row7:col1'])
- covariate level 'Weight effect on Q/F' → Q900:weight_effect_on_q_f = 0.485 (linear_fractional on Q22)
- dropped 'Qmet/F, L/h' → Q69 = 0: a clearance of 0 is not a parameter value (source ['Tab2:row12:col1', 'Tab2:row12:col2'])
- dropped 'V4/F, L' → Q82 = 0: a volume of 0 is not a parameter value (source ['Tab2:row13:col1', 'Tab2:row13:col2'])
- implicit units: 'Revefenacin' → L/h (from the paper text: "In the text section 'Results' (or equivalent discussion of Table 2 results), the paper explicitly states: 'In the final ")
- implicit units: 'THRX-195518' → L/h (from the popPK convention: "The paper text explicitly assigns 'L/h' to the Revefenacin clearance (parameter 1) and 'L/h' to the intercompartmental c")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=revefenacin
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [1]
- row roles (LLM): model_class=compartmental; 14/14 row label(s) assigned, 20 linked by role; re-tagged parent→THRX-195518 ×10

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.136 (3/22 fields) | 19 |

<details><summary>19 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['revefenacin', 'thrx-195518', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[fmet]` |  | 0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fmet]` | 0.21 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka].value` | 200 | 0 | mismatch |
| `gpt-oss-120b` | `parameters[q/f].value` | 2607 | 31.0 | mismatch |
| `gpt-oss-120b` | `parameters[qmet/f]` |  | 0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[qmet/f]` | 36.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[revefenacin]` | 668 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[study 1 effect on f1].value` | 0.553 | 33.7 | mismatch |
| `gpt-oss-120b` | `parameters[thrx-195518]` |  | 53.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[thrx-195518]` | 53.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1/f].value` | 867 | 26.9 | mismatch |
| `gpt-oss-120b` | `parameters[v2/f].value` | 15495 | 52.2 | mismatch |
| `gpt-oss-120b` | `parameters[v3/f]` |  | 52.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3/f]` | 20.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v4/f]` |  | 0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v4/f]` | 35.8 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | revefenacin | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | revefenacin | unknown | mismatch |

</details>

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row1:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row10:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Tab2:row11:col1', 'Tab2:row11:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Tab2:row4:col1', 'Tab2:row4:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 668 L/h | ['Tab2:row1:col2'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 53.2 L/h | ['Tab2:row10:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 26.9 L | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 52.1 L | ['Tab2:row11:col1', 'Tab2:row11:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 52.2 L | ['Tab2:row4:col1', 'Tab2:row4:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_metabolite_built[THRX-195518] |  | fail | own V, CL and formation clearance &gt; 0 | {'V': 0.0521, 'CL': 1.4777777777777778e-05, 'formation': 0.0} | THRX-195518: formation not set — the metabolite's compartment would be the template default |
| T3_metabolite_output[THRX-195518] |  | fail |  | 0 | C_M1 (THRX-195518) must rise above 0 when the parent is dosed |
| T3_molar_mass[THRX-195518] |  | pass |  | {'MW': 0.59776, 'MW_m1': 0.598744} | formation is molecule-for-molecule |
| T3_output_variable |  | pass | C_central (measured=revefenacin) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | fail | 6 scholar param(s) emitted or defaulted | 5 covered | neither emitted nor in defaulted[]: ['V2/F'] |
| T3_topology_template |  | pass | parent_metabolite_central → PK_3M_9C* | PK_3M_9C | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_modelica.zip" download>Revefenacin_Lo2021_reference_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_fmi.zip" download>Revefenacin_Lo2021_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3M_9C.fmu" download>PK_3M_9C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_matlab.zip" download>Revefenacin_Lo2021_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_sbml.zip" download>Revefenacin_Lo2021_reference_sbml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_cellml.zip" download>Revefenacin_Lo2021_reference_cellml.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_nlmixr2.zip" download>Revefenacin_Lo2021_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; rxode2: Execution halted">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_9C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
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
| input | dosing | `adminMass` | 2.2e-08 | kg |
| input | model | `CL1` | 0.0001856 | m3/s |
| input | model | `CLm1` | 1.478e-05 | m3/s |
| input | model | `MW` | 0.5978 |  |
| input | model | `MW_m1` | 0.5987 |  |
| input | model | `Vd1` | 0.0269 |  |
| input | model | `Vd1m1` | 0.0521 | m3 |
| input | model | `Vd2` | 0.0522 |  |
| input | model | `ka` | 0.0001389 | 1/s |
| input | model | `q12` | 8.611e-06 |  |
| input | model | `q1_m11` | 0 | m3/s |
| input | model | `q21` | 8.611e-06 |  |
| output | concentration | `central.C` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_9C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Lo A, Borin MT, Bourdet DL. Population Pharmacokinetics of Revefenacin in Patients with Chronic Obstructive Pulmonary Disease. Clinical pharmacokinetics 60(3):391–401 (2021). [doi:10.1007/s40262-020-00938-3](https://doi.org/10.1007/s40262-020-00938-3)

**This record:** Pharmacolibrary, model `Revefenacin_Lo2021_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_revefenacin/Revefenacin_Lo2021_reference>

```bibtex
@misc{pharmacolibrary_RevefenacinLo2021reference,
  title  = {{Pharmacolibrary model Revefenacin_Lo2021_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_revefenacin/Revefenacin_Lo2021_reference},
  note   = {Parameters from doi:10.1007/s40262-020-00938-3},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 0.022 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Doses in the paper: 0.022–0.7 mg.

<dbs-fmusim paramsurl="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_params.json" metaurl="assets/fmu/PK_3M_9C.vr.json" wasmurl="assets/fmu/PK_3M_9C.js" controlsurl="drugs/drug_revefenacin/Revefenacin_Lo2021_reference/Revefenacin_Lo2021_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_9C` · parameters `Revefenacin_Lo2021_reference_params.json` · controls `Revefenacin_Lo2021_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brevefenacin%5D%20Revefenacin_Lo2021_reference&amp;body=Drug%3A%20revefenacin%0ARecord%3A%20Revefenacin_Lo2021_reference%0APaper%3A%20Lo_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_revefenacin%2FRevefenacin_Lo2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 14:28 UTC</sub>
