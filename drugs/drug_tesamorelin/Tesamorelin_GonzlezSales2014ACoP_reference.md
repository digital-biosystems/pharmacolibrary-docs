<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H01A&quot;,&quot;href&quot;:&quot;atc/H01A.md&quot;},{&quot;label&quot;:&quot;tesamorelin&quot;,&quot;href&quot;:&quot;drugs/drug_tesamorelin/&quot;},{&quot;label&quot;:&quot;Gonz\u00e1lezSales_2014_ACoP \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tesamorelin — `Tesamorelin_GonzlezSales2014ACoP_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T1/2ka  has no unit; parameter(s) whose unit cannot belong to their code left out: 'VM (mg/L/day)' 1.85 mg/L/day ≠ Q66; 'ka (l/day)' 0.233 l/day ≠ Q49.

<div class="pk-model-meta" hidden drug="tesamorelin" model-id="Tesamorelin_GonzlezSales2014ACoP_reference" status="needs_review" stale="false" population="HIV-infected patients and healthy volunteers" measured-compound="tesamorelin" parameterization="mechanistic" topology="1C"></div>

## Citation
Mario González-Sales, Olivier Barrière, Pierre Olivier Tremblay, Fahima Nekka, Fethi Trabelsi, Marie-Helene Valle et al. Population Pharmacokinetic and Pharmacodynamic Analysis of Tesamorelin in HIV-Infected Patients and Healthy Volunteers (2014).

## Population and dosing

**Population:** HIV-infected patients and healthy volunteers · condition HIV infection · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_tesamorelin v2_tesamorelin q_tesamorelin v3_tesamorelin km_tesamorelin fab_tesamorelin t1_2ka_tesamorelin kabs_tesamorelin equation_variable_tesamorelin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/day) | CL | 0.216 | L/day |
| V2 (L) | V2 | 4.51 | L |
| Q (L/day) | Q | 0.274 | L/day |
| V3 (L) | V3 | 2.77 | L |
| KM (mcg/mL) | Km | 0.343 | mcg/mL |
| Fsc | Fab | 0.795 |  |
| Ka,age | t1/2ka | -0.442 |  |
| Ka,study | kabs | 0.61 | 1/h |
| xCL | equation variable | 27.6 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tesamorelin/Tesamorelin_GonzlezSales2014ACoP_reference/Tesamorelin_GonzlezSales2014ACoP_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.786). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T1/2ka  has no unit; parameter(s) whose unit cannot belong to their code left out: 'VM (mg/L/day)' 1.85 mg/L/day ≠ Q66; 'ka (l/day)' 0.233 l/day ≠ Q49.**

Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — tesamorelin: CL 0.216 L/day, V2 4.51 L, Q 0.274 L/day, V3 2.77 L, Km 0.343 mcg/mL, Fab 0.795, t1/2ka -0.442, kabs 0.61 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of ka,age: this record has -0.442, the second reading none; it also differs on 2 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/day) | `Q22` · CL | 0.216 | L/day | 2.5e-09 | m3/s | l/d | exact (1) | GonzálezSales_2014_ACoP:abstract |
| V2 (L) | `Q64` · V2 | 4.51 | L | 0.00451 | m3 | l | exact (1) | GonzálezSales_2014_ACoP:abstract |
| Q (L/day) | `Q30` · Q | 0.274 | L/day | 3.171e-09 | m3/s | l/d | exact (1) | GonzálezSales_2014_ACoP:abstract |
| V3 (L) | `Q77` · V3 | 2.77 | L | 0.00277 | m3 | l | exact (1) | GonzálezSales_2014_ACoP:abstract |
| KM (mcg/mL) | `Q1` · Km | 0.343 | mcg/mL | 0.000343 | kg/m3 | µg/ml | exact (1) | GonzálezSales_2014_ACoP:abstract |
| Fsc | `Q40` · Fab | 0.795 |  | 0.795 |  |  | route_fold (0.9) | GonzálezSales_2014_ACoP:abstract |
| Ka,age | `Q95` · t1/2ka | -0.442 |  |  |  |  | llm_corrected (0.6) | GonzálezSales_2014_ACoP:abstract |
| Ka,study | `Q49` · kabs | 0.61 | 1/h | 0.0001694 | 1/s | 1/h | llm_confirmed (0.6) | GonzálezSales_2014_ACoP:abstract |
| xCL | `Q900` · equation variable | 27.6 |  | 27.6 |  |  | llm (0.6) | GonzálezSales_2014_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'VM (mg/L/day)' → Q66 (unit '[mass] / [length] ** 3 / [time]' vs ontology '[mass] / [time]') — route to review
- 'VM (mg/L/day)' left out of the parameters: its unit 'mg/L/day' cannot be Q66 (Vmax) — see dimension_conflicts
- unit_dimension_mismatch: 'ka (l/day)' → Q49 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'ka (l/day)' left out of the parameters: its unit 'l/day' cannot be Q49 (kabs) — see dimension_conflicts
- dropped duplicate Q30 ('CLWT, QWT', value 0.512) — already have one for this compound
- dropped unlinked row (NIL): 'V2,WT, V3,WT' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'CLHDL' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'Valbumin' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'Vprotein' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'VM,CRCLN' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'FSC,thigh' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'rstudy' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped duplicate Q64 ('xV2', value 22.5) — already have one for this compound
- dropped unlinked row (NIL): 'RxV2xV3' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped duplicate Q77 ('xV3', value 30.3) — already have one for this compound
- dropped duplicate Q95 ('xka', value 46.5) — already have one for this compound
- dropped unlinked row (NIL): 'xEPS' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- dropped unlinked row (NIL): 'r2' — extend the ontology if this is a real PK parameter (source ['GonzálezSales_2014_ACoP:abstract'])
- implicit units: 'Ka,age' — the LLM proposed '1/h', whose dimension does not fit Q95; left unset
- implicit units: 'Ka,study' → 1/h (from the popPK convention: 'Ka,study is described as an absorption rate constant (kabs); standard convention for first-order rate constants in popul')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=tesamorelin
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in GonzálezSales_2014_ACoP_metadata.yaml (25 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.786 (11/14 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ka,age]` | -0.442 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2,wt, v3,wt]` |  | 0.683 | only_one_extracted |
| `gpt-oss-120b` | `parameters[xcl]` | 27.6 |  | only_one_extracted |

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
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C5_unit_missing_Q95 | fail | [time] |  | ['GonzálezSales_2014_ACoP:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.216 | ['GonzálezSales_2014_ACoP:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.009 L/h | ['GonzálezSales_2014_ACoP:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.51 L | ['GonzálezSales_2014_ACoP:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btesamorelin%5D%20Tesamorelin_GonzlezSales2014ACoP_reference&amp;body=Drug%3A%20tesamorelin%0ARecord%3A%20Tesamorelin_GonzlezSales2014ACoP_reference%0APaper%3A%20Gonz%C3%A1lezSales_2014_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tesamorelin%2FTesamorelin_GonzlezSales2014ACoP_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 20:08 UTC</sub>
