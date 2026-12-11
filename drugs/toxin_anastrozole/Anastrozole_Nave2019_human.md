<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Anastrozole&quot;,&quot;href&quot;:&quot;drugs/toxin_anastrozole/&quot;},{&quot;label&quot;:&quot;Nave_2019 \u00b7 human&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Anastrozole_Dukes1997_reference&quot;,&quot;label&quot;:&quot;Dukes_1997_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_anastrozole/Anastrozole_Dukes1997_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Anastrozole_Miyajima2013_reference&quot;,&quot;label&quot;:&quot;Miyajima_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_anastrozole/Anastrozole_Miyajima2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Anastrozole_Nave2019_human&quot;,&quot;label&quot;:&quot;Nave_2019_human&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_anastrozole/Anastrozole_Nave2019_human.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Anastrozole_Yates1996_reference&quot;,&quot;label&quot;:&quot;Yates_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_anastrozole/Anastrozole_Yates1996_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Anastrozole_Zhang2018_control&quot;,&quot;label&quot;:&quot;Zhang_2018_control&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_anastrozole/Anastrozole_Zhang2018_control.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Anastrozole — `Anastrozole_Nave2019_human`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.40).">human + animal</span>

> The model does not reproduce the paper's terminal half-life (paper 50, model 50); the model does not reproduce the paper's peak concentration (Cmax) (paper 4.36e-07, model 0.999) (+1 more).

<div class="pk-model-meta" hidden drug="Anastrozole" model-id="Anastrozole_Nave2019_human" status="needs_review" stale="false" population="healthy menstruating female cynomolgus monkeys and healthy young women" measured-compound="Anastrozole (ATZ)" parameterization="mechanistic" topology="retention"></div>

## Citation
Nave R. Development of an intravaginal ring delivering simultaneously anastrozole and levonorgestrel: a pharmacokinetic perspective. Drug delivery 26(1):586–594 (2019).
  ·  DOI: [10.1080/10717544.2019.1622609](https://doi.org/10.1080/10717544.2019.1622609)

## Population and dosing

**Population:** healthy menstruating female cynomolgus monkeys and healthy young women · condition healthy · age group adult.

**Dosing:** 300, 600, 1050, 1500 µg/d, other, multiple.

**Dosed compound ≠ measured compound:** dosed Anastrozole and levonorgestrel (intravaginal ring), measured Anastrozole (ATZ).

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.40).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cavg_anastrozole_atz t1_2z_anastrozole_atz cl_anastrozole_atz v_anastrozole_atz"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cav (µg/L) | Cavg | 14.1 | µg/L |
| t 1/2 | t1/2z | 50 | h |
| CldFdU (L/min) | CL | 0.0307 | L/min |
| V c,dFdC (L) | V | 32.4 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.40).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 50, model 50); the model does not reproduce the paper's peak concentration (Cmax) (paper 4.36e-07, model 0.999) (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. None of the extracted parameters is anastrozole's own; they describe Anastrozole (ATZ). Extracted — Anastrozole (ATZ): Cavg 14.1 µg/L, t1/2z 50 h, CL 0.0307 L/min, V 32.4 L.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has Anastrozole and levonorgestrel (intravaginal ring), the second reading anastrozole; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cav (µg/L) | `Q71` · Cavg | 14.1 | µg/L | 1.41e-05 | kg/m3 | µg/l | exact (1) | t0002:row2:col4, t0002:row2:col5, t0002:row2:col6 |
| t 1/2 | `Q57` · t1/2z | 50 | h | 1.8e+05 | s | h | half_life_rule (0.95) | Nave_2019:other_prose |
| CldFdU (L/min) | `Q22` · CL | 0.0307 | L/min | 5.117e-07 | m3/s | L/h | review_gapfill (0.7) | van_2023:review |
| V c,dFdC (L) | `Q61` · V | 32.4 | L | 0.0324 | m3 | L | review_gapfill (0.7) | van_2023:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t 1/2 (Q57)

**Interpretation flags:**
- column 'human' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Nominal dose ATZ µg/d'; source reconciliation required
- table representations disagree for 'Cav (µg/L)'; source reconciliation required
- table representations disagree for 'Cav/D (1/L)'; source reconciliation required
- dropped unlinked row (NIL): 'Nominal dose ATZ µg/d' — extend the ontology if this is a real PK parameter (source ['t0002:row1:col4', 't0002:row1:col5', 't0002:row1:col6'])
- unit_dimension_mismatch: 'Cav/D (1/L)' → Q71 (unit '1 / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q71 ('Cav/D (1/L)', value '0.028') — already have one for this compound
- salvaged Q57 ('t 1/2'=50) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Anastrozole (ATZ)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'human' subgroup of Nave_2019 (paper reports 2 populations: human, monkey)
- molar mass: none found for 'Anastrozole (ATZ)' — its concentrations stay mass-only
- gap-filled Q22 (CL) from van_2023's review values (primary lacked it)
- gap-filled Q61 (V) from van_2023's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table t0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[cav]` | 14.1 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[cav]` |  | 14.1 | only_one_extracted |
| `gpt-oss:120b` | `parameters[nominal dose atz]` |  | 500 | only_one_extracted |
| `gpt-oss:120b` | `parameters[t 1/2]` | 50 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | Anastrozole and levonorgestrel (intravaginal ring) | anastrozole | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | Anastrozole (ATZ) | anastrozole | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['van_2023:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['van_2023:review'] |
| C5_dimension_Q71 | pass | [mass] / [length] ** 3 |  | ['t0002:row2:col4', 't0002:row2:col5', 't0002:row2:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0307 | ['van_2023:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.84 L/h | ['van_2023:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 32.4 L | ['van_2023:review'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Anastrozole (ATZ)) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.25 (2 of 8 compared fields agree, 4 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.25 | cross-check contradicted by a second reader: verdict disputed; agreement 0.25 (2 of 8 compared fields agree, 4 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | fail | 4.36e-07 | 0.9988 | 2.291e+06 | reported 0.436 µg/L→SI vs simulated kg/m3 |
| T1_cmin_ss | reference | skipped | 0.34 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | pass | 50 | 50 | 1 | reported 50.0 h→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 50 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | fail | 13 | 50 | 3.846 | reported 13.0 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 20 | 50 | 2.5 | reported 20.0 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 40.4 | 50 | 1.238 | reported 40.4 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 25.6 | 50 | 1.953 | reported 25.6 h→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 50 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 50 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_modelica.zip" download>Anastrozole_Nave2019_human_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_fmi.zip" download>Anastrozole_Nave2019_human_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_matlab.zip" download>Anastrozole_Nave2019_human_matlab.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_sbml.zip" download>Anastrozole_Nave2019_human_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_cellml.zip" download>Anastrozole_Nave2019_human_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1.8e+05 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Nave R. Development of an intravaginal ring delivering simultaneously anastrozole and levonorgestrel: a pharmacokinetic perspective. Drug delivery 26(1):586–594 (2019). [doi:10.1080/10717544.2019.1622609](https://doi.org/10.1080/10717544.2019.1622609)

**This record:** Pharmacolibrary, model `Anastrozole_Nave2019_human`. <https://pharmacolibrary.github.io/#/drugs/toxin_anastrozole/Anastrozole_Nave2019_human>

```bibtex
@misc{pharmacolibrary_AnastrozoleNave2019human,
  title  = {{Pharmacolibrary model Anastrozole_Nave2019_human}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_anastrozole/Anastrozole_Nave2019_human},
  note   = {Parameters from doi:10.1080/10717544.2019.1622609},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_anastrozole/Anastrozole_Nave2019_human/Anastrozole_Nave2019_human_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Anastrozole_Nave2019_human_params.json` · controls `Anastrozole_Nave2019_human_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banastrozole%5D%20Anastrozole_Nave2019_human&amp;body=Drug%3A%20anastrozole%0ARecord%3A%20Anastrozole_Nave2019_human%0APaper%3A%20Nave_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_anastrozole%2FAnastrozole_Nave2019_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 22:08 UTC</sub>
