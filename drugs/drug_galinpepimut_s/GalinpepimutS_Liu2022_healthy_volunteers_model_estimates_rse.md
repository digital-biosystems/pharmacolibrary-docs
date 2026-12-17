<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Galinpepimut-S&quot;,&quot;href&quot;:&quot;drugs/drug_galinpepimut_s/&quot;},{&quot;label&quot;:&quot;Liu_2022 \u00b7 healthy_volunteers_model_estimates_rse&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Galinpepimut-S — `GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Galinpepimut-S" model-id="GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse" status="extracted" stale="false" population="healthy Chinese volunteers and patients with non-valvular atrial fibrillation" measured-compound="dabigatran" parameterization="apparent" topology="1C"></div>

## Citation
Liu YO, Xie QF, Liu ZY, Wang Z, Mu GY, Zhang YT et al. Population pharmacokinetic analysis for dabigatran etexilate in Chinese patients with non-valvular atrial fibrillation. Frontiers in cardiovascular medicine 9:998751 (2022).
  ·  DOI: [10.3389/fcvm.2022.998751](https://doi.org/10.3389/fcvm.2022.998751)

## Population and dosing

**Population:** healthy Chinese volunteers and patients with non-valvular atrial fibrillation · condition non-valvular atrial fibrillation · age group mixed · n = 285.

**Dosing:** 110, 150 mg, oral, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed dabigatran etexilate, measured dabigatran.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CLm/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="clm_f_dabigatran vm_f_dabigatran kabs_dabigatran"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L/hr) | CLm/F | 166 | L/hr | 3.7 |
| V2/F (L) | Vm/F | 235 | L | 11.4 |
| Ka (1/hr) | kabs | 0.261 | 1/hr | 3.3 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_galinpepimut_s/GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse/GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.562). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has dabigatran, the second reading dabigatran etexilate; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/hr) | `Q351` · CLm/F | 166 | L/hr | 4.611e-05 | m3/s | l/h | 3.7 | exact (1) | Liu_2022_table_p6_1:row1:col1 |
| V2/F (L) | `Q367` · Vm/F | 235 | L | 0.235 | m3 | l | 11.4 | exact (1) | Liu_2022_table_p6_1:row3:col1 |
| Ka (1/hr) | `Q49` · kabs | 0.261 | 1/hr | 7.25e-05 | 1/s | 1/h | 3.3 | exact (1) | Liu_2022_table_p6_1:row5:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Impact of HDL on CL/F' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row8:col1'])
- dropped unlinked row (NIL): 'Impact of AGE on CL/F' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row9:col1'])
- dropped PD-category row 'E0 (s)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Liu_2022_table_p6_1:row12:col1'])
- dropped unlinked row (NIL): 'K1' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row13:col1'])
- dropped unlinked row (NIL): 'E1 (s)' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row18:col1'])
- dropped unlinked row (NIL): 'K2' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row19:col1'])
- dropped unlinked row (NIL): 'E2' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row23:col1'])
- dropped unlinked row (NIL): 'K3' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row24:col1'])
- metabolite dabigatran: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite dabigatran: Q290→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=dabigatran
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [0]
- population split: 'healthy volunteers model estimates (%rse)' subgroup of Liu_2022 (paper reports 2 populations: healthy volunteers model estimates (%rse), integrated model estimates (%rse))
- row roles: 2 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=compartmental; 17/17 row label(s) assigned, 5 linked by role; re-tagged dabigatran→parent ×8, dabigatran→APTT ×11, dabigatran→PT ×9, dabigatran→anti-FIIa ×7

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)
- table Liu_2022_table_p6_1: ambiguous_numeric_format
- table Liu_2022_table_p6_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.562 (9/16 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f].parameter_id` | Q351 | Q27 | mismatch |
| `gpt-oss-120b` | `parameters[e1]` |  | 11.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[e2]` |  | 14.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k1]` |  | 0.0911 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k2]` |  | 0.00836 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2/f].parameter_id` | Q367 | Q82 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | dabigatran | dabigatran etexilate | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Liu_2022_table_p6_1:row1:col1'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['Liu_2022_table_p6_1:row3:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Liu_2022_table_p6_1:row5:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgalinpepimut_s%5D%20GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse&amp;body=Drug%3A%20galinpepimut_s%0ARecord%3A%20GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse%0APaper%3A%20Liu_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_galinpepimut_s%2FGalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 07:07 UTC</sub>
