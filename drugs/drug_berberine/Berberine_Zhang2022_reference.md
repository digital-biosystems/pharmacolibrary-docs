<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Berberine&quot;,&quot;href&quot;:&quot;drugs/drug_berberine/&quot;},{&quot;label&quot;:&quot;Zhang_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Berberine_Park2022_reference&quot;,&quot;label&quot;:&quot;Park_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_berberine/Berberine_Park2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Yu_2016_PPARalpha_activation&quot;,&quot;label&quot;:&quot;Yu_2016 \u00b7 PPARalpha activation&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_berberine/pd_Yu_2016_PPARalpha_activation.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Berberine — `Berberine_Zhang2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Berberine" model-id="Berberine_Zhang2022_reference" status="needs_review" stale="false" population="normal rats" measured-compound="berberine" parameterization="mechanistic" topology="1C"></div>

## Citation
Zhang FL, Yin XJ, Yan YL, Wu QF. Pharmacokinetics and Pharmacodynamics of Huanglian-Houpo Decoction Based on Berberine Hydrochloride and Magnolol Against H1N1 Influenza Virus. European journal of drug metabolism and pharmacokinetics 47(1):57–67 (2022).
  ·  DOI: [10.1007/s13318-021-00724-x](https://doi.org/10.1007/s13318-021-00724-x)

## Population and dosing

**Population:** normal rats · condition healthy · n = 6.

**Dosing:** 5 ml/kg, oral, single.

**Dosed compound ≠ measured compound:** dosed Huanglian-Houpo decoction, measured berberine.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM popPK screen).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 16 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="a1_berberine 1_berberine kel_berberine kabs_berberine tlag_berberine t1_2_berberine t1_2_berberine_2 t1_2ka_berberine k21_berberine k12_berberine auc_berberine aumc_berberine mrt_berberine cl_berberine tmax_berberine cmax_berberine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| A (μg/ml) | A1 | 3.2209 | μg/ml |
| α (1/min) | λ1 | 0.0120 | 1/min |
| β (1/min) | kel | 0.0014 | 1/min |
| Ka (1/min) | kabs | 0.0233 | 1/min |
| Tlag (min) | tlag | 6.66 | min |
| T1/2,α (min) | t1/2α | 57.69 | min |
| T1/2,β (min) | t1/2β | 513.78 | min |
| T1/2,Ka (min) | t1/2ka | 29.78 | min |
| K21 (1/min) | k21 | 0.0031 | 1/min |
| K12 (1/min) | k12 | 0.0049 | 1/min |
| AUC (μg· min/ml) | AUC | 347.74 | μg· min/ml |
| AUMC (μg· min/ml) | AUMC | 125645.9 | μg· min/ml |
| MRT (min) | MRT | 379.64 | min |
| CL (ml/min) | CL | 0.3220 | ml/min |
| Tmax (min) | tmax | 64.69 | min |
| Cmax (μg/ml) | Cmax | 0.9086 | μg/ml |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_berberine/Berberine_Zhang2022_reference/Berberine_Zhang2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.514). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Huanglian-Houpo decoction, the second reading berberine hydrochloride and magnolol; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| A (μg/ml) | `Q415` · A1 | 3.2209 | μg/ml |  |  | µg/ml | llm (0.6) | Tab4:row1:col1 |
| α (1/min) | `Q67` · λ1 | 0.0120 | 1/min | 0.0002 | 1/s | 1/min | exact (1) | Tab4:row2:col1 |
| β (1/min) | `Q47` · kel | 0.0014 | 1/min | 2.333e-05 | 1/s | 1/min | exact (1) | Tab4:row4:col1 |
| Ka (1/min) | `Q49` · kabs | 0.0233 | 1/min | 0.0003883 | 1/s | 1/min | exact (1) | Tab4:row5:col1 |
| Tlag (min) | `Q83` · tlag | 6.66 | min | 399.6 | s | min | exact (1) | Tab4:row6:col1 |
| T1/2,α (min) | `Q59` · t1/2α | 57.69 | min | 3461 | s | min | half_life_rule (0.95) | Tab4:row7:col1 |
| T1/2,β (min) | `Q60` · t1/2β | 513.78 | min | 3.083e+04 | s | min | half_life_rule (0.95) | Tab4:row8:col1 |
| T1/2,Ka (min) | `Q95` · t1/2ka | 29.78 | min | 1787 | s | min | half_life_rule (0.95) | Tab4:row9:col1 |
| K21 (1/min) | `Q302` · k21 | 0.0031 | 1/min | 5.167e-05 | 1/s | 1/min | exact (1) | Tab4:row10:col1 |
| K12 (1/min) | `Q301` · k12 | 0.0049 | 1/min | 8.167e-05 | 1/s | 1/min | exact (1) | Tab4:row12:col1 |
| AUC (μg· min/ml) | `Q88` · AUC | 347.74 | μg· min/ml | 20.86 | kg*s/m3 | (min·µg)/ml | exact (1) | Tab4:row13:col1 |
| AUMC (μg· min/ml) | `Q20` · AUMC | 125645.9 | μg· min/ml | 7539 | kg*s/m3 | (min·µg)/ml | exact (1) | Tab4:row14:col1 |
| MRT (min) | `Q53` · MRT | 379.64 | min | 2.278e+04 | s | min | exact (1) | Tab4:row15:col1 |
| CL (ml/min) | `Q22` · CL | 0.3220 | ml/min | 5.367e-09 | m3/s | ml/min | exact (1) | Tab4:row16:col1 |
| Tmax (min) | `Q56` · tmax | 64.69 | min | 3881 | s | min | exact (1) | Tab4:row17:col1 |
| Cmax (μg/ml) | `Q32` · Cmax | 0.9086 | μg/ml | 0.0009086 | kg/m3 | µg/ml | exact (1) | Tab4:row18:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'berberine' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'B (μg/ml)' — extend the ontology if this is a real PK parameter (source ['Tab4:row3:col1'])
- dropped duplicate Q47 ('K10 (1/min)', value '0.0054') — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL (ml/min))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=berberine
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.514 (18/35 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a]` | 3.2209 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc]` |  | 450.64 | only_one_extracted |
| `gpt-oss-120b` | `parameters[aumc]` |  | 180648.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` |  | 0.3038 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 0.9843 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k12]` |  | 0.0077 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k21]` |  | 0.0022 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 0.0270 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt]` |  | 534.54 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2,ka]` |  | 25.69 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2,α]` |  | 52.85 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2,β]` |  | 1072.75 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tlag]` |  | 6.7946 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax]` |  | 56.86 | only_one_extracted |
| `gpt-oss-120b` | `parameters[α]` |  | 0.0131 | only_one_extracted |
| `gpt-oss-120b` | `parameters[β]` |  | 0.0007 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Huanglian-Houpo decoction | berberine hydrochloride and magnolol | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 16 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q20 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab4:row14:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab4:row16:col1'] |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Tab4:row12:col1'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Tab4:row10:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Tab4:row18:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Tab4:row4:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab4:row5:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['Tab4:row15:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Tab4:row17:col1'] |
| C5_dimension_Q59 | pass | [time] |  | ['Tab4:row7:col1'] |
| C5_dimension_Q60 | pass | [time] |  | ['Tab4:row8:col1'] |
| C5_dimension_Q67 | pass | 1 / [time] |  | ['Tab4:row2:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['Tab4:row6:col1'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab4:row13:col1'] |
| C5_dimension_Q95 | pass | [time] |  | ['Tab4:row9:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.322 | ['Tab4:row16:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0193 L/h | ['Tab4:row16:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bberberine%5D%20Berberine_Zhang2022_reference&amp;body=Drug%3A%20berberine%0ARecord%3A%20Berberine_Zhang2022_reference%0APaper%3A%20Zhang_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_berberine%2FBerberine_Zhang2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 02:32 UTC</sub>
