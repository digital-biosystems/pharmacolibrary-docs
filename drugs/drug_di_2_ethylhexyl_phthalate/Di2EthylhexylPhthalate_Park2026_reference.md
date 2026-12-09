<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;di(2-ethylhexyl) phthalate&quot;,&quot;href&quot;:&quot;drugs/drug_di_2_ethylhexyl_phthalate/&quot;},{&quot;label&quot;:&quot;Park_2026_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# di(2-ethylhexyl) phthalate — `Di2EthylhexylPhthalate_Park2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="di(2-ethylhexyl) phthalate" model-id="Di2EthylhexylPhthalate_Park2026_reference" status="rejected" stale="false" population="zebrafish embryos" measured-compound="di_2_ethylhexyl_phthalate" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Seongwon Park, Chang Seon Ryu, Sangwoo Lee, Woo-Keun Kim, Soyoung Lee, Hwi-yeol Yun et al. QUANTITATIVE MAPPING OF FUNCTIONAL CYTOCHROME P450 ACTIVITIES IN ZEBRAFISH EMBRYOS: INTEGRATING PARENT-METABOLITE DATA VIA TOXICOKINETIC MODELING IN NAMS. PAGE 34 (2026) (2026).

## Population and dosing

**Population:** zebrafish embryos · condition healthy · age group neonate.

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. Only the abstract was available, so reported summary statistics stand in for a fitted model. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has di_2_ethylhexyl_phthalate → mono_2_ethylhexyl_phthalate (hydrolysis); caffeine → 1,7-dimethylxanthine (metabolism); diclofenac → 4-hydroxydiclofenac (metabolism) …, the second reading di_2_ethylhexyl_phthalate → mehp (metabolism); caffeine → 1,7-dimethylxanthine (metabolism); diclofenac → 4-hydroxydiclofenac (metabolism) …; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| metabolic rate constant | Q51 | llm |

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q51 ('metabolic rate constants', value None) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=di_2_ethylhexyl_phthalate
- topology: 5 first-order transfer(s) across 10 compounds → general_linear
- template fit: none — other model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=other; 2/2 row label(s) assigned, 0 linked by role
- molar mass: none of 1 PubChem candidate(s) is '1,7-dimethylxanthine' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is '4-hydroxydiclofenac' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is '5-hydroxydiclofenac' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'carbamazepine-10,11-epoxide' (LLM) — left in mass units
- molar mass: none found for 'di_2_ethylhexyl_phthalate' — its concentrations stay mass-only
- molar mass: none found for '1,7-dimethylxanthine' — its concentrations stay mass-only
- molar mass: none found for '4-hydroxydiclofenac' — its concentrations stay mass-only
- molar mass: none found for '5-hydroxydiclofenac' — its concentrations stay mass-only
- molar mass: none found for 'carbamazepine-10,11-epoxide' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Park_2026_PAGE_metadata.yaml (4 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (3/6 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['di_2_ethylhexyl_phthalate', 'mono_2_ethylhexyl_phthalate', 'hydrolysis'], ['caffeine', '1,7-dimethylxanthine', 'metabolism'], ['diclofenac', '4-hydroxydiclofenac', 'metabolism'], ['diclofenac', '5-hydroxydiclofenac', 'metabolism'], ['carbamazepine', 'carbamazepine-10,11-epoxide', 'metabolism']] | [['di_2_ethylhexyl_phthalate', 'mehp', 'metabolism'], ['caffeine', '1,7-dimethylxanthine', 'metabolism'], ['diclofenac', '4-hydroxydiclofenac', 'metabolism'], ['diclofenac', '5-hydroxydiclofenac', 'metabolism'], ['carbamazepine', 'carbamazepine-10,11-epoxide', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[estimated metabolic rate constant]` |  | 0.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[metabolic rate constant]` |  |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | fail |  | 0 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q51 | pass | 1 / [time] |  | ['Park_2026_PAGE:abstract', 'Park_2026_PAGE:abstract'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdi_2_ethylhexyl_phthalate%5D%20Di2EthylhexylPhthalate_Park2026_reference&amp;body=Drug%3A%20di_2_ethylhexyl_phthalate%0ARecord%3A%20Di2EthylhexylPhthalate_Park2026_reference%0APaper%3A%20Park_2026_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_di_2_ethylhexyl_phthalate%2FDi2EthylhexylPhthalate_Park2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 23:55 UTC</sub>
