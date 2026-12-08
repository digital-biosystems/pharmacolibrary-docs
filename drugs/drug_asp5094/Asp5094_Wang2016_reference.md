<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;asp5094&quot;,&quot;href&quot;:&quot;drugs/drug_asp5094/&quot;},{&quot;label&quot;:&quot;Wang_2016_ACoP_6 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# asp5094 — `Asp5094_Wang2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Vmax has no unit.

<div class="pk-model-meta" hidden drug="asp5094" model-id="Asp5094_Wang2016_reference" status="needs_review" stale="false" population="healthy subjects" measured-compound="ASP5094" parameterization="mechanistic" topology="2C"></div>

## Citation
Tianli Wang, Robert Townsend. Population Pharmacokinetic (PK)/Pharmacodynamic (PD) Modeling and Simulation for ASP5094, an Anti-alpha-9-integrin Monoclonal Antibody in a First-in-Human Trial (2016).

## Population and dosing

**Population:** healthy subjects · condition healthy · age group adult.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_asp5094 v1_asp5094 v2_asp5094 q_asp5094 vmax_asp5094 km_asp5094"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (linear) (L/h/kg) | CL | 0.000121 | L/h/kg |
| Vc (L/kg) | V1 | 0.0451 | L/kg |
| Vp (L/kg) | V2 | 0.0313 | L/kg |
| Q (L/h/kg) | Q | 0.000249 | L/h/kg |
| Vmax (lg/h/kg) | Vmax | 1.99 | lg/h/kg |
| Km (ng/mL) | Km | 252 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_asp5094/Asp5094_Wang2016_reference/Asp5094_Wang2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.818). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Vmax has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — asp5094: CL 0.000121 L/h/kg, V1 0.0451 L/kg, V2 0.0313 L/kg, Q 0.000249 L/h/kg, Vmax 1.99 lg/h/kg, Km 252 ng/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of cl (linear): this record has 0.000121, the second reading none; it also differs on 1 more field. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (linear) (L/h/kg) | `Q22` · CL | 0.000121 | L/h/kg | 2.353e-09 | m3/s | l/(h·kg) | space_fold (0.95) | Wang_2016_ACoP_6:abstract, Wang_2016_ACoP_6:abstract |
| Vc (L/kg) | `Q63` · V1 | 0.0451 | L/kg | 0.003157 | m3 | l/kg | exact (1) | Wang_2016_ACoP_6:abstract, Wang_2016_ACoP_6:abstract |
| Vp (L/kg) | `Q64` · V2 | 0.0313 | L/kg | 0.002191 | m3 | l/kg | exact (1) | Wang_2016_ACoP_6:abstract, Wang_2016_ACoP_6:abstract |
| Q (L/h/kg) | `Q30` · Q | 0.000249 | L/h/kg | 4.842e-09 | m3/s | l/(h·kg) | exact (1) | Wang_2016_ACoP_6:abstract, Wang_2016_ACoP_6:abstract |
| Vmax (lg/h/kg) | `Q66` · Vmax | 1.99 | lg/h/kg |  |  | (g·l)/(h·kg) | special_case (0.95) | Wang_2016_ACoP_6:abstract, Wang_2016_ACoP_6:abstract |
| Km (ng/mL) | `Q1` · Km | 252 | ng/mL | 0.000252 | kg/m3 | ng/ml | exact (1) | Wang_2016_ACoP_6:abstract, Wang_2016_ACoP_6:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'lg/h/kg' (Vmax)
- dropped PD-category row 'Baseline (%)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'])
- dropped PD-category row 'EC50 (ng/mL)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'])
- dropped PD-category row 'Emax (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'])
- 'Hill coefﬁcient': unit 'Hill coefﬁcient' is a parameter symbol — dropped
- dropped PD-category row 'Hill coefﬁcient' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'])
- implicit units: 'Vmax (lg/h/kg)' — the LLM proposed 'lg/h/kg', whose dimension does not fit Q66; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=ASP5094
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'asp5094' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Wang_2016_ACoP_6_metadata.yaml (20 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.818 (9/11 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl (linear)]` | 0.000121 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` |  | 0.000121 | only_one_extracted |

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
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | lg/h/kg | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.000121 | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00847 L/h | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.16 L | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.19 L | ['Wang_2016_ACoP_6:abstract', 'Wang_2016_ACoP_6:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basp5094%5D%20Asp5094_Wang2016_reference&amp;body=Drug%3A%20asp5094%0ARecord%3A%20Asp5094_Wang2016_reference%0APaper%3A%20Wang_2016_ACoP_6%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_asp5094%2FAsp5094_Wang2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 00:15 UTC</sub>
