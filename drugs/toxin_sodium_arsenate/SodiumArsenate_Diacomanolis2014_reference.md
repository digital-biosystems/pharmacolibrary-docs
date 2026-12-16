<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Sodium arsenate&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenate/&quot;},{&quot;label&quot;:&quot;Diacomanolis_2014 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SodiumArsenate_Diacomanolis2013_reference&quot;,&quot;label&quot;:&quot;Diacomanolis_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumArsenate_Diacomanolis2014_reference&quot;,&quot;label&quot;:&quot;Diacomanolis_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;SodiumArsenate_Liu2006_naaso_4&quot;,&quot;label&quot;:&quot;Liu_2006_naaso_4&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenate/SodiumArsenate_Liu2006_naaso_4.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumArsenate_Liu2006_reference&quot;,&quot;label&quot;:&quot;Liu_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenate/SodiumArsenate_Liu2006_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Sodium arsenate — `SodiumArsenate_Diacomanolis2014_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model does not reproduce the paper's terminal half-life; the model does not reproduce the paper's time of the peak (tmax) (+1 more).

<div class="pk-model-meta" hidden drug="Sodium arsenate" model-id="SodiumArsenate_Diacomanolis2014_reference" status="needs_review" stale="false" population="rats" measured-compound="Arsenic" parameterization="mechanistic" topology="retention"></div>

## Citation
Diacomanolis V, Noller BN, Ng JC. Bioavailability and pharmacokinetics of arsenic are influenced by the presence of cadmium. Chemosphere 112:203–209 (2014).
  ·  DOI: [10.1016/j.chemosphere.2014.04.013](https://doi.org/10.1016/j.chemosphere.2014.04.013)

## Population and dosing

**Population:** rats · condition mine waste exposure.

**Dosing:** 35, 175, 350, 1050 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Sodium arsenate / Arsenic / Mine waste (As/Cd), measured Arsenic.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_arsenic"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t 1/2 k io (h) | t1/2z | 64.34 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life; the model does not reproduce the paper's time of the peak (tmax) (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. None of the extracted parameters is sodium arsenate's own; they describe Arsenic. Extracted — Arsenic: t1/2z 64.3 h.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t 1/2 k io (h) | `Q57` · t1/2z | 64.34 | h | 2.316e+05 | s | h | toxin_unit_relink (0.85) | Diacomanolis_2014:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Table 2 Concentration of arsenic and cadmium in mine waste samples and the mean absolute bioavailability estimates of As for rats dosed with mine waste materials, calculated using area under the blood As concentration-time curve (mean ± se, n = 4-5). | Q40 | llm_confirmed |

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t 1/2 k io (h) (Q57)

**Interpretation flags:**
- column 'otal concentration (mg kg à1 )' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Creek sediment'; source reconciliation required
- table representations disagree for 'Pit and processing area material'; source reconciliation required
- table representations disagree for 'Waste rocks material'; source reconciliation required
- table representations disagree for 'Tailing material'; source reconciliation required
- table representations disagree for 'Dross'; source reconciliation required
- table representations disagree for 'Historical tailings west embankment'; source reconciliation required
- table representations disagree for 'Lead smelter dust'; source reconciliation required
- table representations disagree for 'Roof gutters dust'; source reconciliation required
- table representations disagree for 'Copper smelter dust'; source reconciliation required
- table representations disagree for 'Lead concentrate dust'; source reconciliation required
- table representations disagree for 'Exposed natural mineralization'; source reconciliation required
- table representations disagree for 'Tailings'; source reconciliation required
- dropped unlinked row (NIL): 'Creek sediment' — extend the ontology if this is a real PK parameter (source ['tab_0:row2:col1', 'tab_0:row2:col2', 'tab_0:row2:col3', 'tab_0:row2:col5'])
- dropped unlinked row (NIL): 'Pit and processing area material' — extend the ontology if this is a real PK parameter (source ['tab_0:row3:col1', 'tab_0:row3:col2', 'tab_0:row3:col3', 'tab_0:row3:col5'])
- dropped unlinked row (NIL): 'Waste rocks material' — extend the ontology if this is a real PK parameter (source ['tab_0:row4:col1', 'tab_0:row4:col2', 'tab_0:row4:col3', 'tab_0:row4:col5'])
- dropped unlinked row (NIL): 'Tailing material' — extend the ontology if this is a real PK parameter (source ['tab_0:row5:col1', 'tab_0:row5:col2', 'tab_0:row5:col3', 'tab_0:row5:col5'])
- dropped unlinked row (NIL): 'Dross' — extend the ontology if this is a real PK parameter (source ['tab_0:row6:col1', 'tab_0:row6:col2', 'tab_0:row6:col3', 'tab_0:row6:col5'])
- dropped unlinked row (NIL): 'Historical tailings west embankment' — extend the ontology if this is a real PK parameter (source ['tab_0:row7:col1', 'tab_0:row7:col2', 'tab_0:row7:col3', 'tab_0:row7:col5'])
- dropped unlinked row (NIL): 'Lead smelter dust' — extend the ontology if this is a real PK parameter (source ['tab_0:row8:col1', 'tab_0:row8:col2', 'tab_0:row8:col3', 'tab_0:row8:col5'])
- dropped unlinked row (NIL): 'Roof gutters dust' — extend the ontology if this is a real PK parameter (source ['tab_0:row9:col1', 'tab_0:row9:col2', 'tab_0:row9:col3', 'tab_0:row9:col5'])
- dropped unlinked row (NIL): 'Copper smelter dust' — extend the ontology if this is a real PK parameter (source ['tab_0:row10:col1', 'tab_0:row10:col2', 'tab_0:row10:col3', 'tab_0:row10:col5'])
- dropped unlinked row (NIL): 'Lead concentrate dust' — extend the ontology if this is a real PK parameter (source ['tab_0:row11:col1', 'tab_0:row11:col2', 'tab_0:row11:col3', 'tab_0:row11:col5'])
- dropped unlinked row (NIL): 'Exposed natural mineralization' — extend the ontology if this is a real PK parameter (source ['tab_0:row12:col1', 'tab_0:row12:col2', 'tab_0:row12:col3', 'tab_0:row12:col5'])
- dropped unlinked row (NIL): 'Tailings' — extend the ontology if this is a real PK parameter (source ['tab_0:row13:col1', 'tab_0:row13:col2', 'tab_0:row13:col3', 'tab_0:row13:col5'])
- table mostly unlinked (12/12 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q57 ('t 1/2 k io (h)'=64.34) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Arsenic
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- molar mass: none of 1 PubChem candidate(s) is 'Arsenic' (LLM) — left in mass units
- molar mass: none found for 'Arsenic' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Arsenic', not sodium_arsenate — the review values are the parent's

**Extraction notes:**
- table tab_0: unknown_column_role
- table tab_0: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1
- skipped illustrative/example figure caption(s) fig_0 — per-individual fit, not model parameters
- toxin: the located table(s) gave no kinetic value — 50 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | pass | 1 |
| C0b_disposition_core | pass |  |
| C0c_disposition_complete | pass |  |
| C8_topology | pass |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Arsenic) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped | 620 | 0.9991 |  | unresolved concentration unit (exp 'ng mL À1', sim 'kg/m3') |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.9991 |  | the transcribed record carries no number for this value |
| T1_t_half_beta | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_beta | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 64.34 | 64.34 | 1 | reported 64.34 h→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 64.34 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | fail | 1200 | 64.34 | 0.0536 | reported 1200.0 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1300 | 64.34 | 0.0495 | reported 1300.0 h→SI vs simulated h |
| T1_tmax | reference | skipped |  | 0.1833 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | fail | 1464 | 0.1833 | 0.0001 | reported 61.0 day→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_modelica.zip" download>SodiumArsenate_Diacomanolis2014_reference_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_fmi.zip" download>SodiumArsenate_Diacomanolis2014_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_matlab.zip" download>SodiumArsenate_Diacomanolis2014_reference_matlab.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_sbml.zip" download>SodiumArsenate_Diacomanolis2014_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_cellml.zip" download>SodiumArsenate_Diacomanolis2014_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 3.5e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 2.316e+05 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Diacomanolis V, Noller BN, Ng JC. Bioavailability and pharmacokinetics of arsenic are influenced by the presence of cadmium. Chemosphere 112:203–209 (2014). [doi:10.1016/j.chemosphere.2014.04.013](https://doi.org/10.1016/j.chemosphere.2014.04.013)

**This record:** Pharmacolibrary, model `SodiumArsenate_Diacomanolis2014_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference>

```bibtex
@misc{pharmacolibrary_SodiumArsenateDiacomanolis2014reference,
  title  = {{Pharmacolibrary model SodiumArsenate_Diacomanolis2014_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference},
  note   = {Parameters from doi:10.1016/j.chemosphere.2014.04.013},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_sodium_arsenate/SodiumArsenate_Diacomanolis2014_reference/SodiumArsenate_Diacomanolis2014_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `SodiumArsenate_Diacomanolis2014_reference_params.json` · controls `SodiumArsenate_Diacomanolis2014_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsodium_arsenate%5D%20SodiumArsenate_Diacomanolis2014_reference&amp;body=Drug%3A%20sodium_arsenate%0ARecord%3A%20SodiumArsenate_Diacomanolis2014_reference%0APaper%3A%20Diacomanolis_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_sodium_arsenate%2FSodiumArsenate_Diacomanolis2014_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-08 23:23 UTC</sub>
