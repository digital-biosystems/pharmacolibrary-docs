<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cannabigerol&quot;,&quot;href&quot;:&quot;drugs/drug_cannabigerol/&quot;},{&quot;label&quot;:&quot;Serrano-Rodr\u00edguez_2025 \u00b7 estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cannabigerol_SerranoRodrguez2025_estimate&quot;,&quot;label&quot;:&quot;Serrano-Rodr\u00edguez_2025_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cannabigerol — `Cannabigerol_SerranoRodrguez2025_estimate`

> ## <span class="pk-badge pk-badge--orange" title="molar_mass_missing:cannabigerol-glucuronide: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> Q12/q21 (hepatic flow, 90 L/h) use library defaults, not estimates from this paper; t3_molar_mass[cannabigerol-glucuronide] (+1 more).

<div class="pk-model-meta" hidden drug="Cannabigerol" model-id="Cannabigerol_SerranoRodrguez2025_estimate" status="needs_review" stale="false" population="healthy adult horses" measured-compound="cannabigerol" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Serrano-Rodríguez JM, Miraz R, Saitua A, Díez de Castro E, Ledesma-Escobar C, Ferreiro-Vera C et al. Metabolism, pharmacokinetics, and bioavailability of cannabigerol in horses following intravenous and oral administration with micellar and oil formulations. Frontiers in veterinary science 12:1688214 (2025).
  ·  DOI: [10.3389/fvets.2025.1688214](https://doi.org/10.3389/fvets.2025.1688214)

## Population and dosing

**Population:** healthy adult horses · condition healthy · age group adult · n = 8.

**Dosing:** 70, 700 mg, iv, oral, single.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** parent–metabolite model: parent with 2 compartment(s) plus a liver compartment (first pass); metabolite cannabigerol-glucuronide: 1 compartment(s); formed in the liver; oral dose — template `PK_3M_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate.svg" alt="Cannabigerol_SerranoRodrguez2025_estimate diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_cannabigerol kabs_cannabigerol kel_cannabigerol cl_cannabigerol v1_cannabigerol q_cannabigerol v2_cannabigerol v_cannabigerol_glucuronide fm_cannabigerol_glucuronide cl_cannabigerol_glucuronide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| F | Fab | 0.28 | mg/kg |
| ka (1/h) | kabs | 0.99 | 1/h |
| β | kel | 1.59 | 1/h |
| Cl (l/h/kg) | CL | 1.67 | l/h/kg |
| Vc (L/kg) | V1 | 32.15 | L/kg |
| Q (L/h/kg) | Q | 154.5 | L/h/kg |
| Vp (L/kg) | V2 | 36.12 | L/kg |
| Vm (L/kg) | V | 0.0047 | L/kg |
| Fm | fm | 0.75 |  |
| Clm (L/h/kg) | CL | 0.016 | L/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="molar_mass_missing:cannabigerol-glucuronide: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.611). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Q12/q21 (hepatic flow, 90 L/h) use library defaults, not estimates from this paper; t3_molar_mass[cannabigerol-glucuronide] (+1 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. A reported unit could not be converted (Fab), so that value has no SI equivalent. Extracted — cannabigerol: Fab 0.28 mg/kg, kabs 0.99 1/h, kel 1.59 1/h, CL 1.67 l/h/kg, V1 32.1 L/kg, Q 154 L/h/kg, V2 36.1 L/kg; cannabigerol-glucuronide: V 0.0047 L/kg, fm 0.75, CL 0.016 L/h/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has cannabigerol → cannabigerol-glucuronide (metabolism), the second reading cannabigerol → cannabigerol glucuronide (metabolism); it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| F | `Q40` · Fab | 0.28 | mg/kg |  |  | mg/kg | exact (1) | tab1:row1:col1, tab1:footnote |
| ka (1/h) | `Q49` · kabs | 0.99 | 1/h | 0.000275 | 1/s | 1/h | exact (1) | tab1:row2:col1, tab1:row2:col5 |
| β | `Q47` · kel | 1.59 | 1/h | 0.0004417 | 1/s | 1/h | exact (1) | tab1:row3:col1, tab1:row3:col5, tab1:footnote |
| Cl (l/h/kg) | `Q22` · CL | 1.67 | l/h/kg | 3.247e-05 | m3/s | l/(h·kg) | exact (1) | tab1:row4:col1, tab1:row4:col5 |
| Vc (L/kg) | `Q63` · V1 | 32.15 | L/kg | 2.25 | m3 | l/kg | exact (1) | tab1:row5:col1, tab1:row5:col5 |
| Q (L/h/kg) | `Q30` · Q | 154.5 | L/h/kg | 0.003004 | m3/s | l/(h·kg) | exact (1) | tab1:row6:col1 |
| Vp (L/kg) | `Q64` · V2 | 36.12 | L/kg | 2.528 | m3 | l/kg | exact (1) | tab1:row7:col1 |
| Vm (L/kg) | `Q61` · V | 0.0047 | L/kg | 0.000329 | m3 | l/kg | exact (1) | tab1:row8:col1 |
| Fm | `Q45` · fm | 0.75 |  | 0.75 |  |  | exact (1) | tab1:row9:col1, tab1:row9:col5, tab1:footnote |
| Clm (L/h/kg) | `Q22` · CL | 0.016 | L/h/kg | 3.111e-07 | m3/s | l/(h·kg) | exact (1) | tab1:row10:col1, tab1:row10:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F, oral bioavailability | Q40 | llm_confirmed |

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['q12/q21 (hepatic flow, 90 L/h)', 'Tlag']

**Interpretation flags:**
- table representations disagree for 'F'; source reconciliation required
- table representations disagree for 'ka (1/h)'; source reconciliation required
- table representations disagree for 'β'; source reconciliation required
- table representations disagree for 'Cl (l/h/kg)'; source reconciliation required
- table representations disagree for 'Vc (L/kg)'; source reconciliation required
- table representations disagree for 'Q (L/h/kg)'; source reconciliation required
- table representations disagree for 'Vp (L/kg)'; source reconciliation required
- table representations disagree for 'Vm (L/kg)'; source reconciliation required
- table representations disagree for 'Fm'; source reconciliation required
- table representations disagree for 'Clm (L/h/kg)'; source reconciliation required
- dropped value-less row: 'ka'
- dropped value-less row: 'Vc'
- dropped value-less row: 'Cl'
- dropped value-less row: 'Q'
- dropped value-less row: 'Vp'
- dropped value-less row: 'Clm'
- dropped value-less row: 'Vm'
- dropped value-less row: 'Covka_formulation'
- dropped value-less row: 'Covβ_formulation'
- dropped value-less row: 'b1'
- dropped value-less row: 'b2'
- unit inherited for Fab (Q40): 'mg/kg' from a same-Q-code sibling (this row's label had no unit)
- implicit units: 'β' → 1/h (from the popPK convention: 'The parameter is defined as an elimination rate constant (beta phase). In population pharmacokinetics, first-order rate ')
- metabolite volume: 'Vm (L/kg)' Q63→Q61 for cannabigerol-glucuronide — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cannabigerol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: PK_3M_3C — first-pass formation; parent 2 + hepatic, metabolites [1] (site presystemic: 'The oral bioavailability was estimated at 28% between formulations, and an extensive presystemic metabolism was obtained')
- status held at "Needs review" — not promoted
- population split: 'estimate' subgroup of Serrano-Rodríguez_2025 (paper reports 5 populations: cbg / estimate, cbg-g / estimate, estimate, iv formulation of cbg at 1.0 mg/kg / cbg, iv formulation of cbg at 1.0 mg/kg / cbg-g)
- row roles (LLM): model_class=compartmental; 31/31 row label(s) assigned, 23 linked by role; re-tagged parent→cannabigerol-glucuronide ×7, cannabigerol→parent ×4, cannabigerol→cannabigerol-glucuronide ×1
- molar mass: no plausible PubChem entry for 'cannabigerol-glucuronide' ('cannabigerol-glucuronide') — left in mass units
- molar mass: none found for 'cannabigerol-glucuronide' — its concentrations stay mass-only

**Extraction notes:**
- table tab1: representations disagree; selected evidence retained, not merged
- table Serrano-Rodríguez_2025_table_2: ragged_grid
- companion parameter table 2 transcribed (20 record(s))
- companion parameter table 3 transcribed (24 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.611 (11/18 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['cannabigerol', 'cannabigerol-glucuronide', 'metabolism']] | [['cannabigerol', 'cannabigerol glucuronide', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[clm]` |  | 0.41 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm]` | 0.41 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm]` |  | 0.29 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm]` | 0.29 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vm]` |  | 0.0047 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vm]` | 0.0047 |  | only_one_extracted |

</details>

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab1:row4:col1', 'tab1:row4:col5'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab1:row10:col1', 'tab1:row10:col5'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab1:row6:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['tab1:row3:col1', 'tab1:row3:col5', 'tab1:footnote'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab1:row2:col1', 'tab1:row2:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['tab1:row8:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['tab1:row5:col1', 'tab1:row5:col5'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['tab1:row7:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 117 L/h | ['tab1:row4:col1', 'tab1:row4:col5'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.12 L/h | ['tab1:row10:col1', 'tab1:row10:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 0.329 L | ['tab1:row8:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.25e+03 L | ['tab1:row5:col1', 'tab1:row5:col5'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.53e+03 L | ['tab1:row7:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  | no covariate effects in record |
| T3_metabolite_built[cannabigerol-glucuronide] |  | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.000329, 'CL': 3.1111111111111107e-07, 'formation': 2.4354166666666665e-05} | cannabigerol-glucuronide = compartment M1 with its own numbers |
| T3_metabolite_output[cannabigerol-glucuronide] |  | pass |  | 0.0005328 | C_M1 (cannabigerol-glucuronide) must rise above 0 when the parent is dosed |
| T3_molar_mass[cannabigerol-glucuronide] |  | fail |  | {'MW': 0.316485, 'MW_m1': 0.0} | a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule |
| T3_output_variable |  | pass | C_central (measured=cannabigerol) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 8 scholar param(s) emitted or defaulted | 8 covered | all structural parameters accounted for |
| T3_shared_parameters |  | skipped |  |  | parent–metabolite template: every compound has its own slot |
| T3_topology_template |  | pass | parent_metabolite_hepatic → PK_3M_3C* | PK_3M_3C | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |
| T1_tmax | reference | skipped |  | 26.69 | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_modelica.zip" download>Cannabigerol_SerranoRodrguez2025_estimate_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_fmi.zip" download>Cannabigerol_SerranoRodrguez2025_estimate_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/PK_3M_3C.fmu" download>PK_3M_3C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_matlab.zip" download>Cannabigerol_SerranoRodrguez2025_estimate_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_sbml.zip" download>Cannabigerol_SerranoRodrguez2025_estimate_sbml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_cellml.zip" download>Cannabigerol_SerranoRodrguez2025_estimate_cellml.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_nlmixr2.zip" download>Cannabigerol_SerranoRodrguez2025_estimate_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; rxode2: Execution halted">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_3C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-08).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 0.28 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-05 | kg |
| input | model | `CL1` | 8.118e-06 | m3/s |
| input | model | `CLm1` | 3.111e-07 | m3/s |
| input | model | `MW` | 0.3165 |  |
| input | model | `MW_m1` | 0 |  |
| input | model | `Vd1` | 2.25 |  |
| input | model | `Vd1m1` | 0.000329 | m3 |
| input | model | `Vd2` | 2.25 |  |
| input | model | `Vd3` | 2.528 |  |
| input | model | `ka` | 0.000275 | 1/s |
| input | model | `q12` | 2.5e-05 |  |
| input | model | `q1_m11` | 2.435e-05 | m3/s |
| input | model | `q21` | 2.5e-05 |  |
| input | model | `q23` | 0.003004 |  |
| input | model | `q32` | 0.003004 |  |
| output | concentration | `central.C` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_3C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Serrano-Rodríguez JM, Miraz R, Saitua A, Díez de Castro E, Ledesma-Escobar C, Ferreiro-Vera C et al. Metabolism, pharmacokinetics, and bioavailability of cannabigerol in horses following intravenous and oral administration with micellar and oil formulations. Frontiers in veterinary science 12:1688214 (2025). [doi:10.3389/fvets.2025.1688214](https://doi.org/10.3389/fvets.2025.1688214)

**This record:** Pharmacolibrary, model `Cannabigerol_SerranoRodrguez2025_estimate`. <https://pharmacolibrary.github.io/#/drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate>

```bibtex
@misc{pharmacolibrary_CannabigerolSerranoRodrguez2025estimate,
  title  = {{Pharmacolibrary model Cannabigerol_SerranoRodrguez2025_estimate}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate},
  note   = {Parameters from doi:10.3389/fvets.2025.1688214},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 70 mg, single dose, first-order absorption into a hepatic compartment first (first pass) (ka 0.99 /h, F 0.28). Doses in the paper: 70, 700 mg.

<dbs-fmusim paramsurl="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_params.json" metaurl="assets/fmu/PK_3M_3C.vr.json" wasmurl="assets/fmu/PK_3M_3C.js" controlsurl="drugs/drug_cannabigerol/Cannabigerol_SerranoRodrguez2025_estimate/Cannabigerol_SerranoRodrguez2025_estimate_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_3C` · parameters `Cannabigerol_SerranoRodrguez2025_estimate_params.json` · controls `Cannabigerol_SerranoRodrguez2025_estimate_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcannabigerol%5D%20Cannabigerol_SerranoRodrguez2025_estimate&amp;body=Drug%3A%20cannabigerol%0ARecord%3A%20Cannabigerol_SerranoRodrguez2025_estimate%0APaper%3A%20Serrano-Rodr%C3%ADguez_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cannabigerol%2FCannabigerol_SerranoRodrguez2025_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-25 05:34 UTC</sub>
