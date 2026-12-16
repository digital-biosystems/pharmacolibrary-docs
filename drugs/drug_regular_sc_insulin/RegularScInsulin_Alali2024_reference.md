<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;regular sc insulin&quot;,&quot;href&quot;:&quot;drugs/drug_regular_sc_insulin/&quot;},{&quot;label&quot;:&quot;Alali_2024_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# regular sc insulin — `RegularScInsulin_Alali2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> parameter(s) whose unit cannot belong to their code left out: 'rate of unknown dosing history (R1)' 0.15 h-1 ≠ Q307; 'R1' 0.57 h-1 ≠ Q307.

<div class="pk-model-meta" hidden drug="regular sc insulin" model-id="RegularScInsulin_Alali2024_reference" status="needs_review" stale="false" population="adults with acute ischemic stroke and hyperglycemia" measured-compound="regular SC insulin" parameterization="apparent" topology="1C"></div>

## Citation
Karam Alali, Orwa Albitar, Siti Fatimah Ismail, Kamarul Aryffin Baharuddin, Sanihah Abdul Halim, Wan Mohd Izani Wan Mohamed et al. Population pharmacokinetic Models of regular SC insulin for hyperglycemia following acute ischemic stroke among patients with and without pre-existing diabetes mellitus. PAGE 32 (2024) (2024).

## Population and dosing

**Population:** adults with acute ischemic stroke and hyperglycemia · condition acute ischemic stroke · age group adult · n = 82.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_regular_sc_insulin cl_f_regular_sc_insulin v_f_regular_sc_insulin e_regular_sc_insulin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Absorption rate (Ka) | kabs | 1.22 | h-1 |
| apparent clearance (CL/F) | CL/F | 26.7 | L/h |
| apparent volume of distribution (V/F) | V/F | 247 | L |
| EIC | E | 13.8 | µIU/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_regular_sc_insulin/RegularScInsulin_Alali2024_reference/RegularScInsulin_Alali2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**parameter(s) whose unit cannot belong to their code left out: 'rate of unknown dosing history (R1)' 0.15 h-1 ≠ Q307; 'R1' 0.57 h-1 ≠ Q307.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — regular sc insulin: kabs 1.22 h-1, CL/F 26.7 L/h, V/F 247 L, E 13.8 µIU/mL.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Absorption rate (Ka) | `Q49` · kabs | 1.22 | h-1 | 0.0003389 | 1/s | 1/h | exact (1) | Alali_2024_PAGE:abstract |
| apparent clearance (CL/F) | `Q27` · CL/F | 26.7 | L/h | 7.417e-06 | m3/s | l/h | exact (1) | Alali_2024_PAGE:abstract |
| apparent volume of distribution (V/F) | `Q76` · V/F | 247 | L | 0.247 | m3 | l | exact (1) | Alali_2024_PAGE:abstract |
| EIC | `Q38` · E | 13.8 | µIU/mL |  |  | uiu/ml | llm (0.6) | Alali_2024_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| The clearance | Q22 | llm_confirmed |

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'rate of unknown dosing history (R1)' → Q307 (unit '1 / [time]' vs ontology '[mass] / [time]') — route to review
- 'rate of unknown dosing history (R1)' left out of the parameters: its unit 'h-1' cannot be Q307 (R1) — see dimension_conflicts
- dropped unlinked row (NIL): 'endogenous insulin concentration (EIC)' — extend the ontology if this is a real PK parameter (source ['Alali_2024_PAGE:abstract'])
- dropped duplicate Q49 ('Ka', value 3.92) — already have one for this compound
- dropped duplicate Q27 ('CL/F', value 25.8) — already have one for this compound
- dropped duplicate Q76 ('V/F', value 76.3) — already have one for this compound
- unit_dimension_mismatch: 'R1' → Q307 (unit '1 / [time]' vs ontology '[mass] / [time]') — route to review
- 'R1' left out of the parameters: its unit 'h-1' cannot be Q307 (R1) — see dimension_conflicts
- unit_dimension_unknown: 'µIU/mL' (E)
- unit_dimension_unknown: '32% every five years after 60' (kabs)
- dropped duplicate Q49 ('DM patients’ absorption rate', value None) — already have one for this compound
- unit_dimension_unknown: 'for each 0.5 mmol/l increase in urea concentration above 5.3 mmol/l during the acute state' (CL)
- dropped unlinked row (NIL): 'Non-DM patients with modified Rankin Score (MRS)&gt;2' — extend the ontology if this is a real PK parameter (source ['Alali_2024_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=regular SC insulin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'regular_sc_insulin' — its concentrations stay mass-only
- molar mass: none found for 'regular SC insulin' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Alali_2024_PAGE_metadata.yaml (19 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (4/4 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Alali_2024_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Alali_2024_PAGE:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Alali_2024_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 26.7 L/h | ['Alali_2024_PAGE:abstract'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 247 L | ['Alali_2024_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bregular_sc_insulin%5D%20RegularScInsulin_Alali2024_reference&amp;body=Drug%3A%20regular_sc_insulin%0ARecord%3A%20RegularScInsulin_Alali2024_reference%0APaper%3A%20Alali_2024_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_regular_sc_insulin%2FRegularScInsulin_Alali2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 06:54 UTC</sub>
