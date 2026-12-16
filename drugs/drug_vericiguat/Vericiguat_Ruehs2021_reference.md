<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01D&quot;,&quot;href&quot;:&quot;atc/C01D.md&quot;},{&quot;label&quot;:&quot;vericiguat&quot;,&quot;href&quot;:&quot;drugs/drug_vericiguat/&quot;},{&quot;label&quot;:&quot;Ruehs_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vericiguat_Ruehs2021_reference&quot;,&quot;label&quot;:&quot;Ruehs_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# vericiguat — `Vericiguat_Ruehs2021_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.0169, model 0.0295); the model does not reproduce the paper's nlmixr2lib agreement auc (paper 1.08, model 0.944) (+4 more).

<div class="pk-model-meta" hidden drug="vericiguat" model-id="Vericiguat_Ruehs2021_reference" status="needs_review" stale="false" population="adults with heart failure and reduced ejection fraction" measured-compound="vericiguat" parameterization="apparent" topology="1C"></div>

## Citation
Ruehs H, Klein D, Frei M, Grevel J, Austin R, Becker C et al. Population Pharmacokinetics and Pharmacodynamics of Vericiguat in Patients with Heart Failure and Reduced Ejection Fraction. Clinical pharmacokinetics 60(11):1407–1421 (2021).
  ·  DOI: [10.1007/s40262-021-01024-y](https://doi.org/10.1007/s40262-021-01024-y)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with heart failure and reduced ejection fraction · condition heart failure · age group adult · n = 454.

**Dosing:** 1.25, 2.5, 5, 10 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference.svg" alt="Vericiguat_Ruehs2021_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_vericiguat v_f_vericiguat kabs_vericiguat v_sex_vericiguat theta_q22_creatinine_power_vericiguat theta_kabs_bodyweight_ka_vericiguat theta_kabs_albumin_power_vericiguat"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F (L/h) | CL/F | 1.3 | L/h | 8.33 | 25.1 (None% RSE) |
| V/F (L) | V/F | 38.9 | L | 12.5 | 21.0 (None% RSE) |
| ka (1/h) | kabs | 1.5 | 1/h | 18.5 | 117 (None% RSE) |
| v_sex | v_sex | 0.850 |  | 4.09 |  |
| theta_q22_creatinine_power | theta_q22_creatinine_power | 0.164 |  | 26.1 |  |
| theta_kabs_bodyweight_ka | theta_kabs_bodyweight_ka | 1.28 |  | 25.2 |  |
| theta_kabs_albumin_power | theta_kabs_albumin_power | 2.37 |  | 26.1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Ruehs_2021_vericiguat`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ruehs_2021_vericiguat.R) (commit `2a61de6bd8`), imported as [`Vericiguat_Ruehs2021_nlmixr2lib`](drugs/drug_vericiguat/Vericiguat_Ruehs2021_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 1.744, AUC ratio 0.877).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.02946 | 0.01689 | 1.744 |
| AUC (mg·h/L) | 0.9435 | 1.076 | 0.8766 |

<sub>Dose 1.25 mg, over 120 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 1.3 L/h | 1.19522 L/h | 1.088 | ✗ |
| V1 | 38.9 L | 34.3 L | 1.134 | ✗ |
| ka | 1.5 1/h | 0.0482734 1/h | 31.07 | ✗ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.64). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.0169, model 0.0295); the model does not reproduce the paper's nlmixr2lib agreement auc (paper 1.08, model 0.944) (+4 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement auc differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — vericiguat: CL/F 1.3 L/h, V/F 38.9 L, kabs 1.5 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has none, the second reading none → none (none); it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 1.3 | L/h | 3.611e-07 | m3/s | l/h | 8.33 | exact (1) | Tab2:row1:col1, Tab2:row1:col2, Tab2:row1:col4, Ruehs_2021_table_1:row0:col1, Ruehs_2021_table_1:row0:col2, Ruehs_2021_table_1:row0:col4 | 25.1 (None% RSE) |
| V/F (L) | `Q76` · V/F | 38.9 | L | 0.0389 | m3 | l | 12.5 | exact (1) | Tab2:row2:col1, Tab2:row2:col2, Tab2:row2:col4, Ruehs_2021_table_1:row2:col1, Ruehs_2021_table_1:row2:col2, Ruehs_2021_table_1:row2:col4 | 21.0 (None% RSE) |
| ka (1/h) | `Q49` · kabs | 1.5 | 1/h | 0.0004167 | 1/s | 1/h | 18.5 | exact (1) | Tab2:row3:col1, Tab2:row3:col2, Tab2:row3:col4, Ruehs_2021_table_1:row3:col1, Ruehs_2021_table_1:row3:col2, Ruehs_2021_table_1:row3:col4 | 117 (None% RSE) |
| v_sex | `Q900` · v_sex | 0.850 |  |  |  |  | 4.09 |  | Tab2:row9:col1, Tab2:row9:col2 |  |
| theta_q22_creatinine_power | `Q900` · theta_q22_creatinine_power | 0.164 |  |  |  |  | 26.1 |  | Tab2:row6:col1, Tab2:row6:col2 |  |
| theta_kabs_bodyweight_ka | `Q900` · theta_kabs_bodyweight_ka | 1.28 |  |  |  |  | 25.2 |  | Tab2:row10:col1, Tab2:row10:col2 |  |
| theta_kabs_albumin_power | `Q900` · theta_kabs_albumin_power | 2.37 |  |  |  |  | 26.1 |  | Tab2:row11:col1, Tab2:row11:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F | Q40 | exact |

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'CL/F (L/h)' routed out of structural estimates ('Inter-individual variabilityCV (%)a')
- table section iiv: 'V/F (L)' routed out of structural estimates ('Inter-individual variabilityCV (%)a')
- table section iiv: 'ka (1/h)' routed out of structural estimates ('Inter-individual variabilityCV (%)a')
- table section iiv: 'CL/F (L/h)' routed out of structural estimates ('Inter-individual variability CV (%)a')
- table section iiv: 'V/F (L)' routed out of structural estimates ('Inter-individual variability CV (%)a')
- table section iiv: 'ka (1/h)' routed out of structural estimates ('Inter-individual variability CV (%)a')
- dropped value-less row: 'θCL,age'
- dropped value-less row: 'θCL,bilirubin'
- covariate level 'θV,sex' → Q900:v_sex = 0.850 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'θF,dose≤1.25 mg' — extend the ontology if this is a real PK parameter (source ['Tab2:row12:col1', 'Tab2:row12:col2'])
- dropped unlinked row (NIL): 'θF,dose=5 mg' — extend the ontology if this is a real PK parameter (source ['Tab2:row13:col1', 'Tab2:row13:col2'])
- dropped unlinked row (NIL): 'θF,dose=10 mg' — extend the ontology if this is a real PK parameter (source ['Tab2:row14:col1', 'Tab2:row14:col2'])
- NIL: refused to back-fill base 'CL/F' from footnote/prose loose number None (source ['Tab2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V/F' from footnote/prose loose number None (source ['Tab2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'kabs' from footnote/prose loose number None (source ['Tab2:footnote']); the table cell was unparseable — needs review
- covariate effect for Q22 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'ka (1/h)' → 1/h (from the paper text: 'The paper text explicitly states: "Population mean estimates (inter-individual variability [%]) for CL/F, V/F, and ka we')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=vericiguat
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row1:col5 = '10.2e'
- unparsed cell Tab2:row2:col5 = '34.7e'
- unparsed cell Tab2:row3:col5 = '35.2e'
- unparsed cell Tab2:row4:col1 = '− 0.418'
- unparsed cell Tab2:row7:col1 = '− 0.072'
- unparsed cell Tab2:row15:col1 = '25.7c'
- unparsed cell Tab2:row15:col5 = '8.4f'
- unparsed cell Tab2:row16:col1 = '7.27d'
- unparsed cell Tab2:row16:col5 = '8.4f'
- unparsed cell Ruehs_2021_table_1:row0:col5 = '6.18d'
- unparsed cell Ruehs_2021_table_1:row2:col5 = '19.5d'
- unparsed cell Ruehs_2021_table_1:row3:col5 = '37.2d'
- unparsed cell Ruehs_2021_table_1:row4:col1 = '26.02b'
- unparsed cell Ruehs_2021_table_1:row4:col5 = '8.91e'
- unparsed cell Ruehs_2021_table_1:row5:col1 = '7.81c'
- unparsed cell Ruehs_2021_table_1:row5:col5 = '8.91e'
- companion parameter table 1 transcribed (16 record(s), model stage 'base')
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.64 (16/25 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` |  | 1.08 | only_one_extracted |
| `gpt-oss-120b` | `model.links` | [] | [['none', 'none', 'none']] | mismatch |
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[f]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v_f_sex_v]` |  | 0.850 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[v_sex]` | 0.850 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θf,dose=5 mg]` |  | 0.867 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θf,dose≤1.25 mg]` |  | 1.08 | only_one_extracted |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Tab2:row1:col1', 'Tab2:row1:col2', 'Tab2:row1:col4', 'Ruehs_2021_table_1:row0:col1', 'Ruehs_2021_table_1:row0:col2', 'Ruehs_2021_table_1:row0:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row3:col1', 'Tab2:row3:col2', 'Tab2:row3:col4', 'Ruehs_2021_table_1:row3:col1', 'Ruehs_2021_table_1:row3:col2', 'Ruehs_2021_table_1:row3:col4'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col4', 'Ruehs_2021_table_1:row2:col1', 'Ruehs_2021_table_1:row2:col2', 'Ruehs_2021_table_1:row2:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.3 L/h | ['Tab2:row1:col1', 'Tab2:row1:col2', 'Tab2:row1:col4', 'Ruehs_2021_table_1:row0:col1', 'Ruehs_2021_table_1:row0:col2', 'Ruehs_2021_table_1:row0:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 38.9 L | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col4', 'Ruehs_2021_table_1:row2:col1', 'Ruehs_2021_table_1:row2:col2', 'Ruehs_2021_table_1:row2:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=vericiguat) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.64 (16 of 25 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.64 | cross-check contradicted by a second reader: verdict disputed; agreement 0.64 (16 of 25 compared fields agree, 6 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_auc | reference | fail | 1.076 | 0.9435 | 0.8766 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ruehs_2021_vericiguat) solved in rxode2, same dose 1.25 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 0.01689 | 0.02946 | 1.744 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ruehs_2021_vericiguat) solved in rxode2, same dose 1.25 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_modelica.zip" download>Vericiguat_Ruehs2021_reference_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_fmi.zip" download>Vericiguat_Ruehs2021_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_matlab.zip" download>Vericiguat_Ruehs2021_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_matlab_simbio.zip" download>Vericiguat_Ruehs2021_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_sbml.zip" download>Vericiguat_Ruehs2021_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_cellml.zip" download>Vericiguat_Ruehs2021_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_nlmixr2.zip" download>Vericiguat_Ruehs2021_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4264 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1.25e-06 | kg |
| input | model | `Cl` | 3.611e-07 | m3/s |
| input | model | `VdPerKg` | 0.0005557 | m3/kg |
| input | model | `ka` | 0.0004167 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ruehs H, Klein D, Frei M, Grevel J, Austin R, Becker C et al. Population Pharmacokinetics and Pharmacodynamics of Vericiguat in Patients with Heart Failure and Reduced Ejection Fraction. Clinical pharmacokinetics 60(11):1407–1421 (2021). [doi:10.1007/s40262-021-01024-y](https://doi.org/10.1007/s40262-021-01024-y)

**This record:** Pharmacolibrary, model `Vericiguat_Ruehs2021_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference>

```bibtex
@misc{pharmacolibrary_VericiguatRuehs2021reference,
  title  = {{Pharmacolibrary model Vericiguat_Ruehs2021_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference},
  note   = {Parameters from doi:10.1007/s40262-021-01024-y},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1.25 mg, single dose, first-order absorption (ka 1.5 /h, F 1). Doses in the paper: 1.25, 2.5, 5, 10 mg.

<dbs-fmusim paramsurl="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_vericiguat/Vericiguat_Ruehs2021_reference/Vericiguat_Ruehs2021_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Vericiguat_Ruehs2021_reference_params.json` · controls `Vericiguat_Ruehs2021_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvericiguat%5D%20Vericiguat_Ruehs2021_reference&amp;body=Drug%3A%20vericiguat%0ARecord%3A%20Vericiguat_Ruehs2021_reference%0APaper%3A%20Ruehs_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vericiguat%2FVericiguat_Ruehs2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 10:33 UTC</sub>
