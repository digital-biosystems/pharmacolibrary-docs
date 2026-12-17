<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Trinitrotoluene&quot;,&quot;href&quot;:&quot;drugs/drug_trinitrotoluene/&quot;},{&quot;label&quot;:&quot;Lotufo_2005 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trinitrotoluene — `Trinitrotoluene_Lotufo2005_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Trinitrotoluene" model-id="Trinitrotoluene_Lotufo2005_reference" status="needs_review" stale="false" population="juvenile sheepshead minnows" measured-compound="TNT" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Lotufo GR, Lydy MJ. Comparative toxicokinetics of explosive compounds in sheepshead minnows. Archives of environmental contamination and toxicology 49(2):206–214 (2005).
  ·  DOI: [10.1007/s00244-004-0197-7](https://doi.org/10.1007/s00244-004-0197-7)

## Population and dosing

**Population:** juvenile sheepshead minnows · condition healthy · age group juvenile.

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 13 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clu_tnt cl_2_adnt cl_2_4_dant clu_rdx clu_hmx kel_tnt kel_2_adnt kel_2_4_dant kel_rdx kel_hmx kfm_tnt kmet_tnt kel_tnt_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k(u) TNT | CLu | 7.3 | L/h |
| k(u) 2-ADNT | CL | 12.6 | L/h |
| k(u) 2,4-DANT | CL | 1.3 | L/h |
| k(u) RDX | CLu | 0.15 | L/h |
| k(u) HMX | CLu | 0.06 | L/h |
| elimination TNT | kel | 0.77 | h(-1) |
| elimination 2-ADNT | kel | 0.96 | h(-1) |
| elimination 2,4-DANT | kel | 2.74 | h(-1) |
| elimination RDX | kel | 0.09 | h(-1) |
| elimination HMX | kel | 0.12 | h(-1) |
| rate of metabolite formation | kfm | 0.06 | h(-1) |
| rate of metabolite elimination | kmet | 0.16 | h(-1) |
| rate of elimination of the parent compound | kel | 0.8 | h(-1) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_trinitrotoluene/Trinitrotoluene_Lotufo2005_reference/Trinitrotoluene_Lotufo2005_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.05). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has TNT, the second reading unknown; it also differs on 18 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k(u) TNT | `Q24` · CLu | 7.3 | L/h | 2.028e-06 | m3/s | L/h | llm (0.6) | Lotufo_2005:abstract |
| k(u) 2-ADNT | `Q22` · CL | 12.6 | L/h | 3.5e-06 | m3/s | L/h | exact (1) | Lotufo_2005:abstract |
| k(u) 2,4-DANT | `Q22` · CL | 1.3 | L/h | 3.611e-07 | m3/s | L/h | exact (1) | Lotufo_2005:abstract |
| k(u) RDX | `Q24` · CLu | 0.15 | L/h | 4.167e-08 | m3/s | L/h | llm (0.6) | Lotufo_2005:abstract |
| k(u) HMX | `Q24` · CLu | 0.06 | L/h | 1.667e-08 | m3/s | L/h | llm (0.6) | Lotufo_2005:abstract |
| elimination TNT | `Q47` · kel | 0.77 | h(-1) | 0.0002139 | 1/s | 1/h | llm (0.6) | Lotufo_2005:abstract |
| elimination 2-ADNT | `Q47` · kel | 0.96 | h(-1) | 0.0002667 | 1/s | 1/h | exact (1) | Lotufo_2005:abstract |
| elimination 2,4-DANT | `Q47` · kel | 2.74 | h(-1) | 0.0007611 | 1/s | 1/h | exact (1) | Lotufo_2005:abstract |
| elimination RDX | `Q47` · kel | 0.09 | h(-1) | 2.5e-05 | 1/s | 1/h | llm (0.6) | Lotufo_2005:abstract |
| elimination HMX | `Q47` · kel | 0.12 | h(-1) | 3.333e-05 | 1/s | 1/h | llm (0.6) | Lotufo_2005:abstract |
| rate of metabolite formation | `Q305` · kfm | 0.06 | h(-1) | 1.667e-05 | 1/s | 1/h | llm (0.6) | Lotufo_2005:abstract |
| rate of metabolite elimination | `Q51` · kmet | 0.16 | h(-1) | 4.444e-05 | 1/s | 1/h | llm (0.6) | Lotufo_2005:abstract |
| rate of elimination of the parent compound | `Q47` · kel | 0.8 | h(-1) | 0.0002222 | 1/s | 1/h | llm (0.6) | Lotufo_2005:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'ml g(-1)h(-1)' (CLu)
- unit_dimension_unknown: 'ml g(-1)h(-1)' (CL)
- implicit units: 'k(u) TNT' → L/h (from the popPK convention: 'No unit stated in the paper. The parameter is an unbound clearance (CLu). Clearance values are conventionally expressed ')
- implicit units: 'k(u) 2-ADNT' → L/h (from the popPK convention: 'No unit stated in the paper. The parameter is a total clearance (CL). Clearance values are conventionally expressed in L')
- implicit units: 'k(u) 2,4-DANT' → L/h (from the popPK convention: 'No unit stated in the paper. The parameter is a total clearance (CL). Clearance values are conventionally expressed in L')
- implicit units: 'k(u) RDX' → L/h (from the popPK convention: 'No unit stated in the paper. The parameter is an unbound clearance (CLu). Clearance values are conventionally expressed ')
- implicit units: 'k(u) HMX' → L/h (from the popPK convention: 'No unit stated in the paper. The parameter is an unbound clearance (CLu). Clearance values are conventionally expressed ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=TNT
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 13/13 row label(s) assigned, 12 linked by role; re-tagged TNT→parent ×2, TNT→2-ADNT ×2, TNT→2,4-DANT ×2, TNT→RDX ×2, TNT→HMX ×2
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Lotufo_2005_metadata.yaml (13 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.05 (1/20 fields) | 19 |

<details><summary>19 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['tnt', '2-adnt', 'metabolism'], ['2-adnt', '2,4-dant', 'metabolism']] | [['tnt', '2-adnt', 'metabolism'], ['tnt', '2,4-dant', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[elimination 2,4-dant]` | 2.74 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination 2-adnt]` | 0.96 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination hmx]` | 0.12 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination rdx]` | 0.09 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination tnt]` | 0.77 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k(u) 2,4-dant]` | 1.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k(u) 2-adnt]` | 12.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k(u) hmx]` | 0.06 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k(u) rdx]` | 0.15 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k(u) tnt]` | 7.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[metabolite elimination rate]` |  | 0.16 | only_one_extracted |
| `gpt-oss-120b` | `parameters[metabolite formation rate]` |  | 0.06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[parent compound elimination rate]` |  | 0.80 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of elimination of the parent compound]` | 0.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of metabolite elimination]` | 0.16 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of metabolite formation]` | 0.06 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | TNT | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | TNT | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 13 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C5_dimension_Q51 | pass | 1 / [time] |  | ['Lotufo_2005:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 7.3 | ['Lotufo_2005:abstract'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['formation rate', 'unknown'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 12.6 L/h | ['Lotufo_2005:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.3 L/h | ['Lotufo_2005:abstract'] |
| C9_phys_window_Q24 | pass | clearance within physiological range | 7.3 L/h | ['Lotufo_2005:abstract'] |
| C9_phys_window_Q24 | pass | clearance within physiological range | 0.15 L/h | ['Lotufo_2005:abstract'] |
| C9_phys_window_Q24 | pass | clearance within physiological range | 0.06 L/h | ['Lotufo_2005:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrinitrotoluene%5D%20Trinitrotoluene_Lotufo2005_reference&amp;body=Drug%3A%20trinitrotoluene%0ARecord%3A%20Trinitrotoluene_Lotufo2005_reference%0APaper%3A%20Lotufo_2005%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trinitrotoluene%2FTrinitrotoluene_Lotufo2005_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-17 01:45 UTC</sub>
