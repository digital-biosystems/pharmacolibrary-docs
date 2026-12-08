<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Pyrimethamine&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/&quot;},{&quot;label&quot;:&quot;Odongo_2015 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pyrimethamine_Salman2011_reference&quot;,&quot;label&quot;:&quot;Salman_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Salman2011_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_Sottas2019_reference&quot;,&quot;label&quot;:&quot;Sottas_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_Trenque2004_reference&quot;,&quot;label&quot;:&quot;Trenque_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Trenque2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_White1985_reference&quot;,&quot;label&quot;:&quot;White_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_White1985_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_de2018_pyrimethamine_estimate&quot;,&quot;label&quot;:&quot;de_2018_pyrimethamine_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_de2018_pyrimethamine_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Pyrimethamine — `Pyrimethamine_Odongo2015_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Pyrimethamine's AUC∞ of 0.9382 µmol·h/L uses molar units, causing a dimensional mismatch with the mass-based parameters required for the model.

<div class="pk-model-meta" hidden drug="Pyrimethamine" model-id="Pyrimethamine_Odongo2015_reference" status="rejected" stale="false" population="Ugandan pregnant and nonpregnant women" measured-compound="Pyrimethamine" parameterization="apparent" topology="1C"></div>

## Citation
Odongo CO, Bisaso KR, Ntale M, Odia G, Ojara FW, Byamugisha J et al. Trimester-Specific Population Pharmacokinetics and Other Correlates of Variability in Sulphadoxine-Pyrimethamine Disposition Among Ugandan Pregnant Women. Drugs in R&D 15(4):351-362 (2015).
  ·  DOI: [10.1007/s40268-015-0110-z](https://doi.org/10.1007/s40268-015-0110-z)

## Population and dosing

**Population:** Ugandan pregnant and nonpregnant women · condition healthy (including pregnancy) · age group adult · n = 111.

**Dosing:** 75, 1500 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_pyrimethamine cl_f_pyrimethamine v2_f_pyrimethamine q_pyrimethamine t1_2_pyrimethamine t1_2_pyrimethamine_2 auc_pyrimethamine v3_f_pyrimethamine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KA [/h] | kabs | 0.73 | /h |
| CL/F [L/h] | CL/F | 0.01 | L/h |
| V 2/F [L] | V2/F | 8.92 | L |
| Q [L/h] | Q | 0.03 | L/h |
| t ½α [h] | t1/2α | 217.8 | h |
| t ½β [h] | t1/2β | 620.3 | h |
| AUCinf [µmol·h/L] | AUC∞ | 0.9382 | µmol·h/L |
| V 3/F [L] | V3/F | 52.9 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_pyrimethamine/Pyrimethamine_Odongo2015_reference/Pyrimethamine_Odongo2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Pyrimethamine's AUC∞ of 0.9382 µmol·h/L uses molar units, causing a dimensional mismatch with the mass-based parameters required for the model.**

The Area Under the Curve (AUC∞) is reported as 0.9382 µmol·h/L. This molar concentration-time unit cannot be directly converted to the mass-based units needed for consistency with other parameters. The resulting dimensional conflict between the molar AUC and the mass-clearance terms led to the rejection of this record. Extracted — pyrimethamine: kabs 0.73 /h, CL/F 0.01 L/h, V2/F 8.92 L, Q 0.03 L/h, t1/2α 218 h, t1/2β 620 h, AUC∞ 0.938 µmol·h/L, V3/F 52.9 L.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KA [/h] | `Q49` · kabs | 0.73 | /h | 0.0002028 | 1/s | 1/h | llm_confirmed (0.6) | Odongo_2015_table_3:row2:col1, Odongo_2015_table_3:row2:col2, Odongo_2015_table_3:row2:col3, Odongo_2015_table_3:row10:col1, Odongo_2015_table_3:row10:col2, Odongo_2015_table_3:row10:col3, Odongo_2015_table_3:row10:col4 |
| CL/F [L/h] | `Q27` · CL/F | 0.01 | L/h | 2.778e-09 | m3/s | l/h | llm_confirmed (0.6) | Odongo_2015_table_3:row3:col1, Odongo_2015_table_3:row3:col2, Odongo_2015_table_3:row3:col3, Odongo_2015_table_3:row3:col4, Odongo_2015_table_3:row11:col1, Odongo_2015_table_3:row11:col2, Odongo_2015_table_3:row11:col3, Odongo_2015_table_3:row11:col4 |
| V 2/F [L] | `Q82` · V2/F | 8.92 | L | 0.00892 | m3 | l | llm (0.6) | Odongo_2015_table_3:row4:col1, Odongo_2015_table_3:row4:col2, Odongo_2015_table_3:row4:col3, Odongo_2015_table_3:row4:col4, Odongo_2015_table_3:row12:col1, Odongo_2015_table_3:row12:col2, Odongo_2015_table_3:row12:col3, Odongo_2015_table_3:row12:col4 |
| Q [L/h] | `Q30` · Q | 0.03 | L/h | 8.333e-09 | m3/s | l/h | llm (0.6) | Odongo_2015_table_3:row5:col1, Odongo_2015_table_3:row5:col2, Odongo_2015_table_3:row5:col3, Odongo_2015_table_3:row5:col4 |
| t ½α [h] | `Q59` · t1/2α | 217.8 | h | 7.841e+05 | s | h | half_life_rule (0.95) | Odongo_2015_table_3:row6:col1, Odongo_2015_table_3:row6:col2, Odongo_2015_table_3:row6:col3, Odongo_2015_table_3:row6:col4, Odongo_2015_table_3:row14:col1, Odongo_2015_table_3:row14:col2, Odongo_2015_table_3:row14:col3, Odongo_2015_table_3:row14:col4 |
| t ½β [h] | `Q60` · t1/2β | 620.3 | h | 2.233e+06 | s | h | half_life_rule (0.95) | Odongo_2015_table_3:row7:col1, Odongo_2015_table_3:row7:col2, Odongo_2015_table_3:row7:col3, Odongo_2015_table_3:row7:col4, Odongo_2015_table_3:row15:col1, Odongo_2015_table_3:row15:col2, Odongo_2015_table_3:row15:col3, Odongo_2015_table_3:row15:col4 |
| AUCinf [µmol·h/L] | `Q17` · AUC∞ | 0.9382 | µmol·h/L |  |  | (h·µM·ol)/l | llm_confirmed (0.6) | Odongo_2015_table_3:row8:col4 |
| V 3/F [L] | `Q78` · V3/F | 52.9 | L | 0.0529 | m3 | l | llm (0.6) | Odongo_2015_table_3:row13:col1, Odongo_2015_table_3:row13:col2, Odongo_2015_table_3:row13:col3, Odongo_2015_table_3:row13:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F | Q40 | exact |

## Departures & gaps

**Interpretation flags:**
- column 'p valuea' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'AUCinf [µmol·h/L]' → Q17 (unit '[substance] * [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q17 ('AUCinf [ng·h/L]', value '133.03') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Pyrimethamine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Tab2: unbound_uncertainty
- final table Tab2: no supported point estimates; targeted recovery unresolved
- table Odongo_2015_table_3: ambiguous_numeric_format
- table Odongo_2015_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (55 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | µmol·h/L ([substance] * [time] / [length] ** 3) | ['Odongo_2015_table_3:row8:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Odongo_2015_table_3:row3:col1', 'Odongo_2015_table_3:row3:col2', 'Odongo_2015_table_3:row3:col3', 'Odongo_2015_table_3:row3:col4', 'Odongo_2015_table_3:row11:col1', 'Odongo_2015_table_3:row11:col2', 'Odongo_2015_table_3:row11:col3', 'Odongo_2015_table_3:row11:col4'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Odongo_2015_table_3:row5:col1', 'Odongo_2015_table_3:row5:col2', 'Odongo_2015_table_3:row5:col3', 'Odongo_2015_table_3:row5:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Odongo_2015_table_3:row2:col1', 'Odongo_2015_table_3:row2:col2', 'Odongo_2015_table_3:row2:col3', 'Odongo_2015_table_3:row10:col1', 'Odongo_2015_table_3:row10:col2', 'Odongo_2015_table_3:row10:col3', 'Odongo_2015_table_3:row10:col4'] |
| C5_dimension_Q59 | pass | [time] |  | ['Odongo_2015_table_3:row6:col1', 'Odongo_2015_table_3:row6:col2', 'Odongo_2015_table_3:row6:col3', 'Odongo_2015_table_3:row6:col4', 'Odongo_2015_table_3:row14:col1', 'Odongo_2015_table_3:row14:col2', 'Odongo_2015_table_3:row14:col3', 'Odongo_2015_table_3:row14:col4'] |
| C5_dimension_Q60 | pass | [time] |  | ['Odongo_2015_table_3:row7:col1', 'Odongo_2015_table_3:row7:col2', 'Odongo_2015_table_3:row7:col3', 'Odongo_2015_table_3:row7:col4', 'Odongo_2015_table_3:row15:col1', 'Odongo_2015_table_3:row15:col2', 'Odongo_2015_table_3:row15:col3', 'Odongo_2015_table_3:row15:col4'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['Odongo_2015_table_3:row13:col1', 'Odongo_2015_table_3:row13:col2', 'Odongo_2015_table_3:row13:col3', 'Odongo_2015_table_3:row13:col4'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Odongo_2015_table_3:row4:col1', 'Odongo_2015_table_3:row4:col2', 'Odongo_2015_table_3:row4:col3', 'Odongo_2015_table_3:row4:col4', 'Odongo_2015_table_3:row12:col1', 'Odongo_2015_table_3:row12:col2', 'Odongo_2015_table_3:row12:col3', 'Odongo_2015_table_3:row12:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.01 L/h | ['Odongo_2015_table_3:row3:col1', 'Odongo_2015_table_3:row3:col2', 'Odongo_2015_table_3:row3:col3', 'Odongo_2015_table_3:row3:col4', 'Odongo_2015_table_3:row11:col1', 'Odongo_2015_table_3:row11:col2', 'Odongo_2015_table_3:row11:col3', 'Odongo_2015_table_3:row11:col4'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 8.92 L | ['Odongo_2015_table_3:row4:col1', 'Odongo_2015_table_3:row4:col2', 'Odongo_2015_table_3:row4:col3', 'Odongo_2015_table_3:row4:col4', 'Odongo_2015_table_3:row12:col1', 'Odongo_2015_table_3:row12:col2', 'Odongo_2015_table_3:row12:col3', 'Odongo_2015_table_3:row12:col4'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpyrimethamine%5D%20Pyrimethamine_Odongo2015_reference&amp;body=Drug%3A%20pyrimethamine%0ARecord%3A%20Pyrimethamine_Odongo2015_reference%0APaper%3A%20Odongo_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pyrimethamine%2FPyrimethamine_Odongo2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 04:42 UTC</sub>
