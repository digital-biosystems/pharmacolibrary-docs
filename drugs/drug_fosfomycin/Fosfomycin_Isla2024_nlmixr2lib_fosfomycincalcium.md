<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01X&quot;,&quot;href&quot;:&quot;atc/J01X.md&quot;},{&quot;label&quot;:&quot;fosfomycin&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/&quot;},{&quot;label&quot;:&quot;Isla_2024 \u00b7 nlmixr2lib_fosfomycincalcium&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fosfomycin_Cojutti2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Cojutti_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_Cojutti2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium&quot;,&quot;label&quot;:&quot;Isla_2024_nlmixr2lib_fosfomycincalcium&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Fosfomycin_OrtizZacarias2018_nlmixr2lib_iv&quot;,&quot;label&quot;:&quot;OrtizZacarias_2018_nlmixr2lib_iv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_OrtizZacarias2018_nlmixr2lib_iv.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fosfomycin — `Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<div class="pk-model-meta" hidden drug="fosfomycin" model-id="Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium" status="accepted_with_caveats" stale="false" population="healthy women" measured-compound="fosfomycin" parameterization="apparent" topology="2C"></div>

## Citation
Isla A, Alarcia-Lacalle A, Solinís MÁ, Del Pozo-Rodríguez A, Abajo Z, Cabero M et al. Population pharmacokinetics of oral fosfomycin calcium in healthy women. The Journal of antimicrobial chemotherapy 79(11):2837–2845 (2024).
  ·  DOI: [10.1093/jac/dkae295](https://doi.org/10.1093/jac/dkae295)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Isla_2024_fosfomycinCalcium`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Isla_2024_fosfomycinCalcium.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CRCL = 108, FORM_SYRUP = 0, OCC = 0, WT = 64, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Healthy adult women volunteers with no evidence of significant organic or psychiatric disease, normal clinical laboratory values, normal electrocardiogram and vital signs, and negative hepatitis B / hepatitis C / HIV serology. Non-smokers, not pregnant or breastfeeding, on no prescribed or over-the- · condition Healthy adult women volunteers with no evidence of significant organic or psychiatric disease, normal clinical laboratory values, normal electrocardiogram and vital signs, and negative hepatitis B / hepatitis C / HIV serology. Non-smokers, not pregnant or breastfeeding, on no prescribed or over-the- · n = 24.

**Dosing:** oral.

**Dosed compound ≠ measured compound:** dosed fosfomycin calcium, measured fosfomycin.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium.svg" alt="Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_fosfomycin v1_f_fosfomycin q_f_fosfomycin v2_f_fosfomycin kabs_fosfomycin tlag_fosfomycin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 23.7 | L/h |
| vc | V1/F | 24.4 | L |
| q | Q/F | 4.04 | L/h |
| vp | V2/F | 120.536 | L |
| ka | kabs | 0.15 | 1/h |
| tlag | tlag | 0.84 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.941). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of ka (suspension) = θka1x θka2: this record has 1.17, the second reading none. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 23.7 | L/h | 6.583e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 24.4 | L | 0.0244 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 4.04 | L/h | 1.122e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 120.536 | L | 0.1205 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 0.15 | 1/h | 4.167e-05 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 0.84 | h | 3024 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Isla_2024_fosfomycinCalcium (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell dkae295-T2:row1:col5 = '23.1 (20.5–25.6)'
- unparsed cell dkae295-T2:row3:col1 = 'θV1'
- unparsed cell dkae295-T2:row3:col5 = '24.9 (18.9–32.5)'
- unparsed cell dkae295-T2:row4:col5 = '4.40 (2.56–6.53)'
- unparsed cell dkae295-T2:row5:col1 = 'θV2'
- unparsed cell dkae295-T2:row5:col5 = '5.13 (3.14–16.21)'
- unparsed cell dkae295-T2:row6:col1 = 'θKA1'
- unparsed cell dkae295-T2:row6:col5 = '0.15 (0.12–0.19)'
- unparsed cell dkae295-T2:row7:col1 = 'θKA2'
- unparsed cell dkae295-T2:row7:col5 = '1.15 (0.98–1.42)'
- unparsed cell dkae295-T2:row9:col1 = 'θTLAG1'
- unparsed cell dkae295-T2:row9:col5 = '0.84 (0.81–0.86)'
- unparsed cell dkae295-T2:row10:col1 = 'θTLAG2'
- unparsed cell dkae295-T2:row10:col5 = '0.83 (0.73–0.91)'
- unparsed cell dkae295-T2:row13:col5 = '15.7 (6.3–22.6)'
- unparsed cell dkae295-T2:row14:col5 = '30.8 (10.5–51.6)'
- unparsed cell dkae295-T2:row15:col5 = '32.8 (21.0–44.2)'
- unparsed cell dkae295-T2:row16:col5 = '5.1 (2.1–7.5)'
- unparsed cell dkae295-T2:row17:col5 = '33.8 (27.8–39.4)'
- unparsed cell dkae295-T2:row18:col5 = '63.9 (43.2–83.3)'
- unparsed cell dkae295-T2:row19:col5 = '0.201 (0.128–0.309)'
- unparsed cell dkae295-T2:row20:col4 = '0.198 (0.159–0.229)'
- companion parameter table 3 transcribed (6 record(s))
- LLM selected parameter table(s) 3
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.941 (16/17 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ka (suspension) = θka1x θka2]` | 1.17 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q83 | pass | [time] |  | ['nlmixr2lib:model:tlag'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 23.7 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 24.4 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 121 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=fosfomycin) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 110.4 | 110.4 | 0.9999 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 3000 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 11.97 | 11.97 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 3000 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_modelica.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_fmi.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_matlab.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_matlab_simbio.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_sbml.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_cellml.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_nlmixr2.zip" download>Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-08).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1381 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 3024 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.003 | kg |
| input | model | `Cl` | 6.583e-06 | m3/s |
| input | model | `VdPerKg` | 0.0003486 | m3/kg |
| input | model | `VdpPerKg` | 0.001722 | m3/kg |
| input | model | `k12` | 1.122e-06 | m3/s |
| input | model | `k21` | 1.122e-06 | m3/s |
| input | model | `ka` | 4.167e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Isla A, Alarcia-Lacalle A, Solinís MÁ, Del Pozo-Rodríguez A, Abajo Z, Cabero M et al. Population pharmacokinetics of oral fosfomycin calcium in healthy women. The Journal of antimicrobial chemotherapy 79(11):2837–2845 (2024). [doi:10.1093/jac/dkae295](https://doi.org/10.1093/jac/dkae295)

**This record:** Pharmacolibrary, model `Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium`. <https://pharmacolibrary.github.io/#/drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium>

```bibtex
@misc{pharmacolibrary_FosfomycinIsla2024nlmixr2libfosfomycincalcium,
  title  = {{Pharmacolibrary model Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium},
  note   = {Parameters from doi:10.1093/jac/dkae295},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 3000 mg, single dose, first-order absorption (ka 0.15 /h, lag 50.4 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 3000 mg oral (J01XX01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_params.json` · controls `Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfosfomycin%5D%20Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium&amp;body=Drug%3A%20fosfomycin%0ARecord%3A%20Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium%0APaper%3A%20Isla_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fosfomycin%2FFosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-13 11:16 UTC</sub>
