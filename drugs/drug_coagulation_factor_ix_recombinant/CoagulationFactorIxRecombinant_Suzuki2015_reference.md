<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Coagulation Factor IX (Recombinant)&quot;,&quot;href&quot;:&quot;drugs/drug_coagulation_factor_ix_recombinant/&quot;},{&quot;label&quot;:&quot;Suzuki_2015 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Coagulation Factor IX (Recombinant) — `CoagulationFactorIxRecombinant_Suzuki2015_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Coagulation Factor IX (Recombinant)" model-id="CoagulationFactorIxRecombinant_Suzuki2015_reference" status="rejected" stale="false" population="patients with haemophilia B" measured-compound="recombinant factor IX (BeneFIX)" parameterization="mechanistic" topology="1C"></div>

## Citation
Suzuki N, Takedani H, Hirakawa A, Ushijima Y, Matsushita T. The features of clearance in recombinant factor IX (BeneFIX(®) ). Haemophilia : the official journal of the World Federation of Hemophilia 21(5):702–707 (2015).
  ·  DOI: [10.1111/hae.12672](https://doi.org/10.1111/hae.12672)

## Population and dosing

**Population:** patients with haemophilia B · condition haemophilia B · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.286). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has recombinant factor IX (BeneFIX), the second reading recombinant factor IX (BeneFIX®); it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CL of rFIX concentrates | Q22 | llm_confirmed |
| range | Q30 | llm |

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('The mean CL calculated from AUC', value 3.8) — already have one for this compound
- unit_dimension_mismatch: 'The mean CL calculated from IVR and distribution half-life' → Q59 (unit '[length] ** 3 / [time]' vs ontology '[time]') — route to review
- 'The mean CL calculated from IVR and distribution half-life' left out of the parameters: its unit 'mL kg(-1) h(-1)' cannot be Q59 (t1/2α) — see dimension_conflicts
- dropped duplicate Q22 ('The mean CL calculated from IVR and terminal half-life', value 2.1) — already have one for this compound
- dropped duplicate Q22 ('The mean CL during CI', value 4.9) — already have one for this compound
- dropped duplicate Q22 ('the adjusted mean CL during CI', value 4.8) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=recombinant factor IX (BeneFIX)
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- molar mass: no plausible PubChem entry for 'recombinant factor IX (BeneFIX)' ('recombinant factor IX') — left in mass units
- molar mass: none found for 'coagulation_factor_ix_recombinant' — its concentrations stay mass-only
- molar mass: none found for 'recombinant factor IX (BeneFIX)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Suzuki_2015_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.286 (2/7 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl of rfix concentrates]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean cl calculated from auc]` |  | 3.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[range]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | recombinant factor IX (BeneFIX) | recombinant factor IX (BeneFIX®) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | recombinant factor IX (BeneFIX) | recombinant factor IX activity | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Suzuki_2015:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Suzuki_2015:abstract', 'Suzuki_2015:abstract', 'Suzuki_2015:abstract', 'Suzuki_2015:abstract', 'Suzuki_2015:abstract'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoagulation_factor_ix_recombinant%5D%20CoagulationFactorIxRecombinant_Suzuki2015_reference&amp;body=Drug%3A%20coagulation_factor_ix_recombinant%0ARecord%3A%20CoagulationFactorIxRecombinant_Suzuki2015_reference%0APaper%3A%20Suzuki_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_coagulation_factor_ix_recombinant%2FCoagulationFactorIxRecombinant_Suzuki2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 14:17 UTC</sub>
