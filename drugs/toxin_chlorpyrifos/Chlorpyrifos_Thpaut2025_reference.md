<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Chlorpyrifos&quot;,&quot;href&quot;:&quot;drugs/toxin_chlorpyrifos/&quot;},{&quot;label&quot;:&quot;Th\u00e9paut_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Chlorpyrifos_Smith2010_reference&quot;,&quot;label&quot;:&quot;Smith_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chlorpyrifos/Chlorpyrifos_Smith2010_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chlorpyrifos — `Chlorpyrifos_Thpaut2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record was rejected due to a unit dimension conflict for the Michaelis constant and an unreachable metabolite.

<div class="pk-model-meta" hidden drug="Chlorpyrifos" model-id="Chlorpyrifos_Thpaut2025_reference" status="rejected" stale="false" population="pregnant women from the Elfe cohort" measured-compound="Chlorpyrifos" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Thépaut E, Tebby C, Bisson M, Brochot C, Ratier A, Zaros C et al. Prenatal exposure to chlorpyrifos of French children from the Elfe cohort. International journal of hygiene and environmental health 263:114480 (2025).
  ·  DOI: [10.1016/j.ijheh.2024.114480](https://doi.org/10.1016/j.ijheh.2024.114480)

## Population and dosing

**Population:** pregnant women from the Elfe cohort · condition chronic dietary exposure · age group adult · n = 899.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vh_chlorpyrifos v2_chlorpyrifos vmax_chlorpyrifos km_chlorpyrifos fe_chlorpyrifos kel_chlorpyrifos kel_dep_diethyl_phenylphosphate v_chlorpyrifos"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Adipose tissue | VH | 119.3 | L/kg |
| Slowly perfused | V2 | 3.3 | L/kg |
| Vmax (μmol.h-1.kg of tissue-1) | Vmax | 514.4 | μmol.h-1.kg of tissue-1 |
| Km (μM) | Km | 29.77 | μM |
| Absorbed fraction | fe | 0.462 |  |
| TCPy elimination rate (h-1) | kel | 0.019 | h-1 |
| DAPs elimination rate (h-1) | kel | 0.199 | h-1 |
| Distribution volume (L) | V | 15 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chlorpyrifos/Chlorpyrifos_Thpaut2025_reference/Chlorpyrifos_Thpaut2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.588). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected due to a unit dimension conflict for the Michaelis constant and an unreachable metabolite.**

The Km parameter for chlorpyrifos is reported as 29.77 μM, which creates a dimension mismatch between substance concentration and mass per volume. The model structure includes metabolites chlorpyrifos-oxon, DEP, and DETP that are linked as orphans without valid elimination paths. Additionally, the elimination rate constant of 0.199 h-1 for DEP is disputed as null by a second reader, indicating inconsistent parameter extraction. Extracted — chlorpyrifos: VH 119 L/kg, V2 3.3 L/kg, Vmax 514 μmol.h-1.kg of tissue-1, Km 29.8 μM, fe 0.462, kel 0.019 h-1, V 15 L; DEP (Diethyl phenylphosphate): kel 0.199 h-1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has chlorpyrifos → chlorpyrifos-oxon (metabolism); chlorpyrifos → dep (metabolism); chlorpyrifos → detp (metabolism), the second reading chlorpyrifos → chlorpyrifos-oxon (oxidation); chlorpyrifos → diethyl phosphate (dep) (metabolic conversion); chlorpyrifos → diethyl thiophosphate (detp) (metabolic conversion); it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Adipose tissue | `Q368` · VH | 119.3 | L/kg | 8.351 | m3 | L | exact (1) | Thépaut_2025_table_2:row2:col1, Thépaut_2025_table_2:row2:col2 |
| Slowly perfused | `Q64` · V2 | 3.3 | L/kg | 0.231 | m3 | L | exact (1) | Thépaut_2025_table_2:row4:col1, Thépaut_2025_table_2:row4:col2 |
| Vmax (μmol.h-1.kg of tissue-1) | `Q66` · Vmax | 514.4 | μmol.h-1.kg of tissue-1 |  |  | (µM·ol)/(h·kg·of·tissue) | special_case (0.95) | Thépaut_2025_table_2:row9:col1, Thépaut_2025_table_2:row9:col2 |
| Km (μM) | `Q1` · Km | 29.77 | μM |  |  | (µM·ol)/l | exact (1) | Thépaut_2025_table_2:row10:col1, Thépaut_2025_table_2:row10:col2 |
| Absorbed fraction | `Q44` · fe | 0.462 |  | 0.462 |  |  | llm (0.6) | Thépaut_2025_table_2:row12:col1 |
| TCPy elimination rate (h-1) | `Q47` · kel | 0.019 | h-1 | 5.278e-06 | 1/s | 1/h | exact (1) | Thépaut_2025_table_2:row13:col1 |
| DAPs elimination rate (h-1) | `Q47` · kel | 0.199 | h-1 | 5.528e-05 | 1/s | 1/h | exact (1) | Thépaut_2025_table_2:row14:col1 |
| Distribution volume (L) | `Q61` · V | 15 | L | 0.015 | m3 | l | exact (1) | Thépaut_2025_table_2:row16:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Adipose tissue'; source reconciliation required
- table representations disagree for 'Liver'; source reconciliation required
- table representations disagree for 'Slowly perfused'; source reconciliation required
- table representations disagree for 'Rapidly perfused'; source reconciliation required
- table representations disagree for 'Placenta'; source reconciliation required
- table representations disagree for 'Vmax (μmol.h-1.kg of tissue-1)'; source reconciliation required
- table representations disagree for 'Km (μM)'; source reconciliation required
- table representations disagree for 'Absorbed fraction'; source reconciliation required
- table representations disagree for 'TCPy elimination rate (h-1)'; source reconciliation required
- table representations disagree for 'DAPs elimination rate (h-1)'; source reconciliation required
- table representations disagree for 'Constant of placental diffusion (L/hour/dm2)'; source reconciliation required
- table representations disagree for 'Distribution volume (L)'; source reconciliation required
- linked 'Adipose tissue' as 'hepatic volume' → Q368 (VH) for  — compound marker removed
- dropped duplicate Q368 ('Liver', value '4.9') — already have one for this compound
- linked 'Slowly perfused' as 'Vp' → Q64 (V2) for  — compound marker removed
- linked 'Rapidly perfused' as 'Vp' → Q64 (V2) for  — compound marker removed
- dropped duplicate Q64 ('Rapidly perfused', value '4.9') — already have one for this compound
- linked 'Placenta' as 'hepatic volume' → Q368 (VH) for  — compound marker removed
- dropped duplicate Q368 ('Placenta', value '2.25') — already have one for this compound
- unit_dimension_unknown: 'μmol.h-1.kg of tissue-1' (Vmax)
- unit_dimension_mismatch: 'Km (μM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'Constant of placental diffusion (L/hour/dm2)' — extend the ontology if this is a real PK parameter (source ['Thépaut_2025_table_2:row15:col1'])
- implicit units: 'Adipose tissue' → L/kg (from the popPK convention: 'The parameter represents a tissue volume (Adipose tissue) in a physiological pharmacokinetic model for a 64.7-78.0 kg su')
- implicit units: 'Slowly perfused' → L/kg (from the popPK convention: 'The parameter represents a tissue volume (Slowly perfused) in a physiological pharmacokinetic model. A value of 3.3 is c')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Chlorpyrifos
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q368)')
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 12/12 row label(s) assigned, 12 linked by role; re-tagged parent→DEP (Diethyl phenylphosphate) ×1
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table tab_0: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.588 (10/17 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['chlorpyrifos', 'chlorpyrifos-oxon', 'metabolism'], ['chlorpyrifos', 'dep', 'metabolism'], ['chlorpyrifos', 'detp', 'metabolism']] | [['chlorpyrifos', 'chlorpyrifos-oxon', 'oxidation'], ['chlorpyrifos', 'diethyl phosphate (dep)', 'metabolic conversion'], ['chlorpyrifos', 'diethyl thiophosphate (detp)', 'metabolic conversion']] | mismatch |
| `gpt-oss-120b` | `parameters[absorbed fraction].parameter_id` | Q44 | Q40 | mismatch |
| `gpt-oss-120b` | `parameters[adipose tissue].parameter_id` | Q368 | Q77 | mismatch |
| `gpt-oss-120b` | `parameters[daps elimination rate]` | 0.199 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver]` |  | 4.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[slowly perfused].parameter_id` | Q64 | Q410 | mismatch |
| `gpt-oss-120b` | `parameters[vmax].parameter_id` | Q66 | Q370 | mismatch |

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
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([substance] / [length] ** 3) | ['Thépaut_2025_table_2:row10:col1', 'Thépaut_2025_table_2:row10:col2'] |
| C5_dimension_Q368 | pass | [length] ** 3 |  | ['Thépaut_2025_table_2:row2:col1', 'Thépaut_2025_table_2:row2:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Thépaut_2025_table_2:row13:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Thépaut_2025_table_2:row14:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Thépaut_2025_table_2:row16:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Thépaut_2025_table_2:row4:col1', 'Thépaut_2025_table_2:row4:col2'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | μmol.h-1.kg of tissue-1 | ['Thépaut_2025_table_2:row9:col1', 'Thépaut_2025_table_2:row9:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['unknown', 'unknown', 'unknown'] |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 15 L | ['Thépaut_2025_table_2:row16:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 231 L | ['Thépaut_2025_table_2:row4:col1', 'Thépaut_2025_table_2:row4:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorpyrifos%5D%20Chlorpyrifos_Thpaut2025_reference&amp;body=Drug%3A%20chlorpyrifos%0ARecord%3A%20Chlorpyrifos_Thpaut2025_reference%0APaper%3A%20Th%C3%A9paut_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chlorpyrifos%2FChlorpyrifos_Thpaut2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 04:20 UTC</sub>
