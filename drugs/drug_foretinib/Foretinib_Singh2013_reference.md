<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Foretinib&quot;,&quot;href&quot;:&quot;drugs/drug_foretinib/&quot;},{&quot;label&quot;:&quot;Singh_2013_ACoP_2 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Foretinib — `Foretinib_Singh2013_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> parameter(s) whose unit cannot belong to their code left out: 'absorption rate' 0.56 h ≠ Q49.

<div class="pk-model-meta" hidden drug="Foretinib" model-id="Foretinib_Singh2013_reference" status="needs_review" stale="false" population="adult Asian and US subjects with advanced cancer" measured-compound="foretinib" parameterization="apparent" topology="3C"></div>

## Citation
Rajendra P. Singh, Bela Patel, Howard Kallender, Lone Ottesen, Donna Cox. Population Pharmacokinetics of Foretinib in Adult Asian Subjects with Hepatocellular Carcinoma (2013).

## Population and dosing

**Population:** adult Asian and US subjects with advanced cancer · condition hepatocellular carcinoma and advanced cancer · age group adult · n = 89.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_foretinib v1_f_foretinib q_f_foretinib v2_f_foretinib tlag_foretinib cl_foretinib v1_foretinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| apparent clearance (CL/F) | CL/F | 79.3 | L/h |
| apparent central volume (Vc/F) | V1/F | 2150 | L |
| inter-compartmental clearance (Q/F) | Q/F | 238 | L/h |
| apparent peripheral volume (Vp/F) | V2/F | 2 | L |
| lag time | tlag | 0.36 | h |
| clearance | CL | 13.6 | L/h |
| volume of the central compartment (Vc) | V1 | 21 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_foretinib/Foretinib_Singh2013_reference/Foretinib_Singh2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.538). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**parameter(s) whose unit cannot belong to their code left out: 'absorption rate' 0.56 h ≠ Q49.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — foretinib: CL/F 79.3 L/h, V1/F 2.15e+03 L, Q/F 238 L/h, V2/F 2 L, tlag 0.36 h, CL 13.6 L/h, V1 21 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[apparent central volume].parameter_id`: this record has Q290, the second reading Q76; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| apparent clearance (CL/F) | `Q27` · CL/F | 79.3 | L/h | 2.203e-05 | m3/s | l/h | exact (1) | Singh_2013_ACoP_2:abstract |
| apparent central volume (Vc/F) | `Q290` · V1/F | 2150 | L | 2.15 | m3 | l | exact (1) | Singh_2013_ACoP_2:abstract |
| inter-compartmental clearance (Q/F) | `Q69` · Q/F | 238 | L/h | 6.611e-05 | m3/s | l/h | llm_corrected (0.6) | Singh_2013_ACoP_2:abstract |
| apparent peripheral volume (Vp/F) | `Q82` · V2/F | 2 | L | 0.002 | m3 | l | exact (1) | Singh_2013_ACoP_2:abstract |
| lag time | `Q83` · tlag | 0.36 | h | 1296 | s | h | exact (1) | Singh_2013_ACoP_2:abstract |
| clearance | `Q22` · CL | 13.6 | L/h | 3.778e-06 | m3/s | L/h | exact (1) | Singh_2013_ACoP_2:abstract |
| volume of the central compartment (Vc) | `Q63` · V1 | 21 | L | 0.021 | m3 | L | exact (1) | Singh_2013_ACoP_2:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'absorption rate' → Q49 (unit '[time]' vs ontology '1 / [time]') — route to review
- 'absorption rate' left out of the parameters: its unit 'h' cannot be Q49 (kabs) — see dimension_conflicts
- unit_dimension_unknown: '% lower' (CL)
- unit_dimension_unknown: '% lower' (V1)
- implicit units: 'clearance' → L/h (from the popPK convention: 'No unit provided in text or table. Clearance is conventionally expressed in volume per time (L/h) in population PK.')
- implicit units: 'volume of the central compartment (Vc)' → L (from the popPK convention: 'No unit provided in text or table. Volume of distribution is conventionally expressed in liters (L) in population PK.')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=foretinib
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Singh_2013_ACoP_2_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.538 (7/13 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[apparent central volume].parameter_id` | Q290 | Q76 | mismatch |
| `gpt-oss-120b` | `parameters[apparent clearance]` | 79.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent peripheral volume]` | 2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` | 13.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[population estimate of apparent clearance]` |  | 79.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of the central compartment]` | 21 |  | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Singh_2013_ACoP_2:abstract'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Singh_2013_ACoP_2:abstract'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Singh_2013_ACoP_2:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Singh_2013_ACoP_2:abstract'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Singh_2013_ACoP_2:abstract'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Singh_2013_ACoP_2:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Singh_2013_ACoP_2:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 13.6 L/h | ['Singh_2013_ACoP_2:abstract'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 79.3 L/h | ['Singh_2013_ACoP_2:abstract'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 2.15e+03 L | ['Singh_2013_ACoP_2:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 21 L | ['Singh_2013_ACoP_2:abstract'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 2 L | ['Singh_2013_ACoP_2:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bforetinib%5D%20Foretinib_Singh2013_reference&amp;body=Drug%3A%20foretinib%0ARecord%3A%20Foretinib_Singh2013_reference%0APaper%3A%20Singh_2013_ACoP_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_foretinib%2FForetinib_Singh2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 16:41 UTC</sub>
