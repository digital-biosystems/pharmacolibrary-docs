<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nicotine&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/&quot;},{&quot;label&quot;:&quot;Amice_2021 \u00b7 parameter_for_men_curvall_et_al_a&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nicotine_Kovar2020_reference&quot;,&quot;label&quot;:&quot;Kovar_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/Nicotine_Kovar2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kovar_2020_HR&quot;,&quot;label&quot;:&quot;Kovar_2020 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Kovar_2020_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rostami_2022_2_HR&quot;,&quot;label&quot;:&quot;Rostami_2022_2 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Rostami_2022_2_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nicotine — `Nicotine_Amice2021_parameter_for_men_curvall_et_al_a`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Nicotine clearance values are physiologically implausible because nicotine clearance is given in mL/h/kg while renal clearance is given in mL/min/kg.

<div class="pk-model-meta" hidden drug="Nicotine" model-id="Nicotine_Amice2021_parameter_for_men_curvall_et_al_a" status="rejected" stale="false" population="Pregnant women and fetuses" measured-compound="Nicotine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Amice B, Ho H, Zhang E, Bullen C. Physiologically Based Pharmacokinetic Modelling for Nicotine and Cotinine Clearance in Pregnant Women. Frontiers in pharmacology 12:688597 (2021).
  ·  DOI: [10.3389/fphar.2021.688597](https://doi.org/10.3389/fphar.2021.688597)

## Population and dosing

**Population:** Pregnant women and fetuses · condition Pregnancy · age group adult.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clh_nicotine clr_nicotine clh_cotinine clr_cotinine cl_nicotine v_nicotine kabs_nicotine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Nicotine hepatic clearance | CLH | 277.14 | ml/h/kg |
| Nicotine renal clearance | CLR | 0.6198 | ml/min/kg |
| Cotinine hepatic clearance | CLH | 6.3635 | ml/h/kg |
| Cotinine renal clearance | CLR | 0.0248 | ml/min/kg |
| fetal clearance efficiency | CL | 20 |  |
| V mr | V | 250.0 | mL |
| Ka (h−1) | kabs | 1.55 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nicotine/Nicotine_Amice2021_parameter_for_men_curvall_et_al_a/Nicotine_Amice2021_parameter_for_men_curvall_et_al_a_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.7). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Nicotine clearance values are physiologically implausible because nicotine clearance is given in mL/h/kg while renal clearance is given in mL/min/kg.**

Nicotine hepatic clearance is 277.14 mL/h/kg, which is a normal magnitude, but nicotine renal clearance is 0.6198 mL/min/kg, a rate that is far too high for a renal process. Cotinine hepatic clearance is 6.3635 mL/h/kg, which is also too high for a metabolite with slower elimination. The mixture of per-hour and per-minute clearance units creates a scale mismatch that fails the physiological plausibility check. Extracted — nicotine: CLH 277 ml/h/kg, CLR 0.62 ml/min/kg, CL 20, V 250 mL, kabs 1.55 h−1; Cotinine: CLH 6.36 ml/h/kg, CLR 0.0248 ml/min/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cotinine hepatic clearance].parameter_id`: this record has Q25, the second reading Q22; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Nicotine hepatic clearance | `Q25` · CLH | 277.14 | ml/h/kg | 5.389e-06 | m3/s | L/h | llm_confirmed (0.6) | T1:row1:col1 |
| Nicotine renal clearance | `Q26` · CLR | 0.6198 | ml/min/kg | 7.231e-07 | m3/s | L/h | llm_confirmed (0.6) | T1:row2:col1 |
| Cotinine hepatic clearance | `Q25` · CLH | 6.3635 | ml/h/kg | 1.237e-07 | m3/s | L/h | llm_confirmed (0.6) | T1:row3:col1 |
| Cotinine renal clearance | `Q26` · CLR | 0.0248 | ml/min/kg | 2.893e-08 | m3/s | L/h | llm_confirmed (0.6) | T1:row4:col1 |
| fetal clearance efficiency | `Q22` · CL | 20 |  |  |  | L/h | boundary (0.8) | Amice_2021:other_prose |
| V mr | `Q61` · V | 250.0 | mL | 0.00025 | m3 | L | review_gapfill (0.7) | Ho_2024:review |
| Ka (h−1) | `Q49` · kabs | 1.55 | h−1 | 0.0004306 | 1/s | 1/h | review_gapfill (0.7) | Olsson_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'parameter for men curvall et al. (1990), a' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- salvaged Q22 ('fetal clearance efficiency'=20) from results prose — parameter table was unreadable
- implicit units: 'Nicotine hepatic clearance' → ml/h/kg (from the paper text: "Table 1 footnote a states 'Unit: ml/h/kg' for hepatic clearance parameters.")
- implicit units: 'Nicotine renal clearance' → ml/min/kg (from the paper text: "Table 1 footnote b states 'Unit: ml/min/kg' for renal clearance parameters.")
- implicit units: 'Cotinine hepatic clearance' → ml/h/kg (from the paper text: "Table 1 footnote a states 'Unit: ml/h/kg' for hepatic clearance parameters.")
- implicit units: 'Cotinine renal clearance' → ml/min/kg (from the paper text: "Table 1 footnote b states 'Unit: ml/min/kg' for renal clearance parameters.")
- implicit units: 'fetal clearance efficiency' — the LLM proposed '%', whose dimension does not fit Q22; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nicotine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'The NIC and COT models are connected from the liver compartment, representing the biotransformation from nicotine to cot')
- status held at "Needs review" — not promoted
- population split: 'parameter for men curvall et al. (1990), a' subgroup of Amice_2021 (paper reports 3 populations: parameter for men curvall et al. (1990), a, parameters for pregnant women, estimated from dempsey et al. (2002), taghavi et al. (2018), b, parameters for women dempsey et al. (2002), b)
- row roles (LLM): model_class=pbpk; 4/4 row label(s) assigned, 0 linked by role; re-tagged parent→Cotinine ×6
- gap-filled Q61 (V) from Ho_2024's review values (primary lacked it)
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Olsson_2021's review values (primary lacked it)

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.7 (7/10 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cotinine hepatic clearance].parameter_id` | Q25 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[cotinine renal clearance]` | 0.0248 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fetal clearance efficiency]` | 20 |  | only_one_extracted |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['T1:row1:col1'] |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['T1:row3:col1'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['T1:row2:col1'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['T1:row4:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Olsson_2021:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Ho_2024:review'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] |  | ['Amice_2021:other_prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 20 | ['Amice_2021:other_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.25 L | ['Ho_2024:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnicotine%5D%20Nicotine_Amice2021_parameter_for_men_curvall_et_al_a&amp;body=Drug%3A%20nicotine%0ARecord%3A%20Nicotine_Amice2021_parameter_for_men_curvall_et_al_a%0APaper%3A%20Amice_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nicotine%2FNicotine_Amice2021_parameter_for_men_curvall_et_al_a%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 15:57 UTC</sub>
