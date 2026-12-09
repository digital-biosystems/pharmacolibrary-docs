<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Zinc oxide&quot;,&quot;href&quot;:&quot;drugs/toxin_zinc_oxide/&quot;},{&quot;label&quot;:&quot;Chen_2015 \u00b7 value&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ZincOxide_Creutzenberg2022_reference&quot;,&quot;label&quot;:&quot;Creutzenberg_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_zinc_oxide/ZincOxide_Creutzenberg2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ZincOxide_Watson2015_reference&quot;,&quot;label&quot;:&quot;Watson_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_zinc_oxide/ZincOxide_Watson2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ZincOxide_Yu2021_b_zno&quot;,&quot;label&quot;:&quot;Yu_2021_b_zno&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_zinc_oxide/ZincOxide_Yu2021_b_zno.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ZincOxide_Yu2021_n_zno&quot;,&quot;label&quot;:&quot;Yu_2021_n_zno&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_zinc_oxide/ZincOxide_Yu2021_n_zno.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ZincOxide_Yu2021_zn_ions&quot;,&quot;label&quot;:&quot;Yu_2021_zn_ions&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_zinc_oxide/ZincOxide_Yu2021_zn_ions.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Zinc oxide — `ZincOxide_Chen2015_value`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> Only volume was extracted — no clearance; v, VH and QH have no unit.

<div class="pk-model-meta" hidden drug="Zinc oxide" model-id="ZincOxide_Chen2015_value" status="needs_review" stale="false" population="mice (NHRI, Zhunan, Taiwan, IACUC-approved protocols)" measured-compound="65Zn (radiolabeled zinc) in ZnO NPs and zinc nitrate" parameterization="mechanistic" topology="1C"></div>

## Citation
Chen WY, Cheng YH, Hsieh NH, Wu BC, Chou WC, Ho CC et al. Physiologically based pharmacokinetic modeling of zinc oxide nanoparticles and zinc nitrate in mice. International journal of nanomedicine 10:6277–6292 (2015).
  ·  DOI: [10.2147/IJN.S86785](https://doi.org/10.2147/IJN.S86785)

## Population and dosing

**Population:** mice (NHRI, Zhunan, Taiwan, IACUC-approved protocols) · condition healthy, single intravenous injection · age group adult.

**Dosed compound ≠ measured compound:** dosed 65ZnO nanoparticles (10 nm and 71 nm) and 65Zn(NO3)2, measured 65Zn (radiolabeled zinc) in ZnO NPs and zinc nitrate.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_65zn_radiolabeled_zinc_in_zno_nps_and_zinc_nitrate q_65zn_radiolabeled_zinc_in_zno_nps_and_zinc_nitrate v_65zn_radiolabeled_zinc_in_zno_nps_and_zinc_nitrate kp_65zn_radiolabeled_zinc_in_zno_nps_and_zinc_nitrate vh_65zn_radiolabeled_zinc_in_zno_nps_and_zinc_nitrate qh_65zn_radiolabeled_zinc_in_zno_nps_and_zinc_nitrate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| BW | equation variable | 0.032 | kg |
| QC | Q | 9.025 | L·h−1 |
| VLu | V | 0.007 |  |
| VGI | Kp | 0.127 |  |
| VHe | VH | 0.007 |  |
| QHe | QH | 0.060 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_zinc_oxide/ZincOxide_Chen2015_value/ZincOxide_Chen2015_value_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.308). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance; v, VH and QH have no unit.**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (equation variable), so that value has no SI equivalent. Extracted — zinc oxide: Q 9.03 L·h−1, V 0.007, Kp 0.127, VH 0.007, QH 0.06.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has 65ZnO nanoparticles (10 nm and 71 nm) and 65Zn(NO3)2, the second reading Zinc oxide nanoparticles (65ZnO NPs); it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| BW | `Q900` · equation variable | 0.032 | kg |  |  | kg | llm (0.6) | Chen_2015_table_6:row0:col1 |
| QC | `Q30` · Q | 9.025 | L·h−1 | 2.507e-06 | m3/s | l/h | llm (0.6) | Chen_2015_table_6:row1:col1 |
| VLu | `Q61` · V | 0.007 |  |  |  |  | llm (0.6) | Chen_2015_table_6:row4:col1 |
| VGI | `Q410` · Kp | 0.127 |  |  |  |  | llm (0.6) | Chen_2015_table_6:row5:col1 |
| VHe | `Q368` · VH | 0.007 |  |  |  |  | llm (0.6) | Chen_2015_table_6:row8:col1 |
| QHe | `Q369` · QH | 0.060 |  |  |  |  | llm (0.6) | Chen_2015_table_6:row17:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'VBl' — extend the ontology if this is a real PK parameter (source ['Chen_2015_table_6:row3:col1'])
- dropped duplicate Q410 ('VSp', value '0.004') — already have one for this compound
- dropped duplicate Q410 ('VLi', value '0.059') — already have one for this compound
- dropped duplicate Q61 ('VBr', value '0.014') — already have one for this compound
- dropped duplicate Q410 ('VKi', value '0.016') — already have one for this compound
- dropped duplicate Q410 ('VCa', value '0.706') — already have one for this compound
- dropped duplicate Q410 ('QLu', value '1') — already have one for this compound
- dropped duplicate Q410 ('QGI', value '0.188') — already have one for this compound
- dropped duplicate Q30 ('QSp', value '0.011') — already have one for this compound
- dropped duplicate Q410 ('QLi', value '0.161') — already have one for this compound
- dropped duplicate Q410 ('QBr', value '0.030') — already have one for this compound
- dropped duplicate Q410 ('QKi', value '0.091') — already have one for this compound
- dropped duplicate Q410 ('QCa', value '0.454') — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 411)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=65Zn (radiolabeled zinc) in ZnO NPs and zinc nitrate
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'value' subgroup of Chen_2015 (paper reports 3 populations: 10 nm 65zno nps, 71 nm 65zno nps, value)
- molar mass: none found for '65Zn (radiolabeled zinc) in ZnO NPs and zinc nitrate' — its concentrations stay mass-only
- review gap-fill skipped: this record measures '65Zn (radiolabeled zinc) in ZnO NPs and zinc nitrate', not zinc_oxide — the review values are the parent's

**Extraction notes:**
- transposed table ts4-ijn-10-6277: logical view retains original source coordinates
- transposed table Chen_2015_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (58 record(s))
- companion parameter table 6 transcribed (19 record(s))
- table Chen_2015_table_7: units_need_context
- table Chen_2015_table_7: unparsed_numeric_cell
- companion parameter table 7 transcribed (89 record(s))
- table Chen_2015_table_8: units_need_context
- companion parameter table 8 transcribed (24 record(s))
- no LLM table selection; kept 4 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.308 (4/13 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[bw]` | 0.032 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[qhe]` | 0.060 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vbl]` |  | 0.060 | only_one_extracted |
| `gpt-oss:120b` | `parameters[vca]` |  | 0.706 | only_one_extracted |
| `gpt-oss:120b` | `parameters[vgi]` | 0.127 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vki]` |  | 0.016 | only_one_extracted |
| `gpt-oss:120b` | `parameters[vlu]` | 0.007 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | 65ZnO nanoparticles (10 nm and 71 nm) and 65Zn(NO3)2 | Zinc oxide nanoparticles (65ZnO NPs) | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | 65Zn (radiolabeled zinc) in ZnO NPs and zinc nitrate | 65Zn (zinc) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Chen_2015_table_6:row1:col1'] |
| C5_unit_missing_Q368 | fail | [length] ** 3 |  | ['Chen_2015_table_6:row8:col1'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] |  | ['Chen_2015_table_6:row17:col1'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 |  | ['Chen_2015_table_6:row4:col1'] |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzinc_oxide%5D%20ZincOxide_Chen2015_value&amp;body=Drug%3A%20zinc_oxide%0ARecord%3A%20ZincOxide_Chen2015_value%0APaper%3A%20Chen_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_zinc_oxide%2FZincOxide_Chen2015_value%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 00:55 UTC</sub>
