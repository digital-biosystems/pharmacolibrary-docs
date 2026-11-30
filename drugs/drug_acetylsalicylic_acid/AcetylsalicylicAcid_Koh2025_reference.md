<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A01A&quot;,&quot;href&quot;:&quot;atc/A01A.md&quot;},{&quot;label&quot;:&quot;acetylsalicylic acid&quot;,&quot;href&quot;:&quot;drugs/drug_acetylsalicylic_acid/&quot;},{&quot;label&quot;:&quot;Koh_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AcetylsalicylicAcid_Koh2025_reference&quot;,&quot;label&quot;:&quot;Koh_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;AcetylsalicylicAcid_Shi2008_reference&quot;,&quot;label&quot;:&quot;Shi_2008_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Shi2008_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;AcetylsalicylicAcid_Bayoumy2025_reference&quot;,&quot;label&quot;:&quot;Bayoumy_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Bayoumy2025_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;AcetylsalicylicAcid_Dziubina2026_reference&quot;,&quot;label&quot;:&quot;Dziubina_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Dziubina2026_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;AcetylsalicylicAcid_Thoueille2023_reference&quot;,&quot;label&quot;:&quot;Thoueille_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Thoueille2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# acetylsalicylic acid — `AcetylsalicylicAcid_Koh2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T3_param_coverage.

<div class="pk-model-meta" hidden drug="acetylsalicylic acid" model-id="AcetylsalicylicAcid_Koh2025_reference" status="needs_review" stale="false" population="healthy Korean adults" measured-compound="acetylsalicylic_acid" parameterization="apparent" topology="1C"></div>

## Citation
Koh J, Khwarg J, Yu KS, Lee S, Jang IJ, Lee S. Population Pharmacokinetic and Pharmacodynamic Modeling of Enteric-Coated Aspirin Capsule and Tablet Formulations in Healthy Subjects. Drug design, development and therapy 19:7853–7863 (2025).
  ·  DOI: [10.2147/DDDT.S533428](https://doi.org/10.2147/DDDT.S533428)

## Population and dosing

**Population:** healthy Korean adults · age group adult.

**Dosing:** 100 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, CLm/F, Q/F, V1/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference.svg" alt="AcetylsalicylicAcid_Koh2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fr_acetylsalicylic_acid kabs_acetylsalicylic_acid tlag_acetylsalicylic_acid kcomp_acetylsalicylic_acid clm_f_acetylsalicylic_acid q_f_acetylsalicylic_acid v3_f_acetylsalicylic_acid v1_f_acetylsalicylic_acid cl_f_acetylsalicylic_acid"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| fr | FR | 0.69 |  | 4.99 | 0.29 (16.5% RSE) |
| ka capsule (h−1) | kabs | 0.22 | h−1 | 21.8 | 1.09 (14.7% RSE) |
| Lag0 (h) | tlag | 2.81 | h | 8.26 |  |
| k23 (h−1) | kcomp | 2.32 | h−1 | 4.11 | 0.27 (15% RSE) |
| CLm/F (L/h) | CLm/F | 2.76 | L/h | 3.86 | 0.24 (11.9% RSE) |
| Q/F (L/h) | Q/F | 0.08 | L/h |  |  |
| V3/F (L) | V3/F | 23.51 | L | 12.3 |  |
| V5/F (L) | V1/F | 1.98 | L |  |  |
| CL/F [L/h/kg] | CL/F | 36.5 | L/h/kg |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.481). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T3_param_coverage.**

Extracted — acetylsalicylic acid: FR 0.69, kabs 0.22 h−1, tlag 2.81 h, kcomp 2.32 h−1, CLm/F 2.76 L/h, Q/F 0.08 L/h, V3/F 23.5 L, V1/F 1.98 L, … (+1).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has acetylsalicylic_acid, the second reading unknown; it also differs on 13 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| fr | `Q43` · FR | 0.69 |  |  |  |  | 4.99 | exact (1) | t0001:row2:col1 | 0.29 (16.5% RSE) |
| ka capsule (h−1) | `Q49` · kabs | 0.22 | h−1 | 6.111e-05 | 1/s | 1/h | 21.8 | llm_confirmed (0.6) | t0001:row3:col1 | 1.09 (14.7% RSE) |
| Lag0 (h) | `Q83` · tlag | 2.81 | h | 1.012e+04 | s | h | 8.26 | llm (0.6) | t0001:row6:col1 |  |
| k23 (h−1) | `Q48` · kcomp | 2.32 | h−1 | 0.0006444 | 1/s | 1/h | 4.11 | exact (1) | t0001:row7:col1 | 0.27 (15% RSE) |
| CLm/F (L/h) | `Q351` · CLm/F | 2.76 | L/h | 7.667e-07 | m3/s | l/h | 3.86 | exact (1) | t0001:row11:col1 | 0.24 (11.9% RSE) |
| Q/F (L/h) | `Q69` · Q/F | 0.08 | L/h | 2.222e-08 | m3/s | l/h |  | exact (1) | t0001:row13:col1 |  |
| V3/F (L) | `Q78` · V3/F | 23.51 | L | 0.02351 | m3 | l | 12.3 | exact (1) | t0001:row14:col1 |  |
| V5/F (L) | `Q290` · V1/F | 1.98 | L | 0.00198 | m3 | l |  | llm (0.6) | t0001:row16:col1 |  |
| CL/F [L/h/kg] | `Q27` · CL/F | 36.5 | L/h/kg | 0.0007097 | m3/s | L/h |  | review_gapfill (0.7) | Dziubina_2026:review |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section residual_error: 'Proportional error (ASA)' routed out of structural estimates ('Residual error')
- table section residual_error: 'Proportional error (SA)' routed out of structural estimates ('Residual error')
- table section residual_error: 'Additive error (TXB2)' routed out of structural estimates ('Residual error')
- dropped duplicate Q49 ('ka tablet (h−1)', value '0.053') — already have one for this compound
- dropped unlinked row (NIL): 'Tk0 (h)' — extend the ontology if this is a real PK parameter (source ['t0001:row5:col1'])
- dropped duplicate Q48 ('k24 (h−1)', value '0.57') — already have one for this compound
- dropped duplicate Q48 ('k34 (h−1)', value '2.97') — already have one for this compound
- routed 'βweight_k34' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'βweight_CLm' — extend the ontology if this is a real PK parameter (source ['t0001:row12:col1'])
- dropped unlinked row (NIL): 'V4/F (L)' — extend the ontology if this is a real PK parameter (source ['t0001:row15:col1'])
- dropped PD-category row 'R0 (μg/L)' → Q336 (R0, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['t0001:row17:col1'])
- dropped PD-category row 'kout (h−1)' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['t0001:row18:col1'])
- dropped PD-category row 'Imax' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['t0001:row19:col1'])
- dropped PD-category row 'IC50 (mol/L)' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['t0001:row20:col1'])
- dropped PD-category row 'Gamma' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['t0001:row21:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=acetylsalicylic_acid
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- gap-filled Q27 (CL/F) from Dziubina_2026's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.481 (13/27 fields) | 14 |

<details><summary>14 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['acetylsalicylic_acid', 'salicylic_acid', 'metabolism']] | [['acetylsalicylic_acid', 'salicylic_acid', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[k23]` | 2.32 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k23]` |  | 2.32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k24]` | 0.57 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka capsule]` | 0.22 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka capsule]` |  | 0.22 | only_one_extracted |
| `gpt-oss-120b` | `parameters[lag0]` | 2.81 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[lag0]` |  | 2.81 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3/f]` | 23.51 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3/f]` |  | 23.51 | only_one_extracted |
| `gpt-oss-120b` | `parameters[βweight_clm]` |  | 1.42 | only_one_extracted |
| `gpt-oss-120b` | `parameters[βweight_k34]` | 1.31 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | acetylsalicylic_acid | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | acetylsalicylic_acid | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Dziubina_2026:review'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['t0001:row16:col1'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['t0001:row11:col1'] |
| C5_dimension_Q48 | pass | 1 / [time] |  | ['t0001:row7:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['t0001:row3:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['t0001:row13:col1'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['t0001:row14:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['t0001:row6:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 2.55e+03 L/h | ['Dziubina_2026:review'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 1.98 L | ['t0001:row16:col1'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=acetylsalicylic_acid) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | fail | 6 scholar param(s) emitted or defaulted | 5 covered | neither emitted nor in defaulted[]: ['kcomp'] |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified | LLM adjudication → deterministic rule |
| X1_cross_check | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_modelica.zip" download>AcetylsalicylicAcid_Koh2025_reference_modelica.zip</a> <span class="pk-size">(5.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_fmi.zip" download>AcetylsalicylicAcid_Koh2025_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_matlab.zip" download>AcetylsalicylicAcid_Koh2025_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_matlab_simbio.zip" download>AcetylsalicylicAcid_Koh2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_sbml.zip" download>AcetylsalicylicAcid_Koh2025_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_cellml.zip" download>AcetylsalicylicAcid_Koh2025_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1802 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 1.012e+04 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 7.667e-07 | m3/s |
| input | model | `VdPerKg` | 2.829e-05 | m3/kg |
| input | model | `ka` | 6.111e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Koh J, Khwarg J, Yu KS, Lee S, Jang IJ, Lee S. Population Pharmacokinetic and Pharmacodynamic Modeling of Enteric-Coated Aspirin Capsule and Tablet Formulations in Healthy Subjects. Drug design, development and therapy 19:7853–7863 (2025). [doi:10.2147/DDDT.S533428](https://doi.org/10.2147/DDDT.S533428)

**This record:** Pharmacolibrary, model `AcetylsalicylicAcid_Koh2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference>

```bibtex
@misc{pharmacolibrary_AcetylsalicylicAcidKoh2025reference,
  title  = {{Pharmacolibrary model AcetylsalicylicAcid_Koh2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference},
  note   = {Parameters from doi:10.2147/DDDT.S533428},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.22 /h, lag 169 min, F 1). Dose in the paper: 100 mg.

<dbs-fmusim paramsurl="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference/AcetylsalicylicAcid_Koh2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `AcetylsalicylicAcid_Koh2025_reference_params.json` · controls `AcetylsalicylicAcid_Koh2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bacetylsalicylic_acid%5D%20AcetylsalicylicAcid_Koh2025_reference&body=Drug%3A%20acetylsalicylic_acid%0ARecord%3A%20AcetylsalicylicAcid_Koh2025_reference%0APaper%3A%20Koh_2025%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_acetylsalicylic_acid/AcetylsalicylicAcid_Koh2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-22 12:53 UTC</sub>
