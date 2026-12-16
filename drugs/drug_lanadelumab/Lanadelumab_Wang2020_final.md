<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B06A&quot;,&quot;href&quot;:&quot;atc/B06A.md&quot;},{&quot;label&quot;:&quot;lanadelumab&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/&quot;},{&quot;label&quot;:&quot;Wang_2020 \u00b7 final&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lanadelumab_Wang2020_final&quot;,&quot;label&quot;:&quot;Wang_2020_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/Lanadelumab_Wang2020_final.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Lanadelumab_Chang2018_reference&quot;,&quot;label&quot;:&quot;Chang_2018_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/Lanadelumab_Chang2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Chang_2018_ACoP_cHMWK&quot;,&quot;label&quot;:&quot;Chang_2018_ACoP \u00b7 cHMWK&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Chang_2018_ACoP_cHMWK.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2020_cHMWK&quot;,&quot;label&quot;:&quot;Wang_2020 \u00b7 cHMWK&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Wang_2020_cHMWK.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2020_HAE_attack_rate&quot;,&quot;label&quot;:&quot;Wang_2020 \u00b7 HAE attack rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Wang_2020_HAE_attack_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# lanadelumab — `Lanadelumab_Wang2020_final`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="lanadelumab" model-id="Lanadelumab_Wang2020_final" status="simulated" stale="false" population="healthy subjects and patients with hereditary angioedema" measured-compound="lanadelumab" parameterization="apparent" topology="1C"></div>

## Citation
Wang Y, Marier JF, Kassir N, Chang C, Martin P. Pharmacokinetics, Pharmacodynamics, and Exposure-Response of Lanadelumab for Hereditary Angioedema. Clinical and translational science 13(6):1208–1216 (2020).
  ·  DOI: [10.1111/cts.12806](https://doi.org/10.1111/cts.12806)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy subjects and patients with hereditary angioedema · condition hereditary angioedema · age group mixed.

**Dosing:** 150, 300, 400 mg, sc, multiple, every 14 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final.svg" alt="Lanadelumab_Wang2020_final diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_lanadelumab v_f_lanadelumab aucss_lanadelumab cavg_lanadelumab cmax_lanadelumab cmin_lanadelumab tmax_lanadelumab t1_2z_lanadelumab kabs_lanadelumab vnorm_lanadelumab"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L/hour) | CL/F | 0.0278 | L/hour | 24.3 |
| V/F (L) | V/F | 14.1 | L | 20.8 |
| AUCtau,ss (µg × day/mL) | AUCSS | 233 | µg × day/mL | 24.3 |
| Cave,ss (µg/mL) | Cavg | 8.31 | µg/mL | 24.3 |
| Cmax,ss (µg/mL) | Cmax | 35.5 | µg/mL | 33.2 |
| Cmin,ss (µg/mL) | Cmin | 24.6 | µg/mL | 33.3 |
| Tmax (hour) | tmax | 124 | hour | 21.1 |
| t 1/2 (hour) | t1/2z | 357 | hour | 13.5 |
| Ka (1/h) | kabs | 0.0179 | 1/h |  |
| V/F/BW(L) | Vnorm | 0.182 | L | 20.2 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.455). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated: every check that could be run on this record passed; no value reported in the paper was compared with the simulation.**

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[auctau,ss].rse_percent`: this record has 24.3, the second reading none; it also differs on 11 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/hour) | `Q27` · CL/F | 0.0278 | L/hour | 7.722e-09 | m3/s | l/h | 24.3 | exact (1) | cts12806-tbl-0001:row0:col4, cts12806-tbl-0001:row0:col8, cts12806-tbl-0001:row0:col12 |
| V/F (L) | `Q76` · V/F | 14.1 | L | 0.0141 | m3 | l | 20.8 | exact (1) | cts12806-tbl-0001:row1:col4, cts12806-tbl-0001:row1:col8, cts12806-tbl-0001:row1:col12, Wang_2020_table_S13:row5:col1, Wang_2020_table_S13:row5:col2, Wang_2020_table_S13:row5:col4, Wang_2020_table_S13:row5:col5, Wang_2020_table_S13:row5:col6 |
| AUCtau,ss (µg × day/mL) | `Q18` · AUCSS | 233 | µg × day/mL | 2.013e+04 | kg*s/m3 | (d·µg)/ml | 24.3 | llm (0.6) | cts12806-tbl-0001:row2:col4, cts12806-tbl-0001:row2:col8, cts12806-tbl-0001:row2:col12 |
| Cave,ss (µg/mL) | `Q71` · Cavg | 8.31 | µg/mL | 0.00831 | kg/m3 | µg/ml | 24.3 | llm_confirmed (0.6) | cts12806-tbl-0001:row3:col4, cts12806-tbl-0001:row3:col8, cts12806-tbl-0001:row3:col12 |
| Cmax,ss (µg/mL) | `Q32` · Cmax | 35.5 | µg/mL | 0.0355 | kg/m3 | µg/ml | 33.2 | llm_confirmed (0.6) | cts12806-tbl-0001:row4:col4, cts12806-tbl-0001:row4:col8, cts12806-tbl-0001:row4:col12, Wang_2020_table_S14:row8:col2, Wang_2020_table_S14:row8:col3, Wang_2020_table_S14:row8:col4, Wang_2020_table_S14:row8:col5, Wang_2020_table_S14:row8:col6, Wang_2020_table_S14:row8:col7, Wang_2020_table_S14:row8:col8, Wang_2020_table_S14:row8:col9, Wang_2020_table_S14:row8:col10, Wang_2020_table_S14:row8:col11 |
| Cmin,ss (µg/mL) | `Q36` · Cmin | 24.6 | µg/mL | 0.0246 | kg/m3 | µg/ml | 33.3 | llm_confirmed (0.6) | cts12806-tbl-0001:row5:col4, cts12806-tbl-0001:row5:col8, cts12806-tbl-0001:row5:col12, Wang_2020_table_S14:row9:col2, Wang_2020_table_S14:row9:col3, Wang_2020_table_S14:row9:col4, Wang_2020_table_S14:row9:col5, Wang_2020_table_S14:row9:col6, Wang_2020_table_S14:row9:col7, Wang_2020_table_S14:row9:col8, Wang_2020_table_S14:row9:col9, Wang_2020_table_S14:row9:col10, Wang_2020_table_S14:row9:col11 |
| Tmax (hour) | `Q56` · tmax | 124 | hour | 4.464e+05 | s | h | 21.1 | exact (1) | cts12806-tbl-0001:row6:col4, cts12806-tbl-0001:row6:col8, cts12806-tbl-0001:row6:col12 |
| t 1/2 (hour) | `Q57` · t1/2z | 357 | hour | 1.285e+06 | s | h | 13.5 | half_life_rule (0.95) | cts12806-tbl-0001:row7:col1, cts12806-tbl-0001:row7:col4, cts12806-tbl-0001:row7:col8, cts12806-tbl-0001:row7:col12 |
| Ka (1/h) | `Q49` · kabs | 0.0179 | 1/h | 4.972e-06 | 1/s | 1/h |  | exact (1) | Wang_2020_table_S13:row1:col1, Wang_2020_table_S13:row1:col2, Wang_2020_table_S13:row1:col4, Wang_2020_table_S13:row1:col5, Wang_2020_table_S13:row1:col6 |
| V/F/BW(L) | `Q352` · Vnorm | 0.182 | L | 0.000182 | m3 | l | 20.2 | llm (0.6) | Wang_2020_table_S14:row3:col2, Wang_2020_table_S14:row3:col3, Wang_2020_table_S14:row3:col4, Wang_2020_table_S14:row3:col5, Wang_2020_table_S14:row3:col6, Wang_2020_table_S14:row3:col7, Wang_2020_table_S14:row3:col8, Wang_2020_table_S14:row3:col9, Wang_2020_table_S14:row3:col10, Wang_2020_table_S14:row3:col11 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- column 'bootstrap resampling analysis (n=500 replicates)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q27 ('CL/F (L/h)', value '0.0249') — already have one for this compound
- dropped unlinked row (NIL): 'x Weight (WT/70)' — extend the ontology if this is a real PK parameter (source ['Wang_2020_table_S13:row3:col1', 'Wang_2020_table_S13:row3:col4', 'Wang_2020_table_S13:row3:col5', 'Wang_2020_table_S13:row3:col6', 'Wang_2020_table_S13:row6:col1', 'Wang_2020_table_S13:row6:col4', 'Wang_2020_table_S13:row6:col5', 'Wang_2020_table_S13:row6:col6'])
- dropped unlinked row (NIL): 'x If Healthy Subjects' — extend the ontology if this is a real PK parameter (source ['Wang_2020_table_S13:row4:col1', 'Wang_2020_table_S13:row4:col4', 'Wang_2020_table_S13:row4:col5', 'Wang_2020_table_S13:row4:col6'])
- dropped duplicate Q27 ('CL/F(L/h)', value '0.0278') — already have one for this compound
- dropped duplicate Q76 ('V/F(L)', value '14.4') — already have one for this compound
- dropped duplicate Q27 ('CL/F/BW(L/h/kg)', value '0.000353') — already have one for this compound
- dropped duplicate Q49 ('Ka(h-1)', value '0.0178') — already have one for this compound
- dropped duplicate Q18 ('AUCtau,ss (µg·h/mL)', value '10800') — already have one for this compound
- dropped duplicate Q18 ('AUCtau,ss (µg·day/mL)', value '452') — already have one for this compound
- dropped duplicate Q71 ('Cav,ss(µg/mL)', value '32.2') — already have one for this compound
- dropped duplicate Q57 ('t1/2(h)', value '345') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=lanadelumab
- model-stage split: 'final' is the final model of Wang_2020 (paper reports 2 stages: base, final); same population, different model-building step
- molar mass: none found for 'lanadelumab' — its concentrations stay mass-only

**Extraction notes:**
- transposed table cts12806-tbl-0001: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- unparsed cell cts12806-tbl-0001:row0:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row0:col5 = '0.0278 (0.0173–0.0458)'
- unparsed cell cts12806-tbl-0001:row0:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row0:col9 = '0.0292 (0.0168–0.0583)'
- unparsed cell cts12806-tbl-0001:row0:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row0:col13 = '0.0295 (0.0188–0.0822)'
- unparsed cell cts12806-tbl-0001:row1:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row1:col5 = '14.8 (9.03–19.3)'
- unparsed cell cts12806-tbl-0001:row1:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row1:col9 = '14.9 (8.39–27.7)'
- unparsed cell cts12806-tbl-0001:row1:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row1:col13 = '15.2 (10.2–31.3)'
- unparsed cell cts12806-tbl-0001:row2:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row2:col5 = '218 (132–346)'
- unparsed cell cts12806-tbl-0001:row2:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row2:col9 = '425 (217–740)'
- unparsed cell cts12806-tbl-0001:row2:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row2:col13 = '422 (140–625)'
- unparsed cell cts12806-tbl-0001:row3:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row3:col5 = '7.77 (4.73–12.3)'
- unparsed cell cts12806-tbl-0001:row3:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row3:col9 = '15.2 (7.74–26.4)'
- unparsed cell cts12806-tbl-0001:row3:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row3:col13 = '30.1 (10.0–44.6)'
- unparsed cell cts12806-tbl-0001:row4:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row4:col5 = '11.4 (7.22–17.6)'
- unparsed cell cts12806-tbl-0001:row4:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row4:col9 = '22.3 (11.1–40.4)'
- unparsed cell cts12806-tbl-0001:row4:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row4:col13 = '35.5 (12.1–53.7)'
- unparsed cell cts12806-tbl-0001:row5:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row5:col5 = '4.47 (2.42–7.75)'
- unparsed cell cts12806-tbl-0001:row5:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row5:col9 = '8.66 (2.97–14.7)'
- unparsed cell cts12806-tbl-0001:row5:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row5:col13 = '24.0 (8.56–42.4)'
- unparsed cell cts12806-tbl-0001:row6:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row6:col5 = '120 (96.0–217)'
- unparsed cell cts12806-tbl-0001:row6:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row6:col9 = '121 (73.0–191)'
- unparsed cell cts12806-tbl-0001:row6:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row6:col13 = '97.4 (74.3–121)'
- unparsed cell cts12806-tbl-0001:row7:col2 = '150 mg Q4W'
- unparsed cell cts12806-tbl-0001:row7:col5 = '351 (291–443)'
- unparsed cell cts12806-tbl-0001:row7:col6 = '300 mg Q4W'
- unparsed cell cts12806-tbl-0001:row7:col9 = '340 (234–416)'
- unparsed cell cts12806-tbl-0001:row7:col10 = '300 mg Q2W'
- unparsed cell cts12806-tbl-0001:row7:col13 = '352 (258–507)'
- companion parameter table S7 transcribed (5 record(s), model stage 'base')
- unparsed cell Wang_2020_table_S13:row1:col3 = '45.1%'
- unparsed cell Wang_2020_table_S13:row2:col3 = '9.5%'
- unparsed cell Wang_2020_table_S13:row5:col3 = '23.6%'
- companion parameter table S13 transcribed (35 record(s), model stage 'final')
- transposed table Wang_2020_table_S14: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- companion parameter table S14 transcribed (121 record(s))
- LLM selected parameter table(s) 1, S7, S13, S14

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.455 (10/22 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auctau,ss].rse_percent` | 24.3 |  | mismatch |
| `gpt-oss-120b` | `parameters[cave,ss].rse_percent` | 24.3 |  | mismatch |
| `gpt-oss-120b` | `parameters[cl/f].rse_percent` | 24.3 |  | mismatch |
| `gpt-oss-120b` | `parameters[cmax,ss].rse_percent` | 33.2 |  | mismatch |
| `gpt-oss-120b` | `parameters[cmax,ss].value` | 35.5 | 34.4 | mismatch |
| `gpt-oss-120b` | `parameters[cmin,ss].rse_percent` | 33.3 |  | mismatch |
| `gpt-oss-120b` | `parameters[cmin,ss].value` | 24.6 | 25.4 | mismatch |
| `gpt-oss-120b` | `parameters[ka]` | 0.0179 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2].rse_percent` | 13.5 |  | mismatch |
| `gpt-oss-120b` | `parameters[tmax].rse_percent` | 21.1 |  | mismatch |
| `gpt-oss-120b` | `parameters[v/f/bw]` | 0.182 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f].rse_percent` | 20.8 |  | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q18 | pass | [mass] * [time] / [length] ** 3 |  | ['cts12806-tbl-0001:row2:col4', 'cts12806-tbl-0001:row2:col8', 'cts12806-tbl-0001:row2:col12'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cts12806-tbl-0001:row0:col4', 'cts12806-tbl-0001:row0:col8', 'cts12806-tbl-0001:row0:col12'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['cts12806-tbl-0001:row4:col4', 'cts12806-tbl-0001:row4:col8', 'cts12806-tbl-0001:row4:col12', 'Wang_2020_table_S14:row8:col2', 'Wang_2020_table_S14:row8:col3', 'Wang_2020_table_S14:row8:col4', 'Wang_2020_table_S14:row8:col5', 'Wang_2020_table_S14:row8:col6', 'Wang_2020_table_S14:row8:col7', 'Wang_2020_table_S14:row8:col8', 'Wang_2020_table_S14:row8:col9', 'Wang_2020_table_S14:row8:col10', 'Wang_2020_table_S14:row8:col11'] |
| C5_dimension_Q352 | pass | [length] ** 3 |  | ['Wang_2020_table_S14:row3:col2', 'Wang_2020_table_S14:row3:col3', 'Wang_2020_table_S14:row3:col4', 'Wang_2020_table_S14:row3:col5', 'Wang_2020_table_S14:row3:col6', 'Wang_2020_table_S14:row3:col7', 'Wang_2020_table_S14:row3:col8', 'Wang_2020_table_S14:row3:col9', 'Wang_2020_table_S14:row3:col10', 'Wang_2020_table_S14:row3:col11'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  | ['cts12806-tbl-0001:row5:col4', 'cts12806-tbl-0001:row5:col8', 'cts12806-tbl-0001:row5:col12', 'Wang_2020_table_S14:row9:col2', 'Wang_2020_table_S14:row9:col3', 'Wang_2020_table_S14:row9:col4', 'Wang_2020_table_S14:row9:col5', 'Wang_2020_table_S14:row9:col6', 'Wang_2020_table_S14:row9:col7', 'Wang_2020_table_S14:row9:col8', 'Wang_2020_table_S14:row9:col9', 'Wang_2020_table_S14:row9:col10', 'Wang_2020_table_S14:row9:col11'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Wang_2020_table_S13:row1:col1', 'Wang_2020_table_S13:row1:col2', 'Wang_2020_table_S13:row1:col4', 'Wang_2020_table_S13:row1:col5', 'Wang_2020_table_S13:row1:col6'] |
| C5_dimension_Q56 | pass | [time] |  | ['cts12806-tbl-0001:row6:col4', 'cts12806-tbl-0001:row6:col8', 'cts12806-tbl-0001:row6:col12'] |
| C5_dimension_Q57 | pass | [time] |  | ['cts12806-tbl-0001:row7:col1', 'cts12806-tbl-0001:row7:col4', 'cts12806-tbl-0001:row7:col8', 'cts12806-tbl-0001:row7:col12'] |
| C5_dimension_Q71 | pass | [mass] / [length] ** 3 |  | ['cts12806-tbl-0001:row3:col4', 'cts12806-tbl-0001:row3:col8', 'cts12806-tbl-0001:row3:col12'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['cts12806-tbl-0001:row1:col4', 'cts12806-tbl-0001:row1:col8', 'cts12806-tbl-0001:row1:col12', 'Wang_2020_table_S13:row5:col1', 'Wang_2020_table_S13:row5:col2', 'Wang_2020_table_S13:row5:col4', 'Wang_2020_table_S13:row5:col5', 'Wang_2020_table_S13:row5:col6'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0278 L/h | ['cts12806-tbl-0001:row0:col4', 'cts12806-tbl-0001:row0:col8', 'cts12806-tbl-0001:row0:col12'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 14.1 L | ['cts12806-tbl-0001:row1:col4', 'cts12806-tbl-0001:row1:col8', 'cts12806-tbl-0001:row1:col12', 'Wang_2020_table_S13:row5:col1', 'Wang_2020_table_S13:row5:col2', 'Wang_2020_table_S13:row5:col4', 'Wang_2020_table_S13:row5:col5', 'Wang_2020_table_S13:row5:col6'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=lanadelumab) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 3 scholar param(s) emitted or defaulted | 3 covered | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified | LLM adjudication → deterministic rule |
| X1_cross_check | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_modelica.zip" download>Lanadelumab_Wang2020_final_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_fmi.zip" download>Lanadelumab_Wang2020_final_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_matlab.zip" download>Lanadelumab_Wang2020_final_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_matlab_simbio.zip" download>Lanadelumab_Wang2020_final_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_sbml.zip" download>Lanadelumab_Wang2020_final_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_cellml.zip" download>Lanadelumab_Wang2020_final_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_nlmixr2.zip" download>Lanadelumab_Wang2020_final_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00015 | kg |
| input | model | `Cl` | 7.722e-09 | m3/s |
| input | model | `VdPerKg` | 0.0002014 | m3/kg |
| input | model | `ka` | 4.972e-06 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Wang Y, Marier JF, Kassir N, Chang C, Martin P. Pharmacokinetics, Pharmacodynamics, and Exposure-Response of Lanadelumab for Hereditary Angioedema. Clinical and translational science 13(6):1208–1216 (2020). [doi:10.1111/cts.12806](https://doi.org/10.1111/cts.12806)

**This record:** Pharmacolibrary, model `Lanadelumab_Wang2020_final`. <https://pharmacolibrary.github.io/#/drugs/drug_lanadelumab/Lanadelumab_Wang2020_final>

```bibtex
@misc{pharmacolibrary_LanadelumabWang2020final,
  title  = {{Pharmacolibrary model Lanadelumab_Wang2020_final}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_lanadelumab/Lanadelumab_Wang2020_final},
  note   = {Parameters from doi:10.1111/cts.12806},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 150 mg, single dose, first-order absorption (ka 0.0179 /h, F 1). Doses in the paper: 150, 300, 400 mg.

<dbs-fmusim paramsurl="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_lanadelumab/Lanadelumab_Wang2020_final/Lanadelumab_Wang2020_final_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Lanadelumab_Wang2020_final_params.json` · controls `Lanadelumab_Wang2020_final_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blanadelumab%5D%20Lanadelumab_Wang2020_final&amp;body=Drug%3A%20lanadelumab%0ARecord%3A%20Lanadelumab_Wang2020_final%0APaper%3A%20Wang_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lanadelumab%2FLanadelumab_Wang2020_final%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 01:16 UTC</sub>
