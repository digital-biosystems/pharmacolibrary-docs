<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Guanidine&quot;,&quot;href&quot;:&quot;drugs/toxin_guanidine/&quot;},{&quot;label&quot;:&quot;Lu_2022_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Guanidine_Lu2022v2_reference&quot;,&quot;label&quot;:&quot;Lu_2022_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_guanidine/Guanidine_Lu2022v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Guanidine_Flagstad1986_reference&quot;,&quot;label&quot;:&quot;Flagstad_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_guanidine/Guanidine_Flagstad1986_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Guanidine — `Guanidine_Lu2022v2_reference`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span>

<div class="pk-model-meta" hidden drug="Guanidine" model-id="Guanidine_Lu2022v2_reference" status="simulated" stale="false" population="broilers" measured-compound="isopropoxy benzene guanidine" parameterization="mechanistic" topology="retention"></div>

## Citation
Lu Y, Yang L, Zhang W, Li J, Peng X, Qin Z et al. Pharmacokinetics and pharmacodynamics of isopropoxy benzene guanidine against Clostridium perfringens in an intestinal infection model. Frontiers in veterinary science 9:1004248 (2022).
  ·  DOI: [10.3389/fvets.2022.1004248](https://doi.org/10.3389/fvets.2022.1004248)

## Population and dosing

**Population:** broilers · condition acute infection (C. perfringens) · n = 132.

**Dosing:** 140, 2100, 4200 mg, oral, single.

> **Species: bird.** This record comes from an animal study (bird), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
<div class="pk-prov-rows" hidden data-keys="tmax_isopropoxy_benzene_guanidine cmax_isopropoxy_benzene_guanidine auclast_isopropoxy_benzene_guanidine t1_2z_isopropoxy_benzene_guanidine auc_ratio_isopropoxy_benzene_guanidine theta_q19_category_isopropoxy_benzene_guanidine theta_q88_category_isopropoxy_benzene_guanidine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Plasma / Tmax (h) | tmax | 2 | h |
| Plasma / Cmax | Cmax | 0.08 | mg/L |
| Plasma / AUClast | AUClast | 0.38 | mg·h/L |
| Plasma / T1/2 (h) | t1/2z | 4.06 | h |
| Ileal content / AUClast | AUC ratio | 38.31 |  |
| theta_q19_category | theta_q19_category | 4.00 |  |
| theta_q88_category | theta_q88_category | 240.74 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.75). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (Cmax and AUClast), so that value has no SI equivalent. None of the extracted parameters is guanidine's own; they describe isopropoxy benzene guanidine.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of ileal content / auclast: this record has 38.31, the second reading none; it also differs on 2 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Plasma / Tmax (h) | `Q56` · tmax | 2 | h | 7200 | s | h | llm_confirmed (0.6) | Lu_2022_2_table_2:row1:col1, Lu_2022_2_table_2:row2:col1, Lu_2022_2_table_2:row3:col1 |
| Plasma / Cmax | `Q32` · Cmax | 0.08 | mg/L |  |  | mg/L | llm_confirmed (0.6) | Lu_2022_2_table_2:row1:col2, Lu_2022_2_table_2:row2:col2, Lu_2022_2_table_2:row3:col2 |
| Plasma / AUClast | `Q74` · AUClast | 0.38 | mg·h/L |  |  | mg·h/L | llm_confirmed (0.6) | Lu_2022_2_table_2:row1:col3, Lu_2022_2_table_2:row2:col3, Lu_2022_2_table_2:row3:col3 |
| Plasma / T1/2 (h) | `Q57` · t1/2z | 4.06 | h | 1.462e+04 | s | h | half_life_rule (0.95) | Lu_2022_2_table_2:row1:col4, Lu_2022_2_table_2:row2:col4, Lu_2022_2_table_2:row3:col4 |
| Ileal content / AUClast | `Q21` · AUC ratio | 38.31 |  | 38.31 |  |  | llm_corrected (0.6) | Lu_2022_2_table_2:row1:col7, Lu_2022_2_table_2:row2:col7, Lu_2022_2_table_2:row3:col7 |
| theta_q19_category | `Q900` · theta_q19_category | 4.00 |  |  |  |  |  | T3:row4:col2 |
| theta_q88_category | `Q900` · theta_q88_category | 240.74 |  |  |  |  |  | T3:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / Plasma / T1/2 (h) (Q57)

**Interpretation flags:**
- column 'pk/pd fitting parameters' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '2' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mean ± sd' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- 'Plasma / Tmax (h)': column 'mean ± sd' names a statistic — its '3.33' is not the estimate (kept '2')
- 'Plasma / T1/2 (h)': column 'mean ± sd' names a statistic — its '7.75' is not the estimate (kept '4.06')
- 'Ileal content / Tmax (h)': column 'mean ± sd' names a statistic — its '1.33' is not the estimate (kept '1.50')
- 'Ileal content / T1/2 (h)': column 'mean ± sd' names a statistic — its '4.03' is not the estimate (kept '2.04')
- dropped PD-category row 'E0' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['T3:row1:col2'])
- dropped PD-category row 'Imax' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['T3:row2:col2'])
- dropped PD-category row 'IC50' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['T3:row3:col2'])
- dropped duplicate Q56 ('Ileal content / Tmax (h)', value '1.50') — already have one for this compound
- dropped unlinked row (NIL): 'Ileal content / Cmax' — extend the ontology if this is a real PK parameter (source ['Lu_2022_2_table_2:row1:col6', 'Lu_2022_2_table_2:row2:col6', 'Lu_2022_2_table_2:row3:col6'])
- dropped duplicate Q57 ('Ileal content / T1/2 (h)', value '2.04') — already have one for this compound
- covariate effect for Q19 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q88 has no base parameter row (kept as unattached equation-variable)
- dropped duplicate covariate effect 'category'/'' on Q19 — ambiguous identity (two shifts cannot share one category)
- implicit units: 'Plasma / Cmax' → mg/L (from the paper text: "The text states: 'In plasma, AUClast and Cmax ranged from 0.38 to 2.18 mg·h/L and from 0.08 to 0.27 mg/L, respectively.'")
- implicit units: 'Plasma / AUClast' → mg·h/L (from the paper text: "The text states: 'In plasma, AUClast and Cmax ranged from 0.38 to 2.18 mg·h/L and from 0.08 to 0.27 mg/L, respectively.'")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=isopropoxy benzene guanidine
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- molar mass: no plausible PubChem entry for 'isopropoxy benzene guanidine' ('isopropoxy benzene guanidine') — left in mass units
- molar mass: none found for 'isopropoxy benzene guanidine' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Lu_2022_2_table_2: logical view retains original source coordinates
- companion parameter table 2 transcribed (28 record(s))
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.75 (9/12 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ileal content / auclast]` | 38.31 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q21_category]` |  | 240.74 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q88_category]` | 240.74 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Lu_2022_2_table_2:row1:col2', 'Lu_2022_2_table_2:row2:col2', 'Lu_2022_2_table_2:row3:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Lu_2022_2_table_2:row1:col1', 'Lu_2022_2_table_2:row2:col1', 'Lu_2022_2_table_2:row3:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Lu_2022_2_table_2:row1:col4', 'Lu_2022_2_table_2:row2:col4', 'Lu_2022_2_table_2:row3:col4'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  | ['Lu_2022_2_table_2:row1:col3', 'Lu_2022_2_table_2:row2:col3', 'Lu_2022_2_table_2:row3:col3'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | retainedFraction (measured=isopropoxy benzene guanidine) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.75 (9 of 12 compared fields agree, 3 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.75 | a second reader did not contradict the extraction |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_modelica.zip" download>Guanidine_Lu2022v2_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_fmi.zip" download>Guanidine_Lu2022v2_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_matlab.zip" download>Guanidine_Lu2022v2_reference_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_sbml.zip" download>Guanidine_Lu2022v2_reference_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_cellml.zip" download>Guanidine_Lu2022v2_reference_cellml.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_nlmixr2.zip" download>Guanidine_Lu2022v2_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00014 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1.462e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Lu Y, Yang L, Zhang W, Li J, Peng X, Qin Z et al. Pharmacokinetics and pharmacodynamics of isopropoxy benzene guanidine against Clostridium perfringens in an intestinal infection model. Frontiers in veterinary science 9:1004248 (2022). [doi:10.3389/fvets.2022.1004248](https://doi.org/10.3389/fvets.2022.1004248)

**This record:** Pharmacolibrary, model `Guanidine_Lu2022v2_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_guanidine/Guanidine_Lu2022v2_reference>

```bibtex
@misc{pharmacolibrary_GuanidineLu2022v2reference,
  title  = {{Pharmacolibrary model Guanidine_Lu2022v2_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_guanidine/Guanidine_Lu2022v2_reference},
  note   = {Parameters from doi:10.3389/fvets.2022.1004248},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_guanidine/Guanidine_Lu2022v2_reference/Guanidine_Lu2022v2_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Guanidine_Lu2022v2_reference_params.json` · controls `Guanidine_Lu2022v2_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bguanidine%5D%20Guanidine_Lu2022v2_reference&amp;body=Drug%3A%20guanidine%0ARecord%3A%20Guanidine_Lu2022v2_reference%0APaper%3A%20Lu_2022_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_guanidine%2FGuanidine_Lu2022v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 03:59 UTC</sub>
