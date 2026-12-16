<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Amiodarone&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/&quot;},{&quot;label&quot;:&quot;Rodr\u00edguez-Fern\u00e1ndez_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amiodarone_Brien1990_reference&quot;,&quot;label&quot;:&quot;Brien_1990_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Brien1990_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Deb2021_reference&quot;,&quot;label&quot;:&quot;Deb_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Deb2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Pollak2000_reference&quot;,&quot;label&quot;:&quot;Pollak_2000_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Pollak2000_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Freedman1991_reference&quot;,&quot;label&quot;:&quot;Freedman_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Freedman1991_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Lescroart2022_reference&quot;,&quot;label&quot;:&quot;Lescroart_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_RodrguezFernndez2022_reference&quot;,&quot;label&quot;:&quot;Rodr\u00edguez-Fern\u00e1ndez_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Amiodarone — `Amiodarone_RodrguezFernndez2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> This paper's disposition core is incomplete.

<div class="pk-model-meta" hidden drug="Amiodarone" model-id="Amiodarone_RodrguezFernndez2022_reference" status="needs_review" stale="false" population="male Wistar rats" measured-compound="Amiodarone" parameterization="mechanistic" topology="1C"></div>

## Citation
Rodríguez-Fernández K, Gras-Colomer E, Climente-Martí M, Mangas-Sanjuán V, Merino-Sanjuán M. Pharmacometric characterization of entero-hepatic circulation processes of orally administered formulations of amiodarone under complex binding kinetics. European journal of pharmaceutical sciences : official journal of the European Federation for Pharmaceutical Sciences 174:106198 (2022).
  ·  DOI: [10.1016/j.ejps.2022.106198](https://doi.org/10.1016/j.ejps.2022.106198)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** male Wistar rats · condition healthy · age group adult · n = 96.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference.svg" alt="Amiodarone_RodrguezFernndez2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fu_amiodarone cl_amiodarone v_amiodarone kabs_amiodarone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Plasma (%) | fu | 46 | % |
| CLsys | CL | 53.363 | L/h |
| tvV(L) | V | 30.703 | L |
| k a3 | kabs | 2.05 | h -1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.75). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Deb_2021, Li_2025) cannot stand in for this paper's evidence. Extracted — amiodarone: fu 46 %, CL 53.4 L/h, V 30.7 L, kabs 2.05 h -1.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on `parameters[plasma].parameter_id`: this record has Q46, the second reading Q40; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Plasma (%) | `Q46` · fu | 46 | % | 0.46 |  | % | llm (0.6) | tab_2:row19:col1, tab_2:row19:col2 |
| CLsys | `Q22` · CL | 53.363 | L/h | 1.482e-05 | m3/s | L/h | review_gapfill (0.7) | Deb_2021:review |
| tvV(L) | `Q61` · V | 30.703 | L | 0.0307 | m3 | L | review_gapfill (0.7) | Li_2025:review |
| k a3 | `Q49` · kabs | 2.05 | h -1 | 0.0005694 | 1/s | 1/h | review_gapfill (0.7) | Rodríguez-Fernández_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| produces a B max /2, K u : rate constant of unbinding in central compartment, K tu : | Q330 | llm |

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- table representations disagree for 'k a1 (%)'; source reconciliation required
- table representations disagree for 'k a2-3 (%)'; source reconciliation required
- table representations disagree for 'k 12 (%)'; source reconciliation required
- table representations disagree for 'V 2 (%)'; source reconciliation required
- table representations disagree for 'K u (%)'; source reconciliation required
- table representations disagree for 'Plasma (%)'; source reconciliation required
- table representations disagree for 'produces a B max /2, K u : rate constant of unbinding in central compartment, K tu :'; source reconciliation required
- dropped 'k a1 (%)' → Q49: unit '%' is a statistic (%, CV, RSE, shrinkage or fold), not a rate — the row is a variability or a ratio, not the estimate
- dropped 'k a2-3 (%)' → Q49: unit '%' is a statistic (%, CV, RSE, shrinkage or fold), not a rate — the row is a variability or a ratio, not the estimate
- dropped 'k 12 (%)' → Q301: unit '%' is a statistic (%, CV, RSE, shrinkage or fold), not a rate — the row is a variability or a ratio, not the estimate
- dropped 'V 2 (%)' → Q64: unit '%' is a statistic (%, CV, RSE, shrinkage or fold), not a volume — the row is a variability or a ratio, not the estimate
- dropped 'K u (%)' → Q50: the uptake rate from the exposure medium (bioaccumulation), not a body toxicokinetic parameter
- dropped value-less row: 'k B'
- dropped value-less row: 'k a1'
- dropped value-less row: 'F Sol I'
- dropped value-less row: 'k a2'
- dropped value-less row: 'F Tab'
- dropped value-less row: 'k a3'
- dropped value-less row: 'F Sol II'
- dropped value-less row: 'k 10'
- dropped value-less row: 'k 2'
- dropped value-less row: 'K u'
- dropped value-less row: 'K b'
- dropped value-less row: 'K tu'
- dropped value-less row: 'K tb'
- dropped value-less row: 'k 21'
- dropped value-less row: 'k 12'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Amiodarone
- status held at "Needs review" — not promoted
- gap-filled Q22 (CL) from Deb_2021's review values (primary lacked it)
- gap-filled Q61 (V) from Li_2025's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Rodríguez-Fernández_2022's review values (primary lacked it)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (disposition incomplete — no disposition parameter from this paper; review-gap-filled from other paper(s): Deb_2021, Li_2025 — borrowed values do not complete its disposition core)

**Extraction notes:**
- table tab_2: unparsed_numeric_cell
- table tab_2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.75 (6/8 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[plasma].parameter_id` | Q46 | Q40 | mismatch |
| `gpt-oss:120b` | `parameters[produces a b max /2, k u : rate constant of unbinding in central compartment, k tu :].parameter_id` | Q330 | Q332 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Deb_2021:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Rodríguez-Fernández_2022:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Li_2025:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 53.36 | ['Deb_2021:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 53.4 L/h | ['Deb_2021:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 30.7 L | ['Li_2025:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_modelica.zip" download>Amiodarone_RodrguezFernndez2022_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_fmi.zip" download>Amiodarone_RodrguezFernndez2022_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_matlab.zip" download>Amiodarone_RodrguezFernndez2022_reference_matlab.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_matlab_simbio.zip" download>Amiodarone_RodrguezFernndez2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_sbml.zip" download>Amiodarone_RodrguezFernndez2022_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_cellml.zip" download>Amiodarone_RodrguezFernndez2022_reference_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.6453 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0002 | kg |
| input | model | `Cl` | 1.482e-05 | m3/s |
| input | model | `VdPerKg` | 0.0004386 | m3/kg |
| input | model | `ka` | 0.0005694 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Rodríguez-Fernández K, Gras-Colomer E, Climente-Martí M, Mangas-Sanjuán V, Merino-Sanjuán M. Pharmacometric characterization of entero-hepatic circulation processes of orally administered formulations of amiodarone under complex binding kinetics. European journal of pharmaceutical sciences : official journal of the European Federation for Pharmaceutical Sciences 174:106198 (2022). [doi:10.1016/j.ejps.2022.106198](https://doi.org/10.1016/j.ejps.2022.106198)

**This record:** Pharmacolibrary, model `Amiodarone_RodrguezFernndez2022_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference>

```bibtex
@misc{pharmacolibrary_AmiodaroneRodrguezFernndez2022reference,
  title  = {{Pharmacolibrary model Amiodarone_RodrguezFernndez2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference},
  note   = {Parameters from doi:10.1016/j.ejps.2022.106198},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: oral** — 200 mg, single dose, first-order absorption (ka 2.05 /h, F 0.9). _The paper's dose was not captured; the default is the WHO ATC DDD 200 mg oral (C01BD01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference/Amiodarone_RodrguezFernndez2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Amiodarone_RodrguezFernndez2022_reference_params.json` · controls `Amiodarone_RodrguezFernndez2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamiodarone%5D%20Amiodarone_RodrguezFernndez2022_reference&amp;body=Drug%3A%20amiodarone%0ARecord%3A%20Amiodarone_RodrguezFernndez2022_reference%0APaper%3A%20Rodr%C3%ADguez-Fern%C3%A1ndez_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_amiodarone%2FAmiodarone_RodrguezFernndez2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 19:27 UTC</sub>
