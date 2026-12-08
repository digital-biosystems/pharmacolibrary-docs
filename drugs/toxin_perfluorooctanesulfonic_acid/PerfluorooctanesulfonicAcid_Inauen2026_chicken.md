<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pollutants&quot;,&quot;href&quot;:&quot;toxins/POLL.md&quot;},{&quot;label&quot;:&quot;Perfluorooctanesulfonic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/&quot;},{&quot;label&quot;:&quot;Inauen_2026 \u00b7 chicken&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Vaccari2024_reference&quot;,&quot;label&quot;:&quot;Vaccari_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Vaccari2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Inauen2026_sheep&quot;,&quot;label&quot;:&quot;Inauen_2026_sheep&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Niu2026_reference&quot;,&quot;label&quot;:&quot;Niu_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Niu2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Perfluorooctanesulfonic acid — `PerfluorooctanesulfonicAcid_Inauen2026_chicken`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span>

> The exposure study for perfluorooctanesulfonic acid lacks fitted kinetic parameters, and one unit failed conversion, blocking model construction.

<div class="pk-model-meta" hidden drug="Perfluorooctanesulfonic acid" model-id="PerfluorooctanesulfonicAcid_Inauen2026_chicken" status="rejected" stale="false" population="Beef cattle, sheep, and chicken (laying and broilers)" measured-compound="Perfluorooctanesulfonic acid (PFOS)" parameterization="mechanistic" topology="1C"></div>

## Citation
Inauen D, Lautz LS, Hendriks AJ, Gehring R. Implementation of growth curves in a generic physiologically based kinetic model with a case study of perfluorooctanesulfonic acid (PFOS) in beef cattle, sheep, and chicken. Archives of toxicology 100(8):3443–3461 (2026).
  ·  DOI: [10.1007/s00204-026-04421-z](https://doi.org/10.1007/s00204-026-04421-z)

## Population and dosing

**Population:** Beef cattle, sheep, and chicken (laying and broilers) · condition experimental exposure (oral bolus) · age group mixed.

**Dosing:** 0.0812, 0.1015, 6.86, 7, 70, 636.3 mg, oral, multiple.

> **Species: cattle.** This record comes from an animal study (cattle), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fg_perfluorooctanesulfonic_acid_pfos kabs_perfluorooctanesulfonic_acid_pfos q_perfluorooctanesulfonic_acid_pfos clr_perfluorooctanesulfonic_acid_pfos km_perfluorooctanesulfonic_acid_pfos clint_perfluorooctanesulfonic_acid_pfos"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fa | FG | 0.990 | - |
| ka | kabs | 0.005 | 1/h |
| BP | Q | 0.45 | - |
| CLrenal | CLR | 0.15 | L/h/kg |
| Km | Km | 24.27 | mg/L |
| Kgut | CLint | 0.16 | - |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_chicken/PerfluorooctanesulfonicAcid_Inauen2026_chicken_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.538). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The exposure study for perfluorooctanesulfonic acid lacks fitted kinetic parameters, and one unit failed conversion, blocking model construction.**

The paper reports exposure outcomes for beef cattle, sheep, and chicken but provides no fitted half-life, rate constant, or clearance values for a mechanistic model. A reported unit could not be converted to standard SI units, preventing the calculation of the corresponding parameter. The second reader disagreed on parameter identifications and the existence of the maximum metabolic rate. Extracted — Perfluorooctanesulfonic acid (PFOS): FG 0.99 -, kabs 0.005 1/h, Q 0.45 -, CLR 0.15 L/h/kg, Km 24.3 mg/L, CLint 0.16 -.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Perfluorooctanesulfonic acid (PFOS), the second reading Perfluorooctanesulfonic acid; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fa | `Q41` · FG | 0.990 | - | 0.99 |  | - | llm (0.6) | Inauen_2026_table_3:row0:col7 |
| ka | `Q49` · kabs | 0.005 | 1/h | 1.389e-06 | 1/s | 1/h | exact (1) | Inauen_2026_table_3:row1:col7 |
| BP | `Q30` · Q | 0.45 | - |  |  | - | llm (0.6) | Inauen_2026_table_3:row2:col7 |
| CLrenal | `Q26` · CLR | 0.15 | L/h/kg | 2.917e-06 | m3/s | l/(h·kg) | llm (0.6) | Inauen_2026_table_3:row4:col7 |
| Km | `Q1` · Km | 24.27 | mg/L | 0.02427 | kg/m3 | mg/l | exact (1) | Inauen_2026_table_3:row6:col7 |
| Kgut | `Q3` · CLint | 0.16 | - |  |  | - | llm (0.6) | Inauen_2026_table_3:row14:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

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
- unit_dimension_unknown: '-' (FG)
- unit_dimension_unknown: '-' (Q)
- dropped unlinked row (NIL): 'fip' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row3:col7'])
- dropped unlinked row (NIL): 'Jmaxinvivo' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row5:col7'])
- unit_dimension_unknown: '-' (kabs)
- dropped duplicate Q49 ('Khiver', value '4.256') — already have one for this compound
- dropped unlinked row (NIL): 'Ks,dancy' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row8:col7'])
- unit_dimension_unknown: '-' (Km)
- dropped duplicate Q1 ('Knmuscle', value '0.07') — already have one for this compound
- dropped unlinked row (NIL): 'Kadipose' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row10:col7'])
- dropped unlinked row (NIL): 'Kbone' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row11:col7'])
- dropped unlinked row (NIL): 'Kbrain' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row12:col7'])
- dropped unlinked row (NIL): 'Kskin' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row13:col7'])
- unit_dimension_unknown: '-' (CLint)
- dropped unlinked row (NIL): 'Klung' — extend the ontology if this is a real PK parameter (source ['Inauen_2026_table_3:row15:col7'])
- implicit units: 'Kgut' — the LLM proposed '1/h', whose dimension does not fit Q3; left unset
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q30 (BP)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Perfluorooctanesulfonic acid (PFOS)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'chicken' subgroup of Inauen_2026 (paper reports 3 populations: beef cattle, chicken, sheep)
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 1 PubChem candidate(s) is 'Perfluorooctanesulfonic acid (PFOS)' (LLM) — left in mass units
- molar mass: none found for 'Perfluorooctanesulfonic acid (PFOS)' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Inauen_2026_table_3: unparsed_numeric_cell
- table Tab1: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.538 (7/13 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bp].parameter_id` | Q30 | Q410 | mismatch |
| `gpt-oss-120b` | `parameters[fa].parameter_id` | Q41 | Q40 | mismatch |
| `gpt-oss-120b` | `parameters[jmaxinvivo]` |  | 64 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kgut]` | 0.16 |  | only_one_extracted |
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
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Inauen_2026_table_3:row6:col7'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Inauen_2026_table_3:row4:col7'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Inauen_2026_table_3:row1:col7'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [mass] / [time] | - | ['Inauen_2026_table_3:row14:col7'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] | - | ['Inauen_2026_table_3:row2:col7'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bperfluorooctanesulfonic_acid%5D%20PerfluorooctanesulfonicAcid_Inauen2026_chicken&amp;body=Drug%3A%20perfluorooctanesulfonic_acid%0ARecord%3A%20PerfluorooctanesulfonicAcid_Inauen2026_chicken%0APaper%3A%20Inauen_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_perfluorooctanesulfonic_acid%2FPerfluorooctanesulfonicAcid_Inauen2026_chicken%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 09:48 UTC</sub>
