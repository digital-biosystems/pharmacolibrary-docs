<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02A&quot;,&quot;href&quot;:&quot;atc/B02A.md&quot;},{&quot;label&quot;:&quot;tranexamic acid&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/&quot;},{&quot;label&quot;:&quot;Gilliot_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TranexamicAcid_Gilliot2022_reference&quot;,&quot;label&quot;:&quot;Gilliot_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;TranexamicAcid_Li2021_reference&quot;,&quot;label&quot;:&quot;Li_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/TranexamicAcid_Li2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TranexamicAcid_Liu2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Liu_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/TranexamicAcid_Liu2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TranexamicAcid_Nakai2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Nakai_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/TranexamicAcid_Nakai2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Li_2021_maximum_lysis&quot;,&quot;label&quot;:&quot;Li_2021 \u00b7 maximum lysis&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/pd_Li_2021_maximum_lysis.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zufferey_2021_postoperative_blood_loss&quot;,&quot;label&quot;:&quot;Zufferey_2021 \u00b7 postoperative blood loss&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_tranexamic_acid/pd_Zufferey_2021_postoperative_blood_loss.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tranexamic acid — `TranexamicAcid_Gilliot2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 1.85, model 2.99); the covariate scenarios were not simulated (+1 more).

<div class="pk-model-meta" hidden drug="tranexamic acid" model-id="TranexamicAcid_Gilliot2022_reference" status="needs_review" stale="false" population="parturients undergoing hemorrhagic cesarean delivery" measured-compound="tranexamic acid" parameterization="mechanistic" topology="2C"></div>

## Citation
Gilliot S, Ducloy-Bouthors AS, Loingeville F, Hennart B, Allorge D, Lebuffe G et al. Pharmacokinetics of Curative Tranexamic Acid in Parturients Undergoing Cesarean Delivery. Pharmaceutics 14(3) (2022).
  ·  DOI: [10.3390/pharmaceutics14030578](https://doi.org/10.3390/pharmaceutics14030578)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** parturients undergoing hemorrhagic cesarean delivery · condition postpartum hemorrhage · age group adult.

**Dosing:** 500, 1000 mg, iv, single.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference.svg" alt="TranexamicAcid_Gilliot2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_tranexamic_acid v1_tranexamic_acid q_tranexamic_acid v2_tranexamic_acid purine_tranexamic_acid"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| θCL (L/min) | CL | 0.077 | L/min | 20 (None% RSE) |
| θV1 (L) | V1 | 9.25 | L | 59 (None% RSE) |
| θQ (L/min) | Q | 0.32 | L/min | 67 (None% RSE) |
| θV2 (L) | V2 | 9.49 | L | 13 (None% RSE) |
| θpurine | θpurine | 0.54 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.133). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 1.85, model 2.99); the covariate scenarios were not simulated (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — tranexamic acid: CL 0.077 L/min, V1 9.25 L, Q 0.32 L/min, V2 9.49 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has tranexamic acid, the second reading tranexamic_acid; it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| θCL (L/min) | `Q22` · CL | 0.077 | L/min | 1.283e-06 | m3/s | l/min | llm_confirmed (0.6) | pharmaceutics-14-00578-t004:row2:col2, pharmaceutics-14-00578-t004:row2:col3, pharmaceutics-14-00578-t004:row2:col4 | 20 (None% RSE) |
| θV1 (L) | `Q63` · V1 | 9.25 | L | 0.00925 | m3 | l | llm_confirmed (0.6) | pharmaceutics-14-00578-t004:row4:col2, pharmaceutics-14-00578-t004:row4:col3, pharmaceutics-14-00578-t004:row4:col4 | 59 (None% RSE) |
| θQ (L/min) | `Q30` · Q | 0.32 | L/min | 5.333e-06 | m3/s | l/min | llm (0.6) | pharmaceutics-14-00578-t004:row6:col2, pharmaceutics-14-00578-t004:row6:col3, pharmaceutics-14-00578-t004:row6:col4 | 67 (None% RSE) |
| θV2 (L) | `Q64` · V2 | 9.49 | L | 0.00949 | m3 | l | llm_confirmed (0.6) | pharmaceutics-14-00578-t004:row7:col2, pharmaceutics-14-00578-t004:row7:col4 | 13 (None% RSE) |
| θpurine | `Q900` · θpurine | 0.54 |  |  |  |  |  |  |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('βCL', value '0.0039') — already have one for this compound
- dropped duplicate Q63 ('βV1', value '1.41') — already have one for this compound
- kept covariate coefficient θpurine=0.54 (covariate purine) — not an ontology parameter
- dropped unlinked row (NIL): 'a1' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00578-t004:row14:col2', 'pharmaceutics-14-00578-t004:row14:col4'])
- dropped unlinked row (NIL): 'b1' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00578-t004:row15:col2', 'pharmaceutics-14-00578-t004:row15:col4'])
- dropped unlinked row (NIL): 'b2' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00578-t004:row16:col2', 'pharmaceutics-14-00578-t004:row16:col4'])
- dropped duplicate Q22 ('CL', value '0.19') — already have one for this compound
- dropped duplicate Q63 ('V1', value '25.34') — already have one for this compound
- dropped duplicate Q64 ('V2', value '0.31') — already have one for this compound
- dropped duplicate Q30 ('Q', value '9.61') — already have one for this compound
- dropped unlinked row (NIL): 'Purine' — extend the ontology if this is a real PK parameter (source ['Gilliot_2022_table_8:row4:col2', 'Gilliot_2022_table_8:row4:col3', 'Gilliot_2022_table_8:row4:col4', 'Gilliot_2022_table_8:row4:col5', 'Gilliot_2022_table_8:row4:col6', 'Gilliot_2022_table_8:row4:col7', 'Gilliot_2022_table_8:row4:col8', 'Gilliot_2022_table_8:row4:col9'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=tranexamic acid

**Extraction notes:**
- unparsed cell pharmaceutics-14-00578-t004:row2:col5 = '(0.0746; 0.0825)'
- unparsed cell pharmaceutics-14-00578-t004:row3:col3 = 'NA 4'
- unparsed cell pharmaceutics-14-00578-t004:row3:col5 = '(0.0035; 0.0042)'
- unparsed cell pharmaceutics-14-00578-t004:row4:col1 = 'βV1×BW 370'
- unparsed cell pharmaceutics-14-00578-t004:row4:col5 = '(7.78; 12.61)'
- unparsed cell pharmaceutics-14-00578-t004:row5:col5 = '(0.93; 1.68)'
- unparsed cell pharmaceutics-14-00578-t004:row6:col5 = '(0.24; 0.37)'
- unparsed cell pharmaceutics-14-00578-t004:row7:col3 = '2.64 × 10−4'
- unparsed cell pharmaceutics-14-00578-t004:row7:col5 = '(8.41; 10.36)'
- unparsed cell pharmaceutics-14-00578-t004:row8:col5 = '(0.53; 0.57)'
- unparsed cell pharmaceutics-14-00578-t004:row9:col5 = '(0.18; 0.21)'
- unparsed cell pharmaceutics-14-00578-t004:row10:col5 = '(0.32; 0.61)'
- unparsed cell pharmaceutics-14-00578-t004:row11:col5 = '(0.54; 0.74)'
- unparsed cell pharmaceutics-14-00578-t004:row12:col5 = '(0.14; 0.30)'
- unparsed cell pharmaceutics-14-00578-t004:row13:col5 = '(0.36; 0.52)'
- unparsed cell pharmaceutics-14-00578-t004:row14:col5 = '(0.10; 0.52)'
- unparsed cell pharmaceutics-14-00578-t004:row15:col5 = '(0.14; 0.16)'
- unparsed cell pharmaceutics-14-00578-t004:row16:col5 = '(0.49; 0.54)'
- transposed table Gilliot_2022_table_8: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- unparsed cell Gilliot_2022_table_8:row0:col1 = 'L·min−1'
- unparsed cell Gilliot_2022_table_8:row3:col1 = 'L·min−1'
- companion parameter table 8 transcribed (40 record(s))
- LLM selected parameter table(s) 4, 8

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.133 (2/15 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a1]` |  | 0.44 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θcl]` | 0.077 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θcl]` |  | 0.077 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θpurine]` | 0.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θpurine]` |  | 0.54 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θq]` | 0.32 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θq]` |  | 0.32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θv1]` | 9.25 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θv1]` |  | 9.25 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θv2]` | 9.49 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θv2]` |  | 9.49 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | tranexamic acid | tranexamic_acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | tranexamic acid | tranexamic_acid | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00578-t004:row2:col2', 'pharmaceutics-14-00578-t004:row2:col3', 'pharmaceutics-14-00578-t004:row2:col4'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00578-t004:row6:col2', 'pharmaceutics-14-00578-t004:row6:col3', 'pharmaceutics-14-00578-t004:row6:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pharmaceutics-14-00578-t004:row4:col2', 'pharmaceutics-14-00578-t004:row4:col3', 'pharmaceutics-14-00578-t004:row4:col4'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-14-00578-t004:row7:col2', 'pharmaceutics-14-00578-t004:row7:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.077 | ['pharmaceutics-14-00578-t004:row2:col2', 'pharmaceutics-14-00578-t004:row2:col3', 'pharmaceutics-14-00578-t004:row2:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.62 L/h | ['pharmaceutics-14-00578-t004:row2:col2', 'pharmaceutics-14-00578-t004:row2:col3', 'pharmaceutics-14-00578-t004:row2:col4'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 9.25 L | ['pharmaceutics-14-00578-t004:row4:col2', 'pharmaceutics-14-00578-t004:row4:col3', 'pharmaceutics-14-00578-t004:row4:col4'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 9.49 L | ['pharmaceutics-14-00578-t004:row7:col2', 'pharmaceutics-14-00578-t004:row7:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=tranexamic acid) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.133 (2 of 15 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.133 | cross-check contradicted by a second reader: verdict disputed; agreement 0.133 (2 of 15 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_terminal | reference | fail | 1.85 | 2.995 | 1.619 | reported 111.0 min→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_modelica.zip" download>TranexamicAcid_Gilliot2022_reference_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_fmi.zip" download>TranexamicAcid_Gilliot2022_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_matlab.zip" download>TranexamicAcid_Gilliot2022_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_matlab_simbio.zip" download>TranexamicAcid_Gilliot2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_sbml.zip" download>TranexamicAcid_Gilliot2022_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_cellml.zip" download>TranexamicAcid_Gilliot2022_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_nlmixr2.zip" download>TranexamicAcid_Gilliot2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1572 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0005 | kg |
| input | model | `Cl` | 1.283e-06 | m3/s |
| input | model | `VdPerKg` | 0.0001321 | m3/kg |
| input | model | `VdpPerKg` | 0.0001356 | m3/kg |
| input | model | `k12` | 5.333e-06 | m3/s |
| input | model | `k21` | 5.333e-06 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Gilliot S, Ducloy-Bouthors AS, Loingeville F, Hennart B, Allorge D, Lebuffe G et al. Pharmacokinetics of Curative Tranexamic Acid in Parturients Undergoing Cesarean Delivery. Pharmaceutics 14(3) (2022). [doi:10.3390/pharmaceutics14030578](https://doi.org/10.3390/pharmaceutics14030578)

**This record:** Pharmacolibrary, model `TranexamicAcid_Gilliot2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference>

```bibtex
@misc{pharmacolibrary_TranexamicAcidGilliot2022reference,
  title  = {{Pharmacolibrary model TranexamicAcid_Gilliot2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference},
  note   = {Parameters from doi:10.3390/pharmaceutics14030578},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 500 mg infusion over 10 min, single dose. Doses in the paper: 500, 1000 mg.

<dbs-fmusim paramsurl="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_tranexamic_acid/TranexamicAcid_Gilliot2022_reference/TranexamicAcid_Gilliot2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `TranexamicAcid_Gilliot2022_reference_params.json` · controls `TranexamicAcid_Gilliot2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btranexamic_acid%5D%20TranexamicAcid_Gilliot2022_reference&amp;body=Drug%3A%20tranexamic_acid%0ARecord%3A%20TranexamicAcid_Gilliot2022_reference%0APaper%3A%20Gilliot_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tranexamic_acid%2FTranexamicAcid_Gilliot2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-05 17:02 UTC</sub>
