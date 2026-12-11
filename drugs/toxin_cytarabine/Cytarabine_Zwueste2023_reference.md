<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Cytarabine&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/&quot;},{&quot;label&quot;:&quot;Zwueste_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cytarabine_Erba2013_reference&quot;,&quot;label&quot;:&quot;Erba_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Erba2013_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Triarico2019_reference&quot;,&quot;label&quot;:&quot;Triarico_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Triarico2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Wang2019_cpx_351&quot;,&quot;label&quot;:&quot;Wang_2019_cpx_351&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Wang2019_cpx_351.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Wang2019_estimate&quot;,&quot;label&quot;:&quot;Wang_2019_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Wang2019_estimate.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Wang2019_non_liposomal&quot;,&quot;label&quot;:&quot;Wang_2019_non_liposomal&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Wang2019_non_liposomal.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Jost2019_reference&quot;,&quot;label&quot;:&quot;Jost_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Jost2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Zhang2018_intravenous_ara_c&quot;,&quot;label&quot;:&quot;Zhang_2018_intravenous_ara_c&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Zhang2018_intravenous_ara_c.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cytarabine_Zwueste2023_reference&quot;,&quot;label&quot;:&quot;Zwueste_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cytarabine — `Cytarabine_Zwueste2023_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.000342, model 0.997).

<div class="pk-model-meta" hidden drug="Cytarabine" model-id="Cytarabine_Zwueste2023_reference" status="needs_review" stale="false" population="3 healthy female hound dogs and 1 healthy male Beagle" measured-compound="Cytarabine (Ara-C)" parameterization="mechanistic" topology="retention"></div>

## Citation
Zwueste DM, Vernau KM, Vernau W, Pypendop BH, Knych HK, Rodrigues CA et al. Oral cytarabine ocfosfate pharmacokinetics and assessment of leukocyte biomarkers in normal dogs. Journal of veterinary internal medicine 37(6):2429–2442 (2023).
  ·  DOI: [10.1111/jvim.16842](https://doi.org/10.1111/jvim.16842)

## Population and dosing

**Population:** 3 healthy female hound dogs and 1 healthy male Beagle · condition healthy · age group adult · n = 4.

**Dosing:** 200 mg/m2, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Cytarabine ocfosfate (CO), measured Cytarabine (Ara-C).

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_cytarabine_ara_c t1_2z_cytarabine_ara_c tmax_cytarabine_ara_c_2 t1_2z_cytarabine_ara_c_2 cl_cytarabine_ara_c v_cytarabine_ara_c"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CO / T max (h) | tmax | 6 | h |
| CO / T 1/2 (h) | t1/2z | 14.1 | h |
| Ara‐C / T max (h) | tmax | 6 | h |
| Ara‐C / T 1/2 (h) | t1/2z | 25.6 | h |
| Group 1c Plasma CLss(L/h) | CL | 3.45 | L/h |
| Group 1c Vz(L) | V | 654.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.000342, model 0.997).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Extracted — cytarabine: tmax 6 h, t1/2z 14.1 h; Cytarabine (Ara-C): tmax 6 h, t1/2z 25.6 h, CL 3.45 L/h, V 654 L.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CO / T max (h) | `Q56` · tmax | 6 | h | 2.16e+04 | s | h | llm (0.6) | jvim16842-tbl-0002:row2:col2, jvim16842-tbl-0002:row3:col2, jvim16842-tbl-0002:row4:col2, jvim16842-tbl-0002:row5:col2 |
| CO / T 1/2 (h) | `Q57` · t1/2z | 14.1 | h | 5.076e+04 | s | h | toxin_unit_relink (0.85) | jvim16842-tbl-0002:row2:col3, jvim16842-tbl-0002:row3:col3, jvim16842-tbl-0002:row4:col3, jvim16842-tbl-0002:row5:col3 |
| Ara‐C / T max (h) | `Q56` · tmax | 6 | h | 2.16e+04 | s | h | llm (0.6) | jvim16842-tbl-0002:row2:col7, jvim16842-tbl-0002:row3:col7, jvim16842-tbl-0002:row4:col7, jvim16842-tbl-0002:row5:col7 |
| Ara‐C / T 1/2 (h) | `Q57` · t1/2z | 25.6 | h | 9.216e+04 | s | h | toxin_unit_relink (0.85) | jvim16842-tbl-0002:row2:col8, jvim16842-tbl-0002:row3:col8, jvim16842-tbl-0002:row4:col8, jvim16842-tbl-0002:row5:col8 |
| Group 1c Plasma CLss(L/h) | `Q22` · CL | 3.45 | L/h | 9.583e-07 | m3/s | L/h | review_gapfill (0.7) | Erba_2013:review |
| Group 1c Vz(L) | `Q61` · V | 654.0 | L | 0.654 | m3 | L | review_gapfill (0.7) | Erba_2013:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / CO / T 1/2 (h) (Q57)

**Interpretation flags:**
- column '1' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '2' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '3' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- relinked 'CO / T 1/2 (h)' Q47 → Q57: a half-life by its label (the unit decides, not the label)
- dropped unlinked row (NIL): 'CO / AI' — extend the ontology if this is a real PK parameter (source ['jvim16842-tbl-0002:row2:col5', 'jvim16842-tbl-0002:row3:col5', 'jvim16842-tbl-0002:row4:col5', 'jvim16842-tbl-0002:row5:col5'])
- relinked 'Ara‐C / T 1/2 (h)' Q47 → Q57: a half-life by its label (the unit decides, not the label)
- dropped unlinked row (NIL): 'Ara‐C / AI' — extend the ontology if this is a real PK parameter (source ['jvim16842-tbl-0002:row2:col10', 'jvim16842-tbl-0002:row3:col10', 'jvim16842-tbl-0002:row4:col10', 'jvim16842-tbl-0002:row5:col10'])
- dropped value-less row: 'AI'
- dropped value-less row: 'AUC'
- dropped value-less row: 'C max'
- dropped value-less row: 'T max'
- dropped value-less row: 'T 1/2'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Cytarabine (Ara-C)
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 11/11 row label(s) assigned, 8 linked by role; re-tagged parent→Cytarabine (Ara-C) ×12
- molar mass: no plausible PubChem entry for 'Cytarabine ocfosfate (CO)' ('1-β-d-arabinofuranosylcytosine-5′-(n-stearyl-phosphate)') — left in mass units
- molar mass: none found for 'Cytarabine ocfosfate (CO)' — its concentrations stay mass-only
- gap-filled Q22 (CL) from Erba_2013's review values (primary lacked it)
- gap-filled Q61 (V) from Erba_2013's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table jvim16842-tbl-0002: unparsed_numeric_cell
- transposed table jvim16842-tbl-0002: logical view retains original source coordinates
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Erba_2013:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['jvim16842-tbl-0002:row2:col2', 'jvim16842-tbl-0002:row3:col2', 'jvim16842-tbl-0002:row4:col2', 'jvim16842-tbl-0002:row5:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['jvim16842-tbl-0002:row2:col7', 'jvim16842-tbl-0002:row3:col7', 'jvim16842-tbl-0002:row4:col7', 'jvim16842-tbl-0002:row5:col7'] |
| C5_dimension_Q57 | pass | [time] |  | ['jvim16842-tbl-0002:row2:col3', 'jvim16842-tbl-0002:row3:col3', 'jvim16842-tbl-0002:row4:col3', 'jvim16842-tbl-0002:row5:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['jvim16842-tbl-0002:row2:col8', 'jvim16842-tbl-0002:row3:col8', 'jvim16842-tbl-0002:row4:col8', 'jvim16842-tbl-0002:row5:col8'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Erba_2013:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 3.45 | ['Erba_2013:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 3.45 L/h | ['Erba_2013:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 654 L | ['Erba_2013:review'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Cytarabine (Ara-C)) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| T1_cmax | reference | fail | 0.0003424 | 0.9969 | 2911 | ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 0.56 | 0.9969 |  | unresolved concentration unit (exp 'μM', sim 'kg/m3') |
| T1_cmax | reference | fail | 0.0006298 | 0.9969 | 1583 | ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 2.59 | 0.9969 |  | unresolved concentration unit (exp 'μM', sim 'kg/m3') |
| T1_cmax | reference | fail | 0.0006 | 0.9969 | 1661 | μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 2.6 | 0.9969 |  | unresolved concentration unit (exp 'μM', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.88 | 0.9969 |  | unresolved concentration unit (exp 'μM', sim 'kg/m3') |
| T1_cmax | reference | skipped | 2.98 | 0.9969 |  | unresolved concentration unit (exp 'μM', sim 'kg/m3') |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_modelica.zip" download>Cytarabine_Zwueste2023_reference_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_fmi.zip" download>Cytarabine_Zwueste2023_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_matlab.zip" download>Cytarabine_Zwueste2023_reference_matlab.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_sbml.zip" download>Cytarabine_Zwueste2023_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_cellml.zip" download>Cytarabine_Zwueste2023_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2432 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 5.076e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Zwueste DM, Vernau KM, Vernau W, Pypendop BH, Knych HK, Rodrigues CA et al. Oral cytarabine ocfosfate pharmacokinetics and assessment of leukocyte biomarkers in normal dogs. Journal of veterinary internal medicine 37(6):2429–2442 (2023). [doi:10.1111/jvim.16842](https://doi.org/10.1111/jvim.16842)

**This record:** Pharmacolibrary, model `Cytarabine_Zwueste2023_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference>

```bibtex
@misc{pharmacolibrary_CytarabineZwueste2023reference,
  title  = {{Pharmacolibrary model Cytarabine_Zwueste2023_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference},
  note   = {Parameters from doi:10.1111/jvim.16842},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_cytarabine/Cytarabine_Zwueste2023_reference/Cytarabine_Zwueste2023_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Cytarabine_Zwueste2023_reference_params.json` · controls `Cytarabine_Zwueste2023_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcytarabine%5D%20Cytarabine_Zwueste2023_reference&amp;body=Drug%3A%20cytarabine%0ARecord%3A%20Cytarabine_Zwueste2023_reference%0APaper%3A%20Zwueste_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cytarabine%2FCytarabine_Zwueste2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 06:49 UTC</sub>
