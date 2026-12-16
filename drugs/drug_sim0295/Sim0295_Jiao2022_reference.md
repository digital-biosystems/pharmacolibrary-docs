<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;sim0295&quot;,&quot;href&quot;:&quot;drugs/drug_sim0295/&quot;},{&quot;label&quot;:&quot;Jiao_2022_WCoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Jiao_2022_WCoP_SUA&quot;,&quot;label&quot;:&quot;Jiao_2022_WCoP \u00b7 SUA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_sim0295/pd_Jiao_2022_WCoP_SUA.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sim0295 — `Sim0295_Jiao2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> model_quarantined: the record is a 3C model but reports no second peripheral compartment (Q3, V3): its parameters fill 2 compartment(s); t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="sim0295" model-id="Sim0295_Jiao2022_reference" status="model_quarantined" stale="false" population="healthy adults and adults with hyperuricemia" measured-compound="sim0295" parameterization="mechanistic" topology="3C"></div>

## Citation
Zheng Jiao, Yue-ting Chen, Yang Yang, Shan-sen Xu, Chen-yu Wang, Pan Shu et al. Model informed development of SIM0295 in hyperuricemia patients and healthy volunteers using a population pharmacokinetics/pharmacodynamics approach. CPT: Pharmacometrics & Systems Pharmacology 11(Suppl 1):S9-S42 (2022).

## Population and dosing

**Population:** healthy adults and adults with hyperuricemia · condition hyperuricemia and healthy · age group adult.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_sim0295 q_sim0295 v1_sim0295 v2_sim0295 kabs_sim0295 mtt_sim0295 v_sim0295"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL | CL | 2.74 | L/h |
| Q | Q | 0.698 | L/h |
| VC | V1 | 19.4 | L |
| VP | V2 | 4.68 | L |
| Ka | kabs | 1.85 | h- 1 |
| MTT | MTT | 0.465 | h |
| Vu in healthy subjects | V | 246.54 | dL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sim0295/Sim0295_Jiao2022_reference/Sim0295_Jiao2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.833). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**model_quarantined: the record is a 3C model but reports no second peripheral compartment (Q3, V3): its parameters fill 2 compartment(s); t3_topology_template (+1 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — sim0295: CL 2.74 L/h, Q 0.698 L/h, V1 19.4 L, V2 4.68 L, kabs 1.85 h- 1, MTT 0.465 h, V 247 dL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of vu: this record has none, the second reading 246.54; it also differs on 1 more field. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 2.74 | L/h | 7.611e-07 | m3/s | l/h | exact (1) | Jiao_2022_WCoP:abstract |
| Q | `Q30` · Q | 0.698 | L/h | 1.939e-07 | m3/s | l/h | exact (1) | Jiao_2022_WCoP:abstract |
| VC | `Q63` · V1 | 19.4 | L | 0.0194 | m3 | l | exact (1) | Jiao_2022_WCoP:abstract |
| VP | `Q64` · V2 | 4.68 | L | 0.00468 | m3 | l | exact (1) | Jiao_2022_WCoP:abstract |
| Ka | `Q49` · kabs | 1.85 | h- 1 | 0.0005139 | 1/s | 1/h | exact (1) | Jiao_2022_WCoP:abstract |
| MTT | `Q81` · MTT | 0.465 | h | 1674 | s | h | exact (1) | Jiao_2022_WCoP:abstract |
| Vu in healthy subjects | `Q61` · V | 246.54 | dL | 0.02465 | m3 | dl | llm (0.6) | Jiao_2022_WCoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped PD-category row 'E max' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Jiao_2022_WCoP:abstract'])
- dropped PD-category row 'EC 50' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Jiao_2022_WCoP:abstract'])
- dropped PD-category row 'Hill constant' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Jiao_2022_WCoP:abstract'])
- dropped duplicate Q61 ('Vu in patients', value 144.72) — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL); Q30 (Q); Q63 (VC); Q64 (VP); Q61 (Vu in healthy subjects)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=sim0295
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count
- molar mass: none found for 'sim0295' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Jiao_2022_WCoP_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.833 (10/12 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[vu in healthy subjects]` | 246.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vu]` |  | 246.54 | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Jiao_2022_WCoP:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Jiao_2022_WCoP:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Jiao_2022_WCoP:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Jiao_2022_WCoP:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Jiao_2022_WCoP:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Jiao_2022_WCoP:abstract'] |
| C5_dimension_Q81 | pass | [time] |  | ['Jiao_2022_WCoP:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 2.74 | ['Jiao_2022_WCoP:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 2.74 L/h | ['Jiao_2022_WCoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 24.7 L | ['Jiao_2022_WCoP:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 19.4 L | ['Jiao_2022_WCoP:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.68 L | ['Jiao_2022_WCoP:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_param_coverage | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | 3C → PK_3C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | 1: not acceptable; 2: not acceptable; 3: not acceptable; defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | pass |  | verdict partial; agreement 0.833 (10 of 12 compared fields agree, 2 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.833 | a second reader did not contradict the extraction |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsim0295%5D%20Sim0295_Jiao2022_reference&amp;body=Drug%3A%20sim0295%0ARecord%3A%20Sim0295_Jiao2022_reference%0APaper%3A%20Jiao_2022_WCoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sim0295%2FSim0295_Jiao2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 17:03 UTC</sub>
