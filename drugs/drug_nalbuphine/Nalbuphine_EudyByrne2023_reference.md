<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02A&quot;,&quot;href&quot;:&quot;atc/N02A.md&quot;},{&quot;label&quot;:&quot;nalbuphine&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/&quot;},{&quot;label&quot;:&quot;Eudy-Byrne_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nalbuphine_JacqzAigrain2001_reference&quot;,&quot;label&quot;:&quot;JacqzAigrain_2001_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/Nalbuphine_JacqzAigrain2001_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nalbuphine_Nie2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Nie_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/Nalbuphine_Nie2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nalbuphine_EudyByrne2023_reference&quot;,&quot;label&quot;:&quot;Eudy-Byrne_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Nalbuphine_Gao2022_reference&quot;,&quot;label&quot;:&quot;Gao_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/Nalbuphine_Gao2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nalbuphine_Nie2023_estimates&quot;,&quot;label&quot;:&quot;Nie_2023_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/Nalbuphine_Nie2023_estimates.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nalbuphine_Nie2023_final_model&quot;,&quot;label&quot;:&quot;Nie_2023_final_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nalbuphine/Nalbuphine_Nie2023_final_model.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# nalbuphine — `Nalbuphine_EudyByrne2023_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="nalbuphine" model-id="Nalbuphine_EudyByrne2023_reference" status="needs_review" stale="false" population="patients with prurigo nodularis" measured-compound="nalbuphine" parameterization="apparent" topology="1C"></div>

## Citation
Eudy-Byrne R, Riggs M, Hawi A, Sciascia T, Rohatagi S. A population pharmacokinetic-pharmacodynamic model evaluating efficacy of nalbuphine extended-release in patients with prurigo nodularis. British journal of clinical pharmacology 89(7):2088–2101 (2023).
  ·  DOI: [10.1111/bcp.15663](https://doi.org/10.1111/bcp.15663)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with prurigo nodularis · condition prurigo nodularis · age group adult.

**Dosing:** 27, 54, 81, 108, 162 mg, oral, multiple, every 12 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference.svg" alt="Nalbuphine_EudyByrne2023_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_nalbuphine v2_f_nalbuphine v3_f_nalbuphine q_f_nalbuphine kabs_nalbuphine d1_nalbuphine theta_v2_f_wt_v2_f_nalbuphine theta_q314_age_power_nalbuphine theta_q_f_age_power_nalbuphine theta_v3_f_age_v3_f_nalbuphine"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F (L/h) | CL/F | 573 | L/h | 14.3 | None (None% RSE) |
| V2/F (L) | V2/F | 4.82E+03 | L | 14.1 |  |
| V3/F (L) | V3/F | 3.76E+04 | L | 66.9 |  |
| Q/F (L/h) | Q/F | 106 | L/h | 41.1 |  |
| KA (1/h) | kabs | 0.826 | 1/h | 17.2 |  |
| D1 (h) | D1 | 0.947 | h | 15.6 |  |
| theta_v2_f_wt_v2_f | theta_v2_f_wt_v2_f | 2.46 |  | 18.3 |  |
| theta_q314_age_power | theta_q314_age_power | -1.7 |  | 25.1 |  |
| theta_q_f_age_power | theta_q_f_age_power | 5.31 |  | 39.5 |  |
| theta_v3_f_age_v3_f | theta_v3_f_age_v3_f | 0.00398 |  | 5.84E+04 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.793). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; t3_topology_template (+1 more).**

The base model was simulated, not the covariate effects the record defines. Extracted — nalbuphine: CL/F 573 L/h, V2/F 4.82e+03 L, V3/F 3.76e+04 L, Q/F 106 L/h, kabs 0.826 1/h, D1 0.947 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has nalbuphine, the second reading unknown; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 573 | L/h | 0.0001592 | m3/s | l/h | 14.3 | exact (1) | Eudy-Byrne_2023_table_p4_1:row1:col3, Eudy-Byrne_2023_table_p4_1:row1:col4 | None (None% RSE) |
| V2/F (L) | `Q82` · V2/F | 4.82E+03 | L | 4.82 | m3 | l | 14.1 | exact (1) | Eudy-Byrne_2023_table_p4_1:row2:col3, Eudy-Byrne_2023_table_p4_1:row2:col4 |  |
| V3/F (L) | `Q78` · V3/F | 3.76E+04 | L | 37.6 | m3 | l | 66.9 | exact (1) | Eudy-Byrne_2023_table_p4_1:row3:col3, Eudy-Byrne_2023_table_p4_1:row3:col4 |  |
| Q/F (L/h) | `Q69` · Q/F | 106 | L/h | 2.944e-05 | m3/s | l/h | 41.1 | exact (1) | Eudy-Byrne_2023_table_p4_1:row4:col3, Eudy-Byrne_2023_table_p4_1:row4:col4 |  |
| KA (1/h) | `Q49` · kabs | 0.826 | 1/h | 0.0002294 | 1/s | 1/h | 17.2 | exact (1) | Eudy-Byrne_2023_table_p4_1:row5:col3, Eudy-Byrne_2023_table_p4_1:row5:col4 |  |
| D1 (h) | `Q310` · D1 | 0.947 | h | 3409 | s | h | 15.6 | exact (1) | Eudy-Byrne_2023_table_p4_1:row6:col3, Eudy-Byrne_2023_table_p4_1:row6:col4 |  |
| theta_v2_f_wt_v2_f | `Q900` · theta_v2_f_wt_v2_f | 2.46 |  |  |  |  | 18.3 |  | Eudy-Byrne_2023_table_p4_1:row8:col2, Eudy-Byrne_2023_table_p4_1:row8:col3, Eudy-Byrne_2023_table_p4_1:row8:col4 |  |
| theta_q314_age_power | `Q900` · theta_q314_age_power | -1.7 |  |  |  |  | 25.1 |  | Eudy-Byrne_2023_table_p4_1:row9:col3, Eudy-Byrne_2023_table_p4_1:row9:col4 |  |
| theta_q_f_age_power | `Q900` · theta_q_f_age_power | 5.31 |  |  |  |  | 39.5 |  | Eudy-Byrne_2023_table_p4_1:row10:col3, Eudy-Byrne_2023_table_p4_1:row10:col4 |  |
| theta_v3_f_age_v3_f | `Q900` · theta_v3_f_age_v3_f | 0.00398 |  |  |  |  | 5.84E+04 |  | Eudy-Byrne_2023_table_p4_1:row11:col2, Eudy-Byrne_2023_table_p4_1:row11:col3, Eudy-Byrne_2023_table_p4_1:row11:col4 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section iiv: 'IIV-CL/F' routed out of structural estimates ('Interindividual variance parameters')
- table section iiv: 'IIV-scale' routed out of structural estimates ('Interindividual variance parameters')
- column 'description' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- routed 'Proportional' → Q316 (prop_error) to residual_error — variability estimate, not a structural parameter
- routed 'Additive' → Q317 (add_error) to residual_error — variability estimate, not a structural parameter
- covariate effect for Q314 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'KA (1/h)' → 1/h (from the paper text: "Table 1 explicitly lists the unit for KA as '(1/h)' next to the parameter name: 'KA (1/h) θ 5 First order absorption rat")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=nalbuphine
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it
- nonmem_v2_central: 'V2/F (L)' read as the central volume and 'V3/F (L)' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- unparsed cell Eudy-Byrne_2023_table_p4_1:row1:col5 = '413, 734'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row2:col5 = '3.49e+03, 6.15e+03'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row3:col5 = '−1.17e+04, 8.69e+04'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row4:col5 = '20.5, 191'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row5:col5 = '0.547, 1.10'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row6:col5 = '0.657, 1.24'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row8:col5 = '1.58, 3.35'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row9:col5 = '−2.54, −0.866'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row10:col5 = '1.19, 9.43'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row11:col5 = '−4.55, 4.56'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row13:col5 = '0.335, 1.05'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row14:col2 = 'Scale parameter for V2 RE'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row14:col5 = '0.580, 1.01'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row16:col5 = '0.0753, 0.0948'
- unparsed cell Eudy-Byrne_2023_table_p4_1:row17:col5 = '−0.0253, 0.0693'

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.793 (23/29 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | [] | ['power'] | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_f_age_power]` |  | -1.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q314_age_power]` | -1.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd/f]` | 2570.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | nalbuphine | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | nalbuphine | unknown | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Eudy-Byrne_2023_table_p4_1:row1:col3', 'Eudy-Byrne_2023_table_p4_1:row1:col4'] |
| C5_dimension_Q310 | pass | [time] |  | ['Eudy-Byrne_2023_table_p4_1:row6:col3', 'Eudy-Byrne_2023_table_p4_1:row6:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Eudy-Byrne_2023_table_p4_1:row5:col3', 'Eudy-Byrne_2023_table_p4_1:row5:col4'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Eudy-Byrne_2023_table_p4_1:row4:col3', 'Eudy-Byrne_2023_table_p4_1:row4:col4'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['Eudy-Byrne_2023_table_p4_1:row3:col3', 'Eudy-Byrne_2023_table_p4_1:row3:col4'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Eudy-Byrne_2023_table_p4_1:row2:col3', 'Eudy-Byrne_2023_table_p4_1:row2:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 573 L/h | ['Eudy-Byrne_2023_table_p4_1:row1:col3', 'Eudy-Byrne_2023_table_p4_1:row1:col4'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 4.82e+03 L | ['Eudy-Byrne_2023_table_p4_1:row2:col3', 'Eudy-Byrne_2023_table_p4_1:row2:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=nalbuphine) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.793 (23 of 29 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.793 | cross-check contradicted by a second reader: verdict disputed; agreement 0.793 (23 of 29 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_modelica.zip" download>Nalbuphine_EudyByrne2023_reference_modelica.zip</a> <span class="pk-size">(5.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_fmi.zip" download>Nalbuphine_EudyByrne2023_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_matlab.zip" download>Nalbuphine_EudyByrne2023_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_matlab_simbio.zip" download>Nalbuphine_EudyByrne2023_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_sbml.zip" download>Nalbuphine_EudyByrne2023_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_cellml.zip" download>Nalbuphine_EudyByrne2023_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_nlmixr2.zip" download>Nalbuphine_EudyByrne2023_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3574 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2.7e-05 | kg |
| input | model | `Cl` | 0.0001592 | m3/s |
| input | model | `VdPerKg` | 0.06886 | m3/kg |
| input | model | `VdpPerKg` | 0.5371 | m3/kg |
| input | model | `k12` | 2.944e-05 | m3/s |
| input | model | `k21` | 2.944e-05 | m3/s |
| input | model | `ka` | 0.0002294 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Eudy-Byrne R, Riggs M, Hawi A, Sciascia T, Rohatagi S. A population pharmacokinetic-pharmacodynamic model evaluating efficacy of nalbuphine extended-release in patients with prurigo nodularis. British journal of clinical pharmacology 89(7):2088–2101 (2023). [doi:10.1111/bcp.15663](https://doi.org/10.1111/bcp.15663)

**This record:** Pharmacolibrary, model `Nalbuphine_EudyByrne2023_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference>

```bibtex
@misc{pharmacolibrary_NalbuphineEudyByrne2023reference,
  title  = {{Pharmacolibrary model Nalbuphine_EudyByrne2023_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference},
  note   = {Parameters from doi:10.1111/bcp.15663},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 27 mg, single dose, first-order absorption (ka 0.826 /h, F 1). Doses in the paper: 27, 54, 81, 108, 162 mg.

<dbs-fmusim paramsurl="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_nalbuphine/Nalbuphine_EudyByrne2023_reference/Nalbuphine_EudyByrne2023_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Nalbuphine_EudyByrne2023_reference_params.json` · controls `Nalbuphine_EudyByrne2023_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnalbuphine%5D%20Nalbuphine_EudyByrne2023_reference&amp;body=Drug%3A%20nalbuphine%0ARecord%3A%20Nalbuphine_EudyByrne2023_reference%0APaper%3A%20Eudy-Byrne_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nalbuphine%2FNalbuphine_EudyByrne2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 05:31 UTC</sub>
