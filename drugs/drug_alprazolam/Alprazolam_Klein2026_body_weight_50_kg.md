<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05B&quot;,&quot;href&quot;:&quot;atc/N05B.md&quot;},{&quot;label&quot;:&quot;alprazolam&quot;,&quot;href&quot;:&quot;drugs/drug_alprazolam/&quot;},{&quot;label&quot;:&quot;Klein_2026 \u00b7 body_weight_50_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Alprazolam_Klein2026_body_weight_50_kg&quot;,&quot;label&quot;:&quot;Klein_2026_body_weight_50_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Alprazolam_Klein2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Klein_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alprazolam/Alprazolam_Klein2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Witt_2026_RGR&quot;,&quot;label&quot;:&quot;Witt_2026 \u00b7 RGR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_alprazolam/pd_Witt_2026_RGR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# alprazolam — `Alprazolam_Klein2026_body_weight_50_kg`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; parameters in one model only: Q, V2, ka, F">Needs review</span>

> The model does not reproduce the paper's time of the peak (tmax); ka use library defaults, not estimates from this paper (+5 more).

<div class="pk-model-meta" hidden drug="alprazolam" model-id="Alprazolam_Klein2026_body_weight_50_kg" status="needs_review" stale="false" population="adults and adolescents with epilepsy" measured-compound="alprazolam" parameterization="apparent" topology="1C"></div>

## Citation
Klein P, Aungaroon G, Biton V, Liow KK, Phillips S, Wychowski T et al. Pharmacokinetics and tolerability of single-dose Staccato® alprazolam in adolescents with epilepsy, and population pharmacokinetic analysis to support dose selection in adolescents. Epilepsia 67(1):109–119 (2026).
  ·  DOI: [10.1111/epi.18643](https://doi.org/10.1111/epi.18643)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults and adolescents with epilepsy · condition epilepsy · age group mixed · n = 103.

**Dosing:** 2 mg, inhaled, single.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg.svg" alt="Alprazolam_Klein2026_body_weight_50_kg diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_alprazolam auc_alprazolam auclast_alprazolam cl_f_alprazolam v_f_alprazolam t1_2z_alprazolam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| C max, ng/mL | Cmax | 38.27 | ng/mL |
| AUCinf, h.ng/mL | AUC∞ | 281.1 | h.ng/mL |
| AUC0–t, h.ng/mL | AUClast | 270.8 | h.ng/mL |
| CL/F, L/h | CL/F | 7.114 | L/h |
| Vss/F, L | V/F | 67.53 | L |
| t 1/2, h | t1/2z | 6.816 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; parameters in one model only: Q, V2, ka, F

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Klein_2026_alprazolam`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Klein_2026_alprazolam.R) (commit `2a61de6bd8`), imported as [`Alprazolam_Klein2026_nlmixr2lib`](drugs/drug_alprazolam/Alprazolam_Klein2026_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 1.363, AUC ratio 1.877).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.01954 | 0.01434 | 1.363 |
| AUC (mg·h/L) | 0.2721 | 0.145 | 1.877 |

<sub>Dose 2 mg, over 35 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 7.114 L/h | 8.23 L/h | 0.8644 | ✗ |
| V1 | 67.53 L | 36.9 L | 1.83 | ✗ |
| Q | — | 189 L/h | — | nlmixr2lib only |
| V2 | — | 60.3 L | — | nlmixr2lib only |
| ka | — | 5.37 1/h | — | nlmixr2lib only |
| F | — | 0.631 | — | nlmixr2lib only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; parameters in one model only: Q, V2, ka, F">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax); ka use library defaults, not estimates from this paper (+5 more).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement auc differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Cmax, AUC∞ and AUClast), so that value has no SI equivalent. Extracted — alprazolam: Cmax 38.3 ng/mL, AUC∞ 281 h.ng/mL, AUClast 271 h.ng/mL, CL/F 7.11 L/h, V/F 67.5 L, t1/2z 6.82 h.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| C max, ng/mL | `Q32` · Cmax | 38.27 | ng/mL |  |  | ng/ml | space_fold (0.95) | Klein_2026_table_1:row1:col1 |
| AUCinf, h.ng/mL | `Q17` · AUC∞ | 281.1 | h.ng/mL |  |  | h.ng/mL | llm_confirmed (0.6) | Klein_2026_table_1:row2:col1 |
| AUC0–t, h.ng/mL | `Q74` · AUClast | 270.8 | h.ng/mL |  |  | h.ng/mL | llm_corrected (0.6) | Klein_2026_table_1:row3:col1 |
| CL/F, L/h | `Q27` · CL/F | 7.114 | L/h | 1.976e-06 | m3/s | l/h | exact (1) | Klein_2026_table_1:row4:col1 |
| Vss/F, L | `Q76` · V/F | 67.53 | L | 0.06753 | m3 | l | llm (0.6) | Klein_2026_table_1:row6:col1 |
| t 1/2, h | `Q57` · t1/2z | 6.816 | h | 2.454e+04 | s | h | space_fold (0.95) | Klein_2026_table_1:row7:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- unit_dimension_unknown: 'n = 6' (AUC∞)
- unit_dimension_unknown: 'n = 6' (AUClast)
- implicit units: 'AUCinf, h.ng/mL' → h.ng/mL (from the paper text: "The parameter list itself shows 'AUCinf, h.ng/mL = 281.1', and the paper reports AUCinf as plasma exposure of alprazolam")
- implicit units: 'AUC0–t, h.ng/mL' → h.ng/mL (from the paper text: "The parameter list itself shows 'AUC0–t, h.ng/mL = 270.8', consistent with AUC0–t reported in the paper as plasma exposu")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=alprazolam
- population split: 'body weight &lt;50 kg (n = 6)' subgroup of Klein_2026 (paper reports 3 populations: all patients (n = 14), body weight &lt;50 kg (n = 6), body weight ≥50 kg (n = 8))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1
- unparsed cell Klein_2026_table_1:row2:col2 = '278.8 (46.4) a'
- unparsed cell Klein_2026_table_1:row2:col3 = '280.0 (35.8) b'
- unparsed cell Klein_2026_table_1:row4:col2 = '7.174 (46.4) a'
- unparsed cell Klein_2026_table_1:row4:col3 = '7.144 (35.8) b'
- unparsed cell Klein_2026_table_1:row6:col2 = '87.38 (23.8) a'
- unparsed cell Klein_2026_table_1:row6:col3 = '76.82 (29.7) b'
- unparsed cell Klein_2026_table_1:row7:col2 = '8.477 (26.9) a'
- unparsed cell Klein_2026_table_1:row7:col3 = '7.601 (30.1) b'

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (10/10 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 6.816 | 6.58 | 0.9654 | 0.25 | reported t½β |
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  |  |  | ['Klein_2026_table_1:row2:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Klein_2026_table_1:row4:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Klein_2026_table_1:row1:col1'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Klein_2026_table_1:row7:col1'] |
| C5_dimension_Q74 | pass | [time] * [mass] / [length] ** 3 |  |  |  | ['Klein_2026_table_1:row3:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  |  |  | ['Klein_2026_table_1:row6:col1'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 7.11 L/h |  |  | ['Klein_2026_table_1:row4:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 67.5 L |  |  | ['Klein_2026_table_1:row6:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters that differ from the nlmixr2lib model by more than 5%: CL, V1; parameters in one model only: Q, V2, ka, F |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=alprazolam) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict confirmed; agreement 1.0 (10 of 10 compared fields agree); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 1 | a second reader did not contradict the extraction |
| T1_cmax | reference | skipped |  | 1.954e-05 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_agreement_auc | reference | fail | 0.145 | 0.2721 | 1.877 | this record's Modelica model vs the nlmixr2lib model of the same paper (Klein_2026_alprazolam) solved in rxode2, same dose 2 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 0.01434 | 0.01954 | 1.363 | this record's Modelica model vs the nlmixr2lib model of the same paper (Klein_2026_alprazolam) solved in rxode2, same dose 2 mg; pass within 2%, fail beyond 10% |
| T1_t_half_terminal | reference | skipped |  | 6.581 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 6.816 | 6.581 | 0.9655 | reported 6.816 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 8.477 | 6.581 | 0.7763 | reported 8.477 h→SI vs simulated h |
| T1_tmax | reference | skipped |  | 4.068 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | fail | 0.175 | 4.068 | 23.25 | reported 10.5 min→SI vs simulated h |
| T1_tmax | reference | fail | 0.175 | 4.068 | 23.25 | reported 10.5 min→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_modelica.zip" download>Alprazolam_Klein2026_body_weight_50_kg_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_fmi.zip" download>Alprazolam_Klein2026_body_weight_50_kg_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_matlab.zip" download>Alprazolam_Klein2026_body_weight_50_kg_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_matlab_simbio.zip" download>Alprazolam_Klein2026_body_weight_50_kg_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_sbml.zip" download>Alprazolam_Klein2026_body_weight_50_kg_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_cellml.zip" download>Alprazolam_Klein2026_body_weight_50_kg_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_nlmixr2.zip" download>Alprazolam_Klein2026_body_weight_50_kg_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3088 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2e-06 | kg |
| input | model | `Cl` | 1.976e-06 | m3/s |
| input | model | `VdPerKg` | 0.0009647 | m3/kg |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Klein P, Aungaroon G, Biton V, Liow KK, Phillips S, Wychowski T et al. Pharmacokinetics and tolerability of single-dose Staccato® alprazolam in adolescents with epilepsy, and population pharmacokinetic analysis to support dose selection in adolescents. Epilepsia 67(1):109–119 (2026). [doi:10.1111/epi.18643](https://doi.org/10.1111/epi.18643)

**This record:** Pharmacolibrary, model `Alprazolam_Klein2026_body_weight_50_kg`. <https://pharmacolibrary.github.io/#/drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg>

```bibtex
@misc{pharmacolibrary_AlprazolamKlein2026bodyweight50kg,
  title  = {{Pharmacolibrary model Alprazolam_Klein2026_body_weight_50_kg}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg},
  note   = {Parameters from doi:10.1111/epi.18643},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 2 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Dose in the paper: 2 mg.

<dbs-fmusim paramsurl="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_alprazolam/Alprazolam_Klein2026_body_weight_50_kg/Alprazolam_Klein2026_body_weight_50_kg_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Alprazolam_Klein2026_body_weight_50_kg_params.json` · controls `Alprazolam_Klein2026_body_weight_50_kg_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balprazolam%5D%20Alprazolam_Klein2026_body_weight_50_kg&amp;body=Drug%3A%20alprazolam%0ARecord%3A%20Alprazolam_Klein2026_body_weight_50_kg%0APaper%3A%20Klein_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alprazolam%2FAlprazolam_Klein2026_body_weight_50_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 18:11 UTC</sub>
