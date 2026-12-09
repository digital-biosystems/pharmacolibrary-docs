<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;tribendimidine&quot;,&quot;href&quot;:&quot;drugs/drug_tribendimidine/&quot;},{&quot;label&quot;:&quot;Vanobberghen_2015_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tribendimidine — `Tribendimidine_Vanobberghen2015_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> MTT, V/F and V1/F have no unit.

<div class="pk-model-meta" hidden drug="tribendimidine" model-id="Tribendimidine_Vanobberghen2015_reference" status="needs_review" stale="false" population="adults with Opisthorchis viverrini" measured-compound="p-(1-dimethylamino ethylimino)aniline" parameterization="apparent" topology="2C"></div>

## Citation
Fiona Vanobberghen, Melissa Penny, Urs Duthaler, Peter Odermatt, Somphou Sayasone, Jennifer Keiser et al. Population pharmacokinetics of tribendimidine metabolites in adults with Opisthorchis viverrini in Laos. PAGE 24 (2015) (2015).

## Population and dosing

**Population:** adults with Opisthorchis viverrini · age group adult.

**Dosed compound ≠ measured compound:** dosed tribendimidine, measured p-(1-dimethylamino ethylimino)aniline.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** V/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mtt_p_1_dimethylamino_ethylimino_aniline v_f_p_1_dimethylamino_ethylimino_aniline v1_f_p_1_dimethylamino_ethylimino_aniline tmax_p_1_dimethylamino_ethylimino_aniline t1_2z_p_1_dimethylamino_ethylimino_aniline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Study 1 mean transit time | MTT | 84 | % higher |
| Study 1 dADT volume of distribution (VC/F) | V/F | 66 | % higher |
| Study 1 adADT VC/F | V1/F | 583 | % higher |
| 200 mg dose, median dADT maximum concentration (Cmax) time | tmax | 6.83 | hours |
| 200 mg dose, median half-life | t1/2z | 4.45 | hours |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tribendimidine/Tribendimidine_Vanobberghen2015_reference/Tribendimidine_Vanobberghen2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.214). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**MTT, V/F and V1/F have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is tribendimidine's own; they describe p-(1-dimethylamino ethylimino)aniline. Extracted — p-(1-dimethylamino ethylimino)aniline: MTT 84 % higher, V/F 66 % higher, V1/F 583 % higher, tmax 6.83 hours, t1/2z 4.45 hours.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has p-(1-dimethylamino ethylimino)aniline, the second reading dADT; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Study 1 mean transit time | `Q81` · MTT | 84 | % higher |  |  | h·%·igher | llm_confirmed (0.6) | Vanobberghen_2015_PAGE:abstract |
| Study 1 dADT volume of distribution (VC/F) | `Q76` · V/F | 66 | % higher |  |  | h·%·igher | llm_corrected (0.6) | Vanobberghen_2015_PAGE:abstract |
| Study 1 adADT VC/F | `Q290` · V1/F | 583 | % higher |  |  | h·%·igher | llm_confirmed (0.6) | Vanobberghen_2015_PAGE:abstract |
| 200 mg dose, median dADT maximum concentration (Cmax) time | `Q56` · tmax | 6.83 | hours | 2.459e+04 | s | h | llm_corrected (0.6) | Vanobberghen_2015_PAGE:abstract |
| 200 mg dose, median half-life | `Q57` · t1/2z | 4.45 | hours | 1.602e+04 | s | h | llm (0.6) | Vanobberghen_2015_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'fixed renal dADT clearance' — extend the ontology if this is a real PK parameter (source ['Vanobberghen_2015_PAGE:abstract'])
- dropped unlinked row (NIL): '10 year older age' — extend the ontology if this is a real PK parameter (source ['Vanobberghen_2015_PAGE:abstract'])
- unit_dimension_unknown: '% higher' (MTT)
- unit_dimension_unknown: '% higher' (V/F)
- unit_dimension_unknown: '% higher' (V1/F)
- dropped value-less row: '200 mg dose, median dADT maximum concentration (Cmax)' (captured trailing unit 'Cmax' for child rows)
- dropped value-less row: '200 mg dose, median AUC'
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=p-(1-dimethylamino ethylimino)aniline
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 2C vs LLM 1C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'p-(1-dimethylamino ethylimino)aniline' ('p-(1-dimethylamino ethylimino)aniline') — left in mass units
- molar mass: none found for 'tribendimidine' — its concentrations stay mass-only
- molar mass: none found for 'p-(1-dimethylamino ethylimino)aniline' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Vanobberghen_2015_PAGE_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.214 (3/14 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[200 mg dose, median dadt maximum concentration (cmax) time]` | 6.83 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[200 mg dose, median half-life]` | 4.45 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[dadt volume of distribution]` |  | 66 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life]` |  | 4.45 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean transit time]` |  | 84 | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal dadt clearance]` |  | 35 | only_one_extracted |
| `gpt-oss-120b` | `parameters[study 1 adadt vc/f]` | 583 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[study 1 dadt volume of distribution]` | 66 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[study 1 mean transit time]` | 84 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[time to cmax]` |  | 6.83 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | p-(1-dimethylamino ethylimino)aniline | dADT | mismatch |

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
| C5_dimension_Q56 | pass | [time] |  | ['Vanobberghen_2015_PAGE:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Vanobberghen_2015_PAGE:abstract'] |
| C5_unit_missing_Q290 | fail | [length] ** 3 | % higher | ['Vanobberghen_2015_PAGE:abstract'] |
| C5_unit_missing_Q76 | fail | [length] ** 3 | % higher | ['Vanobberghen_2015_PAGE:abstract'] |
| C5_unit_missing_Q81 | fail | [time] | % higher | ['Vanobberghen_2015_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btribendimidine%5D%20Tribendimidine_Vanobberghen2015_reference&amp;body=Drug%3A%20tribendimidine%0ARecord%3A%20Tribendimidine_Vanobberghen2015_reference%0APaper%3A%20Vanobberghen_2015_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tribendimidine%2FTribendimidine_Vanobberghen2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 21:47 UTC</sub>
