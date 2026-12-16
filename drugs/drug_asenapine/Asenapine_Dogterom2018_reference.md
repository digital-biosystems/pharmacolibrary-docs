<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;asenapine&quot;,&quot;href&quot;:&quot;drugs/drug_asenapine/&quot;},{&quot;label&quot;:&quot;Dogterom_2018 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Asenapine_Dogterom2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dogterom_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_asenapine/Asenapine_Dogterom2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Asenapine_Dogterom2018_reference&quot;,&quot;label&quot;:&quot;Dogterom_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_asenapine/Asenapine_Dogterom2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# asenapine — `Asenapine_Dogterom2018_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

> The model does not reproduce the paper's terminal half-life (paper 16, model 9.33); t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="asenapine" model-id="Asenapine_Dogterom2018_reference" status="needs_review" stale="false" population="pediatric patients with schizophrenia or bipolar I disorder" measured-compound="asenapine" parameterization="apparent" topology="1C"></div>

## Citation
Dogterom P, Riesenberg R, de Greef R, Dennie J, Johnson M, Pilla Reddy V et al. Asenapine pharmacokinetics and tolerability in a pediatric population. Drug design, development and therapy 12:2677–2693 (2018).
  ·  DOI: [10.2147/DDDT.S171475](https://doi.org/10.2147/DDDT.S171475)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pediatric patients with schizophrenia or bipolar I disorder · condition schizophrenia or bipolar I disorder · age group adolescent · n = 561.

**Dosing:** 1, 2.5, 5, 10 mg, sublingual, multiple, every 12 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference.svg" alt="Asenapine_Dogterom2018_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_asenapine v2_f_asenapine q_f_asenapine v3_f_asenapine kabs_asenapine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cl/F (L/h) | CL/F | 296 | L/h |
| V2/F (L)b | V2/F | 2740 | L |
| Q/F (L/h) | Q/F | 120 | L/h |
| V3/F (L)b | V3/F | 2490 | L |
| KA (hours)b | kabs | 2.98 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Dogterom_2018_asenapine`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Dogterom_2018_asenapine.R) (commit `2a61de6bd8`), imported as [`Asenapine_Dogterom2018_nlmixr2lib`](drugs/drug_asenapine/Asenapine_Dogterom2018_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 0.999, AUC ratio 1.000); 5 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.000311 | 0.000311 | 0.9988 |
| AUC (mg·h/L) | 0.002619 | 0.00262 | 0.9996 |

<sub>Dose 1 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 296 L/h | 296 L/h | 1 | ✓ |
| V1 | 2740 L | 2740 L | 1 | ✓ |
| Q | 120 L/h | 120 L/h | 1 | ✓ |
| V2 | 2490 L | 2490 L | 1 | ✓ |
| ka | 2.98 1/h | 2.98 1/h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.778). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 16, model 9.33); t3_topology_template (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Extracted — asenapine: CL/F 296 L/h, V2/F 2.74e+03 L, Q/F 120 L/h, V3/F 2.49e+03 L, kabs 2.98 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl/f].value`: this record has 296, the second reading 3.09; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cl/F (L/h) | `Q27` · CL/F | 296 | L/h | 8.222e-05 | m3/s | l/h | exact (1) | t3-dddt-12-2677:row2:col1, t3-dddt-12-2677:row2:col2 |
| V2/F (L)b | `Q82` · V2/F | 2740 | L | 2.74 | m3 | L | llm_confirmed (0.6) | t3-dddt-12-2677:row3:col1 |
| Q/F (L/h) | `Q69` · Q/F | 120 | L/h | 3.333e-05 | m3/s | l/h | exact (1) | t3-dddt-12-2677:row4:col1, t3-dddt-12-2677:row4:col2 |
| V3/F (L)b | `Q78` · V3/F | 2490 | L | 2.49 | m3 | L | llm_confirmed (0.6) | t3-dddt-12-2677:row5:col1 |
| KA (hours)b | `Q49` · kabs | 2.98 | 1/h | 0.0008278 | 1/s | 1/h | space_fold (0.95) | t3-dddt-12-2677:row6:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section iiv: 'IIV (Cl/F)' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'Correlation (Cl/F–V2/F)' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'IIV (V2/F)' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'IIV (KA)' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'IIV (F)' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'IIV (RV)' routed out of structural estimates ('Interindividual variability, %CV')
- table section residual_error: 'PK studies' routed out of structural estimates ('Residual variability, %')
- table section residual_error: 'Efficacy studies' routed out of structural estimates ('Residual variability, %')
- implicit units: 'V2/F (L)b' → L (from the paper text: "Table already shows 'V2/F (L)' in the parameter label; volume of distribution in L.")
- implicit units: 'V3/F (L)b' → L (from the paper text: "Table already shows 'V3/F (L)' in the parameter label; volume of distribution in L.")
- implicit units: 'KA (hours)b' → 1/h (from the popPK convention: "KA is a first-order absorption rate constant; table label says 'hours' but rate constants are conventionally in 1/h, con")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=asenapine
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- nonmem_v2_central: 'V2/F (L)b' read as the central volume and 'V3/F (L)b' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- unparsed cell t3-dddt-12-2677:row2:col4 = '296 (283–312)'
- unparsed cell t3-dddt-12-2677:row4:col4 = '120 (91.8–173)'
- unparsed cell t3-dddt-12-2677:row8:col4 = '66.4 (50.2–78.1)'
- unparsed cell t3-dddt-12-2677:row9:col4 = '0.918 (0.881–0.931)'
- unparsed cell t3-dddt-12-2677:row10:col4 = '113 (87.8–137)'
- unparsed cell t3-dddt-12-2677:row12:col4 = '53.1 (42.0–66.8)'
- unparsed cell t3-dddt-12-2677:row13:col4 = '18.5 (13.4–23.4)'
- unparsed cell t3-dddt-12-2677:row15:col4 = '27.9 (25.6–30.3)'
- unparsed cell t3-dddt-12-2677:row16:col4 = '56.0 (51.5–60.9)'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.778 (7/9 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f].value` | 296 | 3.09 | mismatch |
| `gpt-oss-120b` | `parameters[q/f].value` | 120 | 14.3 | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['t3-dddt-12-2677:row2:col1', 't3-dddt-12-2677:row2:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['t3-dddt-12-2677:row6:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['t3-dddt-12-2677:row4:col1', 't3-dddt-12-2677:row4:col2'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['t3-dddt-12-2677:row5:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['t3-dddt-12-2677:row3:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 296 L/h | ['t3-dddt-12-2677:row2:col1', 't3-dddt-12-2677:row2:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 2.74e+03 L | ['t3-dddt-12-2677:row3:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 5 of 5 shared parameters agree with the nlmixr2lib model |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=asenapine) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.778 (7 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.778 | cross-check contradicted by a second reader: verdict disputed; agreement 0.778 (7 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 45 | 3.107e-07 |  | unresolved concentration unit (exp '%CV', sim 'kg/m3') |
| T1_cmax | reference | skipped | 18 | 3.107e-07 |  | unresolved concentration unit (exp '%', sim 'kg/m3') |
| T1_cmax | reference | skipped | 11 | 3.107e-07 |  | unresolved concentration unit (exp '%', sim 'kg/m3') |
| T1_cmax | reference | skipped |  | 3.107e-07 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 3.107e-07 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 3.107e-07 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 3.107e-07 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_agreement_auc | reference | pass | 0.00262 | 0.002619 | 0.9996 | this record's Modelica model vs the nlmixr2lib model of the same paper (Dogterom_2018_asenapine) solved in rxode2, same dose 1 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 0.000311 | 0.000311 | 0.9988 | this record's Modelica model vs the nlmixr2lib model of the same paper (Dogterom_2018_asenapine) solved in rxode2, same dose 1 mg; pass within 2%, fail beyond 10% |
| T1_t_half_terminal | reference | fail | 16 | 9.331 | 0.5832 | reported 16.0 hours→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 32 | 9.331 | 0.2916 | reported 32.0 hours→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 9.331 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | skipped |  | 1.154 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_modelica.zip" download>Asenapine_Dogterom2018_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_fmi.zip" download>Asenapine_Dogterom2018_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_matlab.zip" download>Asenapine_Dogterom2018_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_matlab_simbio.zip" download>Asenapine_Dogterom2018_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_sbml.zip" download>Asenapine_Dogterom2018_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_cellml.zip" download>Asenapine_Dogterom2018_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_nlmixr2.zip" download>Asenapine_Dogterom2018_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2858 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-06 | kg |
| input | model | `Cl` | 8.222e-05 | m3/s |
| input | model | `VdPerKg` | 0.03914 | m3/kg |
| input | model | `VdpPerKg` | 0.03557 | m3/kg |
| input | model | `k12` | 3.333e-05 | m3/s |
| input | model | `k21` | 3.333e-05 | m3/s |
| input | model | `ka` | 0.0008278 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Dogterom P, Riesenberg R, de Greef R, Dennie J, Johnson M, Pilla Reddy V et al. Asenapine pharmacokinetics and tolerability in a pediatric population. Drug design, development and therapy 12:2677–2693 (2018). [doi:10.2147/DDDT.S171475](https://doi.org/10.2147/DDDT.S171475)

**This record:** Pharmacolibrary, model `Asenapine_Dogterom2018_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_asenapine/Asenapine_Dogterom2018_reference>

```bibtex
@misc{pharmacolibrary_AsenapineDogterom2018reference,
  title  = {{Pharmacolibrary model Asenapine_Dogterom2018_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_asenapine/Asenapine_Dogterom2018_reference},
  note   = {Parameters from doi:10.2147/DDDT.S171475},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1 mg, single dose, first-order absorption (ka 2.98 /h, F 1). Doses in the paper: 1, 2.5, 5, 10 mg.

<dbs-fmusim paramsurl="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_asenapine/Asenapine_Dogterom2018_reference/Asenapine_Dogterom2018_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Asenapine_Dogterom2018_reference_params.json` · controls `Asenapine_Dogterom2018_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basenapine%5D%20Asenapine_Dogterom2018_reference&amp;body=Drug%3A%20asenapine%0ARecord%3A%20Asenapine_Dogterom2018_reference%0APaper%3A%20Dogterom_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_asenapine%2FAsenapine_Dogterom2018_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 15:11 UTC</sub>
