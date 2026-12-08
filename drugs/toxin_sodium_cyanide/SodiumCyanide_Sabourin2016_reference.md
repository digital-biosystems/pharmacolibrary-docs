<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Sodium cyanide&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_cyanide/&quot;},{&quot;label&quot;:&quot;Sabourin_2016 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SodiumCyanide_Thompson2012_reference&quot;,&quot;label&quot;:&quot;Thompson_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_cyanide/SodiumCyanide_Thompson2012_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumCyanide_Sousa2003_goats&quot;,&quot;label&quot;:&quot;Sousa_2003_goats&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_cyanide/SodiumCyanide_Sousa2003_goats.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumCyanide_Sousa2003_pigs&quot;,&quot;label&quot;:&quot;Sousa_2003_pigs&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_cyanide/SodiumCyanide_Sousa2003_pigs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumCyanide_Sousa2003_rats&quot;,&quot;label&quot;:&quot;Sousa_2003_rats&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_cyanide/SodiumCyanide_Sousa2003_rats.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Sodium cyanide — `SodiumCyanide_Sabourin2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="Sodium cyanide" model-id="SodiumCyanide_Sabourin2016_reference" status="needs_review" stale="false" population="Adult and juvenile CD-1 mice" measured-compound="Cyanide" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Sabourin PJ, Kobs CL, Gibbs ST, Hong P, Matthews CM, Patton KM et al. Characterization of a Mouse Model of Oral Potassium Cyanide Intoxication. International journal of toxicology 35(5):584–603 (2016).
  ·  DOI: [10.1177/1091581816646973](https://doi.org/10.1177/1091581816646973)

## Population and dosing

**Population:** Adult and juvenile CD-1 mice · condition acute poisoning · age group mixed.

**Dosing:** 420, 560, 728, 805 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Potassium cyanide, measured Cyanide.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_cyanide tmax_cyanide t1_2z_cyanide cl_f_cyanide auct_cyanide cmax_thiocyanate auct_thiocyanate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (μg/mL) | Cmax | 26.3 | μg/mL |
| Tmax (hours) | tmax | 4.00 | hours |
| Elimination half-life (hours) | t1/2z | 8.77 | hours |
| Apparent clearance (mL/h/kg) | CL/F | 21.5 | mL/h/kg |
| AUC0-24 hours (h·g/mL) | AUCt | 332 | h·g/mL |
| Cmax (µg/mL) | Cmax | 40.2 | µg/mL |
| AUC0-24 hours (h·µg/mL) | AUCt | 450 | h·µg/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_sodium_cyanide/SodiumCyanide_Sabourin2016_reference/SodiumCyanide_Sabourin2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Extracted — sodium cyanide: Cmax 26.3 μg/mL, tmax 4 hours, t1/2z 8.77 hours, CL/F 21.5 mL/h/kg, AUCt 332 h·g/mL; Thiocyanate: Cmax 40.2 µg/mL, AUCt 450 h·µg/mL.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (μg/mL) | `Q32` · Cmax | 26.3 | μg/mL | 0.0263 | kg/m3 | µg/ml | exact (1) | Sabourin_2016_table_6:row0:col2, Sabourin_2016_table_6:row1:col2, Sabourin_2016_table_6:row2:col2, Sabourin_2016_table_6:row3:col2, Sabourin_2016_table_6:row4:col2, Sabourin_2016_table_6:row5:col2 |
| Tmax (hours) | `Q56` · tmax | 4.00 | hours | 1.44e+04 | s | h | exact (1) | Sabourin_2016_table_6:row0:col3, Sabourin_2016_table_6:row1:col3, Sabourin_2016_table_6:row2:col3, Sabourin_2016_table_6:row3:col3, Sabourin_2016_table_6:row4:col3, Sabourin_2016_table_6:row5:col3, Sabourin_2016_table_5:row0:col3, Sabourin_2016_table_5:row1:col3, Sabourin_2016_table_5:row2:col3, Sabourin_2016_table_5:row3:col3, Sabourin_2016_table_5:row4:col3, Sabourin_2016_table_5:row5:col3 |
| Elimination half-life (hours) | `Q57` · t1/2z | 8.77 | hours | 3.157e+04 | s | h | half_life_rule (0.95) | Sabourin_2016_table_6:row0:col4, Sabourin_2016_table_6:row1:col4, Sabourin_2016_table_6:row2:col4, Sabourin_2016_table_6:row3:col4, Sabourin_2016_table_6:row4:col4, Sabourin_2016_table_6:row5:col4, Sabourin_2016_table_5:row0:col4, Sabourin_2016_table_5:row1:col4, Sabourin_2016_table_5:row2:col4, Sabourin_2016_table_5:row3:col4, Sabourin_2016_table_5:row4:col4, Sabourin_2016_table_5:row5:col4 |
| Apparent clearance (mL/h/kg) | `Q27` · CL/F | 21.5 | mL/h/kg | 4.181e-07 | m3/s | ml/(h·kg) | exact (1) | Sabourin_2016_table_6:row0:col5, Sabourin_2016_table_6:row1:col5, Sabourin_2016_table_6:row2:col5, Sabourin_2016_table_6:row3:col5, Sabourin_2016_table_6:row4:col5, Sabourin_2016_table_6:row5:col5, Sabourin_2016_table_5:row0:col5, Sabourin_2016_table_5:row1:col5, Sabourin_2016_table_5:row2:col5, Sabourin_2016_table_5:row3:col5, Sabourin_2016_table_5:row4:col5, Sabourin_2016_table_5:row5:col5 |
| AUC0-24 hours (h·g/mL) | `Q19` · AUCt | 332 | h·g/mL | 1.195e+09 | kg*s/m3 | (h·g)/ml | llm (0.6) | Sabourin_2016_table_6:row0:col6, Sabourin_2016_table_6:row1:col6, Sabourin_2016_table_6:row2:col6, Sabourin_2016_table_6:row3:col6, Sabourin_2016_table_6:row4:col6, Sabourin_2016_table_6:row5:col6 |
| Cmax (µg/mL) | `Q32` · Cmax | 40.2 | µg/mL | 0.0402 | kg/m3 | µg/ml | exact (1) | Sabourin_2016_table_5:row0:col2, Sabourin_2016_table_5:row1:col2, Sabourin_2016_table_5:row2:col2, Sabourin_2016_table_5:row3:col2, Sabourin_2016_table_5:row4:col2, Sabourin_2016_table_5:row5:col2 |
| AUC0-24 hours (h·µg/mL) | `Q19` · AUCt | 450 | h·µg/mL | 1620 | kg*s/m3 | (h·µg)/ml | llm (0.6) | Sabourin_2016_table_5:row0:col6, Sabourin_2016_table_5:row1:col6, Sabourin_2016_table_5:row2:col6, Sabourin_2016_table_5:row3:col6, Sabourin_2016_table_5:row4:col6, Sabourin_2016_table_5:row5:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Cyanide
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 7/7 row label(s) assigned, 0 linked by role; re-tagged parent→Cyanide ×48, parent→Thiocyanate ×12
- review gap-fill skipped: this record measures 'Cyanide', not sodium_cyanide — the review values are the parent's

**Extraction notes:**
- transposed table Sabourin_2016_table_6: logical view retains original source coordinates
- transposed table Sabourin_2016_table_5: logical view retains original source coordinates
- companion parameter table 5 transcribed (30 record(s))
- LLM selected parameter table(s) 5, 6

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  | ['Sabourin_2016_table_6:row0:col6', 'Sabourin_2016_table_6:row1:col6', 'Sabourin_2016_table_6:row2:col6', 'Sabourin_2016_table_6:row3:col6', 'Sabourin_2016_table_6:row4:col6', 'Sabourin_2016_table_6:row5:col6'] |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  | ['Sabourin_2016_table_5:row0:col6', 'Sabourin_2016_table_5:row1:col6', 'Sabourin_2016_table_5:row2:col6', 'Sabourin_2016_table_5:row3:col6', 'Sabourin_2016_table_5:row4:col6', 'Sabourin_2016_table_5:row5:col6'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Sabourin_2016_table_6:row0:col5', 'Sabourin_2016_table_6:row1:col5', 'Sabourin_2016_table_6:row2:col5', 'Sabourin_2016_table_6:row3:col5', 'Sabourin_2016_table_6:row4:col5', 'Sabourin_2016_table_6:row5:col5', 'Sabourin_2016_table_5:row0:col5', 'Sabourin_2016_table_5:row1:col5', 'Sabourin_2016_table_5:row2:col5', 'Sabourin_2016_table_5:row3:col5', 'Sabourin_2016_table_5:row4:col5', 'Sabourin_2016_table_5:row5:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Sabourin_2016_table_6:row0:col2', 'Sabourin_2016_table_6:row1:col2', 'Sabourin_2016_table_6:row2:col2', 'Sabourin_2016_table_6:row3:col2', 'Sabourin_2016_table_6:row4:col2', 'Sabourin_2016_table_6:row5:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Sabourin_2016_table_5:row0:col2', 'Sabourin_2016_table_5:row1:col2', 'Sabourin_2016_table_5:row2:col2', 'Sabourin_2016_table_5:row3:col2', 'Sabourin_2016_table_5:row4:col2', 'Sabourin_2016_table_5:row5:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Sabourin_2016_table_6:row0:col3', 'Sabourin_2016_table_6:row1:col3', 'Sabourin_2016_table_6:row2:col3', 'Sabourin_2016_table_6:row3:col3', 'Sabourin_2016_table_6:row4:col3', 'Sabourin_2016_table_6:row5:col3', 'Sabourin_2016_table_5:row0:col3', 'Sabourin_2016_table_5:row1:col3', 'Sabourin_2016_table_5:row2:col3', 'Sabourin_2016_table_5:row3:col3', 'Sabourin_2016_table_5:row4:col3', 'Sabourin_2016_table_5:row5:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Sabourin_2016_table_6:row0:col4', 'Sabourin_2016_table_6:row1:col4', 'Sabourin_2016_table_6:row2:col4', 'Sabourin_2016_table_6:row3:col4', 'Sabourin_2016_table_6:row4:col4', 'Sabourin_2016_table_6:row5:col4', 'Sabourin_2016_table_5:row0:col4', 'Sabourin_2016_table_5:row1:col4', 'Sabourin_2016_table_5:row2:col4', 'Sabourin_2016_table_5:row3:col4', 'Sabourin_2016_table_5:row4:col4', 'Sabourin_2016_table_5:row5:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.5 L/h | ['Sabourin_2016_table_6:row0:col5', 'Sabourin_2016_table_6:row1:col5', 'Sabourin_2016_table_6:row2:col5', 'Sabourin_2016_table_6:row3:col5', 'Sabourin_2016_table_6:row4:col5', 'Sabourin_2016_table_6:row5:col5', 'Sabourin_2016_table_5:row0:col5', 'Sabourin_2016_table_5:row1:col5', 'Sabourin_2016_table_5:row2:col5', 'Sabourin_2016_table_5:row3:col5', 'Sabourin_2016_table_5:row4:col5', 'Sabourin_2016_table_5:row5:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsodium_cyanide%5D%20SodiumCyanide_Sabourin2016_reference&amp;body=Drug%3A%20sodium_cyanide%0ARecord%3A%20SodiumCyanide_Sabourin2016_reference%0APaper%3A%20Sabourin_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_sodium_cyanide%2FSodiumCyanide_Sabourin2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 00:38 UTC</sub>
