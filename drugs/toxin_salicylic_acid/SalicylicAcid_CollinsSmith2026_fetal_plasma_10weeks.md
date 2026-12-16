<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Salicylic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/&quot;},{&quot;label&quot;:&quot;Collins-Smith_2026 \u00b7 fetal_plasma_10weeks&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SalicylicAcid_Buntenktter2017_reference&quot;,&quot;label&quot;:&quot;Buntenk\u00f6tter_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/SalicylicAcid_Buntenktter2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SalicylicAcid_Koh2025_reference&quot;,&quot;label&quot;:&quot;Koh_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/SalicylicAcid_Koh2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SalicylicAcid_Williams1986_reference&quot;,&quot;label&quot;:&quot;Williams_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/SalicylicAcid_Williams1986_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Salicylic acid — `SalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper).

<div class="pk-model-meta" hidden drug="Salicylic acid" model-id="SalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks" status="rejected" stale="false" population="pregnant and nonpregnant healthy adult women" measured-compound="salicylic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Collins-Smith A, Kammala AK, Phelps MA, Wang XM, Menon R, Costantine MM. Development of a Pregnancy-Specific Physiologically Based Pharmacokinetics (PBPK) Model for Aspirin. CPT: pharmacometrics & systems pharmacology 15(2):e70130 (2026).
  ·  DOI: [10.1002/psp4.70130](https://doi.org/10.1002/psp4.70130)

## Population and dosing

**Population:** pregnant and nonpregnant healthy adult women · condition healthy; pregnancy across trimesters · age group adult.

**Dosed compound ≠ measured compound:** dosed aspirin, measured salicylic acid.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_salicylic_acid auct_salicylic_acid tmax_salicylic_acid cmax_ratio_salicylic_acid auc_ratio_salicylic_acid kabs_salicylic_acid tlag_salicylic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (mg/mL) | Cmax | 292.03 | mg/mL |
| AUCt (mg/mL x h) | AUCt | 1210.917 | mg/mL x h |
| Tmax (h) | tmax | 1.6 | h |
| Fetal/maternal Cmax ratio | Cmax_ratio | 0.1 |  |
| Fetal/maternal AUCt ratio | AUC ratio | 0.094 |  |
| ka capsule | kabs | 0.22 | h−1 |
| Lag0 | tlag | 2.81 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_salicylic_acid/SalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks/SalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.15). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper).**

Extracted — salicylic acid: Cmax 292 mg/mL, AUCt 1.21e+03 mg/mL x h, tmax 1.6 h, Cmax_ratio 0.1, AUC ratio 0.094, kabs 0.22 h−1, tlag 2.81 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on how the model is parameterised: this record has mechanistic, the second reading apparent; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (mg/mL) | `Q32` · Cmax | 292.03 | mg/mL | 292 | kg/m3 | mg/ml | exact (1) | Collins-Smith_2026_table_6:row0:col1 |
| AUCt (mg/mL x h) | `Q19` · AUCt | 1210.917 | mg/mL x h | 4.359e+06 | kg*s/m3 | mg/(h·ml) | exact (1) | Collins-Smith_2026_table_6:row1:col1 |
| Tmax (h) | `Q56` · tmax | 1.6 | h | 5760 | s | h | exact (1) | Collins-Smith_2026_table_6:row2:col1 |
| Fetal/maternal Cmax ratio | `Q33` · Cmax_ratio | 0.1 |  | 0.1 |  |  | llm_corrected (0.6) | Collins-Smith_2026_table_6:row3:col1 |
| Fetal/maternal AUCt ratio | `Q21` · AUC ratio | 0.094 |  | 0.094 |  |  | llm_corrected (0.6) | Collins-Smith_2026_table_6:row4:col1 |
| ka capsule | `Q49` · kabs | 0.22 | h−1 | 6.111e-05 | 1/s | 1/h | review_gapfill (0.7) | Koh_2025:review |
| Lag0 | `Q83` · tlag | 2.81 | h | 1.012e+04 | s | h | review_gapfill (0.7) | Koh_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=salicylic acid
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'fetal plasma: 10weeks' subgroup of Collins-Smith_2026 (paper reports 10 populations: fetal plasma: 10weeks, fetal plasma: 20weeks, fetal plasma: 30weeks, fetal plasma: 40weeks, gestational age of pregnancy: 10weeks, gestational age of pregnancy: 20weeks, gestational age of pregnancy: 30weeks, gestational age of pregnancy: 40weeks, nonpregnant predicted, pregnant predicted)
- row roles (LLM): model_class=pbpk; 0/11 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'aspirin' — its concentrations stay mass-only
- molar mass: none found for 'salicylic acid' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Koh_2025's review values (primary lacked it)
- gap-filled Q83 (tlag) from Koh_2025's review values (primary lacked it)

**Extraction notes:**
- table Collins-Smith_2026_table_1: unbound_uncertainty
- table Collins-Smith_2026_table_1: no_point_estimates
- final table psp470130-tbl-0001: no supported point estimates; targeted recovery unresolved
- table Collins-Smith_2026_table_4: ambiguous_numeric_format
- companion parameter table 4 transcribed (28 record(s))
- companion parameter table 5 transcribed (28 record(s))
- companion parameter table 6 transcribed (20 record(s))
- LLM selected parameter table(s) 4, 5, 6

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.15 (3/20 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[aucinf]` |  | 0.99 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auct].value` | 1210.917 | 0.97 | mismatch |
| `gpt-oss-120b` | `parameters[cl va (elliptic equation formation) clint]` |  | 180 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 0.88 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax].value` | 292.03 | 1.04 | mismatch |
| `gpt-oss-120b` | `parameters[fetal/maternal auct ratio]` | 0.094 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fetal/maternal cmax ratio]` | 0.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction unbound in plasma]` |  | 0.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[hepatic clearance clh]` |  | 5.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean permeation time]` |  | 5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[molecular weight]` |  | 138.12 | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal clearance clr]` |  | 1.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_clint_cyp1a6]` |  | 12 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_cyp2c9]` |  | 450 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q66_cyp2c9]` |  | 3.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax].value` | 1.6 | 0.94 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Collins-Smith_2026_table_6:row1:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Collins-Smith_2026_table_6:row0:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Koh_2025:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['Collins-Smith_2026_table_6:row2:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['Koh_2025:review'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsalicylic_acid%5D%20SalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks&amp;body=Drug%3A%20salicylic_acid%0ARecord%3A%20SalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks%0APaper%3A%20Collins-Smith_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_salicylic_acid%2FSalicylicAcid_CollinsSmith2026_fetal_plasma_10weeks%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 10:34 UTC</sub>
