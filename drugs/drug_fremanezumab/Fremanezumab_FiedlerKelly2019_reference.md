<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02C&quot;,&quot;href&quot;:&quot;atc/N02C.md&quot;},{&quot;label&quot;:&quot;fremanezumab&quot;,&quot;href&quot;:&quot;drugs/drug_fremanezumab/&quot;},{&quot;label&quot;:&quot;Fiedler-Kelly_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fremanezumab_FiedlerKelly2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Fiedler-Kelly_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fremanezumab_Jones2021_previously_developed_adult_model_appl&quot;,&quot;label&quot;:&quot;Jones_2021_previously_developed_adult_model_applied_to_pediatric_data&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fremanezumab/Fremanezumab_Jones2021_previously_developed_adult_model_appl.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fremanezumab_FiedlerKelly2019_reference&quot;,&quot;label&quot;:&quot;Fiedler-Kelly_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Fremanezumab_Jones2021_pediatric_model_to_support_phase_3_de&quot;,&quot;label&quot;:&quot;Jones_2021_pediatric_model_to_support_phase_3_development_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fremanezumab/Fremanezumab_Jones2021_pediatric_model_to_support_phase_3_de.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fremanezumab — `Fremanezumab_FiedlerKelly2019_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: V1; parameters in one model only: F; model values that differ from the nlmixr2lib model's: Vd · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 32.8, model 25.7); the model does not reproduce the paper's nlmixr2lib agreement note (+2 more).

<div class="pk-model-meta" hidden drug="fremanezumab" model-id="Fremanezumab_FiedlerKelly2019_reference" status="needs_review" stale="false" population="healthy subjects and patients with migraine" measured-compound="fremanezumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Fiedler-Kelly JB, Cohen-Barak O, Morris DN, Ludwig E, Rasamoelisolo M, Shen H et al. Population pharmacokinetic modelling and simulation of fremanezumab in healthy subjects and patients with migraine. British journal of clinical pharmacology 85(12):2721–2733 (2019).
  ·  DOI: [10.1111/bcp.14096](https://doi.org/10.1111/bcp.14096)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy subjects and patients with migraine · condition migraine · age group adult.

**Dosing:** 225, 675 mg, sc, multiple, every 8760 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference.svg" alt="Fremanezumab_FiedlerKelly2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_fremanezumab v1_fremanezumab kabs_fremanezumab q_fremanezumab v2_fremanezumab fab_fremanezumab tlag_fremanezumab theta_q319_weight_power_fremanezumab theta_q319_weight_power_fremanezumab_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL: Central clearance (L/d) | CL | 0.0902 | L/d |
| Vc,iv: Central volume of distribution IV (L)d | V1 | 2.98 | L |
| ka: Absorption rate constant (/d) | kabs | 0.180 | /d |
| Q: Intercompartmental clearance (L/d) | Q | 0.262 | L/d |
| Vp: Peripheral volume of distribution (L) | V2 | 1.72 | L |
| F1: Bioavailability | Fab | 0.658 |  |
| ALAG1: Lag time (d) | tlag | 0.0803 | d |
| theta_q319_weight_power | theta_q319_weight_power | 1.05 |  |
| theta_q319_weight_power | theta_q319_weight_power | 1.53 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters that differ from the nlmixr2lib model by more than 5%: V1; parameters in one model only: F; model values that differ from the nlmixr2lib model's: Vd
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`FiedlerKelly_2019_fremanezumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/FiedlerKelly_2019_fremanezumab.R) (commit `2a61de6bd8`), imported as [`Fremanezumab_FiedlerKelly2019_nlmixr2lib`](drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 0.782, AUC ratio 0.916).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 25.65 | 32.8 | 0.7821 |
| AUC (mg·h/L) | 3.133e+04 | 3.418e+04 | 0.9164 |

<sub>Dose 225 mg, over 3192 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.0902 L/d | 0.00375833 L/h | 1 | ✓ |
| V1 | 2.98 L | 1.88 L | 1.585 | ✗ |
| Q | 0.262 L/d | 0.0109167 L/h | 1 | ✓ |
| V2 | 1.72 L | 1.72 L | 1 | ✓ |
| ka | 0.180 /d | 0.0075 1/h | 1 | ✓ |
| tlag | 0.0803 d | 1.9272 h | 1 | ✓ |
| F | — | 0.658 | — | nlmixr2lib only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Vd | 0.00298 | 0.00188 | 1.585 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: V1; parameters in one model only: F; model values that differ from the nlmixr2lib model's: Vd · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.923). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 32.8, model 25.7); the model does not reproduce the paper's nlmixr2lib agreement note (+2 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — fremanezumab: CL 0.0902 L/d, V1 2.98 L, kabs 0.18 /d, Q 0.262 L/d, V2 1.72 L, Fab 0.658, tlag 0.0803 d.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of f1: bioavailability: this record has none, the second reading 0.658. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL: Central clearance (L/d) | `Q22` · CL | 0.0902 | L/d | 1.044e-09 | m3/s | l/d | llm_confirmed (0.6) | bcp14096-tbl-0002:row2:col1, bcp14096-tbl-0002:row2:col2, bcp14096-tbl-0002:row2:col4 |
| Vc,iv: Central volume of distribution IV (L)d | `Q63` · V1 | 2.98 | L | 0.00298 | m3 | L | boundary_compartment (0.9) | bcp14096-tbl-0002:row4:col1 |
| ka: Absorption rate constant (/d) | `Q49` · kabs | 0.180 | /d | 2.083e-06 | 1/s | 1/d | llm_confirmed (0.6) | bcp14096-tbl-0002:row7:col1, bcp14096-tbl-0002:row7:col2, bcp14096-tbl-0002:row7:col4 |
| Q: Intercompartmental clearance (L/d) | `Q30` · Q | 0.262 | L/d | 3.032e-09 | m3/s | l/d | llm_confirmed (0.6) | bcp14096-tbl-0002:row8:col1 |
| Vp: Peripheral volume of distribution (L) | `Q64` · V2 | 1.72 | L | 0.00172 | m3 | l | boundary_compartment (0.9) | bcp14096-tbl-0002:row9:col1 |
| F1: Bioavailability | `Q40` · Fab | 0.658 |  |  |  |  | llm_confirmed (0.6) | bcp14096-tbl-0002:row10:col1 |
| ALAG1: Lag time (d) | `Q83` · tlag | 0.0803 | d | 6938 | s | d | llm_confirmed (0.6) | bcp14096-tbl-0002:row11:col1 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 1.05 |  |  |  |  |  | bcp14096-tbl-0002:row3:col1, bcp14096-tbl-0002:row3:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 1.53 |  |  |  |  |  | bcp14096-tbl-0002:row6:col1, bcp14096-tbl-0002:row6:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'between‐subject variability' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q63 ('Vc,SC: Central volume of distribution SC (L)e', value '1.88') — already have one for this compound
- dropped unlinked row (NIL): 'Minimum value of the objective function = 73303.561' — extend the ontology if this is a real PK parameter (source ['bcp14096-tbl-0002:row15:col1', 'bcp14096-tbl-0002:row15:col2', 'bcp14096-tbl-0002:row15:col3', 'bcp14096-tbl-0002:row15:col4'])
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Vc,iv: Central volume of distribution IV (L)d' → L (from the paper text: "The table footnote 'c Typical Value for CL = 0.0902 × (Weight/71)1.05' references CL, but the paper text explicitly stat")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=fremanezumab
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- molar mass: none found for 'fremanezumab' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell bcp14096-tbl-0002:row2:col3 = '23.4%CVa , b'
- unparsed cell bcp14096-tbl-0002:row5:col3 = '35.1%CVa , b , f'
- unparsed cell bcp14096-tbl-0002:row7:col3 = '59.0%CVa , b , f'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.923 (12/13 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f1: bioavailability]` |  | 0.658 | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['bcp14096-tbl-0002:row2:col1', 'bcp14096-tbl-0002:row2:col2', 'bcp14096-tbl-0002:row2:col4'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['bcp14096-tbl-0002:row8:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['bcp14096-tbl-0002:row7:col1', 'bcp14096-tbl-0002:row7:col2', 'bcp14096-tbl-0002:row7:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['bcp14096-tbl-0002:row4:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['bcp14096-tbl-0002:row9:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['bcp14096-tbl-0002:row11:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0902 | ['bcp14096-tbl-0002:row2:col1', 'bcp14096-tbl-0002:row2:col2', 'bcp14096-tbl-0002:row2:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00376 L/h | ['bcp14096-tbl-0002:row2:col1', 'bcp14096-tbl-0002:row2:col2', 'bcp14096-tbl-0002:row2:col4'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.98 L | ['bcp14096-tbl-0002:row4:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.72 L | ['bcp14096-tbl-0002:row9:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters that differ from the nlmixr2lib model by more than 5%: V1; parameters in one model only: F; model values that differ from the nlmixr2lib model's: Vd |
| T3_output_variable |  | pass | C_central (measured=fremanezumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 32.8 | 25.65 | 0.7821 | this record's Modelica model vs the nlmixr2lib model of the same paper (FiedlerKelly_2019_fremanezumab) solved in rxode2, same dose 225 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_modelica.zip" download>Fremanezumab_FiedlerKelly2019_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_fmi.zip" download>Fremanezumab_FiedlerKelly2019_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_matlab.zip" download>Fremanezumab_FiedlerKelly2019_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_matlab_simbio.zip" download>Fremanezumab_FiedlerKelly2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_sbml.zip" download>Fremanezumab_FiedlerKelly2019_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_cellml.zip" download>Fremanezumab_FiedlerKelly2019_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_nlmixr2.zip" download>Fremanezumab_FiedlerKelly2019_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 0.658 | 1 |
| input | dosing | `Tlag` | 6938 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.000225 | kg |
| input | model | `Cl` | 1.044e-09 | m3/s |
| input | model | `VdPerKg` | 4.257e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.457e-05 | m3/kg |
| input | model | `k12` | 3.032e-09 | m3/s |
| input | model | `k21` | 3.032e-09 | m3/s |
| input | model | `ka` | 2.083e-06 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Fiedler-Kelly JB, Cohen-Barak O, Morris DN, Ludwig E, Rasamoelisolo M, Shen H et al. Population pharmacokinetic modelling and simulation of fremanezumab in healthy subjects and patients with migraine. British journal of clinical pharmacology 85(12):2721–2733 (2019). [doi:10.1111/bcp.14096](https://doi.org/10.1111/bcp.14096)

**This record:** Pharmacolibrary, model `Fremanezumab_FiedlerKelly2019_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference>

```bibtex
@misc{pharmacolibrary_FremanezumabFiedlerKelly2019reference,
  title  = {{Pharmacolibrary model Fremanezumab_FiedlerKelly2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference},
  note   = {Parameters from doi:10.1111/bcp.14096},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 225 mg, single dose, first-order absorption (ka 0.0075 /h, lag 116 min, F 0.658). Doses in the paper: 225, 675 mg.

<dbs-fmusim paramsurl="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_fremanezumab/Fremanezumab_FiedlerKelly2019_reference/Fremanezumab_FiedlerKelly2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Fremanezumab_FiedlerKelly2019_reference_params.json` · controls `Fremanezumab_FiedlerKelly2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfremanezumab%5D%20Fremanezumab_FiedlerKelly2019_reference&amp;body=Drug%3A%20fremanezumab%0ARecord%3A%20Fremanezumab_FiedlerKelly2019_reference%0APaper%3A%20Fiedler-Kelly_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fremanezumab%2FFremanezumab_FiedlerKelly2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:35 UTC</sub>
