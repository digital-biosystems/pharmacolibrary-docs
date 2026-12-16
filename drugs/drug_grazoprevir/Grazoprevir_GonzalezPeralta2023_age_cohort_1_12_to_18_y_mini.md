<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;grazoprevir&quot;,&quot;href&quot;:&quot;drugs/drug_grazoprevir/&quot;},{&quot;label&quot;:&quot;Gonzalez-Peralta_2023 \u00b7 age_cohort_1_12_to_18_y_mini_expanded&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# grazoprevir — `Grazoprevir_GonzalezPeralta2023_age_cohort_1_12_to_18_y_mini`

> ## <span class="pk-badge pk-badge--neutral">not_reviewed</span>

<div class="pk-model-meta" hidden drug="grazoprevir" model-id="Grazoprevir_GonzalezPeralta2023_age_cohort_1_12_to_18_y_mini" status="not_reviewed" stale="false" population="children and adolescents aged 3 to &lt;18 years with chronic HCV genotype 1 or 4 infection" measured-compound="grazoprevir" parameterization="mechanistic" topology="1C"></div>

## Citation
Gonzalez-Peralta RP, Wirth S, Squires RH, Mutschler F, Lang T, Pawlowska M et al. Elbasvir/grazoprevir in children aged 3-18 years with chronic HCV genotype 1 or 4 infection: a pharmacokinetic modeling study. Hepatology communications 7(3):e0031 (2023).
  ·  DOI: [10.1097/HC9.0000000000000031](https://doi.org/10.1097/HC9.0000000000000031)

## Population and dosing

**Population:** children and adolescents aged 3 to &lt;18 years with chronic HCV genotype 1 or 4 infection · condition chronic HCV infection · age group mixed.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "not_reviewed": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">not_reviewed</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (primary re-run, agreement 0.2). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**not_reviewed: every check that could be run on this record passed.**

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has grazoprevir, the second reading unknown; it also differs on 3 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Any AE' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row0:col1'])
- dropped unlinked row (NIL): 'Treatment-related AE' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row1:col1'])
- dropped unlinked row (NIL): 'Headache' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row2:col1'])
- dropped unlinked row (NIL): 'Fatigue' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row3:col1'])
- dropped unlinked row (NIL): 'Nausea' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row4:col1'])
- dropped unlinked row (NIL): 'Serious AEa' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row5:col1'])
- dropped unlinked row (NIL): 'Death' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row6:col1'])
- dropped unlinked row (NIL): 'Treatment discontinuation due to AEs' — extend the ontology if this is a real PK parameter (source ['Gonzalez-Peralta_2023_table_2:row7:col1'])
- table mostly unlinked (8/8 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=grazoprevir
- status held at "Needs review" — not promoted
- population split: 'age cohort 1: 12 to &lt;18 y mini+expanded (n=22)' subgroup of Gonzalez-Peralta_2023 (paper reports 3 populations: age cohort 1: 12 to &lt;18 y mini+expanded (n=22), age cohort 2: 7 to &lt;12 y mini+expanded (n=17), age cohort 3: 3 to &lt;7 y mini+expanded (n=18))

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | primary re-run | 0.2 (1/5 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['elbasvir', 'grazoprevir', 'none']] | mismatch |
| `gpt-oss-120b` | `parameters[any ae]` |  | 17 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | grazoprevir | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | grazoprevir | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgrazoprevir%5D%20Grazoprevir_GonzalezPeralta2023_age_cohort_1_12_to_18_y_mini&amp;body=Drug%3A%20grazoprevir%0ARecord%3A%20Grazoprevir_GonzalezPeralta2023_age_cohort_1_12_to_18_y_mini%0APaper%3A%20Gonzalez-Peralta_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_grazoprevir%2FGrazoprevir_GonzalezPeralta2023_age_cohort_1_12_to_18_y_mini%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 13:50 UTC</sub>
