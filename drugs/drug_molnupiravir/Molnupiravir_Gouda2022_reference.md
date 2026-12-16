<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;molnupiravir&quot;,&quot;href&quot;:&quot;drugs/drug_molnupiravir/&quot;},{&quot;label&quot;:&quot;Gouda_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Molnupiravir_Bihorel2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Bihorel_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_molnupiravir/Molnupiravir_Bihorel2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Molnupiravir_Bihorel2023_reference&quot;,&quot;label&quot;:&quot;Bihorel_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_molnupiravir/Molnupiravir_Bihorel2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Molnupiravir_Gouda2022_reference&quot;,&quot;label&quot;:&quot;Gouda_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Molnupiravir_Lv2025_reference&quot;,&quot;label&quot;:&quot;Lv_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_molnupiravir/Molnupiravir_Lv2025_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# molnupiravir — `Molnupiravir_Gouda2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; cross_check_disputed (+1 more).

<div class="pk-model-meta" hidden drug="molnupiravir" model-id="Molnupiravir_Gouda2022_reference" status="needs_review" stale="false" population="healthy adults" measured-compound="NHC" parameterization="apparent" topology="1C"></div>

## Citation
Gouda AS, Marzouk HM, Rezk MR, Salem AM, Morsi MI, Nouman EG et al. A validated LC-MS/MS method for determination of antiviral prodrug molnupiravir in human plasma and its application for a pharmacokinetic modeling study in healthy Egyptian volunteers. Journal of chromatography. B, Analytical technologies in the biomedical and life sciences 1206:123363 (2022).
  ·  DOI: [10.1016/j.jchromb.2022.123363](https://doi.org/10.1016/j.jchromb.2022.123363)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

**Dosing:** 800 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed molnupiravir, measured NHC.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference.svg" alt="Molnupiravir_Gouda2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ktr_nhc mtt_nhc kabs_nhc clm_f_nhc v_nhc theta_q319_wt_power_nhc theta_q319_wt_power_nhc_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ktr | ktr | 14.4 | 1/h |
| MTT | MTT | 0.5 | h |
| Ka | kabs | 2.3 | 1/h |
| CL/Fb | CLm/F | 75.2 | L/h |
| Vd/Fb | V | 118.1 | L |
| theta_q319_wt_power | theta_q319_wt_power | 0.75 |  |
| theta_q319_wt_power | theta_q319_wt_power | 1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.188). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; cross_check_disputed (+1 more).**

The base model was simulated, not the covariate effects the record defines. None of the extracted parameters is molnupiravir's own; they describe NHC. Extracted — NHC: ktr 14.4 1/h, MTT 0.5 h, kabs 2.3 1/h, CLm/F 75.2 L/h, V 118 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has NHC, the second reading molnupiravir; it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ktr | `Q306` · ktr | 14.4 | 1/h | 0.004 | 1/s | 1/h | exact (1) | t0020:row2:col2, t0020:row2:col3 |
| MTT | `Q81` · MTT | 0.5 | h | 1800 | s | h | exact (1) | t0020:row3:col2, t0020:row3:col3 |
| Ka | `Q49` · kabs | 2.3 | 1/h | 0.0006389 | 1/s | 1/h | exact (1) | t0020:row4:col2, t0020:row4:col3 |
| CL/Fb | `Q351` · CLm/F | 75.2 | L/h | 2.089e-05 | m3/s | L/h | exact (1) | t0020:row5:col2, t0020:row5:col3 |
| Vd/Fb | `Q61` · V | 118.1 | L | 0.1181 | m3 | L | exact (1) | t0020:row6:col2, t0020:row6:col3 |
| theta_q319_wt_power | `Q900` · theta_q319_wt_power | 0.75 |  |  |  |  |  | t0020:row12:col2 |
| theta_q319_wt_power | `Q900` · theta_q319_wt_power | 1 |  |  |  |  |  | t0020:row13:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table representations disagree for 'Ktr'; source reconciliation required
- table representations disagree for 'MTT'; source reconciliation required
- table representations disagree for 'Ka'; source reconciliation required
- table representations disagree for 'CL/Fb'; source reconciliation required
- table representations disagree for 'Vd/Fb'; source reconciliation required
- table representations disagree for 'BSV on Ktr [% shrinkage]'; source reconciliation required
- table representations disagree for 'BSV on MTT [% shrinkage]'; source reconciliation required
- table representations disagree for 'BSV on Ka [% shrinkage]'; source reconciliation required
- table representations disagree for 'BSV on CL/F [% shrinkage]'; source reconciliation required
- table representations disagree for 'BSV on Vd/F [% shrinkage]'; source reconciliation required
- table representations disagree for 'WT power exponent on CL/F'; source reconciliation required
- table representations disagree for 'WT power exponent on Vd/F'; source reconciliation required
- table representations disagree for 'Proportional error'; source reconciliation required
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Ktr' → 1/h (from the popPK convention: "The text describes Ktr as a 'first order transfer rate constant' governing the transit compartment model. First-order ra")
- implicit units: 'MTT' → h (from the popPK convention: "The text defines MTT as 'mean transit time' and 'average time the drug stays'. Time parameters in population PK are conv")
- implicit units: 'Ka' → 1/h (from the popPK convention: "The text defines Ka as a 'first order absorption rate constant'. First-order rate constants are conventionally expressed")
- implicit units: 'CL/Fb' → L/h (from the paper text: "The text explicitly states: 'The typical value of CL/F for a subject with body weight of 70 kg was 75 L/h' and later 'es")
- implicit units: 'Vd/Fb' → L (from the paper text: "The text explicitly states: 'the Vd/F was 118 L' and later 'Vd/F... 118 L/70 kg'.")
- metabolite nhc: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite volume: 'Vd/Fb' Q63→Q61 for NHC — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=NHC
- template fit: none — only the metabolite is modelled — no parent compartment
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 13/13 row label(s) assigned, 6 linked by role
- molar mass: no plausible PubChem entry for 'NHC' ('N-[(2R,3S,4R,5R)-3,4-dihydroxy-5-(4-(hydroxyamino)-2-oxopyrimidin-1(2H)-yl)tetrahydrofuran-2-yl]acetamide') — left in mass units
- molar mass: none found for 'NHC' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'NHC', not molnupiravir — the review values are the parent's

**Extraction notes:**
- table t0020: unknown_column_role
- table t0020: unparsed_numeric_cell
- table t0020: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.188 (3/16 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/fb]` | 75.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/fb]` |  | 75.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 2.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 2.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ktr]` | 14.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ktr]` |  | 14.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mtt]` | 0.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mtt]` |  | 0.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_wt_power]` | 0.75 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_wt_power]` |  | 0.75 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd/fb]` | 118.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd/fb]` |  | 118.1 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | NHC | molnupiravir | mismatch |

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
| C5_dimension_Q306 | pass | 1 / [time] |  | ['t0020:row2:col2', 't0020:row2:col3'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['t0020:row5:col2', 't0020:row5:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['t0020:row4:col2', 't0020:row4:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['t0020:row6:col2', 't0020:row6:col3'] |
| C5_dimension_Q81 | pass | [time] |  | ['t0020:row3:col2', 't0020:row3:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 118 L | ['t0020:row6:col2', 't0020:row6:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=NHC) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.188 (3 of 16 compared fields agree, 12 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.188 | cross-check contradicted by a second reader: verdict disputed; agreement 0.188 (3 of 16 compared fields agree, 12 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | pass | 0.00364 | 0.004136 | 1.136 | reported 3640.43 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.003827 | 0.004136 | 1.081 | reported 3827.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.003827 | 0.004136 | 1.081 | reported 3827.0 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | pass | 1.1 | 1.085 | 0.9862 | reported 1.1 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 1.1 | 1.085 | 0.9862 | reported 1.1 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_modelica.zip" download>Molnupiravir_Gouda2022_reference_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_fmi.zip" download>Molnupiravir_Gouda2022_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_matlab.zip" download>Molnupiravir_Gouda2022_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_matlab_simbio.zip" download>Molnupiravir_Gouda2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_sbml.zip" download>Molnupiravir_Gouda2022_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_cellml.zip" download>Molnupiravir_Gouda2022_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_nlmixr2.zip" download>Molnupiravir_Gouda2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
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
| input | dosing | `adminMass` | 0.0008 | kg |
| input | model | `Cl` | 2.089e-05 | m3/s |
| input | model | `VdPerKg` | 0.001687 | m3/kg |
| input | model | `ka` | 0.0006389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Gouda AS, Marzouk HM, Rezk MR, Salem AM, Morsi MI, Nouman EG et al. A validated LC-MS/MS method for determination of antiviral prodrug molnupiravir in human plasma and its application for a pharmacokinetic modeling study in healthy Egyptian volunteers. Journal of chromatography. B, Analytical technologies in the biomedical and life sciences 1206:123363 (2022). [doi:10.1016/j.jchromb.2022.123363](https://doi.org/10.1016/j.jchromb.2022.123363)

**This record:** Pharmacolibrary, model `Molnupiravir_Gouda2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference>

```bibtex
@misc{pharmacolibrary_MolnupiravirGouda2022reference,
  title  = {{Pharmacolibrary model Molnupiravir_Gouda2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference},
  note   = {Parameters from doi:10.1016/j.jchromb.2022.123363},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 800 mg, single dose, first-order absorption (ka 2.3 /h, F 1). Dose in the paper: 800 mg.

<dbs-fmusim paramsurl="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_molnupiravir/Molnupiravir_Gouda2022_reference/Molnupiravir_Gouda2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Molnupiravir_Gouda2022_reference_params.json` · controls `Molnupiravir_Gouda2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmolnupiravir%5D%20Molnupiravir_Gouda2022_reference&amp;body=Drug%3A%20molnupiravir%0ARecord%3A%20Molnupiravir_Gouda2022_reference%0APaper%3A%20Gouda_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_molnupiravir%2FMolnupiravir_Gouda2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 14:56 UTC</sub>
