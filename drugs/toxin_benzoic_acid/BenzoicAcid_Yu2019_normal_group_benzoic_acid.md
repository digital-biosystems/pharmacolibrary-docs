<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Benzoic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_benzoic_acid/&quot;},{&quot;label&quot;:&quot;Yu_2019 \u00b7 normal_group_benzoic_acid&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BenzoicAcid_Yu2019_intravenous_2_mg_kg_1&quot;,&quot;label&quot;:&quot;Yu_2019_intravenous_2_mg_kg_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_intravenous_2_mg_kg_1.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BenzoicAcid_Yu2019_normal_group_benzoic_acid&quot;,&quot;label&quot;:&quot;Yu_2019_normal_group_benzoic_acid&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;BenzoicAcid_Yu2019_oral_20_mg_kg_1&quot;,&quot;label&quot;:&quot;Yu_2019_oral_20_mg_kg_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_oral_20_mg_kg_1.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BenzoicAcid_Yu2019_pgf_group_benzoic_acid&quot;,&quot;label&quot;:&quot;Yu_2019_pgf_group_benzoic_acid&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_pgf_group_benzoic_acid.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Benzoic acid — `BenzoicAcid_Yu2019_normal_group_benzoic_acid`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record was refused because it measures paeoniflorin rather than benzoic acid, and its reported benzoic-acid tmax of 0.792 h is not reproduced.

<div class="pk-model-meta" hidden drug="Benzoic acid" model-id="BenzoicAcid_Yu2019_normal_group_benzoic_acid" status="rejected" stale="false" population="normal and pseudo-germ-free rats" measured-compound="paeoniflorin" parameterization="mechanistic" topology="retention"></div>

## Citation
Yu JB, Zhao ZX, Peng R, Pan LB, Fu J, Ma SR et al. Gut Microbiota-Based Pharmacokinetics and the Antidepressant Mechanism of Paeoniflorin. Frontiers in pharmacology 10:268 (2019).
  ·  DOI: [10.3389/fphar.2019.00268](https://doi.org/10.3389/fphar.2019.00268)

## Population and dosing

**Population:** normal and pseudo-germ-free rats · condition normal and antibiotic-pretreated rats · n = 6.

**Dosing:** 140, 1400 mg, oral and iv, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_paeoniflorin t1_2z_paeoniflorin cmax_paeoniflorin auc_paeoniflorin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Tmax | tmax | 0.792 | h |
| t1/2z | t1/2z | 2.555 | h |
| Cmax | Cmax | 55.58 | μg/L |
| AUC (0-t) | AUC | 151.24 | μg/L*h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was refused because it measures paeoniflorin rather than benzoic acid, and its reported benzoic-acid tmax of 0.792 h is not reproduced.**

The paper measures paeoniflorin, not benzoic acid or a related metabolite, so the paper’s subject does not match the recorded drug. The model does not reproduce the paper's time of the peak (tmax) (paper 0.792, model 0.0481). The model does not reproduce the paper's peak concentration (Cmax) (paper 5.56e-05, model 0.996); the retention model reports body burden and retained fraction, not concentration, because it has no volume, and a reported unit could not be converted to SI. Extracted — benzoic acid: tmax 0.792 h, t1/2z 2.56 h, Cmax 55.6 μg/L, AUC 151 μg/L*h.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Tmax | `Q56` · tmax | 0.792 | h | 2851 | s | h | exact (1) | T3:row2:col3 |
| t1/2z | `Q57` · t1/2z | 2.555 | h | 9198 | s | h | half_life_rule (0.95) | T3:row3:col3 |
| Cmax | `Q32` · Cmax | 55.58 | μg/L | 5.558e-05 | kg/m3 | µg/l | exact (1) | T3:row4:col3 |
| AUC (0-t) | `Q88` · AUC | 151.24 | μg/L*h |  |  | μg/L*h | exact (1) | T3:row5:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2z (Q57)

**Interpretation flags:**
- conflicting source units for 'AUC (0-t)': [{'unit': 'μg/L∗h', 'source': 'T3:row5:col1', 'scope': 'unit_column'}, {'unit': '0-t', 'source': 'T3:row5:col0', 'scope': 'label'}]
- unit_dimension_unknown: 'μg/L∗h' (AUC)
- dropped duplicate Q88 ('AUC (0-∞)', value '161.60') — already have one for this compound
- implicit units: 'AUC (0-t)' → μg/L*h (from the paper text: 'The text reports AUC0-t as “245.29 ± 72.811 μg/L∗h” and “1062.211 ± 325.066 μg/L∗h” (Table 2).')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=paeoniflorin
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'normal group / benzoic acid' subgroup of Yu_2019 (paper reports 4 populations: intravenous (2 mg kg−1 (n = 5)), normal group / benzoic acid, oral (20 mg kg−1 (n = 6)), pgf group / benzoic acid)
- row roles (LLM): model_class=noncompartmental; 9/9 row label(s) assigned, 0 linked by role; re-tagged paeoniflorin→parent ×10, benzoic acid→parent ×10
- review gap-fill skipped: this record measures 'paeoniflorin', not benzoic_acid — the review values are the parent's

**Extraction notes:**
- table T3: conflicting_units
- table Yu_2019_table_2: conflicting_units
- companion parameter table 2 transcribed (16 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['T3:row4:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['T3:row2:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['T3:row3:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['T3:row5:col3'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | fail | benzoic_acid (or metabolite) | paper about another drug |  | paper subject is not benzoic_acid: the record measures 'paeoniflorin', which is not this drug or a relative of it, and the screen says the paper is not about this drug |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=paeoniflorin) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 5.56e-05 | 0.9958 | 1.791e+04 | reported 55.6 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 2.15 | 0.9958 |  | unresolved concentration unit (exp 'times', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.12 | 0.9958 |  | unresolved concentration unit (exp 'times higher', sim 'kg/m3') |
| T1_cmax | reference | skipped | 2.19 | 0.9958 |  | unresolved concentration unit (exp 'fold higher', sim 'kg/m3') |
| T1_tmax | reference | fail | 0.792 | 0.0481 | 0.0607 | reported 0.792 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.458 | 0.0481 | 0.105 | reported 0.458 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid/BenzoicAcid_Yu2019_normal_group_benzoic_acid_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `BenzoicAcid_Yu2019_normal_group_benzoic_acid_params.json` · controls `BenzoicAcid_Yu2019_normal_group_benzoic_acid_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbenzoic_acid%5D%20BenzoicAcid_Yu2019_normal_group_benzoic_acid&amp;body=Drug%3A%20benzoic_acid%0ARecord%3A%20BenzoicAcid_Yu2019_normal_group_benzoic_acid%0APaper%3A%20Yu_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_benzoic_acid%2FBenzoicAcid_Yu2019_normal_group_benzoic_acid%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 15:35 UTC</sub>
