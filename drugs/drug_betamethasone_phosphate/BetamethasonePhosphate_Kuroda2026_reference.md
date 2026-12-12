<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Betamethasone phosphate&quot;,&quot;href&quot;:&quot;drugs/drug_betamethasone_phosphate/&quot;},{&quot;label&quot;:&quot;Kuroda_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Betamethasone phosphate — `BetamethasonePhosphate_Kuroda2026_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Betamethasone phosphate" model-id="BetamethasonePhosphate_Kuroda2026_reference" status="needs_review" stale="false" population="horses" measured-compound="betamethasone" parameterization="mechanistic" topology="1C"></div>

## Citation
Kuroda T, Machnik M, Thevis M, Minamijima Y, Leung GN, Nomura M et al. Population Pharmacokinetics and Detection Times of Betamethasone After Intravenous, Intramuscular, and Intranasal Jet Administration of Betamethasone Sodium Phosphate in Horses. Drug testing and analysis 18(11):1456–1469 (2026).
  ·  DOI: [10.1002/dta.70144](https://doi.org/10.1002/dta.70144)

## Population and dosing

**Population:** horses.

**Dosing:** 0.04, 0.06, 4, 20 mg/kg, mg/horse, iv, im, inhaled, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed betamethasone_sodium_phosphate, measured betamethasone.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 6 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_betamethasone t1_2_betamethasone 2_betamethasone 3_betamethasone vss_betamethasone mrt_betamethasone fab_betamethasone epc_for_60_g_kg_per_24_h_betamethasone ipc_for_60_g_kg_per_24_h_betamethasone iuc_for_60_g_kg_per_24_h_betamethasone epc_for_40_g_kg_per_24_h_betamethasone ipc_for_40_g_kg_per_24_h_betamethasone theta_q189_category_betamethasone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Additive urine INJ | equation variable | 0.0102 |  |
| Half‐life λ1 | t1/2α | 0.06 |  |
| Half‐life λ2 | λ2 | 3.1 | 1/h |
| Half‐life λ3 | λ3 | 9.7 | 1/h |
| Vss | Vss | 1072.2 | mL/kg |
| MRT_IV | MRT | 3.9 | h |
| F_IM | Fab | 81.1 |  |
| epc_for_60_g_kg_per_24_h | epc_for_60_g_kg_per_24_h | 9.05 |  |
| ipc_for_60_g_kg_per_24_h | ipc_for_60_g_kg_per_24_h | 0.018 |  |
| iuc_for_60_g_kg_per_24_h | iuc_for_60_g_kg_per_24_h | 0.47 |  |
| epc_for_40_g_kg_per_24_h | epc_for_40_g_kg_per_24_h | 6.04 |  |
| ipc_for_40_g_kg_per_24_h | ipc_for_40_g_kg_per_24_h | 0.012 |  |
| theta_q189_category | theta_q189_category | 0.31 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_betamethasone_phosphate/BetamethasonePhosphate_Kuroda2026_reference/BetamethasonePhosphate_Kuroda2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.375). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has betamethasone_sodium_phosphate, the second reading betamethasone sodium phosphate; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Additive urine INJ | `Q900` · equation variable | 0.0102 |  | 0.0102 |  |  | llm (0.6) | dta70144-tbl-0001:row25:col2 |
| Half‐life λ1 | `Q59` · t1/2α | 0.06 |  |  |  |  | llm_corrected (0.6) | dta70144-tbl-0001:row27:col2 |
| Half‐life λ2 | `Q68` · λ2 | 3.1 | 1/h | 0.0008611 | 1/s | 1/h | llm_confirmed (0.6) | dta70144-tbl-0001:row28:col2 |
| Half‐life λ3 | `Q418` · λ3 | 9.7 | 1/h | 0.002694 | 1/s | 1/h | llm_confirmed (0.6) | dta70144-tbl-0001:row29:col2 |
| Vss | `Q65` · Vss | 1072.2 | mL/kg | 0.07505 | m3 | L | exact (1) | dta70144-tbl-0001:row30:col2 |
| MRT_IV | `Q53` · MRT | 3.9 | h | 1.404e+04 | s | h | route_fold (0.9) | dta70144-tbl-0001:row31:col2 |
| F_IM | `Q40` · Fab | 81.1 |  | 0.811 |  |  | route_fold (0.9) | dta70144-tbl-0001:row32:col2 |
| epc_for_60_g_kg_per_24_h | `Q900` · epc_for_60_g_kg_per_24_h | 9.05 |  |  |  |  |  | dta70144-tbl-0001:row35:col2 |
| ipc_for_60_g_kg_per_24_h | `Q900` · ipc_for_60_g_kg_per_24_h | 0.018 |  |  |  |  |  | dta70144-tbl-0001:row36:col2 |
| iuc_for_60_g_kg_per_24_h | `Q900` · iuc_for_60_g_kg_per_24_h | 0.47 |  |  |  |  |  | dta70144-tbl-0001:row37:col2 |
| epc_for_40_g_kg_per_24_h | `Q900` · epc_for_40_g_kg_per_24_h | 6.04 |  |  |  |  |  | dta70144-tbl-0001:row38:col2 |
| ipc_for_40_g_kg_per_24_h | `Q900` · ipc_for_40_g_kg_per_24_h | 0.012 |  |  |  |  |  | dta70144-tbl-0001:row39:col2 |
| theta_q189_category | `Q900` · theta_q189_category | 0.31 |  |  |  |  |  | dta70144-tbl-0001:row40:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'tvV' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvV2' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvV3' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvCl' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvCl2' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvCl3' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvRss' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvfIM (ilogit)' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvKabsIM (fixed)' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvfINJ (ilogit)' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section iiv: 'tvKabsINJ' routed out of structural estimates ('Parameters Units Estimate BSV% Mean RSE%')
- table section residual_error: 'Proportional IV plasma' routed out of structural estimates ('Residual error')
- table section residual_error: 'Proportional IV urine' routed out of structural estimates ('Residual error')
- table section residual_error: 'Proportional IM plasma' routed out of structural estimates ('Residual error')
- table section residual_error: 'Proportional IM urine' routed out of structural estimates ('Residual error')
- table section residual_error: 'Proportional INJ plasma' routed out of structural estimates ('Residual error')
- table section residual_error: 'Proportional INJ urine' routed out of structural estimates ('Residual error')
- 'F_IM' → Q40: printed without a unit and above 1 — read as a percentage
- dropped duplicate Q900 ('F_inhalation', value '50.1') — already have one for this compound
- covariate level 'EPC for 60 μg/kg per 24 h' → Q900:epc_for_60_g_kg_per_24_h = 9.05 (additive_shift on the model)
- covariate level 'IPC for 60 μg/kg per 24 h' → Q900:ipc_for_60_g_kg_per_24_h = 0.018 (additive_shift on the model)
- covariate level 'IUC for 60 μg/kg per 24 h' → Q900:iuc_for_60_g_kg_per_24_h = 0.47 (additive_shift on the model)
- covariate level 'EPC for 40 μg/kg per 24 h' → Q900:epc_for_40_g_kg_per_24_h = 6.04 (additive_shift on the model)
- covariate level 'IPC for 40 μg/kg per 24 h' → Q900:ipc_for_40_g_kg_per_24_h = 0.012 (additive_shift on the model)
- covariate effect for Q189 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Half‐life λ1' — the LLM proposed '1/h', whose dimension does not fit Q59; left unset
- implicit units: 'Half‐life λ2' → 1/h (from the popPK convention: 'The parameter is described as a macro-rate constant (lambda, λ). Standard convention for first-order rate constants in P')
- implicit units: 'Half‐life λ3' → 1/h (from the popPK convention: 'The parameter is described as a macro-rate constant (lambda, λ). Standard convention for first-order rate constants in P')
- implicit units: 'Vss' → mL/kg (from the paper text: "The paper text explicitly states: 'Vss was 1072 mL/kg'.")
- implicit units: 'MRT_IV' → h (from the popPK convention: 'MRT (Mean Residence Time) is a time parameter. Since the study reports half-lives and other kinetic times in hours (e.g.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=betamethasone
- template fit: none — only the metabolite is modelled — no parent compartment
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- row roles (LLM): model_class=compartmental; 31/31 row label(s) assigned, 17 linked by role
- review gap-fill skipped: this record measures 'betamethasone', not betamethasone_phosphate — the review values are the parent's

**Extraction notes:**
- table dta70144-tbl-0001: units_need_context
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.375 (9/24 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[additive urine inj]` | 0.0102 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[epc_for_40_g_kg_per_24_h]` | 6.04 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[epc_for_60_g_kg_per_24_h]` | 9.05 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[half‐life λ1].parameter_id` | Q59 | Q67 | mismatch |
| `gpt-oss-120b` | `parameters[half‐life λ2].parameter_id` | Q68 | Q60 | mismatch |
| `gpt-oss-120b` | `parameters[half‐life λ3].parameter_id` | Q418 | Q89 | mismatch |
| `gpt-oss-120b` | `parameters[ipc_for_40_g_kg_per_24_h]` | 0.012 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ipc_for_60_g_kg_per_24_h]` | 0.018 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[iuc_for_60_g_kg_per_24_h]` | 0.47 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q189_category].value` | 0.31 | 9.05 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q22_category]` |  | 0.47 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q30_category]` |  | 0.018 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q3_category]` |  | 0.31 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q88_category]` |  | 6.04 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | betamethasone_sodium_phosphate | betamethasone sodium phosphate | mismatch |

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
| C5_dimension_Q418 | pass | 1 / [time] |  | ['dta70144-tbl-0001:row29:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['dta70144-tbl-0001:row31:col2'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['dta70144-tbl-0001:row30:col2'] |
| C5_dimension_Q68 | pass | 1 / [time] |  | ['dta70144-tbl-0001:row28:col2'] |
| C5_unit_missing_Q59 | fail | [time] |  | ['dta70144-tbl-0001:row27:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q65 | pass | volume within physiological range | 75.1 L | ['dta70144-tbl-0001:row30:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbetamethasone_phosphate%5D%20BetamethasonePhosphate_Kuroda2026_reference&amp;body=Drug%3A%20betamethasone_phosphate%0ARecord%3A%20BetamethasonePhosphate_Kuroda2026_reference%0APaper%3A%20Kuroda_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_betamethasone_phosphate%2FBetamethasonePhosphate_Kuroda2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 22:27 UTC</sub>
