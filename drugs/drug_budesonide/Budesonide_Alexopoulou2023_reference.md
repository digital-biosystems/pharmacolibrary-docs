<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A07E&quot;,&quot;href&quot;:&quot;atc/A07E.md&quot;},{&quot;label&quot;:&quot;budesonide&quot;,&quot;href&quot;:&quot;drugs/drug_budesonide/&quot;},{&quot;label&quot;:&quot;Alexopoulou_2023_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# budesonide — `Budesonide_Alexopoulou2023_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model).

<div class="pk-model-meta" hidden drug="budesonide" model-id="Budesonide_Alexopoulou2023_reference" status="needs_review" stale="false" population="healthy physically active males" measured-compound="budesonide" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Eleni Alexopoulou, Evangelos Karakitsios, Ioanna Athanasiadou, Kostas Georgakopoulos, Georgia Valsami, Aristeidis Dokoumetzidis. Population pharmacokinetics of budesonide (BDS) and its two main metabolites 6β-hydroxy-budesonide(6OH-BDS) and 16α-hydroxy-prednisolone(16OH-PREDN) with and without hyperhydration effect. PAGE 31 (2023) (2023).

## Population and dosing

**Population:** healthy physically active males · condition healthy · age group adult · n = 7.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tlag_budesonide kabs_budesonide kabs_6_hydroxy_budesonide kabs_16_hydroxy_prednisolone v_budesonide cl_budesonide cl_6_hydroxy_budesonide cl_16_hydroxy_prednisolone ktr_budesonide mtt_budesonide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Tlag | tlag | 1.42 | h |
| ka (absorption rate of BDS) | kabs | 0.0079 | h-1 |
| kam (absorption rate of 60H-BDS) | kabs | 0.01 | h-1 |
| kan (absorption rate of 6OH-PREDN) | kabs | 0.46 | h-1 |
| V (volume of distribution of BDS) | V | 46.56 | L |
| Cl (clearance of BDS) | CL | 14.53 | L/h |
| Clm (clearance of 60H-BDS) | CL | 9.01 | L/h |
| Cln (clearance of 16OH-PREDN) | CL | 72.46 | L/h |
| Ktr (transit compartment rate) | ktr | 1.2 | h-1 |
| Mtt (mean transit time) | MTT | 3.12 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_budesonide/Budesonide_Alexopoulou2023_reference/Budesonide_Alexopoulou2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — budesonide: tlag 1.42 h, kabs 0.0079 h-1, V 46.6 L, CL 14.5 L/h, ktr 1.2 h-1, MTT 3.12 h; 6β-hydroxy-budesonide: kabs 0.01 h-1, CL 9.01 L/h; 16α-hydroxy-prednisolone: kabs 0.46 h-1, CL 72.5 L/h.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Tlag | `Q83` · tlag | 1.42 | h | 5112 | s | h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| ka (absorption rate of BDS) | `Q49` · kabs | 0.0079 | h-1 | 2.194e-06 | 1/s | 1/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| kam (absorption rate of 60H-BDS) | `Q49` · kabs | 0.01 | h-1 | 2.778e-06 | 1/s | 1/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| kan (absorption rate of 6OH-PREDN) | `Q49` · kabs | 0.46 | h-1 | 0.0001278 | 1/s | 1/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| V (volume of distribution of BDS) | `Q61` · V | 46.56 | L | 0.04656 | m3 | l | exact (1) | Alexopoulou_2023_PAGE:abstract |
| Cl (clearance of BDS) | `Q22` · CL | 14.53 | L/h | 4.036e-06 | m3/s | l/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| Clm (clearance of 60H-BDS) | `Q22` · CL | 9.01 | L/h | 2.503e-06 | m3/s | l/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| Cln (clearance of 16OH-PREDN) | `Q22` · CL | 72.46 | L/h | 2.013e-05 | m3/s | l/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| Ktr (transit compartment rate) | `Q306` · ktr | 1.2 | h-1 | 0.0003333 | 1/s | 1/h | exact (1) | Alexopoulou_2023_PAGE:abstract |
| Mtt (mean transit time) | `Q81` · MTT | 3.12 | h | 1.123e+04 | s | h | exact (1) | Alexopoulou_2023_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q61 (V (volume of distribution of BDS)); Q22 (Cl (clearance of BDS)); Q22 (Clm (clearance of 60H-BDS)); Q22 (Cln (clearance of 16OH-PREDN))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=budesonide
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — other model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 10/10 row label(s) assigned, 8 linked by role; re-tagged budesonide→parent ×3, budesonide→6β-hydroxy-budesonide ×2, budesonide→16α-hydroxy-prednisolone ×2
- molar mass: no plausible PubChem entry for '16α-hydroxy-prednisolone' ('16α-hydroxy-prednisolone') — left in mass units
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 1 PubChem candidate(s) is '6β-hydroxy-budesonide' (LLM) — left in mass units
- molar mass: none found for '6β-hydroxy-budesonide' — its concentrations stay mass-only
- molar mass: none found for '16α-hydroxy-prednisolone' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Alexopoulou_2023_PAGE_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (14/14 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q306 | pass | 1 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q81 | pass | [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Alexopoulou_2023_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14.53 | ['Alexopoulou_2023_PAGE:abstract'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 14.5 L/h | ['Alexopoulou_2023_PAGE:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 9.01 L/h | ['Alexopoulou_2023_PAGE:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 72.5 L/h | ['Alexopoulou_2023_PAGE:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 46.6 L | ['Alexopoulou_2023_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbudesonide%5D%20Budesonide_Alexopoulou2023_reference&amp;body=Drug%3A%20budesonide%0ARecord%3A%20Budesonide_Alexopoulou2023_reference%0APaper%3A%20Alexopoulou_2023_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_budesonide%2FBudesonide_Alexopoulou2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 08:04 UTC</sub>
