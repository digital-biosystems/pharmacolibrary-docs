<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;cannabidiol&quot;,&quot;href&quot;:&quot;drugs/drug_cannabidiol/&quot;},{&quot;label&quot;:&quot;Hamacher_2019_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cannabidiol_Snchez2023_reference&quot;,&quot;label&quot;:&quot;S\u00e1nchez_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cannabidiol/Cannabidiol_Snchez2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cannabidiol_Eichler2023_population_value&quot;,&quot;label&quot;:&quot;Eichler_2023_population_value&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cannabidiol/Cannabidiol_Eichler2023_population_value.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cannabidiol_McGilveray2005_reference&quot;,&quot;label&quot;:&quot;McGilveray_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cannabidiol/Cannabidiol_McGilveray2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cannabidiol — `Cannabidiol_Hamacher2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract.

<div class="pk-model-meta" hidden drug="cannabidiol" model-id="Cannabidiol_Hamacher2019_reference" status="needs_review" stale="false" population="healthy adults" measured-compound="cannabidiol" parameterization="apparent" topology="2C"></div>

## Citation
Stefanie Hamacher, F. Markus Leweke, Martin Hellmich, Christian Queckenberg, Uwe Fuhr, Max Taubert. Population pharmacokinetics of cannabidiol in healthy subjects. PAGE 28 (2019) (2019).

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_cannabidiol cl_f_cannabidiol v1_f_cannabidiol v2_cannabidiol q_f_cannabidiol tlag_cannabidiol d1_cannabidiol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| F | Fab | 1 | fixed |
| CL/F | CL/F | 4125 | l/h |
| Vc/F | V1/F | 60007 | l |
| peripheral volume of distribution (Vp)/F | V2 | 142178 | l |
| inter-compartmental clearance (Q)/F | Q/F | 8530 | l/h |
| 1st absorption lag time (ALAG1) | tlag | 0.48 | h |
| duration of 1st zero-order absorption (D1) | D1 | 1.2 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cannabidiol/Cannabidiol_Hamacher2019_reference/Cannabidiol_Hamacher2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.421). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — cannabidiol: Fab 1 fixed, CL/F 4.12e+03 l/h, V1/F 6e+04 l, V2 1.42e+05 l, Q/F 8.53e+03 l/h, tlag 0.48 h, D1 1.2 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of % dose splitting ratio (1st fraction : 2nd fraction) - 1st fraction: this record has none, the second reading 81.7; it also differs on 10 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| F | `Q40` · Fab | 1 | fixed |  |  |  | exact (1) | Hamacher_2019_PAGE:abstract, Hamacher_2019_PAGE:abstract |
| CL/F | `Q27` · CL/F | 4125 | l/h | 0.001146 | m3/s | l/h | exact (1) | Hamacher_2019_PAGE:abstract |
| Vc/F | `Q290` · V1/F | 60007 | l | 60.01 | m3 | l | exact (1) | Hamacher_2019_PAGE:abstract |
| peripheral volume of distribution (Vp)/F | `Q64` · V2 | 142178 | l | 142.2 | m3 | l | boundary_compartment (0.9) | Hamacher_2019_PAGE:abstract |
| inter-compartmental clearance (Q)/F | `Q69` · Q/F | 8530 | l/h | 0.002369 | m3/s | l/h | llm_corrected (0.6) | Hamacher_2019_PAGE:abstract |
| 1st absorption lag time (ALAG1) | `Q83` · tlag | 0.48 | h | 1728 | s | h | llm_confirmed (0.6) | Hamacher_2019_PAGE:abstract |
| duration of 1st zero-order absorption (D1) | `Q310` · D1 | 1.2 | h | 4320 | s | h | llm_corrected (0.6) | Hamacher_2019_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): '% dose splitting ratio (1st fraction : 2nd fraction)' — extend the ontology if this is a real PK parameter (source ['Hamacher_2019_PAGE:abstract'])
- dropped duplicate Q83 ('2nd absorption lag time (ALAG2)', value 4.333) — already have one for this compound
- dropped unlinked row (NIL): 'duration of 2nd zero-order absorption (D2)' — extend the ontology if this is a real PK parameter (source ['Hamacher_2019_PAGE:abstract'])
- dropped value-less row: 'dose splitting ratio'
- dropped value-less row: 'CL'
- dropped value-less row: 'Vc'
- dropped value-less row: 'ALAG1'
- dropped value-less row: 'D1'
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=cannabidiol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Hamacher_2019_PAGE_metadata.yaml (16 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.421 (8/19 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[% dose splitting ratio (1st fraction : 2nd fraction) - 1st fraction]` |  | 81.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[% dose splitting ratio (1st fraction : 2nd fraction) - 2nd fraction]` |  | 18.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[1st absorption lag time]` | 0.48 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[alag1]` |  | 0.48 | only_one_extracted |
| `gpt-oss-120b` | `parameters[d1]` |  | 1.20 | only_one_extracted |
| `gpt-oss-120b` | `parameters[d2]` |  | 0.112 | only_one_extracted |
| `gpt-oss-120b` | `parameters[duration of 1st zero-order absorption]` | 1.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[inter-compartmental clearance (q)/f]` | 8530 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution (vp)/f]` | 142178 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` |  | 8530 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/f]` |  | 142178 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Hamacher_2019_PAGE:abstract'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Hamacher_2019_PAGE:abstract'] |
| C5_dimension_Q310 | pass | [time] |  | ['Hamacher_2019_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Hamacher_2019_PAGE:abstract'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Hamacher_2019_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Hamacher_2019_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 4.12e+03 L/h | ['Hamacher_2019_PAGE:abstract'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 6e+04 L | ['Hamacher_2019_PAGE:abstract'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 1.42e+05 L | ['Hamacher_2019_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcannabidiol%5D%20Cannabidiol_Hamacher2019_reference&amp;body=Drug%3A%20cannabidiol%0ARecord%3A%20Cannabidiol_Hamacher2019_reference%0APaper%3A%20Hamacher_2019_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cannabidiol%2FCannabidiol_Hamacher2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 13:43 UTC</sub>
