<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;nemolizumab&quot;,&quot;href&quot;:&quot;drugs/drug_nemolizumab/&quot;},{&quot;label&quot;:&quot;Fauchet_2024_PAGE_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nemolizumab_Fauchet2026_reference&quot;,&quot;label&quot;:&quot;Fauchet_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nemolizumab/Nemolizumab_Fauchet2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# nemolizumab — `Nemolizumab_Fauchet2024_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="nemolizumab" model-id="Nemolizumab_Fauchet2024_reference" status="extracted" stale="false" population="subjects with moderate-to-severe atopic dermatitis" measured-compound="nemolizumab" parameterization="apparent" topology="1C"></div>

## Citation
Floris Fauchet, Antonio Goncalves, Wannee Kantasiripitak, Eline van Maanen, Anna Largajolli, Vincent Duval et al. Pharmacokinetic/Pharmacodynamic framework to support the subcutaneous dosing regimen of nemolizumab in subjects with moderate-to-severe atopic dermatitis. PAGE 32 (2024) (2024).

## Population and dosing

**Population:** subjects with moderate-to-severe atopic dermatitis · condition atopic dermatitis · age group mixed · n = 2209.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_nemolizumab v_f_nemolizumab kabs_nemolizumab tlag_nemolizumab 2_nemolizumab 3_nemolizumab equation_variable_nemolizumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F (L/day) | CL/F | 0.263 | L/day |
| V/F (L) | V/F | 7.67 | L |
| Ka (1/day) | kabs | 0.476 | 1/day |
| lag-time(day) | tlag | 0.043 | day |
| λ 12 (day ⁻ ¹) | λ2 | 0.00794 | day ⁻ ¹ |
| λ 21 (day ⁻ ¹) | λ3 | 0.00708 | day ⁻ ¹ |
| P1 | equation variable | 0.545 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_nemolizumab/Nemolizumab_Fauchet2024_reference/Nemolizumab_Fauchet2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of p1: this record has 0.545, the second reading none; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F (L/day) | `Q27` · CL/F | 0.263 | L/day | 3.044e-09 | m3/s | l/d | exact (1) | Fauchet_2024_PAGE_2:abstract |
| V/F (L) | `Q76` · V/F | 7.67 | L | 0.00767 | m3 | l | exact (1) | Fauchet_2024_PAGE_2:abstract |
| Ka (1/day) | `Q49` · kabs | 0.476 | 1/day | 5.509e-06 | 1/s | 1/d | exact (1) | Fauchet_2024_PAGE_2:abstract |
| lag-time(day) | `Q83` · tlag | 0.043 | day | 3715 | s | d | llm (0.6) | Fauchet_2024_PAGE_2:abstract |
| λ 12 (day ⁻ ¹) | `Q68` · λ2 | 0.00794 | day ⁻ ¹ | 9.19e-08 | 1/s | 1/d | llm (0.6) | Fauchet_2024_PAGE_2:abstract |
| λ 21 (day ⁻ ¹) | `Q418` · λ3 | 0.00708 | day ⁻ ¹ | 8.194e-08 | 1/s | 1/d | llm (0.6) | Fauchet_2024_PAGE_2:abstract |
| P1 | `Q900` · equation variable | 0.545 |  | 0.545 |  |  | llm (0.6) | Fauchet_2024_PAGE_2:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- covariate weight for allometric_exponent from footnote/prose kept as documentation only (['Fauchet_2024_PAGE_2:abstract'])
- covariate weight for V/F from footnote/prose kept as documentation only (['Fauchet_2024_PAGE_2:abstract'])
- dropped PD-category row 'K OUT (1/day)' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fauchet_2024_PAGE_2:abstract'])
- dropped unlinked row (NIL): 'P 1' — extend the ontology if this is a real PK parameter (source ['Fauchet_2024_PAGE_2:abstract'])
- dropped PD-category row 'I max' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fauchet_2024_PAGE_2:abstract', 'Fauchet_2024_PAGE_2:abstract'])
- dropped PD-category row 'IC 50 (µg/mL)' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fauchet_2024_PAGE_2:abstract', 'Fauchet_2024_PAGE_2:abstract'])
- dropped duplicate Q418 ('λ 23 (day ⁻ ¹)', value 0.00909) — already have one for this compound
- dropped duplicate Q418 ('λ 32 (day ⁻ ¹)', value 0.012) — already have one for this compound
- dropped duplicate Q418 ('λ 34 (day ⁻ ¹)', value 0.00334) — already have one for this compound
- dropped duplicate Q418 ('λ 43 (day ⁻ ¹)', value 0.0266) — already have one for this compound
- dropped PD-category row 'Slope/1000' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fauchet_2024_PAGE_2:abstract'])
- dropped PD-category row 'Baseline effect (4/5)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fauchet_2024_PAGE_2:abstract'])
- covariate sex for equation variable from footnote/prose kept as documentation only (['Fauchet_2024_PAGE_2:abstract'])
- dropped unlinked row (NIL): 'tPP NRS0' — extend the ontology if this is a real PK parameter (source ['Fauchet_2024_PAGE_2:abstract'])
- dropped PD-category row 'KOUT (1/day)' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Fauchet_2024_PAGE_2:abstract'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=nemolizumab
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- molar mass: none found for 'nemolizumab' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Fauchet_2024_PAGE_2_metadata.yaml (25 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (10/15 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[p1]` | 0.545 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tpp nrs0]` |  | 1.82 | only_one_extracted |
| `gpt-oss-120b` | `parameters[λ 12].parameter_id` | Q68 | Q301 | mismatch |
| `gpt-oss-120b` | `parameters[λ 21].parameter_id` | Q418 | Q68 | mismatch |
| `gpt-oss-120b` | `parameters[λ 32]` |  | 0.01200 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Fauchet_2024_PAGE_2:abstract'] |
| C5_dimension_Q418 | pass | 1 / [time] |  | ['Fauchet_2024_PAGE_2:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Fauchet_2024_PAGE_2:abstract'] |
| C5_dimension_Q68 | pass | 1 / [time] |  | ['Fauchet_2024_PAGE_2:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Fauchet_2024_PAGE_2:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Fauchet_2024_PAGE_2:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.011 L/h | ['Fauchet_2024_PAGE_2:abstract'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 7.67 L | ['Fauchet_2024_PAGE_2:abstract'] |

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
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnemolizumab%5D%20Nemolizumab_Fauchet2024_reference&amp;body=Drug%3A%20nemolizumab%0ARecord%3A%20Nemolizumab_Fauchet2024_reference%0APaper%3A%20Fauchet_2024_PAGE_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nemolizumab%2FNemolizumab_Fauchet2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 06:45 UTC</sub>
