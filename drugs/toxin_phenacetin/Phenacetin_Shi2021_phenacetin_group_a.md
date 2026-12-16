<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Synthetic toxins&quot;,&quot;href&quot;:&quot;toxins/SYN.md&quot;},{&quot;label&quot;:&quot;Phenacetin&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/&quot;},{&quot;label&quot;:&quot;Shi_2021 \u00b7 phenacetin_group_a&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Phenacetin_Shi2021_phenacetin_group_a&quot;,&quot;label&quot;:&quot;Shi_2021_phenacetin_group_a&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Phenacetin_Shi2021_phenacetin_group_b&quot;,&quot;label&quot;:&quot;Shi_2021_phenacetin_group_b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_b.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Shi2021_phenacetin_group_c&quot;,&quot;label&quot;:&quot;Shi_2021_phenacetin_group_c&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_c.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Xu2013_control&quot;,&quot;label&quot;:&quot;Xu_2013_control&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Xu2013_control.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Xu2013_multiple_dose&quot;,&quot;label&quot;:&quot;Xu_2013_multiple_dose&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Phenacetin — `Phenacetin_Shi2021_phenacetin_group_a`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Phenacetin AUC(0-t) and AUC(0-∞) values of 9010.48 and 9037.90 use incompatible units that prevented unit conversion.

<div class="pk-model-meta" hidden drug="Phenacetin" model-id="Phenacetin_Shi2021_phenacetin_group_a" status="needs_review" stale="false" population="rats" measured-compound="Phenacetin" parameterization="apparent" topology="1C"></div>

## Citation
Shi Y, Meng D, Wang S, Geng P, Xu T, Zhou Q et al. Effects of Avitinib on CYP450 Enzyme Activity in vitro and in vivo in Rats. Drug design, development and therapy 15:3661–3673 (2021).
  ·  DOI: [10.2147/DDDT.S323186](https://doi.org/10.2147/DDDT.S323186)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** rats · condition experimental · age group adult · n = 18.

**Dosing:** 2100 mg, oral, multiple, every 24 h.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a.svg" alt="Phenacetin_Shi2021_phenacetin_group_a diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mrt_phenacetin t1_2z_phenacetin tmax_phenacetin v_f_phenacetin cl_f_phenacetin cmax_phenacetin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| MRT(0-t) (h) | MRT | 1.96 | h |
| t1/2z (h) | t1/2z | 0.84 | h |
| Tmax (h) | tmax | 1.17 | h |
| Vz/F (L/kg) | V/F | 1.48 | L/kg |
| CLz/F(L/h/kg/) | CL/F | 1.23 | L/h/kg/ |
| Cmax (μg/L) | Cmax | 3320.91 | μg/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Phenacetin AUC(0-t) and AUC(0-∞) values of 9010.48 and 9037.90 use incompatible units that prevented unit conversion.**

The record lists Mean Residence Time (MRT) as 1.96 h and terminal half-life (t1/2z) as 0.84 h, yet the associated area under the curve parameters could not be processed. Specifically, the units for AUC(0-t) (9010.48) and AUC(0-∞) (9037.90) were identified as invalid for their parameter codes, making them impossible to convert to standard SI units. This unit mismatch resulted in the record being held back for review rather than publication. Extracted — phenacetin: MRT 1.96 h, t1/2z 0.84 h, tmax 1.17 h, V/F 1.48 L/kg, CL/F 1.23 L/h/kg/, Cmax 3.32e+03 μg/L.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| MRT(0-t) (h) | `Q53` · MRT | 1.96 | h | 7056 | s | h | space_fold (0.95) | Shi_2021_table_2:row3:col1 |
| t1/2z (h) | `Q57` · t1/2z | 0.84 | h | 3024 | s | h | half_life_rule (0.95) | Shi_2021_table_2:row5:col1 |
| Tmax (h) | `Q56` · tmax | 1.17 | h | 4212 | s | h | exact (1) | Shi_2021_table_2:row6:col1 |
| Vz/F (L/kg) | `Q76` · V/F | 1.48 | L/kg | 0.1036 | m3 | l/kg | exact (1) | Shi_2021_table_2:row7:col1 |
| CLz/F(L/h/kg/) | `Q27` · CL/F | 1.23 | L/h/kg/ | 2.392e-05 | m3/s | (h·l)/kg | llm_corrected (0.6) | Shi_2021_table_2:row8:col1 |
| Cmax (μg/L) | `Q32` · Cmax | 3320.91 | μg/L | 0.003321 | kg/m3 | µg/l | exact (1) | Shi_2021_table_2:row9:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- unit_dimension_mismatch: 'AUC(0-t) (μg/h*L)' → Q88 (unit '[mass] * [length] ** 3 / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'AUC(0-t) (μg/h*L)' left out of the parameters: its unit 'μg/h*L' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'AUC(0-∞) (μg/h*L)' → Q88 (unit '[mass] * [length] ** 3 / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'AUC(0-∞) (μg/h*L)' left out of the parameters: its unit 'μg/h*L' cannot be Q88 (AUC) — see dimension_conflicts
- dropped duplicate Q53 ('MRT(0-∞) (h)', value '1.98') — already have one for this compound
- unit_dimension_unknown: 'L/h/kg/' (CL/F)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Phenacetin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- population split: 'phenacetin / group a' subgroup of Shi_2021 (paper reports 3 populations: phenacetin / group a, phenacetin / group b, phenacetin / group c)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (parameter(s) whose unit cannot belong to their code left out: 'AUC(0-t) (μg/h*L)' 9010.48 μg/h*L ≠ Q88; 'AUC(0-∞) (μg/h*L)' 9037.90 μg/h*L ≠ Q88)

**Extraction notes:**
- companion parameter table 2 transcribed (54 record(s))
- companion parameter table 3 transcribed (54 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (10/10 fields) | none |

_All readers agree on the compared fields of this record._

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
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Shi_2021_table_2:row9:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['Shi_2021_table_2:row3:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Shi_2021_table_2:row6:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Shi_2021_table_2:row5:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Shi_2021_table_2:row7:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 86.1 L/h | ['Shi_2021_table_2:row8:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 104 L | ['Shi_2021_table_2:row7:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_modelica.zip" download>Phenacetin_Shi2021_phenacetin_group_a_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_fmi.zip" download>Phenacetin_Shi2021_phenacetin_group_a_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_matlab.zip" download>Phenacetin_Shi2021_phenacetin_group_a_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_matlab_simbio.zip" download>Phenacetin_Shi2021_phenacetin_group_a_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_sbml.zip" download>Phenacetin_Shi2021_phenacetin_group_a_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_cellml.zip" download>Phenacetin_Shi2021_phenacetin_group_a_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_nlmixr2.zip" download>Phenacetin_Shi2021_phenacetin_group_a_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1792 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0021 | kg |
| input | model | `Cl` | 2.392e-05 | m3/s |
| input | model | `VdPerKg` | 0.00148 | m3/kg |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Shi Y, Meng D, Wang S, Geng P, Xu T, Zhou Q et al. Effects of Avitinib on CYP450 Enzyme Activity in vitro and in vivo in Rats. Drug design, development and therapy 15:3661–3673 (2021). [doi:10.2147/DDDT.S323186](https://doi.org/10.2147/DDDT.S323186)

**This record:** Pharmacolibrary, model `Phenacetin_Shi2021_phenacetin_group_a`. <https://pharmacolibrary.github.io/#/drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a>

```bibtex
@misc{pharmacolibrary_PhenacetinShi2021phenacetingroupa,
  title  = {{Pharmacolibrary model Phenacetin_Shi2021_phenacetin_group_a}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a},
  note   = {Parameters from doi:10.2147/DDDT.S323186},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: oral** — 2100 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Dose in the paper: 2100 mg.

<dbs-fmusim paramsurl="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a/Phenacetin_Shi2021_phenacetin_group_a_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Phenacetin_Shi2021_phenacetin_group_a_params.json` · controls `Phenacetin_Shi2021_phenacetin_group_a_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenacetin%5D%20Phenacetin_Shi2021_phenacetin_group_a&amp;body=Drug%3A%20phenacetin%0ARecord%3A%20Phenacetin_Shi2021_phenacetin_group_a%0APaper%3A%20Shi_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phenacetin%2FPhenacetin_Shi2021_phenacetin_group_a%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 20:16 UTC</sub>
