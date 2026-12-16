<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;tipifarnib&quot;,&quot;href&quot;:&quot;drugs/drug_tipifarnib/&quot;},{&quot;label&quot;:&quot;PerezRuixo_2002_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tipifarnib_PerezRuixo2002_reference&quot;,&quot;label&quot;:&quot;PerezRuixo_2002_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tipifarnib — `Tipifarnib_PerezRuixo2002_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T3_topology_template; t6_deviations (+1 more).

<div class="pk-model-meta" hidden drug="tipifarnib" model-id="Tipifarnib_PerezRuixo2002_reference" status="needs_review" stale="false" population="healthy volunteers and cancer patients" measured-compound="Zarnestra" parameterization="mechanistic" topology="2C"></div>

## Citation
Juan Jose Perez Ruixo, Vladimir Piotrovsky, Kenneth H. Cowan, Louis Weiner, Cornelis J.A. Punt, Martine Piccart. Population Pharmacokinetic Analysis of Zarnestra Using Data From Phase I Clinical Trials. PAGE 11 (2002) (2002).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers and cancer patients · condition cancer · age group adult.

## Model

**Structure:** 3-compartment, oral mammillary model — template `PK_3C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference.svg" alt="Tipifarnib_PerezRuixo2002_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_zarnestra v1_zarnestra q_zarnestra v2_zarnestra q3_zarnestra v3_zarnestra kabs_zarnestra d1_zarnestra fab_zarnestra tlag_zarnestra"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/h) | CL | 22.6 | L/h |
| Vc (L) | V1 | 66.4 | L |
| Q2 (L/h) | Q | 3.49 | L/h |
| V2 (L) | V2 | 105 | L |
| Q3 (L/h) | Q3 | 20.7 | L/h |
| V3 (L) | V3 | 27.6 | L |
| Ka (1/h) | kabs | 1.21 | 1/h |
| D (h) | D1 | 0.84 | h |
| F (%) | Fab | 0.35 | % |
| Lag (h) | tlag | 0.08 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.867). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T3_topology_template; t6_deviations (+1 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — tipifarnib: CL 22.6 L/h, V1 66.4 L, Q 3.49 L/h, V2 105 L, Q3 20.7 L/h, V3 27.6 L, kabs 1.21 1/h, D1 0.84 h, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Zarnestra, the second reading tipifarnib; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 22.6 | L/h | 6.278e-06 | m3/s | l/h | exact (1) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| Vc (L) | `Q63` · V1 | 66.4 | L | 0.0664 | m3 | l | exact (1) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| Q2 (L/h) | `Q30` · Q | 3.49 | L/h | 9.694e-07 | m3/s | l/h | special_case (0.95) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| V2 (L) | `Q64` · V2 | 105 | L | 0.105 | m3 | l | exact (1) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| Q3 (L/h) | `Q308` · Q3 | 20.7 | L/h | 5.75e-06 | m3/s | l/h | exact (1) | PerezRuixo_2002_PAGE:abstract |
| V3 (L) | `Q77` · V3 | 27.6 | L | 0.0276 | m3 | l | exact (1) | PerezRuixo_2002_PAGE:abstract |
| Ka (1/h) | `Q49` · kabs | 1.21 | 1/h | 0.0003361 | 1/s | 1/h | exact (1) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| D (h) | `Q310` · D1 | 0.84 | h | 3024 | s | h | exact (1) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| F (%) | `Q40` · Fab | 0.35 | % |  |  |  | exact (1) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |
| Lag (h) | `Q83` · tlag | 0.08 | h | 288 | s | h | llm (0.6) | PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract, PerezRuixo_2002_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `topology_from_parameters`: topology 2C but the record's peripheral parameters describe 3 compartment(s) — built as 3C

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Zarnestra
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in PerezRuixo_2002_PAGE_metadata.yaml (24 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.867 (13/15 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Zarnestra | tipifarnib | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Zarnestra | tipifarnib | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q310 | pass | [time] |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['PerezRuixo_2002_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 22.6 | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 22.6 L/h | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 66.4 L | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 105 L | ['PerezRuixo_2002_PAGE:abstract', 'PerezRuixo_2002_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=Zarnestra) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | 2C → PK_2C* | PK_3C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | topology_from_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.867 (13 of 15 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.867 | cross-check contradicted by a second reader: verdict disputed; agreement 0.867 (13 of 15 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_modelica.zip" download>Tipifarnib_PerezRuixo2002_reference_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_fmi.zip" download>Tipifarnib_PerezRuixo2002_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_3C_enteral.fmu" download>PK_3C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_matlab.zip" download>Tipifarnib_PerezRuixo2002_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_matlab_simbio.zip" download>Tipifarnib_PerezRuixo2002_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_sbml.zip" download>Tipifarnib_PerezRuixo2002_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_cellml.zip" download>Tipifarnib_PerezRuixo2002_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_nlmixr2.zip" download>Tipifarnib_PerezRuixo2002_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4894 | kg/mol |
| input | dosing | `F` | 0.35 | 1 |
| input | dosing | `Tlag` | 288 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 6.278e-06 | m3/s |
| input | model | `VdPerKg` | 0.0009486 | m3/kg |
| input | model | `Vdp2PerKg` | 0.0003943 | m3/kg |
| input | model | `VdpPerKg` | 0.0015 | m3/kg |
| input | model | `k12` | 9.694e-07 | m3/s |
| input | model | `k13` | 5.75e-06 | m3/s |
| input | model | `k21` | 9.694e-07 | m3/s |
| input | model | `k31` | 5.75e-06 | m3/s |
| input | model | `ka` | 0.0003361 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Juan Jose Perez Ruixo, Vladimir Piotrovsky, Kenneth H. Cowan, Louis Weiner, Cornelis J.A. Punt, Martine Piccart. Population Pharmacokinetic Analysis of Zarnestra Using Data From Phase I Clinical Trials. PAGE 11 (2002) (2002).

**This record:** Pharmacolibrary, model `Tipifarnib_PerezRuixo2002_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference>

```bibtex
@misc{pharmacolibrary_TipifarnibPerezRuixo2002reference,
  title  = {{Pharmacolibrary model Tipifarnib_PerezRuixo2002_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 1.21 /h, lag 4.8 min, F 0.35). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_params.json" metaurl="assets/fmu/PK_3C_enteral.vr.json" wasmurl="assets/fmu/PK_3C_enteral.js" controlsurl="drugs/drug_tipifarnib/Tipifarnib_PerezRuixo2002_reference/Tipifarnib_PerezRuixo2002_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C_enteral` · parameters `Tipifarnib_PerezRuixo2002_reference_params.json` · controls `Tipifarnib_PerezRuixo2002_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btipifarnib%5D%20Tipifarnib_PerezRuixo2002_reference&amp;body=Drug%3A%20tipifarnib%0ARecord%3A%20Tipifarnib_PerezRuixo2002_reference%0APaper%3A%20PerezRuixo_2002_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tipifarnib%2FTipifarnib_PerezRuixo2002_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 08:31 UTC</sub>
