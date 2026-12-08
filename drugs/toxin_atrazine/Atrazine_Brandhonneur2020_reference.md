<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Atrazine&quot;,&quot;href&quot;:&quot;drugs/toxin_atrazine/&quot;},{&quot;label&quot;:&quot;Brandhonneur_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Atrazine — `Atrazine_Brandhonneur2020_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record was rejected because the metabolite DACT is unreachable, lacking a direct compartment path from the atrazine dose.

<div class="pk-model-meta" hidden drug="Atrazine" model-id="Atrazine_Brandhonneur2020_reference" status="rejected" stale="false" population="pregnant rats and fetuses" measured-compound="Diamino-s-chlorotriazine (DACT)" parameterization="apparent" topology="general_linear"></div>

## Citation
Brandhonneur N, Hutin V, Chevrier C, Cordier S, Le Corre P. Maternal and Fetal Blood Pharmacokinetics and Organ Distribution of Atrazine, Propazine, Simazine, and Their Metabolites in Pregnant Rats After Chronic Oral Administration. Toxicological sciences : an official journal of the Society of Toxicology 173(2):255–266 (2020).
  ·  DOI: [10.1093/toxsci/kfz223](https://doi.org/10.1093/toxsci/kfz223)

## Population and dosing

**Population:** pregnant rats and fetuses · condition chronic oral administration · age group adult.

**Dosing:** 700 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Atrazine, measured Diamino-s-chlorotriazine (DACT).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_diamino_s_chlorotriazine_dact clm_f_diamino_s_chlorotriazine_dact"></div>

| label | parameter | value | unit |
|---|---|---|---|
| apparent elimination half-life | t1/2z | 36.8 | min |
| systemic clearance | CLm/F | 0.724 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_atrazine/Atrazine_Brandhonneur2020_reference/Atrazine_Brandhonneur2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because the metabolite DACT is unreachable, lacking a direct compartment path from the atrazine dose.**

The model structure links atrazine to DACT via a presystemic metabolic extraction ratio of 87%, but DACT has zero compartments defined. Consequently, DACT acts as an orphan entity with no path from the dose, triggering the rejection for an unreachable metabolite. Extracted — Diamino-s-chlorotriazine (DACT): t1/2z 36.8 min, CLm/F 0.724 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has Diamino-s-chlorotriazine (DACT), the second reading atrazine; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| apparent elimination half-life | `Q57` · t1/2z | 36.8 | min | 2208 | s | h | half_life_rule (0.95) | Brandhonneur_2020:other_prose |
| systemic clearance | `Q351` · CLm/F | 0.724 | L/h | 2.011e-07 | m3/s | L/h | boundary (0.8) | Brandhonneur_2020:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'ATZ' — extend the ontology if this is a real PK parameter (source ['Brandhonneur_2020_table_1:row0:col2', 'Brandhonneur_2020_table_1:row0:col3', 'Brandhonneur_2020_table_1:row0:col4', 'Brandhonneur_2020_table_1:row0:col5', 'Brandhonneur_2020_table_1:row0:col6', 'Brandhonneur_2020_table_1:row0:col7', 'Brandhonneur_2020_table_1:row0:col8', 'Brandhonneur_2020_table_1:row0:col9', 'Brandhonneur_2020_table_1:row0:col10', 'Brandhonneur_2020_table_1:row1:col2', 'Brandhonneur_2020_table_1:row1:col3', 'Brandhonneur_2020_table_1:row1:col4', 'Brandhonneur_2020_table_1:row1:col5', 'Brandhonneur_2020_table_1:row1:col6', 'Brandhonneur_2020_table_1:row1:col7', 'Brandhonneur_2020_table_1:row1:col8', 'Brandhonneur_2020_table_1:row1:col9', 'Brandhonneur_2020_table_1:row1:col10'])
- salvaged Q57 ('apparent elimination half-life'=36.8) from results prose — parameter table was unreadable
- salvaged Q22 ('systemic clearance'=0.724) from results prose — parameter table was unreadable
- metabolite diamino-s-chlorotriazine (dact): Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Diamino-s-chlorotriazine (DACT)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model (site presystemic: 'The metabolic extraction ratio was estimated to 87 % suggesting a significant first-pass effect explaining the low oral ')
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 1/1 row label(s) assigned, 0 linked by role
- molar mass: none found for 'Diamino-s-chlorotriazine (DACT)' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Diamino-s-chlorotriazine (DACT)', not atrazine — the review values are the parent's

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1
- table Brandhonneur_2020_table_1: units_need_context

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (3/9 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['atrazine', 'diamino-s-chlorotriazine (dact)', 'metabolite']] | [] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[absolute exposure]` |  | 4.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[relative exposure]` |  | 70.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[systemic clearance].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Diamino-s-chlorotriazine (DACT) | atrazine | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | pass | 2 |
| C0b_disposition_core | pass |  |
| C0c_disposition_complete | fail |  |
| C7_apparent_coherence | pass |  |
| C8_topology | fail |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batrazine%5D%20Atrazine_Brandhonneur2020_reference&amp;body=Drug%3A%20atrazine%0ARecord%3A%20Atrazine_Brandhonneur2020_reference%0APaper%3A%20Brandhonneur_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_atrazine%2FAtrazine_Brandhonneur2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 08:44 UTC</sub>
