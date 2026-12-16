<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Matrine&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/&quot;},{&quot;label&quot;:&quot;Chen_2023 \u00b7 omt_ka&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Matrine_Chen2023_omt_cpt_11_ka&quot;,&quot;label&quot;:&quot;Chen_2023_omt_cpt_11_ka&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Chen2023_omt_cpt_11_ka.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Wang2026_route_of_administration_i_v&quot;,&quot;label&quot;:&quot;Wang_2026_route_of_administration_i_v&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Wang2026_route_of_administration_i_v.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Wen2026_reference&quot;,&quot;label&quot;:&quot;Wen_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Wen2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Chen2023_mt_cpt_11_ka&quot;,&quot;label&quot;:&quot;Chen_2023_mt_cpt_11_ka&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Chen2023_mt_cpt_11_ka.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Chen2023_mt_ka&quot;,&quot;label&quot;:&quot;Chen_2023_mt_ka&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Chen2023_mt_ka.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Matrine — `Matrine_Chen2023_omt_ka`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> parameter(s) whose unit cannot belong to their code left out: 'C0 (ng/mL)' 67590 ng/mL ≠ Q86.

<div class="pk-model-meta" hidden drug="Matrine" model-id="Matrine_Chen2023_omt_ka" status="needs_review" stale="false" population="healthy Sprague-Dawley rats" measured-compound="Matrine" parameterization="apparent" topology="1C"></div>

## Citation
Chen Y, Hu Z, Jiang J, Liu C, Gao S, Song M et al. Evaluation of pharmacological and pharmacokinetic herb-drug interaction between irinotecan hydrochloride injection and Kangai injection in colorectal tumor-bearing mice and healthy rats. Frontiers in pharmacology 14:1282062 (2023).
  ·  DOI: [10.3389/fphar.2023.1282062](https://doi.org/10.3389/fphar.2023.1282062)

## Population and dosing

**Population:** healthy Sprague-Dawley rats · condition healthy · age group adult · n = 12.

**Dosing:** 1400 mg, iv, single.

**Dosed compound ≠ measured compound:** dosed Kangai injection, measured Matrine.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CLm,norm/F, Vm,norm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_matrine auc_matrine t1_2z_matrine mrt_matrine vm_norm_f_matrine clm_norm_f_matrine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0-t (ng·h/mL) | AUCt | 21566 | ng·h/mL |
| AUC0-∞ (ng·h/mL) | AUC∞ | 21639 | ng·h/mL |
| t1/2 (h) | t1/2z | 0.83 | h |
| MRT0-t (h) | MRT | 0.50 | h |
| Vd (mL/kg) | Vm,norm/F | 2050 | mL/kg |
| CL (mL/h/kg) | CLm,norm/F | 1733 | mL/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_matrine/Matrine_Chen2023_omt_ka/Matrine_Chen2023_omt_ka_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.15). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**parameter(s) whose unit cannot belong to their code left out: 'C0 (ng/mL)' 67590 ng/mL ≠ Q86.**

Extracted — matrine: AUCt 2.16e+04 ng·h/mL, AUC∞ 2.16e+04 ng·h/mL, t1/2z 0.83 h, MRT 0.5 h, Vm,norm/F 2.05e+03 mL/kg, CLm,norm/F 1.73e+03 mL/h/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has none, the second reading oxymatrine → matrine (metabolism); it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0-t (ng·h/mL) | `Q19` · AUCt | 21566 | ng·h/mL | 77.64 | kg*s/m3 | (h·ng)/ml | exact (1) | T2:row5:col1 |
| AUC0-∞ (ng·h/mL) | `Q17` · AUC∞ | 21639 | ng·h/mL | 77.9 | kg*s/m3 | (h·ng)/ml | exact (1) | T2:row6:col1 |
| t1/2 (h) | `Q57` · t1/2z | 0.83 | h | 2988 | s | h | half_life_rule (0.95) | T2:row7:col1 |
| MRT0-t (h) | `Q53` · MRT | 0.50 | h | 1800 | s | h | exact (1) | T2:row8:col1 |
| Vd (mL/kg) | `Q376` · Vm,norm/F | 2050 | mL/kg | 0.1435 | m3 | ml/kg | exact (1) | T2:row9:col1 |
| CL (mL/h/kg) | `Q375` · CLm,norm/F | 1733 | mL/h/kg | 3.37e-05 | m3/s | ml/(h·kg) | exact (1) | T2:row10:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'C0 (ng/mL)' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'C0 (ng/mL)' left out of the parameters: its unit 'ng/mL' cannot be Q86 (C0) — see dimension_conflicts
- metabolite matrine: Q61→Q376 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- metabolite matrine: Q22→Q375 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Matrine
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'omt / ka' subgroup of Chen_2023 (paper reports 4 populations: mt / cpt-11+ka, mt / ka, omt / cpt-11+ka, omt / ka)
- row roles (LLM): model_class=noncompartmental; 8/8 row label(s) assigned, 0 linked by role
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table T2: ambiguous_numeric_format
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.15 (3/20 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['oxymatrine', 'matrine', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[auc0-1]` |  | 547 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-inf]` | 21639 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-inf]` |  | 103 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-inf]` |  | 21639 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl].parameter_id` | Q375 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 1733 | 15.7 | mismatch |
| `gpt-oss-120b` | `parameters[mrt0-t]` | 0.50 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt0-t]` |  | 7.03 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt0-t]` |  | 0.50 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` | 0.83 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` |  | 52.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` |  | 0.83 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax]` |  | 1.33 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd].parameter_id` | Q376 | Q61 | mismatch |
| `gpt-oss-120b` | `parameters[vd].value` | 2050 | 214 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['T2:row6:col1'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['T2:row5:col1'] |
| C5_dimension_Q375 | pass | [length] ** 3 / [time] |  | ['T2:row10:col1'] |
| C5_dimension_Q376 | pass | [length] ** 3 |  | ['T2:row9:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['T2:row8:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['T2:row7:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmatrine%5D%20Matrine_Chen2023_omt_ka&amp;body=Drug%3A%20matrine%0ARecord%3A%20Matrine_Chen2023_omt_ka%0APaper%3A%20Chen_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_matrine%2FMatrine_Chen2023_omt_ka%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 22:11 UTC</sub>
