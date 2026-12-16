<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07X&quot;,&quot;href&quot;:&quot;atc/N07X.md&quot;},{&quot;label&quot;:&quot;riluzole&quot;,&quot;href&quot;:&quot;drugs/drug_riluzole/&quot;},{&quot;label&quot;:&quot;DelBene_2012_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Riluzole_Liu2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Liu_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_riluzole/Riluzole_Liu2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Riluzole_DelBene2012_reference&quot;,&quot;label&quot;:&quot;DelBene_2012_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_riluzole/Riluzole_DelBene2012_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Riluzole_Nguyen2021_reference&quot;,&quot;label&quot;:&quot;Nguyen_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_riluzole/Riluzole_Nguyen2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhao_2016_FMP_blue_fluorescence&quot;,&quot;label&quot;:&quot;Zhao_2016 \u00b7 FMP blue fluorescence&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_riluzole/pd_Zhao_2016_FMP_blue_fluorescence.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# riluzole — `Riluzole_DelBene2012_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T3_topology_template.

<div class="pk-model-meta" hidden drug="riluzole" model-id="Riluzole_DelBene2012_reference" status="needs_review" stale="false" population="healthy volunteers" measured-compound="riluzole" parameterization="apparent" topology="1C"></div>

## Citation
F. Del Bene, M. Germani, F. Fiorentini, M. Rocchetti, P. Bettica. Population pharmacokinetic analysis in healthy volunteers treated with different oral formulations of riluzole. PAGE 21 (2012) (2012).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference.svg" alt="Riluzole_DelBene2012_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_riluzole v2_f_riluzole v3_f_riluzole q_f_riluzole d1_riluzole kabs_riluzole cmax_riluzole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F | CL/F | 55.5 | L/h |
| V2/F | V2/F | 154 | L |
| V3/F | V3/F | 208 | L |
| Q/F | Q/F | 42.5 | L/h |
| D1 | D1 | 0.269 | h |
| ka,test | kabs | 18.5 | h-1 |
| median Cmax value | Cmax | 303 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.833). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T3_topology_template.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — riluzole: CL/F 55.5 L/h, V2/F 154 L, V3/F 208 L, Q/F 42.5 L/h, D1 0.269 h, kabs 18.5 h-1, Cmax 303 ng/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of alag1test: this record has none, the second reading 0.065; it also differs on 1 more field. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F | `Q27` · CL/F | 55.5 | L/h | 1.542e-05 | m3/s | l/h | exact (1) | DelBene_2012_PAGE:abstract |
| V2/F | `Q82` · V2/F | 154 | L | 0.154 | m3 | l | exact (1) | DelBene_2012_PAGE:abstract |
| V3/F | `Q78` · V3/F | 208 | L | 0.208 | m3 | l | exact (1) | DelBene_2012_PAGE:abstract |
| Q/F | `Q69` · Q/F | 42.5 | L/h | 1.181e-05 | m3/s | l/h | exact (1) | DelBene_2012_PAGE:abstract |
| D1 | `Q310` · D1 | 0.269 | h | 968.4 | s | h | exact (1) | DelBene_2012_PAGE:abstract |
| ka,test | `Q49` · kabs | 18.5 | h-1 | 0.005139 | 1/s | 1/h | llm_confirmed (0.6) | DelBene_2012_PAGE:abstract |
| median Cmax value | `Q32` · Cmax | 303 | ng/mL | 0.000303 | kg/m3 | ng/ml | llm_confirmed (0.6) | DelBene_2012_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- dropped duplicate Q49 ('ka,ref', value 8.22) — already have one for this compound
- dropped unlinked row (NIL): 'ALAG1test' — extend the ontology if this is a real PK parameter (source ['DelBene_2012_PAGE:abstract'])
- dropped PD-category row 'ALAG1ref' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['DelBene_2012_PAGE:abstract'])
- dropped unlinked row (NIL): 'median values for 50 mg' — extend the ontology if this is a real PK parameter (source ['DelBene_2012_PAGE:abstract'])
- dropped unlinked row (NIL): 'median values for 100 mg' — extend the ontology if this is a real PK parameter (source ['DelBene_2012_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=riluzole
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- nonmem_v2_central: 'V2/F' read as the central volume and 'V3/F' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in DelBene_2012_PAGE_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.833 (10/12 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[alag1test]` |  | 0.065 | only_one_extracted |
| `gpt-oss-120b` | `parameters[median cmax value]` | 303 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['DelBene_2012_PAGE:abstract'] |
| C5_dimension_Q310 | pass | [time] |  | ['DelBene_2012_PAGE:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['DelBene_2012_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['DelBene_2012_PAGE:abstract'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['DelBene_2012_PAGE:abstract'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['DelBene_2012_PAGE:abstract'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['DelBene_2012_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 55.5 L/h | ['DelBene_2012_PAGE:abstract'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 154 L | ['DelBene_2012_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=riluzole) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | pass |  | verdict partial; agreement 0.833 (10 of 12 compared fields agree, 2 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.833 | a second reader did not contradict the extraction |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_modelica.zip" download>Riluzole_DelBene2012_reference_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_fmi.zip" download>Riluzole_DelBene2012_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_matlab.zip" download>Riluzole_DelBene2012_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_matlab_simbio.zip" download>Riluzole_DelBene2012_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_sbml.zip" download>Riluzole_DelBene2012_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_cellml.zip" download>Riluzole_DelBene2012_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_nlmixr2.zip" download>Riluzole_DelBene2012_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2342 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.542e-05 | m3/s |
| input | model | `VdPerKg` | 0.0022 | m3/kg |
| input | model | `VdpPerKg` | 0.002971 | m3/kg |
| input | model | `k12` | 1.181e-05 | m3/s |
| input | model | `k21` | 1.181e-05 | m3/s |
| input | model | `ka` | 0.005139 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): F. Del Bene, M. Germani, F. Fiorentini, M. Rocchetti, P. Bettica. Population pharmacokinetic analysis in healthy volunteers treated with different oral formulations of riluzole. PAGE 21 (2012) (2012).

**This record:** Pharmacolibrary, model `Riluzole_DelBene2012_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_riluzole/Riluzole_DelBene2012_reference>

```bibtex
@misc{pharmacolibrary_RiluzoleDelBene2012reference,
  title  = {{Pharmacolibrary model Riluzole_DelBene2012_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_riluzole/Riluzole_DelBene2012_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 18.5 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 100 mg oral (N07XX02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_riluzole/Riluzole_DelBene2012_reference/Riluzole_DelBene2012_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Riluzole_DelBene2012_reference_params.json` · controls `Riluzole_DelBene2012_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Briluzole%5D%20Riluzole_DelBene2012_reference&amp;body=Drug%3A%20riluzole%0ARecord%3A%20Riluzole_DelBene2012_reference%0APaper%3A%20DelBene_2012_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_riluzole%2FRiluzole_DelBene2012_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 01:33 UTC</sub>
