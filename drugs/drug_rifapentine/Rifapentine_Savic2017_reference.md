<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J04A&quot;,&quot;href&quot;:&quot;atc/J04A.md&quot;},{&quot;label&quot;:&quot;rifapentine&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/&quot;},{&quot;label&quot;:&quot;Savic_2017 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rifapentine_Francis2018_reference&quot;,&quot;label&quot;:&quot;Francis_2018_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/Rifapentine_Francis2018_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Rifapentine_Francis2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Francis_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/Rifapentine_Francis2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Gewitz_2021_TTP&quot;,&quot;label&quot;:&quot;Gewitz_2021 \u00b7 TTP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/pd_Gewitz_2021_TTP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Gijasi_2025_PAGE_CFU&quot;,&quot;label&quot;:&quot;Gijasi_2025_PAGE \u00b7 CFU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/pd_Gijasi_2025_PAGE_CFU.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Gijasi_2026_PAGE_CFU&quot;,&quot;label&quot;:&quot;Gijasi_2026_PAGE \u00b7 CFU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/pd_Gijasi_2026_PAGE_CFU.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Radtke_2021_CFU&quot;,&quot;label&quot;:&quot;Radtke_2021 \u00b7 CFU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/pd_Radtke_2021_CFU.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Xu_2024_PAGE_TBIL&quot;,&quot;label&quot;:&quot;Xu_2024_PAGE \u00b7 TBIL&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_rifapentine/pd_Xu_2024_PAGE_TBIL.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# rifapentine — `Rifapentine_Savic2017_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C7 apparent-parameter coherence violated (double correction).

<div class="pk-model-meta" hidden drug="rifapentine" model-id="Rifapentine_Savic2017_reference" status="rejected" stale="false" population="adults with pulmonary tuberculosis" measured-compound="rifapentine" parameterization="apparent" topology="1C"></div>

## Citation
Savic RM, Weiner M, MacKenzie WR, Engle M, Whitworth WC, Johnson JL et al. Defining the optimal dose of rifapentine for pulmonary tuberculosis: Exposure-response relations from two phase II clinical trials. Clinical pharmacology and therapeutics 102(2):321–331 (2017).
  ·  DOI: [10.1002/cpt.634](https://doi.org/10.1002/cpt.634)

## Population and dosing

**Population:** adults with pulmonary tuberculosis · age group adult.

**Dosing:** 700, 1050, 1400 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, CLm/F, V/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_rifapentine v_f_rifapentine kabs_rifapentine clm_f_rifapentine vm_f_rifapentine fab_rifapentine frel_rifapentine age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a_rifapentine fm_rifapentine theta_q22_sex_rifapentine"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L/h) | CL/F | 1.86 | L/h | 40 |
| V/F (L) | V/F | 12.77 | L | 5 |
| ka (h‐1) | kabs | 0.07 | 1/h | 3 |
| CLm/Fm (L/h) | CLm/F | 1.91 | L/h | 44 |
| Vm/Fm (L) | Vm/F | 8.83 | L | 12 |
| Bioavailability of 450‐mg dose with high fat food (reference) | Fab | 1 | reference | 36 |
| Bioavailability of 1200‐mg dose (fraction) relative to reference dose | Frel | 0.74 |  | 8 |
| age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a | age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a | -0.00379 |  | 50 |
| Dose effect (&gt; 600 mg) on fraction metabolized, Fm (fraction) | fm | 1.34 | fraction | 4 |
| theta_q22_sex | theta_q22_sex | 0.81 |  | 36 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_rifapentine/Rifapentine_Savic2017_reference/Rifapentine_Savic2017_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Savic_2017_rifapentine`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Savic_2017_rifapentine.R) (commit `2a61de6bd8`), imported as [`Rifapentine_Savic2017_nlmixr2lib`](drugs/drug_rifapentine/Rifapentine_Savic2017_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 1.86 L/h | — | — | pipeline only |
| V1 | 12.77 L | — | — | pipeline only |
| ka | 0.07 1/h | — | — | pipeline only |
| Vmax | 8.83 L | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.12). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C7 apparent-parameter coherence violated (double correction).**

A reported unit could not be converted (Fab and fm), so that value has no SI equivalent. Extracted — rifapentine: CL/F 1.86 L/h, V/F 12.8 L, kabs 0.07 1/h, CLm/F 1.91 L/h, Vm/F 8.83 L, Fab 1 reference, Frel 0.74, fm 1.34 fraction.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has rifapentine, the second reading unknown; it also differs on 21 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 1.86 | L/h | 5.167e-07 | m3/s | l/h | 40 | exact (1) | cpt634-tbl-0002:row1:col1, cpt634-tbl-0002:row1:col2 |
| V/F (L) | `Q76` · V/F | 12.77 | L | 0.01277 | m3 | l | 5 | exact (1) | cpt634-tbl-0002:row2:col1 |
| ka (h‐1) | `Q49` · kabs | 0.07 | 1/h | 1.944e-05 | 1/s | 1/h | 3 | exact (1) | cpt634-tbl-0002:row3:col1 |
| CLm/Fm (L/h) | `Q351` · CLm/F | 1.91 | L/h | 5.306e-07 | m3/s | l/h | 44 | exact (1) | cpt634-tbl-0002:row4:col1, cpt634-tbl-0002:row4:col2 |
| Vm/Fm (L) | `Q367` · Vm/F | 8.83 | L | 0.00883 | m3 | l | 12 | llm_confirmed (0.6) | cpt634-tbl-0002:row5:col1 |
| Bioavailability of 450‐mg dose with high fat food (reference) | `Q40` · Fab | 1 | reference |  |  |  | 36 | llm_confirmed (0.6) | cpt634-tbl-0002:row6:col1, cpt634-tbl-0002:row6:col2 |
| Bioavailability of 1200‐mg dose (fraction) relative to reference dose | `Q87` · Frel | 0.74 |  |  |  |  | 8 | llm_corrected (0.6) | cpt634-tbl-0002:row9:col1 |
| age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a | `Q900` · age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a | -0.00379 |  |  |  |  | 50 |  | cpt634-tbl-0002:row18:col1 |
| Dose effect (&gt; 600 mg) on fraction metabolized, Fm (fraction) | `Q45` · fm | 1.34 | fraction |  |  | fraction | 4 | llm_confirmed (0.6) | cpt634-tbl-0002:row20:col1 |
| theta_q22_sex | `Q900` · theta_q22_sex | 0.81 |  |  |  |  | 36 |  | cpt634-tbl-0002:row19:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'h‐1' (kabs)
- covariate level 'Age effect on CL (yearly decrease from the median age 31 y)a' → Q900:age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a = -0.00379 (linear_fractional on Q27)
- covariate effect for Q22 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'ka (h‐1)' → 1/h (from the paper text: "The parameter label in the input 'ka (h‐1)' and the description 'Absorption rate constant' indicate the unit is h^-1, wh")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=rifapentine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.12 (3/25 fields) | 22 |

<details><summary>22 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[age_effect_on_cl_yearly_decrease_from_the_median_age_31_y_a]` | -0.00379 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability of 1200‐mg dose (fraction) relative to reference dose]` | 0.74 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability of 450‐mg dose with high fat food]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability of 450‐mg dose with high fat food]` |  | 1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability of 600‐mg dose (fraction) relative to reference dose]` |  | 0.91 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` | 1.86 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 1.86 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm/fm]` | 1.91 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm/fm]` |  | 1.91 | only_one_extracted |
| `gpt-oss-120b` | `parameters[dose effect (&gt; 600 mg) on fraction metabolized, fm]` | 1.34 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[dose effect (&gt; 600 mg) on fraction metabolized, fm]` |  | 1.34 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 0.07 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 0.07 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_age]` |  | -0.00379 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_sex]` | 0.81 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q31_sex]` |  | 0.81 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f]` | 12.77 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f]` |  | 12.77 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vm/fm]` | 8.83 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vm/fm]` |  | 8.83 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | rifapentine | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | rifapentine | unknown | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cpt634-tbl-0002:row1:col1', 'cpt634-tbl-0002:row1:col2'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['cpt634-tbl-0002:row4:col1', 'cpt634-tbl-0002:row4:col2'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['cpt634-tbl-0002:row5:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cpt634-tbl-0002:row3:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['cpt634-tbl-0002:row2:col1'] |
| C7_apparent_coherence | fail | F==1, Fm==1, no molar corr. | Fm=1.34 present with apparent parameterization |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.86 L/h | ['cpt634-tbl-0002:row1:col1', 'cpt634-tbl-0002:row1:col2'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 12.8 L | ['cpt634-tbl-0002:row2:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brifapentine%5D%20Rifapentine_Savic2017_reference&amp;body=Drug%3A%20rifapentine%0ARecord%3A%20Rifapentine_Savic2017_reference%0APaper%3A%20Savic_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rifapentine%2FRifapentine_Savic2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:25 UTC</sub>
