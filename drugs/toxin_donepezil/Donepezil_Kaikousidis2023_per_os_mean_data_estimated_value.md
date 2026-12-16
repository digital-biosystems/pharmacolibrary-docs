<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Donepezil&quot;,&quot;href&quot;:&quot;drugs/toxin_donepezil/&quot;},{&quot;label&quot;:&quot;Kaikousidis_2023 \u00b7 per_os_mean_data_estimated_value&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Donepezil_Karalis2023_drug_donepezil&quot;,&quot;label&quot;:&quot;Karalis_2023_drug_donepezil&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_donepezil/Donepezil_Karalis2023_drug_donepezil.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Park2025_reference&quot;,&quot;label&quot;:&quot;Park_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_donepezil/Donepezil_Park2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Pyka2024_reference&quot;,&quot;label&quot;:&quot;Pyka_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_donepezil/Donepezil_Pyka2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Donepezil — `Donepezil_Kaikousidis2023_per_os_mean_data_estimated_value`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Donepezil" model-id="Donepezil_Kaikousidis2023_per_os_mean_data_estimated_value" status="rejected" stale="false" population="mice (Donepezil PK after oral solution and intranasal film administration)" measured-compound="Donepezil" parameterization="mechanistic" topology="1C"></div>

## Citation
Kaikousidis C, Papakyriakopoulou P, Dokoumetzidis A, Valsami G. Donepezil Brain and Blood Pharmacokinetic Modeling after Nasal Film and Oral Solution Administration in Mice. Pharmaceutics 15(5):1409 (2023).
  ·  DOI: [10.3390/pharmaceutics15051409](https://doi.org/10.3390/pharmaceutics15051409)

## Population and dosing

**Population:** mice (Donepezil PK after oral solution and intranasal film administration) · condition healthy · n = 3-7 per group.

**Dosing:** 0.1, 4, 10 mg/kg; mg/kg; mg, oral; other; other, single.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="k12_donepezil ki0_donepezil kcomp_donepezil v_donepezil kabs_donepezil tlag_donepezil"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| k12 (1/min) | k12 | 0.059 | 1/min | 3.33 |
| k20 (1/min) | ki0 | 0.012 | 1/min | 6.88 |
| k23 (1/min) | kcomp | 0.014 | 1/min | 5.99 |
| Vbrain (L) | V | 0.018 | L | 16.57 |
| Ka (Oral) | kabs | 0.0497 | 1/h |  |
| Tlag (min) | tlag | 4.06 | min |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_donepezil/Donepezil_Kaikousidis2023_per_os_mean_data_estimated_value/Donepezil_Kaikousidis2023_per_os_mean_data_estimated_value_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — donepezil: k12 0.059 1/min, ki0 0.012 1/min, kcomp 0.014 1/min, V 0.018 L, kabs 0.0497 1/h, tlag 4.06 min.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on `parameters[k12].value`: this record has 0.059, the second reading 0.065; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| k12 (1/min) | `Q301` · k12 | 0.059 | 1/min | 0.0009833 | 1/s | 1/min | 3.33 | exact (1) | Kaikousidis_2023_table_2:row1:col1, Kaikousidis_2023_table_2:row10:col1 |
| k20 (1/min) | `Q373` · ki0 | 0.012 | 1/min | 0.0002 | 1/s | 1/min | 6.88 | exact (1) | Kaikousidis_2023_table_2:row2:col1, Kaikousidis_2023_table_2:row11:col1 |
| k23 (1/min) | `Q48` · kcomp | 0.014 | 1/min | 0.0002333 | 1/s | 1/min | 5.99 | exact (1) | Kaikousidis_2023_table_2:row3:col1, Kaikousidis_2023_table_2:row12:col1 |
| Vbrain (L) | `Q61` · V | 0.018 | L | 1.8e-05 | m3 | l | 16.57 | llm_confirmed (0.6) | Kaikousidis_2023_table_2:row7:col1, Kaikousidis_2023_table_2:row16:col1 |
| Ka (Oral) | `Q49` · kabs | 0.0497 | 1/h | 1.381e-05 | 1/s | 1/h |  | review_gapfill (0.7) | Jung_2022:review |
| Tlag (min) | `Q83` · tlag | 4.06 | min | 243.6 | s | h |  | review_gapfill (0.7) | Kaikousidis_2023:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q48 ('k24 (1/min)', value '0.034') — already have one for this compound
- dropped duplicate Q48 ('k42 (1/min)', value '0.011') — already have one for this compound
- dropped duplicate Q373 ('k30 (1/min)', value '0.325') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Donepezil
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'per os—mean data / estimated value' subgroup of Kaikousidis_2023 (paper reports 4 populations: in—mean data / estimated value, per os blood data / estimated value, per os—mean data / estimated value, total fit—per os and in raw data / estimated value)
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- gap-filled Q49 (kabs) from Jung_2022's review values (primary lacked it)
- gap-filled Q83 (tlag) from Kaikousidis_2023's review values (primary lacked it)

**Extraction notes:**
- table pharmaceutics-15-01409-t004: conflicting_units
- table Kaikousidis_2023_table_1: conflicting_units
- companion parameter table 1 transcribed (15 record(s))
- table Kaikousidis_2023_table_2: conflicting_units
- companion parameter table 2 transcribed (54 record(s))
- table Kaikousidis_2023_table_3: conflicting_units
- companion parameter table 3 transcribed (72 record(s))
- LLM selected parameter table(s) 1, 2, 3, 4
- toxin: the located table(s) gave no kinetic value — 7 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.333 (4/12 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[k12].rse_percent` | 3.33 | 20.37 | mismatch |
| `gpt-oss:120b` | `parameters[k12].value` | 0.059 | 0.065 | mismatch |
| `gpt-oss:120b` | `parameters[k20].rse_percent` | 6.88 | 22.64 | mismatch |
| `gpt-oss:120b` | `parameters[k20].value` | 0.012 | 0.017 | mismatch |
| `gpt-oss:120b` | `parameters[k23].rse_percent` | 5.99 | 19.24 | mismatch |
| `gpt-oss:120b` | `parameters[k23].value` | 0.014 | 0.008 | mismatch |
| `gpt-oss:120b` | `parameters[vbrain].rse_percent` | 16.57 | 45.94 | mismatch |
| `gpt-oss:120b` | `parameters[vbrain].value` | 0.018 | 0.009 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Kaikousidis_2023_table_2:row1:col1', 'Kaikousidis_2023_table_2:row10:col1'] |
| C5_dimension_Q373 | pass | 1 / [time] |  | ['Kaikousidis_2023_table_2:row2:col1', 'Kaikousidis_2023_table_2:row11:col1'] |
| C5_dimension_Q48 | pass | 1 / [time] |  | ['Kaikousidis_2023_table_2:row3:col1', 'Kaikousidis_2023_table_2:row12:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Jung_2022:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Kaikousidis_2023_table_2:row7:col1', 'Kaikousidis_2023_table_2:row16:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['Kaikousidis_2023:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.018 L | ['Kaikousidis_2023_table_2:row7:col1', 'Kaikousidis_2023_table_2:row16:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdonepezil%5D%20Donepezil_Kaikousidis2023_per_os_mean_data_estimated_value&amp;body=Drug%3A%20donepezil%0ARecord%3A%20Donepezil_Kaikousidis2023_per_os_mean_data_estimated_value%0APaper%3A%20Kaikousidis_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_donepezil%2FDonepezil_Kaikousidis2023_per_os_mean_data_estimated_value%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 03:40 UTC</sub>
