<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;atezolizumab&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/&quot;},{&quot;label&quot;:&quot;Shemesh_2019 \u00b7 pediatric_young_adult_model&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Atezolizumab_Stroh2017_reference&quot;,&quot;label&quot;:&quot;Stroh_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/Atezolizumab_Stroh2017_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atezolizumab_Chan2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chan_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/Atezolizumab_Chan2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atezolizumab_Chan2025_reference&quot;,&quot;label&quot;:&quot;Chan_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/Atezolizumab_Chan2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atezolizumab_Shemesh2019_adult_model&quot;,&quot;label&quot;:&quot;Shemesh_2019_adult_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_adult_model.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atezolizumab_Shemesh2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Shemesh_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atezolizumab_Shemesh2019_pediatric_young_adult_model&quot;,&quot;label&quot;:&quot;Shemesh_2019_pediatric_young_adult_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# atezolizumab — `Atezolizumab_Shemesh2019_pediatric_young_adult_model`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.27, model 0.019); the covariate scenarios were not simulated (+1 more).

<div class="pk-model-meta" hidden drug="atezolizumab" model-id="Atezolizumab_Shemesh2019_pediatric_young_adult_model" status="needs_review" stale="false" population="pediatric and young adult patients with cancer" measured-compound="atezolizumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Shemesh CS, Chanu P, Jamsen K, Wada R, Rossato G, Donaldson F et al. Population pharmacokinetics, exposure-safety, and immunogenicity of atezolizumab in pediatric and young adult patients with cancer. Journal for immunotherapy of cancer 7(1):314 (2019).
  ·  DOI: [10.1186/s40425-019-0791-x](https://doi.org/10.1186/s40425-019-0791-x)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pediatric and young adult patients with cancer · condition cancer (metastatic solid tumors or hematologic malignancies) · age group mixed · n = 87.

**Dosing:** 15, 1200 mg/kg; mg, iv, multiple, every 504 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 5 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model.svg" alt="Atezolizumab_Shemesh2019_pediatric_young_adult_model diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_atezolizumab v1_atezolizumab v2_atezolizumab q_atezolizumab theta_q319_weight_atezolizumab theta_q314_albumin_atezolizumab theta_q314_ada_atezolizumab theta_q314_weight_atezolizumab theta_q314_albumin_atezolizumab_2"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL (L/day) | CL | 0.217 | L/day | 0.0458 (None% RSE) |
| V1 (L) | V1 | 3.01 | L | 0.0140 (None% RSE) |
| V2 (L) | V2 | 1.36 | L | 0.311 (None% RSE) |
| Q (L/day) | Q | 0.183 | L/day |  |
| theta_q319_weight | theta_q319_weight | 0.795 |  |  |
| theta_q314_albumin | theta_q314_albumin | -1.18 |  |  |
| theta_q314_ada | theta_q314_ada | 1.23 |  |  |
| theta_q314_weight | theta_q314_weight | 0.766 |  |  |
| theta_q314_albumin | theta_q314_albumin | -0.566 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Shemesh_2019_atezolizumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Shemesh_2019_atezolizumab.R) (commit `2a61de6bd8`), imported as [`Atezolizumab_Shemesh2019_nlmixr2lib`](drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 4 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 18.96 | 18.96 | 1 |
| AUC (mg·h/L) | 5678 | 5679 | 0.9999 |

<sub>Dose 57.1 mg, over 1176 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.217 L/day | 0.00904167 L/h | 1 | ✓ |
| V1 | 3.01 L | 3.01 L | 1 | ✓ |
| Q | 0.183 L/day | 0.007625 L/h | 1 | ✓ |
| V2 | 1.36 L | 1.36 L | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.529). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.27, model 0.019); the covariate scenarios were not simulated (+1 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — atezolizumab: CL 0.217 L/day, V1 3.01 L, V2 1.36 L, Q 0.183 L/day.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of albumin_on_v1: this record has none, the second reading -0.566; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL (L/day) | `Q22` · CL | 0.217 | L/day | 2.512e-09 | m3/s | l/d | exact (1) | Tab2:row2:col1, Tab2:row2:col2 | 0.0458 (None% RSE) |
| V1 (L) | `Q63` · V1 | 3.01 | L | 0.00301 | m3 | l | exact (1) | Tab2:row3:col1, Tab2:row3:col2 | 0.0140 (None% RSE) |
| V2 (L) | `Q64` · V2 | 1.36 | L | 0.00136 | m3 | l | exact (1) | Tab2:row4:col1, Tab2:row4:col2 | 0.311 (None% RSE) |
| Q (L/day) | `Q30` · Q | 0.183 | L/day | 2.118e-09 | m3/s | l/d | exact (1) | Tab2:row5:col1, Tab2:row5:col2 |  |
| theta_q319_weight | `Q900` · theta_q319_weight | 0.795 |  |  |  |  |  | Tab2:row6:col1, Tab2:row6:col2 |  |
| theta_q314_albumin | `Q900` · theta_q314_albumin | -1.18 |  |  |  |  |  | Tab2:row7:col1, Tab2:row7:col2 |  |
| theta_q314_ada | `Q900` · theta_q314_ada | 1.23 |  |  |  |  |  | Tab2:row9:col1, Tab2:row9:col2 |  |
| theta_q314_weight | `Q900` · theta_q314_weight | 0.766 |  |  |  |  |  | Tab2:row10:col1, Tab2:row10:col2 |  |
| theta_q314_albumin | `Q900` · theta_q314_albumin | -0.566 |  |  |  |  |  | Tab2:row11:col1, Tab2:row11:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('Tumor burden on CL', value '0.122') — already have one for this compound
- dropped unlinked row (NIL): 'Objective function' — extend the ontology if this is a real PK parameter (source ['Tab2:row22:col1'])
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q314 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=atezolizumab
- population split: 'pediatric/young adult model' subgroup of Shemesh_2019 (paper reports 2 populations: adult model, pediatric/young adult model)
- molar mass: none found for 'atezolizumab' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell Tab2:row12:col4 = '− 0.129'
- companion parameter table 3 transcribed (5 record(s))
- LLM selected parameter table(s) 2, 3
- LLM region Shemesh_2019:other_prose: no JSON records returned

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.529 (9/17 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[albumin_on_v1]` |  | -0.566 | only_one_extracted |
| `qwen3.8-27b` | `parameters[cl].covariate_forms` | [] | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_ada]` |  | 1.23 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_albumin]` |  | -1.18 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_weight]` |  | 0.795 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q314_ada]` | 1.23 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q314_albumin]` | -1.18 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q319_weight]` | 0.795 |  | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab2:row5:col1', 'Tab2:row5:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab2:row4:col1', 'Tab2:row4:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.217 | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00904 L/h | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.01 L | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.36 L | ['Tab2:row4:col1', 'Tab2:row4:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 4 of 4 shared parameters agree with the nlmixr2lib model |
| T3_output_variable |  | pass | C_central (measured=atezolizumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.529 (9 of 17 compared fields agree, 7 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) | 0.529 | cross-check contradicted by a second reader: verdict disputed; agreement 0.529 (9 of 17 compared fields agree, 7 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) |
| T1_cmax | reference | fail | 0.27 | 0.01896 | 0.0702 | reported 270.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.33 | 0.01896 | 0.0575 | reported 330.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.349 | 0.01896 | 0.0543 | reported 349.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.492 | 0.01896 | 0.0385 | reported 492.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.486 | 0.01896 | 0.039 | reported 486.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.326 | 0.01896 | 0.0582 | reported 326.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.4 | 0.01896 | 0.0474 | reported 400.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.463 | 0.01896 | 0.041 | reported 463.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.46 | 0.01896 | 0.0412 | reported 460.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.664 | 0.01896 | 0.0286 | reported 664.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.651 | 0.01896 | 0.0291 | reported 651.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.404 | 0.01896 | 0.0469 | reported 404.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmin_ss | reference | skipped | 55.6 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 65 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 65.5 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 97.3 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 98.8 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 57.6 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 120 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 125 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 112 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 171 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 164 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 88.1 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 5679 | 5678 | 0.9999 | this record's Modelica model vs the nlmixr2lib model of the same paper (Shemesh_2019_atezolizumab) solved in rxode2, same dose 57.1 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 18.96 | 18.96 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Shemesh_2019_atezolizumab) solved in rxode2, same dose 57.1 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_modelica.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_fmi.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_matlab.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_matlab_simbio.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_sbml.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_cellml.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_nlmixr2.zip" download>Atezolizumab_Shemesh2019_pediatric_young_adult_model_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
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
| input | dosing | `adminMass` | 5.71e-05 | kg |
| input | model | `Cl` | 2.512e-09 | m3/s |
| input | model | `VdPerKg` | 4.3e-05 | m3/kg |
| input | model | `VdpPerKg` | 1.943e-05 | m3/kg |
| input | model | `k12` | 2.118e-09 | m3/s |
| input | model | `k21` | 2.118e-09 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Shemesh CS, Chanu P, Jamsen K, Wada R, Rossato G, Donaldson F et al. Population pharmacokinetics, exposure-safety, and immunogenicity of atezolizumab in pediatric and young adult patients with cancer. Journal for immunotherapy of cancer 7(1):314 (2019). [doi:10.1186/s40425-019-0791-x](https://doi.org/10.1186/s40425-019-0791-x)

**This record:** Pharmacolibrary, model `Atezolizumab_Shemesh2019_pediatric_young_adult_model`. <https://pharmacolibrary.github.io/#/drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model>

```bibtex
@misc{pharmacolibrary_AtezolizumabShemesh2019pediatricyoungadultmodel,
  title  = {{Pharmacolibrary model Atezolizumab_Shemesh2019_pediatric_young_adult_model}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model},
  note   = {Parameters from doi:10.1186/s40425-019-0791-x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 57.1 mg infusion over 10 min, single dose. _The paper's dose was not captured; the default is the WHO ATC DDD 57.1 mg parenteral (L01FF05) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_atezolizumab/Atezolizumab_Shemesh2019_pediatric_young_adult_model/Atezolizumab_Shemesh2019_pediatric_young_adult_model_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Atezolizumab_Shemesh2019_pediatric_young_adult_model_params.json` · controls `Atezolizumab_Shemesh2019_pediatric_young_adult_model_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batezolizumab%5D%20Atezolizumab_Shemesh2019_pediatric_young_adult_model&amp;body=Drug%3A%20atezolizumab%0ARecord%3A%20Atezolizumab_Shemesh2019_pediatric_young_adult_model%0APaper%3A%20Shemesh_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atezolizumab%2FAtezolizumab_Shemesh2019_pediatric_young_adult_model%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 09:22 UTC</sub>
