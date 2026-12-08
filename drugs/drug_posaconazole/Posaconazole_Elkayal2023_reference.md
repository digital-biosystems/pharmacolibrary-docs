<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J02A&quot;,&quot;href&quot;:&quot;atc/J02A.md&quot;},{&quot;label&quot;:&quot;posaconazole&quot;,&quot;href&quot;:&quot;drugs/drug_posaconazole/&quot;},{&quot;label&quot;:&quot;Elkayal_2023_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# posaconazole — `Posaconazole_Elkayal2023_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="posaconazole" model-id="Posaconazole_Elkayal2023_reference" status="extracted" stale="false" population="critically ill patients admitted to the ICU" measured-compound="posaconazole" parameterization="mechanistic" topology="2C"></div>

## Citation
Omar Elkayal, Beatrijs Mertens, Joost Wauters, Bart Rijnders, Paul E. Verweij, Roger J. Brüggemann et al. Model-based dose optimisation of intravenous posaconazole for treatment of patients with invasive aspergillosis in the intensive care unit. PAGE 31 (2023) (2023).

## Population and dosing

**Population:** critically ill patients admitted to the ICU · condition invasive aspergillosis · age group adult.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
<div class="pk-prov-rows" hidden data-keys="cmin_posaconazole cl_posaconazole q_posaconazole v1_posaconazole v2_posaconazole t1_2z_posaconazole"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| prophylaxis trough concentration (Cmin) target | Cmin | 0.7 | mg/L |  |
| clearance (CL) | CL | 4.7 | L/h | 50.4 (None% RSE) |
| intercompartmental clearance (Q) | Q | 41.4 | L/h |  |
| volume of distribution in the central compartment (Vc) | V1 | 130.0 | L | 62.3 (None% RSE) |
| volume of distribution in the peripheral compartment (Vp) | V2 | 230.0 | L | 23.2 (None% RSE) |
| elimination half-life | t1/2z | 41.7 | h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_posaconazole/Posaconazole_Elkayal2023_reference/Posaconazole_Elkayal2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.818). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of elimination half-life: this record has 41.7, the second reading none; it also differs on 1 more field. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| prophylaxis trough concentration (Cmin) target | `Q36` · Cmin | 0.7 | mg/L | 0.0007 | kg/m3 | mg/l | llm_corrected (0.6) | Elkayal_2023_PAGE:abstract |  |
| clearance (CL) | `Q22` · CL | 4.7 | L/h | 1.306e-06 | m3/s | l/h | exact (1) | Elkayal_2023_PAGE:abstract | 50.4 (None% RSE) |
| intercompartmental clearance (Q) | `Q30` · Q | 41.4 | L/h | 1.15e-05 | m3/s | l/h | exact (1) | Elkayal_2023_PAGE:abstract |  |
| volume of distribution in the central compartment (Vc) | `Q63` · V1 | 130.0 | L | 0.13 | m3 | l | boundary_compartment (0.9) | Elkayal_2023_PAGE:abstract | 62.3 (None% RSE) |
| volume of distribution in the peripheral compartment (Vp) | `Q64` · V2 | 230.0 | L | 0.23 | m3 | l | boundary_compartment (0.9) | Elkayal_2023_PAGE:abstract | 23.2 (None% RSE) |
| elimination half-life | `Q57` · t1/2z | 41.7 | h | 1.501e+05 | s | h | half_life_rule (0.95) | Elkayal_2023_PAGE:abstract, Elkayal_2023_PAGE:abstract |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q36 ('treatment Cmin target', value 1.0) — already have one for this compound
- dropped unlinked row (NIL): 'typical patient' — extend the ontology if this is a real PK parameter (source ['Elkayal_2023_PAGE:abstract'])
- dropped duplicate Q64 ('Posaconazole Vp', value 144.1) — already have one for this compound
- dropped unlinked row (NIL): 'bodyweight' — extend the ontology if this is a real PK parameter (source ['Elkayal_2023_PAGE:abstract', 'Elkayal_2023_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=posaconazole
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Elkayal_2023_PAGE_metadata.yaml (18 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.818 (9/11 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[elimination half-life]` | 41.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination half‐life at 56 kg]` |  | 41.7 | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Elkayal_2023_PAGE:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Elkayal_2023_PAGE:abstract'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  | ['Elkayal_2023_PAGE:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Elkayal_2023_PAGE:abstract', 'Elkayal_2023_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Elkayal_2023_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Elkayal_2023_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.7 | ['Elkayal_2023_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.7 L/h | ['Elkayal_2023_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 130 L | ['Elkayal_2023_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 230 L | ['Elkayal_2023_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bposaconazole%5D%20Posaconazole_Elkayal2023_reference&amp;body=Drug%3A%20posaconazole%0ARecord%3A%20Posaconazole_Elkayal2023_reference%0APaper%3A%20Elkayal_2023_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_posaconazole%2FPosaconazole_Elkayal2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 09:20 UTC</sub>
