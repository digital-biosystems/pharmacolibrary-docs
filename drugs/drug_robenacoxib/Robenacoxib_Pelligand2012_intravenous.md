<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;robenacoxib&quot;,&quot;href&quot;:&quot;drugs/drug_robenacoxib/&quot;},{&quot;label&quot;:&quot;Pelligand_2012 \u00b7 intravenous&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Robenacoxib_Pelligand2012_intravenous&quot;,&quot;label&quot;:&quot;Pelligand_2012_intravenous&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Robenacoxib_Pelligand2012_oral&quot;,&quot;label&quot;:&quot;Pelligand_2012_oral&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_oral.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Robenacoxib_Pelligand2012_subcutaneous&quot;,&quot;label&quot;:&quot;Pelligand_2012_subcutaneous&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_subcutaneous.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Robenacoxib_Pelligand2015_reference&quot;,&quot;label&quot;:&quot;Pelligand_2015_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_robenacoxib/Robenacoxib_Pelligand2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# robenacoxib — `Robenacoxib_Pelligand2012_intravenous`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM popPK screen).">cat</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="robenacoxib" model-id="Robenacoxib_Pelligand2012_intravenous" status="extracted" stale="false" population="cats with tissue cage model of inflammation" measured-compound="robenacoxib" parameterization="mechanistic" topology="1C"></div>

## Citation
Pelligand L, King JN, Toutain PL, Elliott J, Lees P. Pharmacokinetic/pharmacodynamic modelling of robenacoxib in a feline tissue cage model of inflammation. Journal of veterinary pharmacology and therapeutics 35(1):19–32 (2012).
  ·  DOI: [10.1111/j.1365-2885.2011.01288.x](https://doi.org/10.1111/j.1365-2885.2011.01288.x)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** cats with tissue cage model of inflammation · condition acute inflammation (tissue cage model) · age group adult.

**Dosing:** 2, 6 mg/kg (iv and sc); mg (oral), iv, sc, oral, single.

> **Species: cat.** This record comes from an animal study (cat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM popPK screen).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous.svg" alt="Robenacoxib_Pelligand2012_intravenous diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cmax_robenacoxib auclast_robenacoxib auc_robenacoxib mrt_robenacoxib t1_2z_robenacoxib cl_robenacoxib v_robenacoxib vss_robenacoxib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| C_0 or C_max (ng/mL) | Cmax | 9091 | ng/mL |
| AUC_last (dose norm) (ng·h/L) | AUClast | 1864 | ng·h/L |
| AUC_inf (dose norm) (ng·h/L) | AUC∞ | 1866 | ng·h/L |
| MRT (h) | MRT | 0.361 | h |
| Elimination t_1/2 (h) | t1/2z | 0.843 | h |
| CL or CL_F (L/kg/h) | CL | 0.54 | L/kg/h |
| Vd or Vd_F (L/kg) | V | 0.69 | L/kg |
| V_ss (L/kg) | Vss | 0.19 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.214). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM popPK screen).">cat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on how the model is parameterised: this record has mechanistic, the second reading apparent; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| C_0 or C_max (ng/mL) | `Q32` · Cmax | 9091 | ng/mL | 0.009091 | kg/m3 | ng/ml | llm_confirmed (0.6) | Pelligand_2012_table_1:row2:col1 |
| AUC_last (dose norm) (ng·h/L) | `Q74` · AUClast | 1864 | ng·h/L | 0.00671 | kg*s/m3 | (h·ng)/l | space_fold (0.95) | Pelligand_2012_table_1:row3:col1 |
| AUC_inf (dose norm) (ng·h/L) | `Q17` · AUC∞ | 1866 | ng·h/L | 0.006718 | kg*s/m3 | (h·ng)/l | space_fold (0.95) | Pelligand_2012_table_1:row4:col1 |
| MRT (h) | `Q53` · MRT | 0.361 | h | 1300 | s | h | exact (1) | Pelligand_2012_table_1:row5:col1 |
| Elimination t_1/2 (h) | `Q57` · t1/2z | 0.843 | h | 3035 | s | h | exact (1) | Pelligand_2012_table_1:row6:col1 |
| CL or CL_F (L/kg/h) | `Q22` · CL | 0.54 | L/kg/h | 1.05e-05 | m3/s | l/(h·kg) | llm_confirmed (0.6) | Pelligand_2012_table_1:row7:col1 |
| Vd or Vd_F (L/kg) | `Q61` · V | 0.69 | L/kg | 0.0483 | m3 | l/kg | llm_confirmed (0.6) | Pelligand_2012_table_1:row8:col1 |
| V_ss (L/kg) | `Q65` · Vss | 0.19 | L/kg | 0.0133 | m3 | l/kg | exact (1) | Pelligand_2012_table_1:row9:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Dose (mg/kg)' — extend the ontology if this is a real PK parameter (source ['Pelligand_2012_table_1:row0:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=robenacoxib
- population split: 'intravenous (n = 7)' subgroup of Pelligand_2012 (paper reports 3 populations: intravenous (n = 7), oral (n = 6), subcutaneous (n = 8))

**Extraction notes:**
- table Pelligand_2012_table_2: unparsed_numeric_cell
- final table tab_1: no supported point estimates; targeted recovery unresolved
- companion parameter table 1 transcribed (27 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.214 (3/14 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[apparent clearance]` |  | 0.54 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc_inf (dose norm)]` | 1866 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc_last (dose norm)]` | 1864 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[blood clearance]` |  | 0.54 | only_one_extracted |
| `gpt-oss-120b` | `parameters[c_0 or c_max]` | 9091 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl or cl_f]` | 0.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination t_1/2]` | 0.843 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt]` | 0.361 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v_ss]` | 0.19 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd or vd_f]` | 0.69 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Pelligand_2012_table_1:row4:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Pelligand_2012_table_1:row7:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Pelligand_2012_table_1:row2:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['Pelligand_2012_table_1:row5:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Pelligand_2012_table_1:row6:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Pelligand_2012_table_1:row8:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Pelligand_2012_table_1:row9:col1'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  | ['Pelligand_2012_table_1:row3:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.54 | ['Pelligand_2012_table_1:row7:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 37.8 L/h | ['Pelligand_2012_table_1:row7:col1'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 48.3 L | ['Pelligand_2012_table_1:row8:col1'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 13.3 L | ['Pelligand_2012_table_1:row9:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_modelica.zip" download>Robenacoxib_Pelligand2012_intravenous_modelica.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_fmi.zip" download>Robenacoxib_Pelligand2012_intravenous_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_matlab.zip" download>Robenacoxib_Pelligand2012_intravenous_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_matlab_simbio.zip" download>Robenacoxib_Pelligand2012_intravenous_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_sbml.zip" download>Robenacoxib_Pelligand2012_intravenous_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_cellml.zip" download>Robenacoxib_Pelligand2012_intravenous_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_nlmixr2.zip" download>Robenacoxib_Pelligand2012_intravenous_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-17).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3273 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 1.05e-05 | m3/s |
| input | model | `VdPerKg` | 0.00069 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Pelligand L, King JN, Toutain PL, Elliott J, Lees P. Pharmacokinetic/pharmacodynamic modelling of robenacoxib in a feline tissue cage model of inflammation. Journal of veterinary pharmacology and therapeutics 35(1):19–32 (2012). [doi:10.1111/j.1365-2885.2011.01288.x](https://doi.org/10.1111/j.1365-2885.2011.01288.x)

**This record:** Pharmacolibrary, model `Robenacoxib_Pelligand2012_intravenous`. <https://pharmacolibrary.github.io/#/drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous>

```bibtex
@misc{pharmacolibrary_RobenacoxibPelligand2012intravenous,
  title  = {{Pharmacolibrary model Robenacoxib_Pelligand2012_intravenous}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous},
  note   = {Parameters from doi:10.1111/j.1365-2885.2011.01288.x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_robenacoxib/Robenacoxib_Pelligand2012_intravenous/Robenacoxib_Pelligand2012_intravenous_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Robenacoxib_Pelligand2012_intravenous_params.json` · controls `Robenacoxib_Pelligand2012_intravenous_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brobenacoxib%5D%20Robenacoxib_Pelligand2012_intravenous&amp;body=Drug%3A%20robenacoxib%0ARecord%3A%20Robenacoxib_Pelligand2012_intravenous%0APaper%3A%20Pelligand_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_robenacoxib%2FRobenacoxib_Pelligand2012_intravenous%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-17 09:10 UTC</sub>
