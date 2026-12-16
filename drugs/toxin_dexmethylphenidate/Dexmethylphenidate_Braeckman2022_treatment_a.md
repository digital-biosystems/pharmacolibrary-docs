<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Dexmethylphenidate&quot;,&quot;href&quot;:&quot;drugs/toxin_dexmethylphenidate/&quot;},{&quot;label&quot;:&quot;Braeckman_2022 \u00b7 treatment_a&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dexmethylphenidate_Arvidsson2020_reference&quot;,&quot;label&quot;:&quot;Arvidsson_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dexmethylphenidate/Dexmethylphenidate_Arvidsson2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dexmethylphenidate — `Dexmethylphenidate_Braeckman2022_treatment_a`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Dexmethylphenidate clearance is listed as 2.62 with the invalid unit CL/L/kg, preventing standard SI conversion and causing rejection.

<div class="pk-model-meta" hidden drug="Dexmethylphenidate" model-id="Dexmethylphenidate_Braeckman2022_treatment_a" status="rejected" stale="false" population="healthy volunteers" measured-compound="Dexmethylphenidate" parameterization="mechanistic" topology="1C"></div>

## Citation
Braeckman R, Guenther S, Mickle TC, Barrett AC, Smith A, Oh C. Dose Proportionality and Steady-State Pharmacokinetics of Serdexmethylphenidate/Dexmethylphenidate, a Novel Prodrug Combination to Treat Attention-Deficit/Hyperactivity Disorder. Journal of child and adolescent psychopharmacology 32(5):288–295 (2022).
  ·  DOI: [10.1089/cap.2022.0015](https://doi.org/10.1089/cap.2022.0015)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult · n = 23.

**Dosing:** 5.2, 7.8, 10.4 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Serdexmethylphenidate and Dexmethylphenidate (SDX/d-MPH), measured Dexmethylphenidate.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_dexmethylphenidate tmax_dexmethylphenidate t1_2z_dexmethylphenidate auclast_dexmethylphenidate auct_dexmethylphenidate auc_dexmethylphenidate cl_dexmethylphenidate v_dexmethylphenidate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng/mL) | Cmax | 7.1 | ng/mL |
| Tmax (hours) | tmax | 2.0 | hours |
| T1/2 (hours) | t1/2z | 9.7 | hours |
| AUC0–last (h*ng/mL) | AUClast | 97.2 | h*ng/mL |
| AUC0–24h (h*ng/mL) | AUCt | 79.2 | h*ng/mL |
| AUC0–inf (h*ng/mL) | AUC∞ | 102.4 | h*ng/mL |
| Clearance (CL/L/kg) | CL | 2.62 | CL/L/kg |
| Volume of distribution (Vz/F/kg) | V | 38.89 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_dexmethylphenidate/Dexmethylphenidate_Braeckman2022_treatment_a/Dexmethylphenidate_Braeckman2022_treatment_a_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Dexmethylphenidate clearance is listed as 2.62 with the invalid unit CL/L/kg, preventing standard SI conversion and causing rejection.**

The record specifies total clearance for dexmethylphenidate as 2.62 using the unit CL/L/kg, which lacks a defined volume and time dimension. Because this specific unit format does not map to standard pharmacokinetic units, the value could not be translated into an SI-compatible form. This inability to establish a valid volume-over-time dimension for the clearance parameter resulted in the model's refusal. Extracted — dexmethylphenidate: Cmax 7.1 ng/mL, tmax 2 hours, t1/2z 9.7 hours, AUClast 97.2 h*ng/mL, AUCt 79.2 h*ng/mL, AUC∞ 102 h*ng/mL, CL 2.62 CL/L/kg, V 38.9 L/kg.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng/mL) | `Q32` · Cmax | 7.1 | ng/mL | 7.1e-06 | kg/m3 | ng/ml | exact (1) | Braeckman_2022_table_2:row1:col1 |
| Tmax (hours) | `Q56` · tmax | 2.0 | hours | 7200 | s | h | exact (1) | Braeckman_2022_table_2:row2:col1 |
| T1/2 (hours) | `Q57` · t1/2z | 9.7 | hours | 3.492e+04 | s | h | half_life_rule (0.95) | Braeckman_2022_table_2:row3:col1 |
| AUC0–last (h*ng/mL) | `Q74` · AUClast | 97.2 | h*ng/mL | 0.3499 | kg*s/m3 | (h·ng)/ml | exact (1) | Braeckman_2022_table_2:row4:col1 |
| AUC0–24h (h*ng/mL) | `Q19` · AUCt | 79.2 | h*ng/mL | 0.2851 | kg*s/m3 | (h·ng)/ml | llm (0.6) | Braeckman_2022_table_2:row5:col1 |
| AUC0–inf (h*ng/mL) | `Q17` · AUC∞ | 102.4 | h*ng/mL | 0.3686 | kg*s/m3 | (h·ng)/ml | exact (1) | Braeckman_2022_table_2:row6:col1 |
| Clearance (CL/L/kg) | `Q22` · CL | 2.62 | CL/L/kg |  |  | cl/(kg·l) | exact (1) | Braeckman_2022_table_2:row7:col1 |
| Volume of distribution (Vz/F/kg) | `Q61` · V | 38.89 | L/kg | 2.722 | m3 | L | exact (1) | Braeckman_2022_table_2:row8:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Clearance (CL/L/kg)' → Q22 (unit 'dimensionless' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_unknown: 'Vz/F/kg' (V)
- implicit units: 'Volume of distribution (Vz/F/kg)' → L/kg (from the paper text: 'The text states: "weight-normalized volume-of-distribution values (Vz/F/weight) for d-MPH ranged from 38.8 ± 25.0 L/kg..')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Dexmethylphenidate
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'treatment / a' subgroup of Braeckman_2022 (paper reports 3 populations: treatment / a, treatment / b, treatment / c)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table tb3: unbound_uncertainty
- table tb3: missing_label
- table tb3: representations disagree; selected evidence retained, not merged
- companion parameter table 2 transcribed (24 record(s))
- companion parameter table 4 transcribed (30 record(s))
- LLM selected parameter table(s) 2, 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Braeckman_2022_table_2:row6:col1'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Braeckman_2022_table_2:row5:col1'] |
| C5_dimension_Q22 | fail | [length] ** 3 / [time] | CL/L/kg (dimensionless) | ['Braeckman_2022_table_2:row7:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Braeckman_2022_table_2:row1:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Braeckman_2022_table_2:row2:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Braeckman_2022_table_2:row3:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Braeckman_2022_table_2:row8:col1'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  | ['Braeckman_2022_table_2:row4:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 2.62 | ['Braeckman_2022_table_2:row7:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.72e+03 L | ['Braeckman_2022_table_2:row8:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdexmethylphenidate%5D%20Dexmethylphenidate_Braeckman2022_treatment_a&amp;body=Drug%3A%20dexmethylphenidate%0ARecord%3A%20Dexmethylphenidate_Braeckman2022_treatment_a%0APaper%3A%20Braeckman_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_dexmethylphenidate%2FDexmethylphenidate_Braeckman2022_treatment_a%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 12:04 UTC</sub>
