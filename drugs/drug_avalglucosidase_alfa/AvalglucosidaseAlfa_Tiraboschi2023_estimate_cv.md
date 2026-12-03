<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;avalglucosidase alfa&quot;,&quot;href&quot;:&quot;drugs/drug_avalglucosidase_alfa/&quot;},{&quot;label&quot;:&quot;Tiraboschi_2023 \u00b7 estimate_cv&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# avalglucosidase alfa — `AvalglucosidaseAlfa_Tiraboschi2023_estimate_cv`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit mg/h ([mass] / [time]) vs [mass] / [time].

<div class="pk-model-meta" hidden drug="avalglucosidase alfa" model-id="AvalglucosidaseAlfa_Tiraboschi2023_estimate_cv" status="rejected" stale="false" population="pediatric and adult patients with Pompe disease" measured-compound="avalglucosidase_alfa" parameterization="mechanistic" topology="2C"></div>

## Citation
Tiraboschi G, Marchionni D, Tuffal G, Fabre D, Martinez JM, Haack KA et al. Population pharmacokinetic modeling and dosing simulation of avalglucosidase alfa for selecting alternative dosing regimen in pediatric patients with late-onset pompe disease. Journal of pharmacokinetics and pharmacodynamics 50(6):461–474 (2023).
  ·  DOI: [10.1007/s10928-023-09874-8](https://doi.org/10.1007/s10928-023-09874-8)

## Population and dosing

**Population:** pediatric and adult patients with Pompe disease · condition Pompe disease · age group mixed.

**Dosing:** 1400, 2800 mg, iv, multiple, every 336 h.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted, plus 3 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_avalglucosidase_alfa v1_avalglucosidase_alfa vmax_avalglucosidase_alfa km_avalglucosidase_alfa q_avalglucosidase_alfa v2_avalglucosidase_alfa q3_avalglucosidase_alfa v3_avalglucosidase_alfa effect_of_wt_on_vmc_avalglucosidase_alfa theta_cl_wt_avalglucosidase_alfa theta_v1_wt_avalglucosidase_alfa"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/h) | CL | 0.808 | L/h |
| V1 (L) | V1 | 3.37 | L |
| Vmax (mg/h) | Vmax | 12 | mg/h |
| Km (µg/mL) | Km | 0.541 | µg/mL |
| Q2 (L/h) | Q | 0.254 | L/h |
| V2 (L) | V2 | 296 | L |
| Q3 (L/h) | Q3 | 1.87 | L/h |
| V3 (L) | V3 | 1.31 | L |
| effect_of_wt_on_vmc | effect_of_wt_on_vmc | 0.463 |  |
| theta_cl_wt | theta_cl_wt | 0.896 |  |
| theta_v1_wt | theta_v1_wt | 0.661 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_avalglucosidase_alfa/AvalglucosidaseAlfa_Tiraboschi2023_estimate_cv/AvalglucosidaseAlfa_Tiraboschi2023_estimate_cv_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.722). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated (param-derived)</span></td><td>A model built from values the paper reported (a non-compartmental analysis, a review's typical values), not one it fitted: it runs and no check contradicts it, but it is not the paper's model. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit mg/h ([mass] / [time]) vs [mass] / [time].**

A reported unit could not be converted (Vmax and Km), so that value has no SI equivalent. Extracted — avalglucosidase alfa: CL 0.808 L/h, V1 3.37 L, Vmax 12 mg/h, Km 0.541 µg/mL, Q 0.254 L/h, V2 296 L, Q3 1.87 L/h, V3 1.31 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has avalglucosidase_alfa, the second reading unknown; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 0.808 | L/h | 2.244e-07 | m3/s | l/h | exact (1) | Tab3:row1:col1 |
| V1 (L) | `Q63` · V1 | 3.37 | L | 0.00337 | m3 | l | exact (1) | Tab3:row2:col1 |
| Vmax (mg/h) | `Q66` · Vmax | 12 | mg/h |  |  | mg/h | special_case (0.95) | Tab3:row3:col1 |
| Km (µg/mL) | `Q1` · Km | 0.541 | µg/mL |  |  | µg/ml | exact (1) | Tab3:row4:col1 |
| Q2 (L/h) | `Q30` · Q | 0.254 | L/h | 7.056e-08 | m3/s | l/h | special_case (0.95) | Tab3:row5:col1 |
| V2 (L) | `Q64` · V2 | 296 | L | 0.296 | m3 | l | exact (1) | Tab3:row6:col1 |
| Q3 (L/h) | `Q308` · Q3 | 1.87 | L/h | 5.194e-07 | m3/s | l/h | exact (1) | Tab3:row7:col1 |
| V3 (L) | `Q77` · V3 | 1.31 | L | 0.00131 | m3 | l | exact (1) | Tab3:row8:col1 |
| effect_of_wt_on_vmc | `Q900` · effect_of_wt_on_vmc | 0.463 |  |  |  |  |  | Tab3:row12:col1 |
| theta_cl_wt | `Q900` · theta_cl_wt | 0.896 |  |  |  |  |  | Tab3:row10:col1 |
| theta_v1_wt | `Q900` · theta_v1_wt | 0.661 |  |  |  |  |  | Tab3:row11:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'estimate (cv %)' classified 'rse' by the LLM but kept as the estimate: the header names the point value
- unit_dimension_mismatch: 'Vmax (mg/h)' → Q66 (unit '[mass] / [time]' vs ontology '[length] ** 3') — route to review
- dropped duplicate Q30 ('Qpc (L/h)', value '0.0157') — already have one for this compound
- covariate level 'Effect of WT on Vmc' → Q900:effect_of_wt_on_vmc = 0.463 (linear_fractional on Q22)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=avalglucosidase_alfa
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'estimate (cv %)' subgroup of Tiraboschi_2023 (paper reports 3 populations: 20 mg/kg, 40 mg/kg, estimate (cv %))
- molar mass: none found for 'avalglucosidase_alfa' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell Tab3:row1:col2 = '3.33%'
- unparsed cell Tab3:row1:col3 = '[0.755;0.862]'
- unparsed cell Tab3:row1:col5 = '[0.674;0.874]'
- unparsed cell Tab3:row2:col2 = '2.21%'
- unparsed cell Tab3:row2:col3 = '[3.22;3.52]'
- unparsed cell Tab3:row2:col5 = '[3;3.57]'
- unparsed cell Tab3:row3:col2 = '4.59%'
- unparsed cell Tab3:row3:col3 = '[10.9;13.1]'
- unparsed cell Tab3:row3:col5 = '[9.28;15.1]'
- unparsed cell Tab3:row4:col2 = '4.45%'
- unparsed cell Tab3:row4:col3 = '[0.493;0.589]'
- unparsed cell Tab3:row4:col5 = '[0.395;0.728]'
- unparsed cell Tab3:row9:col2 = '11.60%'
- unparsed cell Tab3:row9:col3 = '[0.0121;0.0194]'
- unparsed cell Tab3:row9:col5 = '[0.00826;0.0227]'
- unparsed cell Tab3:row10:col2 = '7.91%'
- unparsed cell Tab3:row10:col3 = '[0.754;1.04]'
- unparsed cell Tab3:row10:col5 = '[0.618;1.1]'
- unparsed cell Tab3:row11:col2 = '6.29%'
- unparsed cell Tab3:row11:col3 = '[0.578;0.744]'
- unparsed cell Tab3:row11:col5 = '[0.484;0.78]'
- unparsed cell Tab3:row12:col2 = '12%'
- unparsed cell Tab3:row12:col3 = '[0.352;0.574]'
- unparsed cell Tab3:row12:col5 = '[0.166;0.652]'
- unparsed cell Tab3:row14:col1 = '0.0907 (30.8%)'
- unparsed cell Tab3:row14:col2 = '18.50%'
- unparsed cell Tab3:row14:col3 = '[0.0578;0.124] (7.56%)'
- unparsed cell Tab3:row14:col5 = '[0.0573;0.136]'
- unparsed cell Tab3:row15:col1 = '0.0184 (13.6%)'
- unparsed cell Tab3:row15:col2 = '35.20%'
- unparsed cell Tab3:row15:col3 = '[0.00569;0.031] (28.3%)'
- unparsed cell Tab3:row15:col5 = '[0.00476;0.0388]'
- unparsed cell Tab3:row16:col1 = '0.118 (35.4%)'
- unparsed cell Tab3:row16:col2 = '25.40%'
- unparsed cell Tab3:row16:col3 = '[0.0593;0.177] (30.4%)'
- unparsed cell Tab3:row16:col5 = '[0.0201;0.236]'
- unparsed cell Tab3:row17:col1 = '0.243 (52.4%)'
- unparsed cell Tab3:row17:col2 = '27.90%'
- unparsed cell Tab3:row17:col3 = '[0.11;0.376] (29.6%)'
- unparsed cell Tab3:row17:col5 = '[0.0702;0.417]'
- unparsed cell Tab3:row18:col1 = '1.23 (156%)'
- unparsed cell Tab3:row18:col2 = '26.20%'
- unparsed cell Tab3:row18:col3 = '[0.599;1.86] (30.6%)'
- unparsed cell Tab3:row18:col5 = '[0.492;3.48]'
- unparsed cell Tab3:row20:col1 = '0.12 (34.6%)'
- unparsed cell Tab3:row20:col2 = '2.43%'
- unparsed cell Tab3:row20:col3 = '[0.114;0.125]'
- unparsed cell Tab3:row20:col5 = '[0.0967;0.136]'
- unparsed cell Tiraboschi_2023_table_4:row3:col3 = '[157; 139–256]'
- unparsed cell Tiraboschi_2023_table_4:row3:col4 = '[591; 463–1089]'
- unparsed cell Tiraboschi_2023_table_4:row3:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row3:col7 = '[1872; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row4:col3 = '[266; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row4:col4 = '[1164; 737–2149]'
- unparsed cell Tiraboschi_2023_table_4:row6:col6 = '[216; 195–250]'
- unparsed cell Tiraboschi_2023_table_4:row6:col7 = '[1419; 1247–1584]'
- unparsed cell Tiraboschi_2023_table_4:row7:col2 = '[157; 151–256]'
- unparsed cell Tiraboschi_2023_table_4:row7:col3 = '[157; 151–256]'
- unparsed cell Tiraboschi_2023_table_4:row7:col4 = '[591; 576–1089]'
- unparsed cell Tiraboschi_2023_table_4:row7:col6 = '[320; 232–382]'
- unparsed cell Tiraboschi_2023_table_4:row7:col7 = '[2181; 1536–2620]'
- unparsed cell Tiraboschi_2023_table_4:row9:col2 = '[268; 189–378]'
- unparsed cell Tiraboschi_2023_table_4:row9:col3 = '[268; 189–378]'
- unparsed cell Tiraboschi_2023_table_4:row9:col4 = '[1141; 737–2149]'
- unparsed cell Tiraboschi_2023_table_4:row10:col2 = '[265; 160–368]'
- unparsed cell Tiraboschi_2023_table_4:row10:col3 = '[265; 160–368]'
- unparsed cell Tiraboschi_2023_table_4:row10:col4 = '[1264; 824–2086]'
- unparsed cell Tiraboschi_2023_table_4:row12:col2 = '[209; 139–256]'
- unparsed cell Tiraboschi_2023_table_4:row12:col3 = '[209; 139–256]'
- unparsed cell Tiraboschi_2023_table_4:row12:col4 = '[833; 463–1089]'
- unparsed cell Tiraboschi_2023_table_4:row12:col6 = '[250; 195–381]'
- unparsed cell Tiraboschi_2023_table_4:row12:col7 = '[1584; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row13:col2 = '[263; 160–368]'
- unparsed cell Tiraboschi_2023_table_4:row13:col3 = '[263; 160–368]'
- unparsed cell Tiraboschi_2023_table_4:row13:col4 = '[1164; 749–2086]'
- unparsed cell Tiraboschi_2023_table_4:row14:col2 = '[307; 273–378]'
- unparsed cell Tiraboschi_2023_table_4:row14:col3 = '[307; 273–378]'
- unparsed cell Tiraboschi_2023_table_4:row14:col4 = '[1333; 997–2149]'
- unparsed cell Tiraboschi_2023_table_4:row16:col2 = '[254; 139–366]'
- unparsed cell Tiraboschi_2023_table_4:row16:col3 = '[254; 139–366]'
- unparsed cell Tiraboschi_2023_table_4:row16:col4 = '[1053; 463–2149]'
- unparsed cell Tiraboschi_2023_table_4:row16:col6 = '[232; 195–328]'
- unparsed cell Tiraboschi_2023_table_4:row16:col7 = '[1536; 1247–2277]'
- unparsed cell Tiraboschi_2023_table_4:row17:col2 = '[271; 151–378]'
- unparsed cell Tiraboschi_2023_table_4:row17:col3 = '[271; 151–378]'
- unparsed cell Tiraboschi_2023_table_4:row17:col4 = '[1188; 576–2086]'
- unparsed cell Tiraboschi_2023_table_4:row17:col6 = '[275; 216–382]'
- unparsed cell Tiraboschi_2023_table_4:row17:col7 = '[1872; 1419–2620]'
- unparsed cell Tiraboschi_2023_table_4:row19:col2 = '[231; 151–279]'
- unparsed cell Tiraboschi_2023_table_4:row19:col3 = '[231; 151–279]'
- unparsed cell Tiraboschi_2023_table_4:row19:col4 = '[933; 591–1175]'
- unparsed cell Tiraboschi_2023_table_4:row19:col6 = '[275; 232–381]'
- unparsed cell Tiraboschi_2023_table_4:row19:col7 = '[1872; 1536–2620]'
- unparsed cell Tiraboschi_2023_table_4:row20:col2 = '[255; 255–278]'
- unparsed cell Tiraboschi_2023_table_4:row20:col3 = '[255; 255–278]'
- unparsed cell Tiraboschi_2023_table_4:row20:col4 = '[1204; 1204–1264]'
- unparsed cell Tiraboschi_2023_table_4:row21:col2 = '[265; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row21:col3 = '[265; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row21:col4 = '[1141; 463–2149]'
- unparsed cell Tiraboschi_2023_table_4:row21:col6 = '[216; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row21:col7 = '[1419; 1247–2449]'
- unparsed cell Tiraboschi_2023_table_4:row23:col2 = '[266; 189–368]'
- unparsed cell Tiraboschi_2023_table_4:row23:col3 = '[266; 189–368]'
- unparsed cell Tiraboschi_2023_table_4:row23:col4 = '[1179; 737–2149]'
- unparsed cell Tiraboschi_2023_table_4:row24:col2 = '[238; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row24:col3 = '[238; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row24:col4 = '[1072; 463–1764]'
- unparsed cell Tiraboschi_2023_table_4:row24:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row24:col7 = '[1872; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row26:col2 = '[265; 265–265]'
- unparsed cell Tiraboschi_2023_table_4:row26:col3 = '[265; 265–265]'
- unparsed cell Tiraboschi_2023_table_4:row27:col2 = '[301; 160–368]'
- unparsed cell Tiraboschi_2023_table_4:row27:col3 = '[301; 160–368]'
- unparsed cell Tiraboschi_2023_table_4:row27:col4 = '[1459; 824–2086]'
- unparsed cell Tiraboschi_2023_table_4:row28:col2 = '[259; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row28:col3 = '[259; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row28:col4 = '[1140; 463–2149]'
- unparsed cell Tiraboschi_2023_table_4:row28:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row28:col7 = '[1872; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row30:col2 = '[238; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row30:col3 = '[238; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row30:col4 = '[1038; 463–2086]'
- unparsed cell Tiraboschi_2023_table_4:row30:col6 = '[250; 232–275]'
- unparsed cell Tiraboschi_2023_table_4:row30:col7 = '[1584; 1536–1872]'
- unparsed cell Tiraboschi_2023_table_4:row31:col2 = '[273; 189–366]'
- unparsed cell Tiraboschi_2023_table_4:row31:col3 = '[273; 189–366]'
- unparsed cell Tiraboschi_2023_table_4:row31:col4 = '[1179; 737–2149]'
- unparsed cell Tiraboschi_2023_table_4:row31:col6 = '[320; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row31:col7 = '[2181; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row33:col2 = '[255; 189–378]'
- unparsed cell Tiraboschi_2023_table_4:row33:col3 = '[255; 189–378]'
- unparsed cell Tiraboschi_2023_table_4:row33:col4 = '[1118; 737–1764]'
- unparsed cell Tiraboschi_2023_table_4:row34:col2 = '[265; 139–368]'
- unparsed cell Tiraboschi_2023_table_4:row34:col3 = '[265; 139–368]'
- unparsed cell Tiraboschi_2023_table_4:row34:col4 = '[1189; 463–2149]'
- unparsed cell Tiraboschi_2023_table_4:row34:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row34:col7 = '[1872; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row36:col2 = '[268; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row36:col3 = '[268; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row36:col4 = '[1160; 737–2149]'
- unparsed cell Tiraboschi_2023_table_4:row37:col2 = '[256; 139–355]'
- unparsed cell Tiraboschi_2023_table_4:row37:col3 = '[256; 139–355]'
- unparsed cell Tiraboschi_2023_table_4:row37:col4 = '[1089; 463–1846]'
- unparsed cell Tiraboschi_2023_table_4:row37:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row37:col7 = '[1872; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row39:col2 = '[268; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row39:col3 = '[268; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row39:col4 = '[1164; 737–2149]'
- unparsed cell Tiraboschi_2023_table_4:row40:col2 = '[255; 139–355]'
- unparsed cell Tiraboschi_2023_table_4:row40:col3 = '[255; 139–355]'
- unparsed cell Tiraboschi_2023_table_4:row40:col4 = '[1053; 463–1846]'
- unparsed cell Tiraboschi_2023_table_4:row40:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row40:col7 = '[1872; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row42:col2 = '[252; 139–366]'
- unparsed cell Tiraboschi_2023_table_4:row42:col3 = '[252; 139–366]'
- unparsed cell Tiraboschi_2023_table_4:row42:col4 = '[1053; 463–2149]'
- unparsed cell Tiraboschi_2023_table_4:row42:col6 = '[250; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row42:col7 = '[1584; 1247–2620]'
- unparsed cell Tiraboschi_2023_table_4:row43:col2 = '[273; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row43:col3 = '[273; 160–378]'
- unparsed cell Tiraboschi_2023_table_4:row43:col4 = '[1189; 737–2086]'
- unparsed cell Tiraboschi_2023_table_4:row43:col6 = '[314; 275–320]'
- unparsed cell Tiraboschi_2023_table_4:row43:col7 = '[2116; 1872–2181]'
- unparsed cell Tiraboschi_2023_table_4:row45:col2 = '[271; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row45:col3 = '[271; 139–378]'
- unparsed cell Tiraboschi_2023_table_4:row45:col4 = '[1188; 463–2149]'
- unparsed cell Tiraboschi_2023_table_4:row46:col2 = '[256; 151–355]'
- unparsed cell Tiraboschi_2023_table_4:row46:col3 = '[256; 151–355]'
- unparsed cell Tiraboschi_2023_table_4:row46:col4 = '[1053; 591–1566]'
- unparsed cell Tiraboschi_2023_table_4:row46:col6 = '[275; 195–382]'
- unparsed cell Tiraboschi_2023_table_4:row46:col7 = '[1872; 1247–2620]'
- companion parameter table 4 transcribed (86 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.722 (13/18 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_wt]` | 0.896 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q27_wt]` |  | 0.896 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | avalglucosidase_alfa | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | avalglucosidase_alfa | unknown | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Tab3:row4:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab3:row1:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab3:row5:col1'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['Tab3:row7:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab3:row2:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab3:row6:col1'] |
| C5_dimension_Q66 | fail | [mass] / [time] | mg/h ([mass] / [time]) | ['Tab3:row3:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Tab3:row8:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.808 | ['Tab3:row1:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.808 L/h | ['Tab3:row1:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.37 L | ['Tab3:row2:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 296 L | ['Tab3:row6:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavalglucosidase_alfa%5D%20AvalglucosidaseAlfa_Tiraboschi2023_estimate_cv&amp;body=Drug%3A%20avalglucosidase_alfa%0ARecord%3A%20AvalglucosidaseAlfa_Tiraboschi2023_estimate_cv%0APaper%3A%20Tiraboschi_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avalglucosidase_alfa%2FAvalglucosidaseAlfa_Tiraboschi2023_estimate_cv%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-05 10:59 UTC</sub>
