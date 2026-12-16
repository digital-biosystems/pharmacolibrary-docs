<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;pemigatinib&quot;,&quot;href&quot;:&quot;drugs/drug_pemigatinib/&quot;},{&quot;label&quot;:&quot;Ji_2022 \u00b7 final&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pemigatinib_Ji2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ji_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pemigatinib/Pemigatinib_Ji2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pemigatinib_Ji2022_final&quot;,&quot;label&quot;:&quot;Ji_2022_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pemigatinib/Pemigatinib_Ji2022_final.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Pemigatinib_Ji2022_final_magnitude_of_interindividual_variab&quot;,&quot;label&quot;:&quot;Ji_2022_final_magnitude_of_interindividual_variability_cv_final_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pemigatinib/Pemigatinib_Ji2022_final_magnitude_of_interindividual_variab.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# pemigatinib — `Pemigatinib_Ji2022_final`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; model values that differ from the nlmixr2lib model's: Cl, Vd · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.00602, model 0.00485); the model does not reproduce the paper's nlmixr2lib agreement note (+3 more).

<div class="pk-model-meta" hidden drug="pemigatinib" model-id="Pemigatinib_Ji2022_final" status="needs_review" stale="false" population="patients with advanced malignancies" measured-compound="pemigatinib" parameterization="apparent" topology="2C"></div>

## Citation
Ji T, Chen X, Liu X, Yeleswaram S. Population Pharmacokinetics Analysis of Pemigatinib in Patients With Advanced Malignancies. Clinical pharmacology in drug development 11(4):454–466 (2022).
  ·  DOI: [10.1002/cpdd.1038](https://doi.org/10.1002/cpdd.1038)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with advanced malignancies · condition cancer · age group adult.

**Dosing:** 1, 20 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted, plus 3 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final.svg" alt="Pemigatinib_Ji2022_final diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_pemigatinib cl_f_pemigatinib v1_f_pemigatinib v2_f_pemigatinib q_f_pemigatinib sex_male_vs_female_on_cl_pemigatinib body_weight_median_73_3_kg_on_vc_f_pemigatinib body_weight_on_vp_f_pemigatinib"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| ka, h−1 | kabs | 1.49 | h−1 | 12.3 |  |
| CL/F, L/h | CL/F | 9.00 | L/h | 3.86 | 0.122 (15.9% RSE) |
| Vc/F, L | V1/F | 161 | L | 7.08 |  |
| Vp/F, L | V2/F | 80.1 | L | 7.07 |  |
| Q/F, L/h | Q/F | 16.0 | L/h | 13.0 |  |
| sex_male_vs_female_on_cl | sex_male_vs_female_on_cl | 0.190 |  | 26.4 |  |
| body_weight_median_73.3_kg_on_vc_f | body_weight_median_73.3_kg_on_vc_f | 0.738 |  | 17.9 |  |
| body_weight_on_vp_f | body_weight_on_vp_f | 1.22 |  | 28.2 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; model values that differ from the nlmixr2lib model's: Cl, Vd
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Ji_2022_pemigatinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ji_2022_pemigatinib.R) (commit `2a61de6bd8`), imported as [`Pemigatinib_Ji2022_nlmixr2lib`](drugs/drug_pemigatinib/Pemigatinib_Ji2022_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 0.806, AUC ratio 1.090).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.004848 | 0.006015 | 0.8061 |
| AUC (mg·h/L) | 0.1025 | 0.09405 | 1.09 |

<sub>Dose 1 mg, over 72 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 9.00 L/h | 10.269 L/h | 0.8764 | ✗ |
| V1 | 161 L | 121.716 L | 1.323 | ✗ |
| Q | 16.0 L/h | 16 L/h | 1 | ✓ |
| V2 | 80.1 L | 80.1 L | 1 | ✓ |
| ka | 1.49 h−1 | 1.49 1/h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cl | 2.5e-06 | 2.853e-06 | 0.8764 |
| Vd | 0.161 | 0.1217 | 1.323 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; model values that differ from the nlmixr2lib model's: Cl, Vd · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.583). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.00602, model 0.00485); the model does not reproduce the paper's nlmixr2lib agreement note (+3 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — pemigatinib: kabs 1.49 h−1, CL/F 9 L/h, V1/F 161 L, V2/F 80.1 L, Q/F 16 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of body_weight_median_73.3_kg_on_vc_f: this record has 0.738, the second reading none; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| ka, h−1 | `Q49` · kabs | 1.49 | h−1 | 0.0004139 | 1/s | 1/h | 12.3 | exact (1) | cpdd1038-tbl-0004:row2:col1 |  |
| CL/F, L/h | `Q27` · CL/F | 9.00 | L/h | 2.5e-06 | m3/s | l/h | 3.86 | exact (1) | cpdd1038-tbl-0004:row3:col1 | 0.122 (15.9% RSE) |
| Vc/F, L | `Q290` · V1/F | 161 | L | 0.161 | m3 | l | 7.08 | exact (1) | cpdd1038-tbl-0004:row4:col1 |  |
| Vp/F, L | `Q82` · V2/F | 80.1 | L | 0.0801 | m3 | l | 7.07 | exact (1) | cpdd1038-tbl-0004:row5:col1 |  |
| Q/F, L/h | `Q69` · Q/F | 16.0 | L/h | 4.444e-06 | m3/s | l/h | 13.0 | exact (1) | cpdd1038-tbl-0004:row6:col1 |  |
| sex_male_vs_female_on_cl | `Q900` · sex_male_vs_female_on_cl | 0.190 |  |  |  |  | 26.4 |  | cpdd1038-tbl-0004:row8:col1 |  |
| body_weight_median_73.3_kg_on_vc_f | `Q900` · body_weight_median_73.3_kg_on_vc_f | 0.738 |  |  |  |  | 17.9 |  | cpdd1038-tbl-0004:row9:col1 |  |
| body_weight_on_vp_f | `Q900` · body_weight_on_vp_f | 1.22 |  |  |  |  | 28.2 |  | cpdd1038-tbl-0004:row11:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped unlinked row (NIL): 'Phosphate binder on CL' — extend the ontology if this is a real PK parameter (source ['cpdd1038-tbl-0004:row7:col1'])
- covariate level 'Sex (male vs female) on CL' → Q900:sex_male_vs_female_on_cl = 0.190 (linear_fractional on Q27)
- covariate level 'Body weight (median = 73.3 kg) on Vc/F' → Q900:body_weight_median_73.3_kg_on_vc_f = 0.738 (linear_fractional on Q27)
- dropped 'Proton pump inhibitor on Vc/F' → Q290 = -0.244: a volume of -0.244 is not a parameter value (source ['cpdd1038-tbl-0004:row10:col1'])
- covariate level 'Body weight on Vp/F' → Q900:body_weight_on_vp_f = 1.22 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'RV, SD' — extend the ontology if this is a real PK parameter (source ['cpdd1038-tbl-0004:row13:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=pemigatinib
- model-stage split: 'final parameter estimate / population mean' is the final model of Ji_2022 (paper reports 2 stages: final parameter estimate / population mean, magnitude of interindividual variability (%cv) / final estimate); same population, different model-building step
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table cpdd1038-tbl-0004: unparsed_numeric_cell
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.583 (14/24 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[body_weight_median_73.3_kg_on_vc_f]` | 0.738 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[body_weight_on_vp_f]` | 1.22 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[phosphate binder on cl]` |  | 0.141 | only_one_extracted |
| `gpt-oss-120b` | `parameters[sex_male_vs_female_on_cl]` | 0.190 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_sex]` |  | 0.190 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_f_body_weight]` |  | 0.738 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v2_f_body_weight]` |  | 1.22 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[vp/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cpdd1038-tbl-0004:row3:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['cpdd1038-tbl-0004:row4:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cpdd1038-tbl-0004:row2:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['cpdd1038-tbl-0004:row6:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['cpdd1038-tbl-0004:row5:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 9 L/h | ['cpdd1038-tbl-0004:row3:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 161 L | ['cpdd1038-tbl-0004:row4:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 80.1 L | ['cpdd1038-tbl-0004:row5:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; model values that differ from the nlmixr2lib model's: Cl, Vd |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=pemigatinib) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.583 (14 of 24 compared fields agree, 7 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.583 | cross-check contradicted by a second reader: verdict disputed; agreement 0.583 (14 of 24 compared fields agree, 7 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 0.006015 | 0.004848 | 0.8061 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ji_2022_pemigatinib) solved in rxode2, same dose 1 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_modelica.zip" download>Pemigatinib_Ji2022_final_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_fmi.zip" download>Pemigatinib_Ji2022_final_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_matlab.zip" download>Pemigatinib_Ji2022_final_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_matlab_simbio.zip" download>Pemigatinib_Ji2022_final_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_sbml.zip" download>Pemigatinib_Ji2022_final_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_cellml.zip" download>Pemigatinib_Ji2022_final_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_nlmixr2.zip" download>Pemigatinib_Ji2022_final_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4875 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-06 | kg |
| input | model | `Cl` | 2.5e-06 | m3/s |
| input | model | `VdPerKg` | 0.0023 | m3/kg |
| input | model | `VdpPerKg` | 0.001144 | m3/kg |
| input | model | `k12` | 4.444e-06 | m3/s |
| input | model | `k21` | 4.444e-06 | m3/s |
| input | model | `ka` | 0.0004139 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ji T, Chen X, Liu X, Yeleswaram S. Population Pharmacokinetics Analysis of Pemigatinib in Patients With Advanced Malignancies. Clinical pharmacology in drug development 11(4):454–466 (2022). [doi:10.1002/cpdd.1038](https://doi.org/10.1002/cpdd.1038)

**This record:** Pharmacolibrary, model `Pemigatinib_Ji2022_final`. <https://pharmacolibrary.github.io/#/drugs/drug_pemigatinib/Pemigatinib_Ji2022_final>

```bibtex
@misc{pharmacolibrary_PemigatinibJi2022final,
  title  = {{Pharmacolibrary model Pemigatinib_Ji2022_final}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_pemigatinib/Pemigatinib_Ji2022_final},
  note   = {Parameters from doi:10.1002/cpdd.1038},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1 mg, single dose, first-order absorption (ka 1.49 /h, F 1). Doses in the paper: 1–20 mg.

<dbs-fmusim paramsurl="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_pemigatinib/Pemigatinib_Ji2022_final/Pemigatinib_Ji2022_final_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Pemigatinib_Ji2022_final_params.json` · controls `Pemigatinib_Ji2022_final_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpemigatinib%5D%20Pemigatinib_Ji2022_final&amp;body=Drug%3A%20pemigatinib%0ARecord%3A%20Pemigatinib_Ji2022_final%0APaper%3A%20Ji_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pemigatinib%2FPemigatinib_Ji2022_final%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 14:38 UTC</sub>
