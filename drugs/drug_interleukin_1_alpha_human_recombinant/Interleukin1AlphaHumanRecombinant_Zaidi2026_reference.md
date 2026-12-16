<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Interleukin-1 alpha, human recombinant&quot;,&quot;href&quot;:&quot;drugs/drug_interleukin_1_alpha_human_recombinant/&quot;},{&quot;label&quot;:&quot;Zaidi_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Interleukin1AlphaHumanRecombinant_Zaidi2026_pbpk_studies&quot;,&quot;label&quot;:&quot;Zaidi_2026_pbpk_studies&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_pbpk_studies.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Interleukin1AlphaHumanRecombinant_Zaidi2026_poppk_studies&quot;,&quot;label&quot;:&quot;Zaidi_2026_poppk_studies&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_poppk_studies.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Interleukin1AlphaHumanRecombinant_Zaidi2026_reference&quot;,&quot;label&quot;:&quot;Zaidi_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Interleukin-1 alpha, human recombinant — `Interleukin1AlphaHumanRecombinant_Zaidi2026_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Interleukin-1 alpha, human recombinant" model-id="Interleukin1AlphaHumanRecombinant_Zaidi2026_reference" status="extracted" stale="false" population="pregnant women" measured-compound="interleukin-1 alpha" parameterization="mechanistic" topology="2C"></div>

## Citation
Zaidi SS, Abbasi MY, Ganapaneni S, Quinney SK. Pharmacometric modeling of opioid disposition in pregnancy: a systematic review of PopPK and PBPK approaches, model limitations, and future directions. Frontiers in pharmacology 17:1789714 (2026).
  ·  DOI: [10.3389/fphar.2026.1789714](https://doi.org/10.3389/fphar.2026.1789714)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pregnant women · condition pregnancy · age group adult.

**Dosed compound ≠ measured compound:** dosed interleukin-1 alpha, human recombinant, measured interleukin-1 alpha.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference.svg" alt="Interleukin1AlphaHumanRecombinant_Zaidi2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_interleukin_1_alpha v1_interleukin_1_alpha v2_interleukin_1_alpha q_interleukin_1_alpha"></div>

| label | parameter | value | unit |
|---|---|---|---|
| clearance | CL | 0.92 | L/min |
| central volume of distribution | V1 | 95 | L |
| peripheral volume of distribution | V2 | 100 | L |
| inter-compartmental clearance | Q | 2.45 | L/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.778). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has interleukin-1 alpha, human recombinant, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| clearance | `Q22` · CL | 0.92 | L/min | 1.533e-05 | m3/s | L/h | exact (1) | Zaidi_2026:other_prose |
| central volume of distribution | `Q63` · V1 | 95 | L | 0.095 | m3 | L | boundary_compartment (0.9) | Zaidi_2026:other_prose |
| peripheral volume of distribution | `Q64` · V2 | 100 | L | 0.1 | m3 | L | boundary_compartment (0.9) | Zaidi_2026:other_prose |
| inter-compartmental clearance | `Q30` · Q | 2.45 | L/min | 4.083e-05 | m3/s | L/h | boundary (0.8) | Zaidi_2026:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Methadone (R/S stereoisomers) | Q46 | llm |

## Departures & gaps

**Interpretation flags:**
- column 'limitations of the model' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'validation criteria' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'primary finding' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'model type/platform' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Buprenorphine' — extend the ontology if this is a real PK parameter (source ['T3:row1:col4', 'T3:row2:col3', 'T3:row2:col4'])
- dropped unlinked row (NIL): 'Methadone' — extend the ontology if this is a real PK parameter (source ['T3:row3:col3'])
- dropped unlinked row (NIL): 'Fentanyl' — extend the ontology if this is a real PK parameter (source ['T3:row6:col3', 'T3:row6:col5', 'T3:row7:col2'])
- dropped unlinked row (NIL): 'Oxycodone' — extend the ontology if this is a real PK parameter (source ['T3:row8:col3', 'T3:row8:col4'])
- dropped unlinked row (NIL): 'Codeine/Morphine' — extend the ontology if this is a real PK parameter (source ['T3:row9:col3'])
- dropped duplicate Q46 ('Sufentanil', value None) — already have one for this compound
- table mostly unlinked (5/7 table-cell rows NIL) — likely the wrong table was located, not 2 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q22 ('clearance'=0.92) from results prose — parameter table was unreadable
- salvaged Q63 ('central volume of distribution'=95) from results prose — parameter table was unreadable
- salvaged Q64 ('peripheral volume of distribution'=100) from results prose — parameter table was unreadable
- salvaged Q30 ('inter-compartmental clearance'=2.45) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=interleukin-1 alpha
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- base model from table(s) without population columns (T3, Zaidi_2026:other_prose); populations pbpk studies, poppk studies kept as separate records
- molar mass: no plausible PubChem entry for 'interleukin-1 alpha' ('interleukin_1_alpha_human_recombinant') — left in mass units
- molar mass: none found for 'interleukin_1_alpha_human_recombinant' — its concentrations stay mass-only
- molar mass: none found for 'interleukin-1 alpha' — its concentrations stay mass-only

**Extraction notes:**
- table Zaidi_2026_table_2: units_need_context
- companion parameter table 2 transcribed (18 record(s))
- table Zaidi_2026_table_1: no_numeric_grid
- companion parameter table 1 transcribed (0 record(s))
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.778 (7/9 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | interleukin-1 alpha, human recombinant | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | interleukin-1 alpha, human recombinant | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.92 | ['Zaidi_2026:other_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 55.2 L/h | ['Zaidi_2026:other_prose'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 95 L | ['Zaidi_2026:other_prose'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 100 L | ['Zaidi_2026:other_prose'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_modelica.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_fmi.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_matlab.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_matlab_simbio.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_sbml.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_cellml.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_nlmixr2.zip" download>Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 1.533e-05 | m3/s |
| input | model | `VdPerKg` | 0.001357 | m3/kg |
| input | model | `VdpPerKg` | 0.001429 | m3/kg |
| input | model | `k12` | 4.083e-05 | m3/s |
| input | model | `k21` | 4.083e-05 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Zaidi SS, Abbasi MY, Ganapaneni S, Quinney SK. Pharmacometric modeling of opioid disposition in pregnancy: a systematic review of PopPK and PBPK approaches, model limitations, and future directions. Frontiers in pharmacology 17:1789714 (2026). [doi:10.3389/fphar.2026.1789714](https://doi.org/10.3389/fphar.2026.1789714)

**This record:** Pharmacolibrary, model `Interleukin1AlphaHumanRecombinant_Zaidi2026_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference>

```bibtex
@misc{pharmacolibrary_Interleukin1AlphaHumanRecombinantZaidi2026reference,
  title  = {{Pharmacolibrary model Interleukin1AlphaHumanRecombinant_Zaidi2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference},
  note   = {Parameters from doi:10.3389/fphar.2026.1789714},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_interleukin_1_alpha_human_recombinant/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference/Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_params.json` · controls `Interleukin1AlphaHumanRecombinant_Zaidi2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binterleukin_1_alpha_human_recombinant%5D%20Interleukin1AlphaHumanRecombinant_Zaidi2026_reference&amp;body=Drug%3A%20interleukin_1_alpha_human_recombinant%0ARecord%3A%20Interleukin1AlphaHumanRecombinant_Zaidi2026_reference%0APaper%3A%20Zaidi_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_interleukin_1_alpha_human_recombinant%2FInterleukin1AlphaHumanRecombinant_Zaidi2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 12:09 UTC</sub>
