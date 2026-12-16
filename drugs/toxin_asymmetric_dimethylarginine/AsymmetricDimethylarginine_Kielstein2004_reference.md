<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Asymmetric dimethylarginine&quot;,&quot;href&quot;:&quot;drugs/toxin_asymmetric_dimethylarginine/&quot;},{&quot;label&quot;:&quot;Kielstein_2004 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Asymmetric dimethylarginine — `AsymmetricDimethylarginine_Kielstein2004_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Record refused because only clearance was extracted, omitting the required volume, and the plausibility check for ADMA clearance could not compute a comparison.

<div class="pk-model-meta" hidden drug="Asymmetric dimethylarginine" model-id="AsymmetricDimethylarginine_Kielstein2004_reference" status="needs_review" stale="false" population="patients with end-stage renal disease (ESRD)" measured-compound="Asymmetric dimethylarginine" parameterization="mechanistic" topology="1C"></div>

## Citation
Kielstein JT, Böger RH, Bode-Böger SM, Martens-Lobenhoffer J, Lonnemann G, Frölich JC et al. Low dialysance of asymmetric dimethylarginine (ADMA)--in vivo and in vitro evidence of significant protein binding. Clinical nephrology 62(4):295–300 (2004).
  ·  DOI: [10.5414/cnp62295](https://doi.org/10.5414/cnp62295)

## Population and dosing

**Population:** patients with end-stage renal disease (ESRD) · condition end-stage renal disease (ESRD) · age group adult · n = 30.

**Dosed compound ≠ measured compound:** dosed Asymmetric dimethylarginine (endogenous), measured Asymmetric dimethylarginine.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_asymmetric_dimethylarginine clr_asymmetric_dimethylarginine clu_asymmetric_dimethylarginine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ADMA clearance | CL | 92 | ml/min |
| clearances of creatinine | CLR | 161 | ml/min |
| clearances of urea | CLu | 173 | ml/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_asymmetric_dimethylarginine/AsymmetricDimethylarginine_Kielstein2004_reference/AsymmetricDimethylarginine_Kielstein2004_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Record refused because only clearance was extracted, omitting the required volume, and the plausibility check for ADMA clearance could not compute a comparison.**

The model structure for asymmetric dimethylarginine includes clearance parameters (total, renal, and unbound) but lacks a volume parameter, which would otherwise be filled by a library default. The plausibility check for clearance magnitude failed to produce a ratio, meaning the 92 ml/min value remains unverified rather than proven incorrect. Additionally, the extraction process misclassified creatinine and urea clearances as ADMA parameters, and the second reader disputes these values along with the dose compound identification. Extracted — asymmetric dimethylarginine: CL 92 ml/min, CLR 161 ml/min, CLu 173 ml/min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Asymmetric dimethylarginine (endogenous), the second reading unknown; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ADMA clearance | `Q22` · CL | 92 | ml/min | 1.533e-06 | m3/s | ml/min | llm_confirmed (0.6) | Kielstein_2004:abstract |
| clearances of creatinine | `Q26` · CLR | 161 | ml/min | 2.683e-06 | m3/s | ml/min | llm (0.6) | Kielstein_2004:abstract |
| clearances of urea | `Q24` · CLu | 173 | ml/min | 2.883e-06 | m3/s | ml/min | llm (0.6) | Kielstein_2004:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'total amount removed in the spent dialysate' → Q91 (unit '[substance]' vs ontology '[mass]') — route to review
- 'total amount removed in the spent dialysate' left out of the parameters: its unit 'micromol' cannot be Q91 (Ae ) — see dimension_conflicts
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Asymmetric dimethylarginine
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- molar mass: none of 1 PubChem candidate(s) is 'Asymmetric dimethylarginine' (LLM) — left in mass units
- molar mass: none found for 'Asymmetric dimethylarginine' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kielstein_2004_metadata.yaml (4 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (4/7 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[clearances of creatinine]` | 161 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearances of urea]` | 173 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Asymmetric dimethylarginine (endogenous) | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kielstein_2004:abstract'] |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Kielstein_2004:abstract'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Kielstein_2004:abstract'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 173 | ['Kielstein_2004:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.52 L/h | ['Kielstein_2004:abstract'] |
| C9_phys_window_Q24 | pass | clearance within physiological range | 10.4 L/h | ['Kielstein_2004:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basymmetric_dimethylarginine%5D%20AsymmetricDimethylarginine_Kielstein2004_reference&amp;body=Drug%3A%20asymmetric_dimethylarginine%0ARecord%3A%20AsymmetricDimethylarginine_Kielstein2004_reference%0APaper%3A%20Kielstein_2004%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_asymmetric_dimethylarginine%2FAsymmetricDimethylarginine_Kielstein2004_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 01:55 UTC</sub>
