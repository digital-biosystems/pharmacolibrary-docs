<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cenerimod&quot;,&quot;href&quot;:&quot;drugs/drug_cenerimod/&quot;},{&quot;label&quot;:&quot;Lott_2019_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cenerimod — `Cenerimod_Lott2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model).

<div class="pk-model-meta" hidden drug="Cenerimod" model-id="Cenerimod_Lott2019_reference" status="needs_review" stale="false" population="healthy subjects and systemic lupus erythematosus (SLE) patients" measured-compound="cenerimod" parameterization="apparent" topology="2C"></div>

## Citation
Dominik Lott, Pierre-Eric Juif, Jasper Dingemanse, Andreas Krause. Prediction of exposure and effect on total lymphocyte count following long-term treatment of healthy subjects and lupus patients with the selective S1P1 receptor modulator cenerimod. PAGE 28 (2019) (2019).

## Population and dosing

**Population:** healthy subjects and systemic lupus erythematosus (SLE) patients · condition healthy and systemic lupus erythematosus · age group adult · n = 110.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_cenerimod v1_f_cenerimod v2_f_cenerimod cl_f_cenerimod tss_cenerimod"></div>

| label | parameter | value | unit |
|---|---|---|---|
| terminal half-life | t1/2z | 22 | days |
| apparent volumes of distribution of the central compartment | V1/F | 121 | L |
| apparent volumes of distribution of the peripheral compartments | V2/F | 196 | L |
| apparent clearance | CL/F | 1.42 | L/h |
| exposure after 365 days is reached after 49 | tss | 90 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cenerimod/Cenerimod_Lott2019_reference/Cenerimod_Lott2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.4). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — cenerimod: t1/2z 22 days, V1/F 121 L, V2/F 196 L, CL/F 1.42 L/h, tss 90 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of apparent volume of distribution of the central compartment: this record has none, the second reading 121; it also differs on 8 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| terminal half-life | `Q57` · t1/2z | 22 | days | 1.901e+06 | s | d | half_life_rule (0.95) | Lott_2019_PAGE:abstract |
| apparent volumes of distribution of the central compartment | `Q290` · V1/F | 121 | L | 0.121 | m3 | l | llm_confirmed (0.6) | Lott_2019_PAGE:abstract |
| apparent volumes of distribution of the peripheral compartments | `Q82` · V2/F | 196 | L | 0.196 | m3 | l | llm_confirmed (0.6) | Lott_2019_PAGE:abstract, Lott_2019_PAGE:abstract |
| apparent clearance | `Q27` · CL/F | 1.42 | L/h | 3.944e-07 | m3/s | l/h | exact (1) | Lott_2019_PAGE:abstract |
| exposure after 365 days is reached after 49 | `Q72` · tss | 90 | h | 3.24e+05 | s | h | llm_corrected (0.6) | Lott_2019_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'exposure after 365 days is reached after 75' — extend the ontology if this is a real PK parameter (source ['Lott_2019_PAGE:abstract'])
- dropped unlinked row (NIL): 'exposure after 365 days is reached after 134' — extend the ontology if this is a real PK parameter (source ['Lott_2019_PAGE:abstract'])
- dropped unlinked row (NIL): 'on Day 35' — extend the ontology if this is a real PK parameter (source ['Lott_2019_PAGE:abstract'])
- dropped unlinked row (NIL): 'body weight' — extend the ontology if this is a real PK parameter (source ['Lott_2019_PAGE:abstract', 'Lott_2019_PAGE:abstract'])
- dropped unlinked row (NIL): 'population-typical subject' — extend the ontology if this is a real PK parameter (source ['Lott_2019_PAGE:abstract'])
- implicit units: 'exposure after 365 days is reached after 49' → h (from the popPK convention: 'The parameter represents the time (tss) at which steady-state is reached. In population PK, time parameters are conventi')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=cenerimod
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Lott_2019_PAGE_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.4 (6/15 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[apparent volume of distribution of the central compartment]` |  | 121 | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent volume of distribution of the first peripheral compartment]` |  | 196 | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent volume of distribution of the second peripheral compartment]` |  | 306 | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent volumes of distribution of the central compartment]` | 121 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent volumes of distribution of the peripheral compartments]` | 196 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[exposure after 365 days is reached after 49]` | 90 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[exposure on day 35]` |  | 85 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction of exposure after 365 days]` |  | 90 | only_one_extracted |
| `gpt-oss-120b` | `parameters[time to reach 95% of exposure after 365 days]` |  | 75 | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Lott_2019_PAGE:abstract'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Lott_2019_PAGE:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Lott_2019_PAGE:abstract'] |
| C5_dimension_Q72 | pass | [time] |  | ['Lott_2019_PAGE:abstract'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Lott_2019_PAGE:abstract', 'Lott_2019_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.42 L/h | ['Lott_2019_PAGE:abstract'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 121 L | ['Lott_2019_PAGE:abstract'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 196 L | ['Lott_2019_PAGE:abstract', 'Lott_2019_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcenerimod%5D%20Cenerimod_Lott2019_reference&amp;body=Drug%3A%20cenerimod%0ARecord%3A%20Cenerimod_Lott2019_reference%0APaper%3A%20Lott_2019_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cenerimod%2FCenerimod_Lott2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 13:50 UTC</sub>
