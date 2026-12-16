<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Polychlorinated biphenyls&quot;,&quot;href&quot;:&quot;toxins/PCB.md&quot;},{&quot;label&quot;:&quot;2,2&#x27;,5,5&#x27;-Tetrachlorobiphenyl&quot;,&quot;href&quot;:&quot;drugs/toxin_2255_tetrachlorobiphenyl/&quot;},{&quot;label&quot;:&quot;Adamu_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;D_2255Tetrachlorobiphenyl_Adamu2025_reference&quot;,&quot;label&quot;:&quot;Adamu_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;D_2255Tetrachlorobiphenyl_Clevenger1989_reference&quot;,&quot;label&quot;:&quot;Clevenger_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Clevenger1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 2,2',5,5'-Tetrachlorobiphenyl — `D_2255Tetrachlorobiphenyl_Adamu2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> R1 has no unit.

<div class="pk-model-meta" hidden drug="2,2&#39;,5,5&#39;-Tetrachlorobiphenyl" model-id="D_2255Tetrachlorobiphenyl_Adamu2025_reference" status="needs_review" stale="false" population="Sprague–Dawley rats" measured-compound="2,2&#39;,5,5&#39;-Tetrachlorobiphenyl" parameterization="mechanistic" topology="retention"></div>

## Citation
Adamu Y, Adamcakova-Dodd A, Jing X, May D, Thorne PS. Maternal-Fetal Transfer and Toxicokinetics of 2,2',5,5'-Tetrachlorobiphenyl, [14C]-PCB52, Following Intratracheal Administration. Chemical research in toxicology 38(11):1944–1960 (2025).
  ·  DOI: [10.1021/acs.chemrestox.5c00265](https://doi.org/10.1021/acs.chemrestox.5c00265)

## Population and dosing

**Population:** Sprague–Dawley rats · condition in utero exposure · age group adult.

**Dosing:** 10.99 mg, intratracheal, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fr_2_2_5_5_tetrachlorobiphenyl r1_2_2_5_5_tetrachlorobiphenyl t1_2z_2_2_5_5_tetrachlorobiphenyl"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ovary/MS | FR | -0.224 | R |
| pituitary/MS | R1 | 0.784 | R |
| half-life | t1/2z | 10 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**R1 has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (FR and R1), so that value has no SI equivalent. Extracted — 2255 tetrachlorobiphenyl: FR -0.224 R, R1 0.784 R, t1/2z 10 days.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of af/brain: this record has none, the second reading 0.982; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ovary/MS | `Q43` · FR | -0.224 | R |  |  | r | llm (0.6) | tbl2:row2:col1, tbl2:row2:col2, tbl2:row2:col3, tbl2:row2:col4 |
| pituitary/MS | `Q307` · R1 | 0.784 | R |  |  | r | llm (0.6) | tbl2:row6:col1, tbl2:row6:col2, tbl2:row6:col4 |
| half-life | `Q57` · t1/2z | 10 | days | 8.64e+05 | s | h | half_life_rule (0.95) | Adamu_2025:discussion_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / half-life (Q57)

**Interpretation flags:**
- dropped unlinked row (NIL): 'uterus/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row1:col1', 'tbl2:row1:col2', 'tbl2:row1:col3', 'tbl2:row1:col4'])
- unit_dimension_unknown: 'R' (FR)
- dropped unlinked row (NIL): 'placenta/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row3:col1', 'tbl2:row3:col2', 'tbl2:row3:col3', 'tbl2:row3:col4'])
- dropped unlinked row (NIL): 'AF/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row4:col1', 'tbl2:row4:col2', 'tbl2:row4:col3', 'tbl2:row4:col4'])
- dropped unlinked row (NIL): 'fetus/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row5:col1', 'tbl2:row5:col2', 'tbl2:row5:col3', 'tbl2:row5:col4'])
- unit_dimension_unknown: 'R' (R1)
- dropped unlinked row (NIL): 'thymus/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row7:col1', 'tbl2:row7:col2', 'tbl2:row7:col3', 'tbl2:row7:col4'])
- dropped unlinked row (NIL): 'thyroid/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row8:col1', 'tbl2:row8:col2', 'tbl2:row8:col3', 'tbl2:row8:col4'])
- dropped unlinked row (NIL): 'brain/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row9:col1', 'tbl2:row9:col2', 'tbl2:row9:col4'])
- dropped unlinked row (NIL): 'mammary gland/MS' — extend the ontology if this is a real PK parameter (source ['tbl2:row10:col1', 'tbl2:row10:col2', 'tbl2:row10:col3', 'tbl2:row10:col4'])
- dropped unlinked row (NIL): 'fetus/placenta' — extend the ontology if this is a real PK parameter (source ['tbl2:row11:col1', 'tbl2:row11:col2', 'tbl2:row11:col3', 'tbl2:row11:col4'])
- dropped unlinked row (NIL): 'fetus/AF' — extend the ontology if this is a real PK parameter (source ['tbl2:row12:col1', 'tbl2:row12:col2', 'tbl2:row12:col3', 'tbl2:row12:col4'])
- dropped unlinked row (NIL): 'fetus/ovary' — extend the ontology if this is a real PK parameter (source ['tbl2:row13:col1', 'tbl2:row13:col2', 'tbl2:row13:col3', 'tbl2:row13:col4'])
- dropped unlinked row (NIL): 'fetus/thymus' — extend the ontology if this is a real PK parameter (source ['tbl2:row14:col1', 'tbl2:row14:col2', 'tbl2:row14:col3', 'tbl2:row14:col4'])
- dropped unlinked row (NIL): 'fetus/pituitary' — extend the ontology if this is a real PK parameter (source ['tbl2:row15:col1', 'tbl2:row15:col2', 'tbl2:row15:col4'])
- dropped unlinked row (NIL): 'uterus/ovary' — extend the ontology if this is a real PK parameter (source ['tbl2:row16:col1', 'tbl2:row16:col2', 'tbl2:row16:col3', 'tbl2:row16:col4'])
- dropped unlinked row (NIL): 'pituitary/thymus' — extend the ontology if this is a real PK parameter (source ['tbl2:row17:col1', 'tbl2:row17:col2', 'tbl2:row17:col4'])
- dropped unlinked row (NIL): 'fetus/mammary gland' — extend the ontology if this is a real PK parameter (source ['tbl2:row18:col1', 'tbl2:row18:col2', 'tbl2:row18:col3', 'tbl2:row18:col4'])
- dropped unlinked row (NIL): 'fetus/thyroid' — extend the ontology if this is a real PK parameter (source ['tbl2:row19:col1', 'tbl2:row19:col2', 'tbl2:row19:col3', 'tbl2:row19:col4'])
- dropped unlinked row (NIL): 'AF/brain' — extend the ontology if this is a real PK parameter (source ['tbl2:row20:col1', 'tbl2:row20:col2', 'tbl2:row20:col4'])
- dropped unlinked row (NIL): 'brain/thyroid' — extend the ontology if this is a real PK parameter (source ['tbl2:row21:col1', 'tbl2:row21:col2', 'tbl2:row21:col4'])
- salvaged Q57 ('half-life'=10) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=2,2',5,5'-Tetrachlorobiphenyl
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- molar mass: none of 1 PubChem candidate(s) is "2,2',5,5'-Tetrachlorobiphenyl" (LLM) — left in mass units
- molar mass: none found for "2,2',5,5'-Tetrachlorobiphenyl" — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (C5 dimensioned parameter(s) without a unit: Q307 — no SI value to build from)

**Extraction notes:**
- companion parameter table 1 transcribed (26 record(s))
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (5/10 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[af/brain]` |  | 0.982 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fetus/mammary gland]` |  | -0.099 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life]` | 10 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ovary/ms].parameter_id` | Q43 | Q410 | mismatch |
| `gpt-oss-120b` | `parameters[pituitary/ms]` | 0.784 |  | only_one_extracted |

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
| C5_unit_missing_Q307 | fail | [mass] / [time] | R | ['tbl2:row6:col1', 'tbl2:row6:col2', 'tbl2:row6:col4'] |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_modelica.zip" download>D_2255Tetrachlorobiphenyl_Adamu2025_reference_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_fmi.zip" download>D_2255Tetrachlorobiphenyl_Adamu2025_reference_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_matlab.zip" download>D_2255Tetrachlorobiphenyl_Adamu2025_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_sbml.zip" download>D_2255Tetrachlorobiphenyl_Adamu2025_reference_sbml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_cellml.zip" download>D_2255Tetrachlorobiphenyl_Adamu2025_reference_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | dosing | `adminMass` | 1.099e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 8.64e+05 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Adamu Y, Adamcakova-Dodd A, Jing X, May D, Thorne PS. Maternal-Fetal Transfer and Toxicokinetics of 2,2',5,5'-Tetrachlorobiphenyl, [14C]-PCB52, Following Intratracheal Administration. Chemical research in toxicology 38(11):1944–1960 (2025). [doi:10.1021/acs.chemrestox.5c00265](https://doi.org/10.1021/acs.chemrestox.5c00265)

**This record:** Pharmacolibrary, model `D_2255Tetrachlorobiphenyl_Adamu2025_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference>

```bibtex
@misc{pharmacolibrary_D2255TetrachlorobiphenylAdamu2025reference,
  title  = {{Pharmacolibrary model D_2255Tetrachlorobiphenyl_Adamu2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference},
  note   = {Parameters from doi:10.1021/acs.chemrestox.5c00265},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

<dbs-fmusim paramsurl="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_2255_tetrachlorobiphenyl/D_2255Tetrachlorobiphenyl_Adamu2025_reference/D_2255Tetrachlorobiphenyl_Adamu2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `D_2255Tetrachlorobiphenyl_Adamu2025_reference_params.json` · controls `D_2255Tetrachlorobiphenyl_Adamu2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B2255_tetrachlorobiphenyl%5D%20D_2255Tetrachlorobiphenyl_Adamu2025_reference&amp;body=Drug%3A%202255_tetrachlorobiphenyl%0ARecord%3A%20D_2255Tetrachlorobiphenyl_Adamu2025_reference%0APaper%3A%20Adamu_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_2255_tetrachlorobiphenyl%2FD_2255Tetrachlorobiphenyl_Adamu2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 10:19 UTC</sub>
