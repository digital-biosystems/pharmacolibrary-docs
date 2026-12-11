<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pollutants&quot;,&quot;href&quot;:&quot;toxins/POLL.md&quot;},{&quot;label&quot;:&quot;Perfluorooctanesulfonic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/&quot;},{&quot;label&quot;:&quot;Inauen_2026 \u00b7 sheep&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Inauen2026_sheep&quot;,&quot;label&quot;:&quot;Inauen_2026_sheep&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Niu2026_reference&quot;,&quot;label&quot;:&quot;Niu_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Niu2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Vaccari2024_reference&quot;,&quot;label&quot;:&quot;Vaccari_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Vaccari2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Perfluorooctanesulfonic acid — `PerfluorooctanesulfonicAcid_Inauen2026_sheep`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span>

> D1 has no unit.

<div class="pk-model-meta" hidden drug="Perfluorooctanesulfonic acid" model-id="PerfluorooctanesulfonicAcid_Inauen2026_sheep" status="needs_review" stale="false" population="Beef cattle, sheep, and chicken (laying and broilers)" measured-compound="Perfluorooctanesulfonic acid (PFOS)" parameterization="mechanistic" topology="retention"></div>

## Citation
Inauen D, Lautz LS, Hendriks AJ, Gehring R. Implementation of growth curves in a generic physiologically based kinetic model with a case study of perfluorooctanesulfonic acid (PFOS) in beef cattle, sheep, and chicken. Archives of toxicology 100(8):3443–3461 (2026).
  ·  DOI: [10.1007/s00204-026-04421-z](https://doi.org/10.1007/s00204-026-04421-z)

## Population and dosing

**Population:** Beef cattle, sheep, and chicken (laying and broilers) · condition experimental exposure (oral bolus) · age group mixed.

**Dosing:** 0.0812, 0.1015, 6.86, 7, 70, 636.3 mg, oral, multiple.

> **Species: cattle.** This record comes from an animal study (cattle), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="e_perfluorooctanesulfonic_acid_pfos kabs_perfluorooctanesulfonic_acid_pfos fu_perfluorooctanesulfonic_acid_pfos clr_perfluorooctanesulfonic_acid_pfos km_perfluorooctanesulfonic_acid_pfos cl_ratio_perfluorooctanesulfonic_acid_pfos kp_perfluorooctanesulfonic_acid_pfos kel_perfluorooctanesulfonic_acid_pfos d1_perfluorooctanesulfonic_acid_pfos"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fa | E | 0.974 | - |
| ka | kabs | 0.098 | 1/h |
| fip | fu | 0.006 | - |
| CLrenal | CLR | 0.108 | L/h/kg |
| Km | Km | 24.27 | mg/L |
| Khiver | CL_ratio | 1.25 | - |
| Kskin | Kp | 0.16 | - |
| kU | kel | 0.003 | 1/day |
| d | D1 | 0 | - |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**D1 has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (Kp and D1), so that value has no SI equivalent. None of the extracted parameters is perfluorooctanesulfonic acid's own; they describe Perfluorooctanesulfonic acid (PFOS). Extracted — Perfluorooctanesulfonic acid (PFOS): E 0.974 -, kabs 0.098 1/h, fu 0.006 -, CLR 0.108 L/h/kg, Km 24.3 mg/L, CL_ratio 1.25 -, Kp 0.16 -, kel 0.003 1/day, … (+1).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Perfluorooctanesulfonic acid (PFOS), the second reading Perfluorooctanesulfonic acid; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fa | `Q38` · E | 0.974 | - | 0.974 |  | - | llm (0.6) | Inauen_2026_table_3:row0:col5 |
| ka | `Q49` · kabs | 0.098 | 1/h | 2.722e-05 | 1/s | 1/h | exact (1) | Inauen_2026_table_3:row1:col5 |
| fip | `Q46` · fu | 0.006 | - | 0.006 |  | - | llm (0.6) | Inauen_2026_table_3:row3:col5 |
| CLrenal | `Q26` · CLR | 0.108 | L/h/kg | 2.1e-06 | m3/s | l/(h·kg) | llm (0.6) | Inauen_2026_table_3:row4:col5 |
| Km | `Q1` · Km | 24.27 | mg/L | 0.02427 | kg/m3 | mg/l | exact (1) | Inauen_2026_table_3:row6:col5 |
| Khiver | `Q31` · CL_ratio | 1.25 | - | 1.25 |  | - | llm (0.6) | Inauen_2026_table_3:row7:col5 |
| Kskin | `Q410` · Kp | 0.16 | - |  |  | - | llm (0.6) | Inauen_2026_table_3:row13:col5 |
| kU | `Q47` · kel | 0.003 | 1/day | 3.472e-08 | 1/s | 1/d | toxin_unit_relink (0.85) | Inauen_2026_table_3:row19:col5 |
| d | `Q310` · D1 | 0 | - |  |  | - | exact (1) | Inauen_2026_table_3:row20:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from kU (Q47)

**Interpretation flags:**
- table representations disagree for 'Fa'; source reconciliation required
- table representations disagree for 'ka'; source reconciliation required
- table representations disagree for 'BP'; source reconciliation required
- table representations disagree for 'fip'; source reconciliation required
- table representations disagree for 'CLrenal'; source reconciliation required
- table representations disagree for 'Jmaxinvivo'; source reconciliation required
- table representations disagree for 'Km'; source reconciliation required
- table representations disagree for 'Khiver'; source reconciliation required
- table representations disagree for 'Ks,dancy'; source reconciliation required
- table representations disagree for 'Knmuscle'; source reconciliation required
- table representations disagree for 'Kadipose'; source reconciliation required
- table representations disagree for 'Kbone'; source reconciliation required
- table representations disagree for 'Kbrain'; source reconciliation required
- table representations disagree for 'Kskin'; source reconciliation required
- table representations disagree for 'Kgut'; source reconciliation required
- table representations disagree for 'Klung'; source reconciliation required
- table representations disagree for 'Kmammary'; source reconciliation required
- table representations disagree for 'A'; source reconciliation required
- table representations disagree for 'Wo'; source reconciliation required
- table representations disagree for 'kU'; source reconciliation required
- table representations disagree for 'd'; source reconciliation required
- unit_dimension_unknown: '-' (E)
- dropped unlinked row (NIL): 'BP' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row2:col5'])
- unit_dimension_unknown: '-' (fu)
- dropped PD-category row 'Jmaxinvivo' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Inauen_2026_table_3:row5:col5'])
- unit_dimension_unknown: '-' (CL_ratio)
- dropped unlinked row (NIL): 'Ks,dancy' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row8:col5'])
- unit_dimension_unknown: '-' (Km)
- dropped duplicate Q1 ('Knmuscle', value '0.06') — already have one for this compound
- dropped unlinked row (NIL): 'Kadipose' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row10:col5'])
- dropped unlinked row (NIL): 'Kbone' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row11:col5'])
- dropped unlinked row (NIL): 'Kbrain' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row12:col5'])
- unit_dimension_unknown: '-' (Kp)
- dropped unlinked row (NIL): 'Kgut' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row14:col5'])
- dropped unlinked row (NIL): 'Klung' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row15:col5'])
- dropped duplicate Q1 ('Kmammary', value '0.0031') — already have one for this compound
- dropped unlinked row (NIL): 'A' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row17:col5'])
- dropped unlinked row (NIL): 'Wo' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row18:col5'])
- relinked 'kU' Q100 → Q47: a rate constant in '1/day' (the unit decides, not the label)
- unit_dimension_unknown: '-' (D1)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Perfluorooctanesulfonic acid (PFOS)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'sheep' subgroup of Inauen_2026 (paper reports 3 populations: beef cattle, chicken, sheep)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (C5 dimensioned parameter(s) without a unit: Q310 — no SI value to build from)

**Extraction notes:**
- table Inauen_2026_table_3: unparsed_numeric_cell
- table Tab1: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (9/18 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bp]` |  | 0.45 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fa].parameter_id` | Q38 | Q40 | mismatch |
| `gpt-oss-120b` | `parameters[fip]` | 0.006 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[jmaxinvivo]` |  | 4163 | only_one_extracted |
| `gpt-oss-120b` | `parameters[khiver]` | 1.25 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kskin].parameter_id` | Q410 | Q412 | mismatch |
| `gpt-oss-120b` | `parameters[ku].parameter_id` | Q47 | Q349 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | Perfluorooctanesulfonic acid (PFOS) | Perfluorooctanesulfonic acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Perfluorooctanesulfonic acid (PFOS) | Perfluorooctanesulfonic acid | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Inauen_2026_table_3:row6:col5'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Inauen_2026_table_3:row4:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Inauen_2026_table_3:row19:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Inauen_2026_table_3:row1:col5'] |
| C5_unit_missing_Q310 | fail | [time] | - | ['Inauen_2026_table_3:row20:col5'] |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_modelica.zip" download>PerfluorooctanesulfonicAcid_Inauen2026_sheep_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_fmi.zip" download>PerfluorooctanesulfonicAcid_Inauen2026_sheep_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_matlab.zip" download>PerfluorooctanesulfonicAcid_Inauen2026_sheep_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_sbml.zip" download>PerfluorooctanesulfonicAcid_Inauen2026_sheep_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_cellml.zip" download>PerfluorooctanesulfonicAcid_Inauen2026_sheep_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5001 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 8.12e-08 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1.996e+07 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Inauen D, Lautz LS, Hendriks AJ, Gehring R. Implementation of growth curves in a generic physiologically based kinetic model with a case study of perfluorooctanesulfonic acid (PFOS) in beef cattle, sheep, and chicken. Archives of toxicology 100(8):3443–3461 (2026). [doi:10.1007/s00204-026-04421-z](https://doi.org/10.1007/s00204-026-04421-z)

**This record:** Pharmacolibrary, model `PerfluorooctanesulfonicAcid_Inauen2026_sheep`. <https://pharmacolibrary.github.io/#/drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep>

```bibtex
@misc{pharmacolibrary_PerfluorooctanesulfonicAcidInauen2026sheep,
  title  = {{Pharmacolibrary model PerfluorooctanesulfonicAcid_Inauen2026_sheep}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep},
  note   = {Parameters from doi:10.1007/s00204-026-04421-z},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

<dbs-fmusim paramsurl="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep/PerfluorooctanesulfonicAcid_Inauen2026_sheep_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `PerfluorooctanesulfonicAcid_Inauen2026_sheep_params.json` · controls `PerfluorooctanesulfonicAcid_Inauen2026_sheep_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bperfluorooctanesulfonic_acid%5D%20PerfluorooctanesulfonicAcid_Inauen2026_sheep&amp;body=Drug%3A%20perfluorooctanesulfonic_acid%0ARecord%3A%20PerfluorooctanesulfonicAcid_Inauen2026_sheep%0APaper%3A%20Inauen_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_perfluorooctanesulfonic_acid%2FPerfluorooctanesulfonicAcid_Inauen2026_sheep%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 09:48 UTC</sub>
