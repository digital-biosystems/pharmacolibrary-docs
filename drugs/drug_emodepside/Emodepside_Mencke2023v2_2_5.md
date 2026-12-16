<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Emodepside&quot;,&quot;href&quot;:&quot;drugs/drug_emodepside/&quot;},{&quot;label&quot;:&quot;Mencke_2023_2 \u00b7 2_5&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Emodepside_Mencke2023v2_2_5&quot;,&quot;label&quot;:&quot;Mencke_2023_2_2_5&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Emodepside_Mencke2023v2_5&quot;,&quot;label&quot;:&quot;Mencke_2023_2_5&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_emodepside/Emodepside_Mencke2023v2_5.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Emodepside — `Emodepside_Mencke2023v2_2_5`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Emodepside" model-id="Emodepside_Mencke2023v2_2_5" status="extracted" stale="false" population="clinically healthy cats" measured-compound="tigolaner" parameterization="mechanistic" topology="1C"></div>

## Citation
Mencke N, Bäumer W, Fraatz K, Krebber R, Schneider M, Blazejak K. Plasma pharmacokinetics of tigolaner, emodepside, and praziquantel following topical administration of a combination product (Felpreva®) and of intravenous administration of the individual active ingredients in cats. Current research in parasitology & vector-borne diseases 4:100126 (2023).
  ·  DOI: [10.1016/j.crpvbd.2023.100126](https://doi.org/10.1016/j.crpvbd.2023.100126)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** clinically healthy cats · condition healthy · age group adult.

**Dosing:** 14, 21, 105 mg, iv, single.

**Dosed compound ≠ measured compound:** dosed Felpreva (tigolaner, emodepside, praziquantel), measured tigolaner.

> **Species: cat.** This record comes from an animal study (cat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5.svg" alt="Emodepside_Mencke2023v2_2_5 diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cmax_tigolaner tmax_tigolaner t1_2z_tigolaner auc_tigolaner v_tigolaner cl_tigolaner"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (μg/l) | Cmax | 2496.9 | μg/l |
| Tmax (h) | tmax | 440.4 | h |
| T1/2 (h) | t1/2z | 569.9 | h |
| AUCinf (mg∗h/l) | AUC∞ | 3308 | mg*h/l |
| volume of distribution | V | 4.0 | l/kg |
| clearance | CL | 0.005 | l/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.8). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Felpreva (tigolaner, emodepside, praziquantel), the second reading emodepside; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (μg/l) | `Q32` · Cmax | 2496.9 | μg/l | 0.002497 | kg/m3 | µg/l | exact (1) | Mencke_2023_2_table_4:row2:col2, Mencke_2023_2_table_4:row6:col2, Mencke_2023_2_table_4:row10:col2 |
| Tmax (h) | `Q56` · tmax | 440.4 | h | 1.585e+06 | s | h | exact (1) | Mencke_2023_2_table_4:row2:col3, Mencke_2023_2_table_4:row6:col3, Mencke_2023_2_table_4:row10:col3 |
| T1/2 (h) | `Q57` · t1/2z | 569.9 | h | 2.052e+06 | s | h | half_life_rule (0.95) | Mencke_2023_2_table_4:row2:col4, Mencke_2023_2_table_4:row6:col4, Mencke_2023_2_table_4:row10:col4 |
| AUCinf (mg∗h/l) | `Q17` · AUC∞ | 3308 | mg*h/l |  |  | mg*h/l | exact (1) | Mencke_2023_2_table_4:row2:col5, Mencke_2023_2_table_4:row6:col5, Mencke_2023_2_table_4:row10:col5 |
| volume of distribution | `Q61` · V | 4.0 | l/kg | 0.28 | m3 | L | exact (1) | Mencke_2023_2:other_prose |
| clearance | `Q22` · CL | 0.005 | l/h/kg | 9.722e-08 | m3/s | L/h | exact (1) | Mencke_2023_2:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column '2.5×' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'mg∗h/l' (AUC∞)
- salvaged Q61 ('volume of distribution'=4.0) from results prose — parameter table was unreadable
- salvaged Q22 ('clearance'=0.005) from results prose — parameter table was unreadable
- implicit units: 'AUCinf (mg∗h/l)' → mg*h/l (from the paper text: "Table 3 column header 'AUCinf (mg∗h/l)'")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=tigolaner
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: '2.5×' subgroup of Mencke_2023_2 (paper reports 5 populations: 1×, 2.5×, 5×, emodepside i.v.a, emodepside topical)
- molar mass: none of 1 PubChem candidate(s) is 'tigolaner' (LLM) — left in mass units
- molar mass: none found for 'tigolaner' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'tigolaner', not emodepside — the review values are the parent's

**Extraction notes:**
- transposed table tbl3: logical view retains original source coordinates
- transposed table Mencke_2023_2_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (36 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.8 (8/10 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Felpreva (tigolaner, emodepside, praziquantel) | emodepside | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | tigolaner | emodepside | mismatch |

</details>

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
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Mencke_2023_2_table_4:row2:col5', 'Mencke_2023_2_table_4:row6:col5', 'Mencke_2023_2_table_4:row10:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Mencke_2023_2_table_4:row2:col2', 'Mencke_2023_2_table_4:row6:col2', 'Mencke_2023_2_table_4:row10:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Mencke_2023_2_table_4:row2:col3', 'Mencke_2023_2_table_4:row6:col3', 'Mencke_2023_2_table_4:row10:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Mencke_2023_2_table_4:row2:col4', 'Mencke_2023_2_table_4:row6:col4', 'Mencke_2023_2_table_4:row10:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.005 | ['Mencke_2023_2:other_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.35 L/h | ['Mencke_2023_2:other_prose'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 280 L | ['Mencke_2023_2:other_prose'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_modelica.zip" download>Emodepside_Mencke2023v2_2_5_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_fmi.zip" download>Emodepside_Mencke2023v2_2_5_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_matlab.zip" download>Emodepside_Mencke2023v2_2_5_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_matlab_simbio.zip" download>Emodepside_Mencke2023v2_2_5_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_sbml.zip" download>Emodepside_Mencke2023v2_2_5_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_cellml.zip" download>Emodepside_Mencke2023v2_2_5_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_nlmixr2.zip" download>Emodepside_Mencke2023v2_2_5_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1.4e-05 | kg |
| input | model | `Cl` | 9.722e-08 | m3/s |
| input | model | `VdPerKg` | 0.004 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Mencke N, Bäumer W, Fraatz K, Krebber R, Schneider M, Blazejak K. Plasma pharmacokinetics of tigolaner, emodepside, and praziquantel following topical administration of a combination product (Felpreva®) and of intravenous administration of the individual active ingredients in cats. Current research in parasitology & vector-borne diseases 4:100126 (2023). [doi:10.1016/j.crpvbd.2023.100126](https://doi.org/10.1016/j.crpvbd.2023.100126)

**This record:** Pharmacolibrary, model `Emodepside_Mencke2023v2_2_5`. <https://pharmacolibrary.github.io/#/drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5>

```bibtex
@misc{pharmacolibrary_EmodepsideMencke2023v225,
  title  = {{Pharmacolibrary model Emodepside_Mencke2023v2_2_5}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5},
  note   = {Parameters from doi:10.1016/j.crpvbd.2023.100126},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 14 mg infusion over 10 min, single dose. Doses in the paper: 14, 21, 105 mg.

<dbs-fmusim paramsurl="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_emodepside/Emodepside_Mencke2023v2_2_5/Emodepside_Mencke2023v2_2_5_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Emodepside_Mencke2023v2_2_5_params.json` · controls `Emodepside_Mencke2023v2_2_5_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bemodepside%5D%20Emodepside_Mencke2023v2_2_5&amp;body=Drug%3A%20emodepside%0ARecord%3A%20Emodepside_Mencke2023v2_2_5%0APaper%3A%20Mencke_2023_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_emodepside%2FEmodepside_Mencke2023v2_2_5%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 15:35 UTC</sub>
