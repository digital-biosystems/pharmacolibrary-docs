<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efmoroctocog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_efmoroctocog_alfa/&quot;},{&quot;label&quot;:&quot;Allard_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Efmoroctocog alfa — `EfmoroctocogAlfa_Allard2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Efmoroctocog alfa" model-id="EfmoroctocogAlfa_Allard2020_reference" status="needs_review" stale="false" population="adults and children/adolescents with severe haemophilia A" measured-compound="FVIII:C" parameterization="mechanistic" topology="2C"></div>

## Citation
Allard Q, Djerada Z, Pouplard C, Repessé Y, Desprez D, Galinat H et al. Real Life Population Pharmacokinetics Modelling of Eight Factors VIII in Patients with Severe Haemophilia A: Is It Always Relevant to Switch to an Extended Half-Life?. Pharmaceutics 12(4) (2020).
  ·  DOI: [10.3390/pharmaceutics12040380](https://doi.org/10.3390/pharmaceutics12040380)

## Population and dosing

**Population:** adults and children/adolescents with severe haemophilia A · condition severe haemophilia A · age group mixed.

**Dosed compound ≠ measured compound:** dosed efmoroctocog alfa, measured FVIII:C.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_efmoroctocog_alfa ehl_efmoroctocog_alfa v1_efmoroctocog_alfa q_efmoroctocog_alfa v2_efmoroctocog_alfa"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| Cl (mL·h−1) | CL | 204 | mL·h−1 | 3.25 |
| ehl | ehl | -0.394 |  | 10.1 |
| V1 (mL) | V1 | 2640 | mL | 2.04 |
| Q (mL·h−1) | Q | 135 | mL·h−1 | 20.5 |
| V2 (mL) | V2 | 339 | mL | 10.7 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_efmoroctocog_alfa/EfmoroctocogAlfa_Allard2020_reference/EfmoroctocogAlfa_Allard2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.867). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has efmoroctocog alfa, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| Cl (mL·h−1) | `Q22` · CL | 204 | mL·h−1 | 5.667e-08 | m3/s | ml/h | 3.25 | exact (1) | pharmaceutics-12-00380-t002:row2:col1 |
| ehl | `Q900` · ehl | -0.394 |  |  |  |  | 10.1 |  | pharmaceutics-12-00380-t002:row3:col1 |
| V1 (mL) | `Q63` · V1 | 2640 | mL | 0.00264 | m3 | ml | 2.04 | exact (1) | pharmaceutics-12-00380-t002:row6:col1 |
| Q (mL·h−1) | `Q30` · Q | 135 | mL·h−1 | 3.75e-08 | m3/s | ml/h | 20.5 | exact (1) | pharmaceutics-12-00380-t002:row8:col1 |
| V2 (mL) | `Q64` · V2 | 339 | mL | 0.000339 | m3 | ml | 10.7 | exact (1) | pharmaceutics-12-00380-t002:row9:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ω Cl (%)' routed out of structural estimates ('Between-Subject Variability')
- table section iiv: 'ω V1 (%)' routed out of structural estimates ('Between-Subject Variability')
- table section iiv: 'ω V2 (%)' routed out of structural estimates ('Between-Subject Variability')
- table section residual_error: 'a (constant, IU·mL−1)' routed out of structural estimates ('Residual Variability')
- table section residual_error: 'b (proportional, %)' routed out of structural estimates ('Residual Variability')
- covariate level 'βEHL *' → Q900:ehl = -0.394 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'βAge **' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-00380-t002:row4:col1'])
- dropped unlinked row (NIL): 'βWeight' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-00380-t002:row5:col1'])
- dropped unlinked row (NIL): 'βWeight ***' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-12-00380-t002:row7:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=FVIII:C
- molar mass: no plausible PubChem entry for 'FVIII:C' ('factor VIII') — left in mass units
- molar mass: none found for 'efmoroctocog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'FVIII:C' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'FVIII:C', not efmoroctocog_alfa — the review values are the parent's

**Extraction notes:**
- table pharmaceutics-12-00380-t002: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.867 (13/15 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | efmoroctocog alfa | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | FVIII:C | unknown | mismatch |

</details>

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-12-00380-t002:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-12-00380-t002:row8:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pharmaceutics-12-00380-t002:row6:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-12-00380-t002:row9:col1'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 204 | ['pharmaceutics-12-00380-t002:row2:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.204 L/h | ['pharmaceutics-12-00380-t002:row2:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.64 L | ['pharmaceutics-12-00380-t002:row6:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.339 L | ['pharmaceutics-12-00380-t002:row9:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befmoroctocog_alfa%5D%20EfmoroctocogAlfa_Allard2020_reference&amp;body=Drug%3A%20efmoroctocog_alfa%0ARecord%3A%20EfmoroctocogAlfa_Allard2020_reference%0APaper%3A%20Allard_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efmoroctocog_alfa%2FEfmoroctocogAlfa_Allard2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 06:17 UTC</sub>
