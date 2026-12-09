<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01M&quot;,&quot;href&quot;:&quot;atc/J01M.md&quot;},{&quot;label&quot;:&quot;pefloxacin&quot;,&quot;href&quot;:&quot;drugs/drug_pefloxacin/&quot;},{&quot;label&quot;:&quot;Malik_2002 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# pefloxacin — `Pefloxacin_Malik2002_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="pefloxacin" model-id="Pefloxacin_Malik2002_reference" status="needs_review" stale="false" population="healthy female goats" measured-compound="pefloxacin" parameterization="mechanistic" topology="1C"></div>

## Citation
Malik JK, Rao GS, Ramesh S, Muruganandan S, Tripathi HC, Shukla DC. Pharmacokinetics of pefloxacin in goats after intravenous or oral administration. Veterinary research communications 26(2):141–149 (2002).
  ·  DOI: [10.1023/a:1014047702196](https://doi.org/10.1023/a:1014047702196)

## Population and dosing

**Population:** healthy female goats · condition healthy · age group adult.

> **Species: goat.** This record comes from an animal study (goat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 11 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_pefloxacin t1_2_pefloxacin_2 vss_pefloxacin mrt_pefloxacin clb_pefloxacin cmax_pefloxacin tmax_pefloxacin t1_2ka_pefloxacin mat_pefloxacin t1_2z_pefloxacin fab_pefloxacin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| distribution half-life (t(1/2alpha)) | t1/2α | 0.1 | h |
| half-life (t(1/2beta)) | t1/2β | 1.12 | h |
| Vdss | Vss | 1.08 | L/kg |
| MRT | MRT | 1.39 | h |
| ClB | CLb | 821 | (ml/h)/kg |
| Cmax | Cmax | 2.22 | microg/ml |
| tmax | tmax | 2.3 | h |
| absorption half-life (t(1/2ka)) | t1/2ka | 0.82 | h |
| mean absorption time (MAT) | MAT | 4.2 | h |
| elimination half-life | t1/2z | 2.91 | h |
| oral bioavailability | Fab | 42 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_pefloxacin/Pefloxacin_Malik2002_reference/Pefloxacin_Malik2002_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.115). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — pefloxacin: t1/2α 0.1 h, t1/2β 1.12 h, Vss 1.08 L/kg, MRT 1.39 h, CLb 821 (ml/h)/kg, Cmax 2.22 microg/ml, tmax 2.3 h, t1/2ka 0.82 h, … (+3).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has pefloxacin, the second reading unknown; it also differs on 22 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| distribution half-life (t(1/2alpha)) | `Q59` · t1/2α | 0.1 | h | 360 | s | h | llm (0.6) | Malik_2002:abstract |
| half-life (t(1/2beta)) | `Q60` · t1/2β | 1.12 | h | 4032 | s | h | llm (0.6) | Malik_2002:abstract |
| Vdss | `Q65` · Vss | 1.08 | L/kg | 0.0756 | m3 | l/kg | llm (0.6) | Malik_2002:abstract |
| MRT | `Q53` · MRT | 1.39 | h | 5004 | s | h | exact (1) | Malik_2002:abstract |
| ClB | `Q23` · CLb | 821 | (ml/h)/kg |  |  | ml/(h·kg) | exact (1) | Malik_2002:abstract |
| Cmax | `Q32` · Cmax | 2.22 | microg/ml |  |  | µg/ml | exact (1) | Malik_2002:abstract |
| tmax | `Q56` · tmax | 2.3 | h | 8280 | s | h | exact (1) | Malik_2002:abstract |
| absorption half-life (t(1/2ka)) | `Q95` · t1/2ka | 0.82 | h | 2952 | s | h | llm_corrected (0.6) | Malik_2002:abstract |
| mean absorption time (MAT) | `Q73` · MAT | 4.2 | h | 1.512e+04 | s | h | exact (1) | Malik_2002:abstract |
| elimination half-life | `Q57` · t1/2z | 2.91 | h | 1.048e+04 | s | h | llm (0.6) | Malik_2002:abstract |
| oral bioavailability | `Q40` · Fab | 42 | % |  |  |  | exact (1) | Malik_2002:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=pefloxacin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Malik_2002_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.115 (3/26 fields) | 23 |

<details><summary>23 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption half-life (t(1/2ka))]` | 0.82 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption half-life (t(1/2ka))]` |  | 0.82 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clb]` | 821 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 2.22 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[distribution half-life (t(1/2alpha))]` | 0.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[distribution half-life (t(1/2alpha))]` |  | 0.10 | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination half-life]` | 2.91 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life (t(1/2beta))]` | 1.12 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[interval from administration until maximum concentration]` |  | 2.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[maximum concentration in the plasma]` |  | 2.22 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean absorption time]` | 4.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean absorption time]` |  | 4.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean residence time]` |  | 1.39 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt]` | 1.39 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[oral bioavailability of pefloxacin]` |  | 42 | only_one_extracted |
| `gpt-oss-120b` | `parameters[oral bioavailability]` | 42 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[terminal phase half-life (t(1/2beta))]` |  | 1.12 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax]` | 2.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[total systemic clearance]` |  | 821 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vdss]` | 1.08 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution at steady state]` |  | 1.08 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | pefloxacin | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | pefloxacin | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 11 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q23 | pass | [length] ** 3 / [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Malik_2002:abstract'] |
| C5_dimension_Q53 | pass | [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Malik_2002:abstract'] |
| C5_dimension_Q73 | pass | [time] |  | ['Malik_2002:abstract'] |
| C5_dimension_Q95 | pass | [time] |  | ['Malik_2002:abstract'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 821 | ['Malik_2002:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q65 | pass | volume within physiological range | 75.6 L | ['Malik_2002:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpefloxacin%5D%20Pefloxacin_Malik2002_reference&amp;body=Drug%3A%20pefloxacin%0ARecord%3A%20Pefloxacin_Malik2002_reference%0APaper%3A%20Malik_2002%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pefloxacin%2FPefloxacin_Malik2002_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 11:50 UTC</sub>
