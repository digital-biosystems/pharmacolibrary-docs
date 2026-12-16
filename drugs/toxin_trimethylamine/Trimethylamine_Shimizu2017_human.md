<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Trimethylamine&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine/&quot;},{&quot;label&quot;:&quot;Shimizu_2017 \u00b7 human&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trimethylamine — `Trimethylamine_Shimizu2017_human`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="Trimethylamine" model-id="Trimethylamine_Shimizu2017_human" status="rejected" stale="false" population="Humans (extrapolated from rats)" measured-compound="Trimethylamine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Shimizu M, Yamazaki H. Human plasma and urinary metabolic profiles of trimethylamine and trimethylamine N-oxide extrapolated using a simple physiologically based pharmacokinetic model. The Journal of toxicological sciences 42(4):485–490 (2017).
  ·  DOI: [10.2131/jts.42.485](https://doi.org/10.2131/jts.42.485)

## Population and dosing

**Population:** Humans (extrapolated from rats) · condition healthy · age group adult.

**Dosing:** 600 mg, oral, single.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted, plus 5 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="theta_q30_category_trimethylamine theta_q3_hepatic_trimethylamine theta_q25_hepatic_trimethylamine theta_q63_category_trimethylamine_n_oxide theta_q3_hepatic_trimethylamine_n_oxide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| theta_q30_category | theta_q30_category | 112 |  |
| theta_q3_hepatic | theta_q3_hepatic | 27.7 |  |
| theta_q25_hepatic | theta_q25_hepatic | 25.5 |  |
| theta_q63_category | theta_q63_category | 21.2 |  |
| theta_q3_hepatic | theta_q3_hepatic | 0.000001 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trimethylamine/Trimethylamine_Shimizu2017_human/Trimethylamine_Shimizu2017_human_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has trimethylamine → trimethylamine n-oxide (metabolism), the second reading trimethylamine → trimethylamine n-oxide (metabolic oxidation); it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | source |
|---|---|---|---|---|
| theta_q30_category | `Q900` · theta_q30_category | 112 |  | Shimizu_2017_table_p3_1:row1:col3 |
| theta_q3_hepatic | `Q900` · theta_q3_hepatic | 27.7 |  | Shimizu_2017_table_p3_1:row2:col3 |
| theta_q25_hepatic | `Q900` · theta_q25_hepatic | 25.5 |  | Shimizu_2017_table_p3_1:row3:col3 |
| theta_q63_category | `Q900` · theta_q63_category | 21.2 |  | Shimizu_2017_table_p3_1:row4:col3 |
| theta_q3_hepatic | `Q900` · theta_q3_hepatic | 0.000001 |  | Shimizu_2017_table_p3_1:row5:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Absorption rate constant' → Q49 (unit 'dimensionless' vs ontology '1 / [time]') — route to review
- 'Absorption rate constant' left out of the parameters: its unit '0.000001' cannot be Q49 (kabs) — see dimension_conflicts
- covariate effect for Q30 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q3 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q25 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q63 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Trimethylamine
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- population split: 'human' subgroup of Shimizu_2017 (paper reports 2 populations: human, rat)
- row roles (LLM): model_class=pbpk; 6/6 row label(s) assigned, 8 linked by role; re-tagged parent→Trimethylamine N-oxide ×2
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (6/12 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['trimethylamine', 'trimethylamine n-oxide', 'metabolism']] | [['trimethylamine', 'trimethylamine n-oxide', 'metabolic oxidation']] | mismatch |
| `gpt-oss-120b` | `parameters[hepatic intrinsic clearance for n-oxide]` |  | 1e-06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_hepatic]` |  | 0.000001 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q30_category]` | 112 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q3_hepatic]` | 0.000001 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_category]` |  | 112 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | pass |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethylamine%5D%20Trimethylamine_Shimizu2017_human&amp;body=Drug%3A%20trimethylamine%0ARecord%3A%20Trimethylamine_Shimizu2017_human%0APaper%3A%20Shimizu_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimethylamine%2FTrimethylamine_Shimizu2017_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 21:04 UTC</sub>
