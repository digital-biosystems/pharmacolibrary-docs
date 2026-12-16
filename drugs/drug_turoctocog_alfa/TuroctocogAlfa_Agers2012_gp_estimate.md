<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turoctocog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa/&quot;},{&quot;label&quot;:&quot;Agers\u00f8_2012 \u00b7 gp_estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TuroctocogAlfa_Benson2021_reference&quot;,&quot;label&quot;:&quot;Benson_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa/TuroctocogAlfa_Benson2021_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TuroctocogAlfa_Tiede2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Tiede_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa/TuroctocogAlfa_Tiede2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Turoctocog alfa — `TuroctocogAlfa_Agers2012_gp_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM popPK screen).">dog</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Turoctocog alfa" model-id="TuroctocogAlfa_Agers2012_gp_estimate" status="needs_review" stale="false" population="haemophilia A dogs" measured-compound="turoctocog alfa" parameterization="mechanistic" topology="2C"></div>

## Citation
Agersø H, Stennicke HR, Pelzer H, Olsen EN, Merricks EP, Defriess NA et al. Pharmacokinetics and pharmacodynamics of turoctocog alfa and N8-GP in haemophilia A dogs. Haemophilia : the official journal of the World Federation of Hemophilia 18(6):941–947 (2012).
  ·  DOI: [10.1111/j.1365-2516.2012.02896.x](https://doi.org/10.1111/j.1365-2516.2012.02896.x)

## Population and dosing

**Population:** haemophilia A dogs · condition haemophilia A · age group adult · n = 6.

**Dosing:** 125 U kg-1, iv, single.

**Dosed compound ≠ measured compound:** dosed turoctocog alfa, N8-GP, measured turoctocog alfa.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM popPK screen).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_n8_gp cl_n8_gp v2_n8_gp q_n8_gp t1_2_n8_gp t1_2_n8_gp_2"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| V1 (mL kg−1) | V1 | 63 | mL kg−1 | 7 |
| CL (mL h−1 kg−1) | CL | 3.9 | mL h−1 kg−1 | 4 |
| V2 (mL kg−1) | V2 | 11 | mL kg−1 | 6 |
| Q (mL h−1 kg−1) | Q | 0.43 | mL h−1 kg−1 | 29 |
| t½α (h) | t1/2α | 9.1 | h |  |
| t½β (h) | t1/2β | 22 | h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_turoctocog_alfa/TuroctocogAlfa_Agers2012_gp_estimate/TuroctocogAlfa_Agers2012_gp_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.75). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM popPK screen).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has turoctocog alfa, N8-GP, the second reading turoctocog alfa; N8‑GP; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| V1 (mL kg−1) | `Q63` · V1 | 63 | mL kg−1 | 0.00441 | m3 | ml/kg | 7 | exact (1) | T2:row3:col3 |
| CL (mL h−1 kg−1) | `Q22` · CL | 3.9 | mL h−1 kg−1 | 7.583e-08 | m3/s | ml/(h·kg) | 4 | exact (1) | T2:row4:col3 |
| V2 (mL kg−1) | `Q64` · V2 | 11 | mL kg−1 | 0.00077 | m3 | ml/kg | 6 | exact (1) | T2:row5:col3 |
| Q (mL h−1 kg−1) | `Q30` · Q | 0.43 | mL h−1 kg−1 | 8.361e-09 | m3/s | ml/(h·kg) | 29 | exact (1) | T2:row6:col3 |
| t½α (h) | `Q59` · t1/2α | 9.1 | h | 3.276e+04 | s | h |  | half_life_rule (0.95) | T2:row7:col3 |
| t½β (h) | `Q60` · t1/2β | 22 | h | 7.92e+04 | s | h |  | half_life_rule (0.95) | T2:row8:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'BASE (min)' — extend the ontology if this is a real PK parameter (source ['T2:row10:col3'])
- dropped PD-category row 'EMAX (na)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['T2:row11:col3'])
- dropped PD-category row 'EC50 (U mL−1)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['T2:row12:col3'])
- unit_dimension_mismatch: 'PK (%)' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'PK (%)' left out of the parameters: its unit '%' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped 'PD (%)' → Q358: unit '%' is a statistic (%, CV, RSE, shrinkage or fold), not a clearance — the row is a variability or a ratio, not the estimate
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=turoctocog alfa
- population split: 'n8-gp / estimate' subgroup of Agersø_2012 (paper reports 2 populations: n8-gp / estimate, turoctocog alfa / estimate)
- molar mass: none found for 'turoctocog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'turoctocog alfa' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.75 (12/16 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[base]` |  | 39 | only_one_extracted |
| `gpt-oss-120b` | `parameters[pk]` |  | 43 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | turoctocog alfa, N8-GP | turoctocog alfa; N8‑GP | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | turoctocog alfa | FVIII:C | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 22 | 21.76 | 0.989 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['T2:row4:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['T2:row6:col3'] |
| C5_dimension_Q59 | pass | [time] |  |  |  | ['T2:row7:col3'] |
| C5_dimension_Q60 | pass | [time] |  |  |  | ['T2:row8:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['T2:row3:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['T2:row5:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 3.9 |  |  | ['T2:row4:col3'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.273 L/h |  |  | ['T2:row4:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.41 L |  |  | ['T2:row3:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.77 L |  |  | ['T2:row5:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturoctocog_alfa%5D%20TuroctocogAlfa_Agers2012_gp_estimate&amp;body=Drug%3A%20turoctocog_alfa%0ARecord%3A%20TuroctocogAlfa_Agers2012_gp_estimate%0APaper%3A%20Agers%C3%B8_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turoctocog_alfa%2FTuroctocogAlfa_Agers2012_gp_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 18:02 UTC</sub>
