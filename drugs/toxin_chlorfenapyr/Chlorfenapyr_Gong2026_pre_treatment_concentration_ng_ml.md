<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Chlorfenapyr&quot;,&quot;href&quot;:&quot;drugs/toxin_chlorfenapyr/&quot;},{&quot;label&quot;:&quot;Gong_2026 \u00b7 pre_treatment_concentration_ng_ml&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chlorfenapyr — `Chlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Rejected because the record lacks kinetic parameters, containing only a single concentration value for tralopyril.

<div class="pk-model-meta" hidden drug="Chlorfenapyr" model-id="Chlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml" status="rejected" stale="false" population="acute poisoning patients" measured-compound="chlorfenapyr" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Gong Y, Dong Y, An Y, Zhang H, Sun Y, Men Y et al. Clearance effects of blood purification on chlorfenapyr and tralopyril in chlorfenapyr poisoning patients. World journal of emergency medicine 17(1):65–69 (2026).
  ·  DOI: [10.5847/wjem.j.1920-8642.2026.012](https://doi.org/10.5847/wjem.j.1920-8642.2026.012)

## Population and dosing

**Population:** acute poisoning patients · condition acute poisoning · age group adult · n = 18.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ct_tralopyril"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Pre-treatment concentration, ng/mL, | Ct | 1544.44 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chlorfenapyr/Chlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml/Chlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.375). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Rejected because the record lacks kinetic parameters, containing only a single concentration value for tralopyril.**

The model defines a parent-metabolite structure but lists no half-life, clearance, or volume of distribution. The only extracted parameter is a tralopyril concentration of 1544.44 ng/mL, which is not a rate constant. Consequently, the record cannot support pharmacokinetic modeling despite the presence of a metabolism link. Extracted — tralopyril: Ct 1.54e+03 ng/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has chlorfenapyr → tralopyril (metabolism), the second reading chlorfenapyr → tralopyril (metabolite); it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| Pre-treatment concentration, ng/mL, | `Q75` · Ct | 1544.44 | ng/mL | ng/mL | llm (0.6) | Gong_2026_table_3:row0:col1, Gong_2026_table_3:row0:col2, Gong_2026_table_3:row0:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- transposed table tab_2: rows are variants (Intercept, PE, HP, Pre-treatment concentration, ng/mL, Time from admission to blood purifi cation, h, Time from admission to blood purifi cation (HP), h), the parameters are the column headers (β) — read one record per variant
- dropped 'β' → Q47 = -0.00028: a rate of -0.00028 is not a parameter value (source ['tab_2:row6:col1'])
- dropped duplicate Q75 ('Post-treatment concentration, ng/mL', value '1386.58') — already have one for this compound
- dropped unlinked row (NIL): 'Duration, h' — extend the ontology if this is a real PK parameter (source ['Gong_2026_table_3:row2:col1', 'Gong_2026_table_3:row2:col2', 'Gong_2026_table_3:row2:col3'])
- dropped unlinked row (NIL): 'Hourly decline rate, %' — extend the ontology if this is a real PK parameter (source ['Gong_2026_table_3:row3:col1', 'Gong_2026_table_3:row3:col2', 'Gong_2026_table_3:row3:col3'])
- implicit units: 'Pre-treatment concentration, ng/mL,' → ng/mL (from the paper text: 'The paper explicitly states: "Initial tralopyril concentrations were significantly higher in non-survivors than in survi')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=chlorfenapyr
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — other model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- estimate-method split: 'Pre-treatment concentration, ng/mL' is one of 7 estimates of Gong_2026's substance matrix (Intercept, PE, HP, Pre-treatment concentration, ng/mL, Time from admission to blood purifi cation, h, Time from admission to blood purifi cation (HP), h, Time from admission to blood purifi cation (PE), h); same population, different estimation method
- row roles: 4 per-group rows of chlorfenapyr other but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=other; 12/12 row label(s) assigned, 0 linked by role; re-tagged chlorfenapyr→parent ×14, chlorfenapyr→tralopyril ×12
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_2: unbound_uncertainty
- companion parameter table 3 transcribed (12 record(s))
- LLM selected parameter table(s) 3
- toxin: the located table(s) gave no kinetic value — 2 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.375 (3/8 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['chlorfenapyr', 'tralopyril', 'metabolism']] | [['chlorfenapyr', 'tralopyril', 'metabolite']] | mismatch |
| `gpt-oss-120b` | `parameters[initial chlorfenapyr concentration]` |  | 202.10 | only_one_extracted |
| `gpt-oss-120b` | `parameters[initial tralopyril concentration]` |  | 654.98 | only_one_extracted |
| `gpt-oss-120b` | `parameters[pre-treatment concentration, ng/ml,]` | 1544.44 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[time from toxin exposure to the fi rst blood purifi cation]` |  | 8.33 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q75 | pass | [mass] / [length] ** 3 |  | ['Gong_2026_table_3:row0:col1', 'Gong_2026_table_3:row0:col2', 'Gong_2026_table_3:row0:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorfenapyr%5D%20Chlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml&amp;body=Drug%3A%20chlorfenapyr%0ARecord%3A%20Chlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml%0APaper%3A%20Gong_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chlorfenapyr%2FChlorfenapyr_Gong2026_pre_treatment_concentration_ng_ml%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 03:19 UTC</sub>
