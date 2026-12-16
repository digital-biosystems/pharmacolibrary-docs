<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Stearic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_stearic_acid/&quot;},{&quot;label&quot;:&quot;Rodr\u00edguez-Morat\u00f3_2020 \u00b7 study_participant_2&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Stearic acid — `StearicAcid_RodrguezMorat2020_study_participant_2`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume; aUC/dose and D1 have no unit.

<div class="pk-model-meta" hidden drug="Stearic acid" model-id="StearicAcid_RodrguezMorat2020_study_participant_2" status="needs_review" stale="false" population="hypercholesterolemic postmenopausal women" measured-compound="U-13C stearic acid (U-13C18:0)" parameterization="mechanistic" topology="1C"></div>

## Citation
Rodríguez-Morató J, Galluccio J, Dolnikowski GG, Lichtenstein AH, Matthan NR. Comparison of the Postprandial Metabolic Fate of U-13C Stearic Acid and U-13C Oleic Acid in Postmenopausal Women. Arteriosclerosis, thrombosis, and vascular biology 40(12):2953–2964 (2020).
  ·  DOI: [10.1161/ATVBAHA.120.315260](https://doi.org/10.1161/ATVBAHA.120.315260)

## Population and dosing

**Population:** hypercholesterolemic postmenopausal women · condition hypercholesterolemia, postprandial dietary challenge · age group elderly · n = 6.

**Dosing:** 1 mg/kg BW, oral, single.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_dose_u_13c_stearic_acid_u_13c18_0 cmax_dose_u_13c_stearic_acid_u_13c18_0 tmax_u_13c_stearic_acid_u_13c18_0 d1_u_13c_stearic_acid_u_13c18_0 kel_u_13c_stearic_acid_u_13c18_0 cl_u_13c_stearic_acid_u_13c18_0"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC* (ng-h/mL)/mg of dose | AUC/dose | 215 |  |
| Cmax* (ng/mL)/mg of dose | Cmax/dose | 14.9 | ng/mL |
| Tmax† (hours) | tmax | 7 | hours |
| Dmax* (%dose/plasma compartment) | D1 | 2.6 | %dose/plasma compartment |
| Cmax/AUC* (hours-1) | kel | 0.07 | hours-1 |
| Clearance* (L/h) | CL | 4.7 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_stearic_acid/StearicAcid_RodrguezMorat2020_study_participant_2/StearicAcid_RodrguezMorat2020_study_participant_2_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.6). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; aUC/dose and D1 have no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (D1), so that value has no SI equivalent. Extracted — stearic acid: AUC/dose 215, Cmax/dose 14.9 ng/mL, tmax 7 hours, D1 2.6 %dose/plasma compartment, kel 0.07 hours-1, CL 4.7 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has U-13C stearic acid (U-13C18:0), the second reading U-13C stearic acid; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC* (ng-h/mL)/mg of dose | `Q189` · AUC/dose | 215 |  |  |  |  | llm_corrected (0.6) | Rodríguez-Morató_2020_table_2:row0:col3, Rodríguez-Morató_2020_table_2:row1:col3 |
| Cmax* (ng/mL)/mg of dose | `Q174` · Cmax/dose | 14.9 | ng/mL | 1.49e-05 | kg/m3 | ng/ml | llm_corrected (0.6) | Rodríguez-Morató_2020_table_2:row2:col3, Rodríguez-Morató_2020_table_2:row3:col3 |
| Tmax† (hours) | `Q56` · tmax | 7 | hours | 2.52e+04 | s | h | exact (1) | Rodríguez-Morató_2020_table_2:row4:col3, Rodríguez-Morató_2020_table_2:row5:col3 |
| Dmax* (%dose/plasma compartment) | `Q310` · D1 | 2.6 | %dose/plasma compartment |  |  | (d·%·ose)/(compartment·plasma) | llm (0.6) | Rodríguez-Morató_2020_table_2:row6:col3, Rodríguez-Morató_2020_table_2:row7:col3 |
| Cmax/AUC* (hours-1) | `Q47` · kel | 0.07 | hours-1 | 1.944e-05 | 1/s | 1/h | llm (0.6) | Rodríguez-Morató_2020_table_2:row8:col3, Rodríguez-Morató_2020_table_2:row9:col3 |
| Clearance* (L/h) | `Q22` · CL | 4.7 | L/h | 1.306e-06 | m3/s | l/h | llm_confirmed (0.6) | Rodríguez-Morató_2020_table_2:row10:col3, Rodríguez-Morató_2020_table_2:row11:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: '%dose/plasma compartment' (D1)
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 158 (char 157)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=U-13C stearic acid (U-13C18:0)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 4 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'study participant 2' subgroup of Rodríguez-Morató_2020 (paper reports 7 populations: average, study participant 1, study participant 2, study participant 3, study participant 4, study participant 5, study participant 6)
- row roles (LLM): model_class=noncompartmental; 0/6 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'U-13C stearic acid' — its concentrations stay mass-only
- molar mass: none found for '13CO2 (expired)' — its concentrations stay mass-only
- molar mass: none found for 'U-13C stearic acid (U-13C18:0)' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Rodríguez-Morató_2020_table_2: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.6 (6/10 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cmax/auc*]` | 0.07 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[dmax*]` | 2.6 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | U-13C stearic acid (U-13C18:0) | U-13C stearic acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | U-13C stearic acid (U-13C18:0) | U-13C stearic acid | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q174 | pass | [mass] / [length] ** 3 |  | ['Rodríguez-Morató_2020_table_2:row2:col3', 'Rodríguez-Morató_2020_table_2:row3:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Rodríguez-Morató_2020_table_2:row10:col3', 'Rodríguez-Morató_2020_table_2:row11:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Rodríguez-Morató_2020_table_2:row8:col3', 'Rodríguez-Morató_2020_table_2:row9:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['Rodríguez-Morató_2020_table_2:row4:col3', 'Rodríguez-Morató_2020_table_2:row5:col3'] |
| C5_unit_missing_Q189 | fail | [mass] * [time] / [length] ** 3 |  | ['Rodríguez-Morató_2020_table_2:row0:col3', 'Rodríguez-Morató_2020_table_2:row1:col3'] |
| C5_unit_missing_Q310 | fail | [time] | %dose/plasma compartment | ['Rodríguez-Morató_2020_table_2:row6:col3', 'Rodríguez-Morató_2020_table_2:row7:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.7 | ['Rodríguez-Morató_2020_table_2:row10:col3', 'Rodríguez-Morató_2020_table_2:row11:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.7 L/h | ['Rodríguez-Morató_2020_table_2:row10:col3', 'Rodríguez-Morató_2020_table_2:row11:col3'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bstearic_acid%5D%20StearicAcid_RodrguezMorat2020_study_participant_2&amp;body=Drug%3A%20stearic_acid%0ARecord%3A%20StearicAcid_RodrguezMorat2020_study_participant_2%0APaper%3A%20Rodr%C3%ADguez-Morat%C3%B3_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_stearic_acid%2FStearicAcid_RodrguezMorat2020_study_participant_2%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 13:47 UTC</sub>
