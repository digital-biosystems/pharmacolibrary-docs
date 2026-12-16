<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C02K&quot;,&quot;href&quot;:&quot;atc/C02K.md&quot;},{&quot;label&quot;:&quot;sotatercept&quot;,&quot;href&quot;:&quot;drugs/drug_sotatercept/&quot;},{&quot;label&quot;:&quot;Ait-Oudhia_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sotatercept_AitOudhia2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ait-Oudhia_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sotatercept/Sotatercept_AitOudhia2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sotatercept_AitOudhia2024_reference&quot;,&quot;label&quot;:&quot;Ait-Oudhia_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Ait_Oudhia_2025_PVR&quot;,&quot;label&quot;:&quot;Ait-Oudhia_2025 \u00b7 PVR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_sotatercept/pd_Ait_Oudhia_2025_PVR.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ait_Oudhia_2025_Hgb&quot;,&quot;label&quot;:&quot;Ait-Oudhia_2025 \u00b7 Hgb&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_sotatercept/pd_Ait_Oudhia_2025_Hgb.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sotatercept — `Sotatercept_AitOudhia2024_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: model values that differ from the nlmixr2lib model's: F · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> F use library defaults, not estimates from this paper; the model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.0671, model 0.0917) (+5 more).

<div class="pk-model-meta" hidden drug="sotatercept" model-id="Sotatercept_AitOudhia2024_reference" status="needs_review" stale="false" population="healthy participants and patients with pulmonary arterial hypertension" measured-compound="sotatercept" parameterization="mechanistic" topology="2C"></div>

## Citation
Ait-Oudhia S, Jaworowicz D, Hu Z, Bihorel S, Hu S, Balasubrahmanyam B et al. Population pharmacokinetic modeling of sotatercept in healthy participants and patients with pulmonary arterial hypertension. CPT: pharmacometrics & systems pharmacology 13(8):1380–1393 (2024).
  ·  DOI: [10.1002/psp4.13166](https://doi.org/10.1002/psp4.13166)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy participants and patients with pulmonary arterial hypertension · condition pulmonary arterial hypertension · age group adult · n = 350.

**Dosing:** 0.7, 2.1, 70, 210 mg, intravenous, subcutaneous, multiple, every 21 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 3 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference.svg" alt="Sotatercept_AitOudhia2024_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_sotatercept v1_sotatercept q_sotatercept v2_sotatercept kabs_sotatercept fab_sotatercept theta_q319_body_weight_power_sotatercept theta_q319_albumin_power_sotatercept theta_q319_body_weight_power_sotatercept_2"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL | CL | 0.177 | L/day | 16.9 |
| VC | V1 | 3.60 | L | 31.0 |
| Q | Q | 0.487 | L/day |  |
| VP | V2 | 1.71 | L | 28.2 |
| KA | kabs | 0.273 | 1/day | 24.2 |
| F1 | Fab | 0.659 |  | 26.3 |
| theta_q319_body_weight_power | theta_q319_body_weight_power | 11.9 |  |  |
| theta_q319_albumin_power | theta_q319_albumin_power | 24.2 |  |  |
| theta_q319_body_weight_power | theta_q319_body_weight_power | 11.8 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- model values that differ from the nlmixr2lib model's: F
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`AitOudhia_2024_sotatercept`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/AitOudhia_2024_sotatercept.R) (commit `2a61de6bd8`), imported as [`Sotatercept_AitOudhia2024_nlmixr2lib`](drugs/drug_sotatercept/Sotatercept_AitOudhia2024_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 1.366, AUC ratio 1.366).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.09166 | 0.06712 | 1.366 |
| AUC (mg·h/L) | 79.13 | 57.95 | 1.366 |

<sub>Dose 0.7 mg, over 2016 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.177 L/day | 0.007375 L/h | 1 | ✓ |
| V1 | 3.60 L | 3.6 L | 1 | ✓ |
| Q | 0.487 L/day | 0.0202917 L/h | 1 | ✓ |
| V2 | 1.71 L | 1.71 L | 1 | ✓ |
| ka | 0.273 1/day | 0.011375 1/h | 1 | ✓ |
| F | 0.659 | 0.659 | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| F | 0.9 | 0.659 | 1.366 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: model values that differ from the nlmixr2lib model's: F · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.579). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**F use library defaults, not estimates from this paper; the model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.0671, model 0.0917) (+5 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement auc differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — sotatercept: CL 0.177 L/day, V1 3.6 L, Q 0.487 L/day, V2 1.71 L, kabs 0.273 1/day, Fab 0.659.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl].rse_percent`: this record has 16.9, the second reading none; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 0.177 | L/day | 2.049e-09 | m3/s | L/h | 16.9 | exact (1) | psp413166-tbl-0002:row2:col2, psp413166-tbl-0002:row2:col3, psp413166-tbl-0002:row2:col6 |
| VC | `Q63` · V1 | 3.60 | L | 0.0036 | m3 | L | 31.0 | exact (1) | psp413166-tbl-0002:row5:col2, psp413166-tbl-0002:row5:col3, psp413166-tbl-0002:row5:col6 |
| Q | `Q30` · Q | 0.487 | L/day | 5.637e-09 | m3/s | L/h |  | exact (1) | psp413166-tbl-0002:row7:col2, psp413166-tbl-0002:row7:col3 |
| VP | `Q64` · V2 | 1.71 | L | 0.00171 | m3 | L | 28.2 | exact (1) | psp413166-tbl-0002:row8:col2, psp413166-tbl-0002:row8:col3, psp413166-tbl-0002:row8:col6 |
| KA | `Q49` · kabs | 0.273 | 1/day | 3.16e-06 | 1/s | 1/h | 24.2 | exact (1) | psp413166-tbl-0002:row9:col1, psp413166-tbl-0002:row9:col2, psp413166-tbl-0002:row9:col3, psp413166-tbl-0002:row9:col6 |
| F1 | `Q40` · Fab | 0.659 |  | 0.659 |  |  | 26.3 | exact (1) | psp413166-tbl-0002:row10:col2, psp413166-tbl-0002:row10:col3, psp413166-tbl-0002:row10:col6 |
| theta_q319_body_weight_power | `Q900` · theta_q319_body_weight_power | 11.9 |  |  |  |  |  |  | psp413166-tbl-0002:row3:col1, psp413166-tbl-0002:row3:col2 |
| theta_q319_albumin_power | `Q900` · theta_q319_albumin_power | 24.2 |  |  |  |  |  |  | psp413166-tbl-0002:row4:col1, psp413166-tbl-0002:row4:col2 |
| theta_q319_body_weight_power | `Q900` · theta_q319_body_weight_power | 11.8 |  |  |  |  |  |  | psp413166-tbl-0002:row6:col1, psp413166-tbl-0002:row6:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- column 'parameter, definition and (unit)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Minimum value of the objective function = −6707.007; Condition number = 124' — extend the ontology if this is a real PK parameter (source ['psp413166-tbl-0002:row13:col1', 'psp413166-tbl-0002:row13:col2', 'psp413166-tbl-0002:row13:col3', 'psp413166-tbl-0002:row13:col4', 'psp413166-tbl-0002:row13:col5', 'psp413166-tbl-0002:row13:col6', 'psp413166-tbl-0002:row13:col7'])
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'CL' → L/day (from the paper text: 'The text explicitly states typical values for CL are 0.135, 0.177, and 0.237 L/day for subjects with BWs of 50, 70, and ')
- implicit units: 'VC' → L (from the paper text: 'The text explicitly states typical values for VC are 2.55, 3.60, and 5.18 L for subjects with BWs of 50, 70, and 100 kg.')
- implicit units: 'Q' → L/day (from the popPK convention: 'Since the time unit established for the model is days (evidenced by CL being in L/day), the intercompartmental clearance')
- implicit units: 'VP' → L (from the popPK convention: 'VP is a volume of distribution parameter, which is conventionally expressed in liters (L), consistent with the unit for ')
- implicit units: 'KA' → 1/day (from the popPK convention: 'KA is a first-order absorption rate constant. Since the clearance (CL) is modeled in L/day, the time basis for the model')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=sotatercept
- molar mass: none found for 'sotatercept' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell psp413166-tbl-0002:row2:col4 = '0.176 (0.150, 0.200)'
- unparsed cell psp413166-tbl-0002:row2:col5 = '28.3 %CV'
- unparsed cell psp413166-tbl-0002:row2:col7 = '28.2 %CV (23.1%, 32.8%)'
- unparsed cell psp413166-tbl-0002:row3:col3 = '0.809 (0.604, 1.00)'
- unparsed cell psp413166-tbl-0002:row4:col3 = '−0.851 (−1.27, −0.454)'
- unparsed cell psp413166-tbl-0002:row5:col4 = '3.61 (3.25, 4.11)'
- unparsed cell psp413166-tbl-0002:row5:col5 = '24.7 %CV'
- unparsed cell psp413166-tbl-0002:row5:col7 = '24.0 %CV (15.3%, 31.7%)'
- unparsed cell psp413166-tbl-0002:row6:col3 = '0.999 (0.732, 1.25)'
- unparsed cell psp413166-tbl-0002:row7:col4 = '0.476 (0.239, 0.677)'
- unparsed cell psp413166-tbl-0002:row8:col4 = '1.66 (0.740, 2.24)'
- unparsed cell psp413166-tbl-0002:row8:col5 = '73.3 %CV'
- unparsed cell psp413166-tbl-0002:row8:col7 = '81.9 %CV (52.9%, 188.2%)'
- unparsed cell psp413166-tbl-0002:row9:col4 = '0.275 (0.199, 0.371)'
- unparsed cell psp413166-tbl-0002:row9:col5 = '60.4 %CV'
- unparsed cell psp413166-tbl-0002:row9:col7 = '60.4 %CV (41.6%, 77.3%)'
- unparsed cell psp413166-tbl-0002:row10:col4 = '0.657 (0.557, 0.745)'
- unparsed cell psp413166-tbl-0002:row10:col5 = '11.9 %CV d'
- unparsed cell psp413166-tbl-0002:row10:col7 = '11.9 %CV (5.8%, 19.8%)'
- unparsed cell psp413166-tbl-0002:row11:col4 = '0.0574 (0.0376, 0.0838)'
- unparsed cell psp413166-tbl-0002:row11:col5 = '0.239 SD e'
- unparsed cell psp413166-tbl-0002:row11:col7 = '0.240 SD (0.194, 0.289)'
- unparsed cell psp413166-tbl-0002:row12:col4 = '0.0357 (0.0279, 0.0456)'
- unparsed cell psp413166-tbl-0002:row12:col5 = '0.189 SD e'
- unparsed cell psp413166-tbl-0002:row12:col7 = '0.189 SD (0.167, 0.214)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.579 (11/19 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[cl].rse_percent` | 16.9 |  | mismatch |
| `gpt-oss-120b` | `parameters[exponent_of_baseline_albumin_effect_a]` | 24.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f1].rse_percent` | 26.3 |  | mismatch |
| `gpt-oss-120b` | `parameters[ka].rse_percent` | 24.2 |  | mismatch |
| `gpt-oss-120b` | `parameters[theta_q38_albumin_power]` |  | 24.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc].rse_percent` | 31.0 |  | mismatch |
| `gpt-oss-120b` | `parameters[vp].rse_percent` | 28.2 |  | mismatch |

</details>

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
| C1_half_life_beta | pass | 22 | 21.64 | 0.9838 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['psp413166-tbl-0002:row2:col2', 'psp413166-tbl-0002:row2:col3', 'psp413166-tbl-0002:row2:col6'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['psp413166-tbl-0002:row7:col2', 'psp413166-tbl-0002:row7:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['psp413166-tbl-0002:row9:col1', 'psp413166-tbl-0002:row9:col2', 'psp413166-tbl-0002:row9:col3', 'psp413166-tbl-0002:row9:col6'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['psp413166-tbl-0002:row5:col2', 'psp413166-tbl-0002:row5:col3', 'psp413166-tbl-0002:row5:col6'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['psp413166-tbl-0002:row8:col2', 'psp413166-tbl-0002:row8:col3', 'psp413166-tbl-0002:row8:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.177 |  |  | ['psp413166-tbl-0002:row2:col2', 'psp413166-tbl-0002:row2:col3', 'psp413166-tbl-0002:row2:col6'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00737 L/h |  |  | ['psp413166-tbl-0002:row2:col2', 'psp413166-tbl-0002:row2:col3', 'psp413166-tbl-0002:row2:col6'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.6 L |  |  | ['psp413166-tbl-0002:row5:col2', 'psp413166-tbl-0002:row5:col3', 'psp413166-tbl-0002:row5:col6'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.71 L |  |  | ['psp413166-tbl-0002:row8:col2', 'psp413166-tbl-0002:row8:col3', 'psp413166-tbl-0002:row8:col6'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | model values that differ from the nlmixr2lib model's: F |
| T3_output_variable |  | pass | C_central (measured=sotatercept) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_agreement_auc | reference | fail | 57.95 | 79.13 | 1.366 | this record's Modelica model vs the nlmixr2lib model of the same paper (AitOudhia_2024_sotatercept) solved in rxode2, same dose 0.7 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 0.06712 | 0.09166 | 1.366 | this record's Modelica model vs the nlmixr2lib model of the same paper (AitOudhia_2024_sotatercept) solved in rxode2, same dose 0.7 mg; pass within 2%, fail beyond 10% |
| T1_t_half_beta | reference | skipped |  | 519.4 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 528 | 519.4 | 0.9838 | reported 22.0 days→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 528 | 519.4 | 0.9838 | reported 22.0 days→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 519.4 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_modelica.zip" download>Sotatercept_AitOudhia2024_reference_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_fmi.zip" download>Sotatercept_AitOudhia2024_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_matlab.zip" download>Sotatercept_AitOudhia2024_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_matlab_simbio.zip" download>Sotatercept_AitOudhia2024_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_sbml.zip" download>Sotatercept_AitOudhia2024_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_cellml.zip" download>Sotatercept_AitOudhia2024_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_nlmixr2.zip" download>Sotatercept_AitOudhia2024_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-07 | kg |
| input | model | `Cl` | 2.049e-09 | m3/s |
| input | model | `VdPerKg` | 5.143e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.443e-05 | m3/kg |
| input | model | `k12` | 5.637e-09 | m3/s |
| input | model | `k21` | 5.637e-09 | m3/s |
| input | model | `ka` | 3.16e-06 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ait-Oudhia S, Jaworowicz D, Hu Z, Bihorel S, Hu S, Balasubrahmanyam B et al. Population pharmacokinetic modeling of sotatercept in healthy participants and patients with pulmonary arterial hypertension. CPT: pharmacometrics & systems pharmacology 13(8):1380–1393 (2024). [doi:10.1002/psp4.13166](https://doi.org/10.1002/psp4.13166)

**This record:** Pharmacolibrary, model `Sotatercept_AitOudhia2024_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference>

```bibtex
@misc{pharmacolibrary_SotaterceptAitOudhia2024reference,
  title  = {{Pharmacolibrary model Sotatercept_AitOudhia2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference},
  note   = {Parameters from doi:10.1002/psp4.13166},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 0.7 mg, single dose, first-order absorption (ka 0.0114 /h, F 0.9). Doses in the paper: 0.7, 2.1, 70, 210 mg.

<dbs-fmusim paramsurl="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_sotatercept/Sotatercept_AitOudhia2024_reference/Sotatercept_AitOudhia2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Sotatercept_AitOudhia2024_reference_params.json` · controls `Sotatercept_AitOudhia2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsotatercept%5D%20Sotatercept_AitOudhia2024_reference&amp;body=Drug%3A%20sotatercept%0ARecord%3A%20Sotatercept_AitOudhia2024_reference%0APaper%3A%20Ait-Oudhia_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sotatercept%2FSotatercept_AitOudhia2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:30 UTC</sub>
