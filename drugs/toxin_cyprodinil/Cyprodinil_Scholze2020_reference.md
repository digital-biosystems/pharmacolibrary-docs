<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Cyprodinil&quot;,&quot;href&quot;:&quot;drugs/toxin_cyprodinil/&quot;},{&quot;label&quot;:&quot;Scholze_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cyprodinil — `Cyprodinil_Scholze2020_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Cyprodinil absorption, biliary excretion, and metabolism rates use volume flow units (L/h) conflicting with their rate constant or dimensionless definitions.

<div class="pk-model-meta" hidden drug="Cyprodinil" model-id="Cyprodinil_Scholze2020_reference" status="rejected" stale="false" population="pregnant rats" measured-compound="Cyprodinil" parameterization="mechanistic" topology="1C"></div>

## Citation
Scholze M, Taxvig C, Kortenkamp A, Boberg J, Christiansen S, Svingen T et al. Quantitative in Vitro to in Vivo Extrapolation (QIVIVE) for Predicting Reduced Anogenital Distance Produced by Anti-Androgenic Pesticides in a Rodent Model for Male Reproductive Disorders. Environmental health perspectives 128(11):117005 (2020).
  ·  DOI: [10.1289/EHP6774](https://doi.org/10.1289/EHP6774)

## Population and dosing

**Population:** pregnant rats · condition gestational exposure · age group adult.

**Dosing:** 1750, 2800, 3500, 5250 mg, oral, multiple, every 24 h.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_cyprodinil fu_cyprodinil kabs_cyprodinil kexcr_cyprodinil fe_cyprodinil clu_cyprodinil kmet_cyprodinil kp_cyprodinil"></div>

| label | parameter | value | unit |
|---|---|---|---|
| MW | MW | 225.29 | g/mol |
| Unbound plasma fraction (%) | fu | 0.5 | % |
| Portal GI absorption rate into liver (L/h) KAS | kabs | 1 | L/h |
| Biliary excretion rate (L/h) KBiliary | kexcr | 1.6 | L/h |
| Fecal excretion rate from gut (L/h) KFaeces | fe | 1 | L/h |
| Urine excretion rate from kidney (L/h) KUrinary | CLu | 0.2 | L/h |
| Metabolism rate in liver Total d (L/h) KMetab | kmet | 0.01 | L/h |
| Tissue: plasma partition coefficients b,c adipose | Kp | 1.7 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_cyprodinil/Cyprodinil_Scholze2020_reference/Cyprodinil_Scholze2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.769). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Cyprodinil absorption, biliary excretion, and metabolism rates use volume flow units (L/h) conflicting with their rate constant or dimensionless definitions.**

The record defines absorption (1 L/h), biliary excretion (1.6 L/h), and liver metabolism (0.01 L/h) with volume flow units, but their meanings describe first-order rate constants or fractions requiring time-based or dimensionless units. A dimensional check failed because the volume units conflicted with the expected physical dimensions for these structural parameters. Additionally, the provided unit could not be converted to standard International System units, leaving the parameters without a valid numerical value for modeling. Extracted — cyprodinil: MW 225 g/mol, fu 0.5 %, kabs 1 L/h, kexcr 1.6 L/h, fe 1 L/h, CLu 0.2 L/h, kmet 0.01 L/h, Kp 1.7.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of fecal excretion rate from gut (l/h) kfaeces: this record has 1, the second reading none; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| MW | `Q374` · MW | 225.29 | g/mol |  |  | g/mol | exact (1) | Scholze_2020_table_p6_1:row8:col1 |
| Unbound plasma fraction (%) | `Q46` · fu | 0.5 | % | 0.005 |  | % | llm_confirmed (0.6) | Scholze_2020_table_p6_1:row8:col3 |
| Portal GI absorption rate into liver (L/h) KAS | `Q49` · kabs | 1 | L/h |  |  | l/h | llm_confirmed (0.6) | Scholze_2020_table_p6_1:row8:col4 |
| Biliary excretion rate (L/h) KBiliary | `Q50` · kexcr | 1.6 | L/h |  |  | l/h | llm_corrected (0.6) | Scholze_2020_table_p6_1:row8:col5 |
| Fecal excretion rate from gut (L/h) KFaeces | `Q44` · fe | 1 | L/h |  |  | l/h | llm_confirmed (0.6) | Scholze_2020_table_p6_1:row8:col6 |
| Urine excretion rate from kidney (L/h) KUrinary | `Q24` · CLu | 0.2 | L/h | 5.556e-08 | m3/s | l/h | llm_corrected (0.6) | Scholze_2020_table_p6_1:row8:col7 |
| Metabolism rate in liver Total d (L/h) KMetab | `Q51` · kmet | 0.01 | L/h |  |  | l/h | llm (0.6) | Scholze_2020_table_p6_1:row8:col8 |
| Tissue: plasma partition coefficients b,c adipose | `Q410` · Kp | 1.7 |  |  |  |  | llm (0.6) | Scholze_2020_table_p6_1:row8:col10 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'cyprodinil' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'log Kow a' — extend the ontology if this is a real PK parameter (source ['Scholze_2020_table_p6_1:row8:col2'])
- unit_dimension_mismatch: 'Portal GI absorption rate into liver (L/h) KAS' → Q49 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- unit_dimension_mismatch: 'Biliary excretion rate (L/h) KBiliary' → Q50 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- unit_dimension_mismatch: 'Fecal excretion rate from gut (L/h) KFaeces' → Q44 (unit '[length] ** 3 / [time]' vs ontology 'dimensionless') — route to review
- unit_dimension_mismatch: 'Metabolism rate in liver Total d (L/h) KMetab' → Q51 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- dropped duplicate Q410 ('Tissue: plasma partition coefficients b,c kidney', value '5.8') — already have one for this compound
- dropped duplicate Q410 ('Tissue: plasma partition coefficients b,c liver', value '6.4') — already have one for this compound
- unit_dimension_unknown: 'heart' (Kp)
- dropped duplicate Q410 ('Tissue: plasma partition coefficients b,c Rapidly (heart)', value '4.9') — already have one for this compound
- dropped unlinked row (NIL): 'Tissue: plasma partition coefficients b,c Slowly (muscle)' — extend the ontology if this is a real PK parameter (source ['Scholze_2020_table_p6_1:row8:col14'])
- implicit units: 'MW' → g/mol (from the popPK convention: "The parameter is identified as 'Molecular weight' in the table caption. The paper text does not specify the unit. The va")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Cyprodinil
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 4 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- transposed table Scholze_2020_table_p6_1: logical view retains original source coordinates
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.769 (10/13 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[fecal excretion rate from gut (l/h) kfaeces]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[metabolism rate in liver total d (l/h) kmetab].parameter_id` | Q51 | Q25 | mismatch |
| `gpt-oss-120b` | `parameters[urine excretion rate from kidney (l/h) kurinary]` | 0.2 |  | only_one_extracted |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Scholze_2020_table_p6_1:row8:col7'] |
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['Scholze_2020_table_p6_1:row8:col1'] |
| C5_dimension_Q44 | fail | dimensionless | L/h ([length] ** 3 / [time]) | ['Scholze_2020_table_p6_1:row8:col6'] |
| C5_dimension_Q49 | fail | 1 / [time] | L/h ([length] ** 3 / [time]) | ['Scholze_2020_table_p6_1:row8:col4'] |
| C5_dimension_Q50 | fail | 1 / [time] | L/h ([length] ** 3 / [time]) | ['Scholze_2020_table_p6_1:row8:col5'] |
| C5_dimension_Q51 | fail | 1 / [time] | L/h ([length] ** 3 / [time]) | ['Scholze_2020_table_p6_1:row8:col8'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.2 | ['Scholze_2020_table_p6_1:row8:col7'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q24 | pass | clearance within physiological range | 0.2 L/h | ['Scholze_2020_table_p6_1:row8:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyprodinil%5D%20Cyprodinil_Scholze2020_reference&amp;body=Drug%3A%20cyprodinil%0ARecord%3A%20Cyprodinil_Scholze2020_reference%0APaper%3A%20Scholze_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyprodinil%2FCyprodinil_Scholze2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 09:17 UTC</sub>
