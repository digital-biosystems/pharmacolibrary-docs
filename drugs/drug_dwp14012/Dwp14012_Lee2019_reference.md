<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;dwp14012&quot;,&quot;href&quot;:&quot;drugs/drug_dwp14012/&quot;},{&quot;label&quot;:&quot;Lee_2019_PAGE_3 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# dwp14012 — `Dwp14012_Lee2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only volume was extracted — no clearance.

<div class="pk-model-meta" hidden drug="dwp14012" model-id="Dwp14012_Lee2019_reference" status="needs_review" stale="false" population="healthy Korean subjects" measured-compound="DWP14012" parameterization="mechanistic" topology="2C"></div>

## Citation
Soyoung Lee, Yun Kim, Jaeseong Oh, Su-jin Rhee, SeungHwan Lee, In-Jin Jang. Population Pharmacokinetic Analysis for Novel Acid Pump Antagonist DWP14012. PAGE 28 (2019) (2019).

## Population and dosing

**Population:** healthy Korean subjects · condition healthy · age group adult · n = 48.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_dwp14012 v1_dwp14012 v2_dwp14012 q_dwp14012 tlag_dwp14012 cmax_dwp14012 cmin_dwp14012"></div>

| label | parameter | value | unit |
|---|---|---|---|
| absorption constant (Ka) | kabs | 0.128 | h-1 |
| central volume of distribution (V2) | V1 | 107 | L |
| peripheral volume of distribution (V3) | V2 | 702 | L |
| intercompartmental clearance (Q) | Q | 54.8 | L/h |
| lag time | tlag | 0.238 | h |
| median Cmax | Cmax | 13.24 | μg/L |
| median Cmin | Cmin | 1.84 | μg/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dwp14012/Dwp14012_Lee2019_reference/Dwp14012_Lee2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.692). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance.**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — dwp14012: kabs 0.128 h-1, V1 107 L, V2 702 L, Q 54.8 L/h, tlag 0.238 h, Cmax 13.2 μg/L, Cmin 1.84 μg/L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of median cmax: this record has 13.24, the second reading none; it also differs on 3 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| absorption constant (Ka) | `Q49` · kabs | 0.128 | h-1 | 3.556e-05 | 1/s | 1/h | exact (1) | Lee_2019_PAGE_3:abstract |
| central volume of distribution (V2) | `Q63` · V1 | 107 | L | 0.107 | m3 | l | boundary_compartment (0.9) | Lee_2019_PAGE_3:abstract |
| peripheral volume of distribution (V3) | `Q64` · V2 | 702 | L | 0.702 | m3 | l | boundary_compartment (0.9) | Lee_2019_PAGE_3:abstract |
| intercompartmental clearance (Q) | `Q30` · Q | 54.8 | L/h | 1.522e-05 | m3/s | l/h | exact (1) | Lee_2019_PAGE_3:abstract |
| lag time | `Q83` · tlag | 0.238 | h | 856.8 | s | h | exact (1) | Lee_2019_PAGE_3:abstract |
| median Cmax | `Q32` · Cmax | 13.24 | μg/L | 1.324e-05 | kg/m3 | µg/l | llm_confirmed (0.6) | Lee_2019_PAGE_3:abstract, Lee_2019_PAGE_3:abstract, Lee_2019_PAGE_3:abstract |
| median Cmin | `Q36` · Cmin | 1.84 | μg/L | 1.84e-06 | kg/m3 | µg/l | llm_confirmed (0.6) | Lee_2019_PAGE_3:abstract, Lee_2019_PAGE_3:abstract, Lee_2019_PAGE_3:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped value-less row: 'Ka'
- dropped value-less row: 'Vmax'
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q63 (central volume of distribution (V2)); Q64 (peripheral volume of distribution (V3)); Q30 (intercompartmental clearance (Q))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=DWP14012
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Lee_2019_PAGE_3_metadata.yaml (13 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.692 (9/13 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[median cmax]` | 13.24 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[median cmin]` | 1.84 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[simulation results of median cmax in 20 mg group]` |  | 13.24 | only_one_extracted |
| `gpt-oss-120b` | `parameters[simulation results of median cmin in 20 mg group]` |  | 1.84 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Lee_2019_PAGE_3:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Lee_2019_PAGE_3:abstract', 'Lee_2019_PAGE_3:abstract', 'Lee_2019_PAGE_3:abstract'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  | ['Lee_2019_PAGE_3:abstract', 'Lee_2019_PAGE_3:abstract', 'Lee_2019_PAGE_3:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Lee_2019_PAGE_3:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Lee_2019_PAGE_3:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Lee_2019_PAGE_3:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Lee_2019_PAGE_3:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 107 L | ['Lee_2019_PAGE_3:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 702 L | ['Lee_2019_PAGE_3:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdwp14012%5D%20Dwp14012_Lee2019_reference&amp;body=Drug%3A%20dwp14012%0ARecord%3A%20Dwp14012_Lee2019_reference%0APaper%3A%20Lee_2019_PAGE_3%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dwp14012%2FDwp14012_Lee2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 14:08 UTC</sub>
