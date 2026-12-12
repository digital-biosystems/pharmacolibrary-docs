<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Caprylic acid&quot;,&quot;href&quot;:&quot;drugs/drug_caprylic_acid/&quot;},{&quot;label&quot;:&quot;Voller_2016 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Caprylic acid — `CaprylicAcid_Voller2016_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Caprylic acid" model-id="CaprylicAcid_Voller2016_reference" status="extracted" stale="false" population="patients with essential tremor" measured-compound="octanoic acid" parameterization="apparent" topology="1C"></div>

## Citation
Voller B, Lines E, McCrossin G, Tinaz S, Lungu C, Grimes G et al. Dose-escalation study of octanoic acid in patients with essential tremor. The Journal of clinical investigation 126(4):1451–1457 (2016).
  ·  DOI: [10.1172/JCI83621](https://doi.org/10.1172/JCI83621)

## Population and dosing

**Population:** patients with essential tremor · condition essential tremor · age group adult.

**Dosing:** 560, 1120, 2240, 4480, 8960 mg, oral, single.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="tmax_octanoic_acid cmax_octanoic_acid auclast_octanoic_acid auc_octanoic_acid kel_octanoic_acid t1_2z_octanoic_acid vm_f_octanoic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| tmax (min) | tmax | 58.0 | min |
| Cmax (ng/ml) | Cmax | 31433.3 | ng/ml |
| AUCall (h*ng/ml) | AUClast | 73717.9 | h*ng/ml |
| AUC0-∞ (h*ng/ml) | AUC∞ | 88541.7 | h*ng/ml |
| λz (1/min) | kel | 0.008 | 1/min |
| t1/2 (min) | t1/2z | 150.1 | min |
| V d /F | Vm/F | 398 | l |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_caprylic_acid/CaprylicAcid_Voller2016_reference/CaprylicAcid_Voller2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.917). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[v d /f].parameter_id`: this record has Q367, the second reading Q76. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| tmax (min) | `Q56` · tmax | 58.0 | min | 3480 | s | min | exact (1) | Voller_2016_table_1:row0:col7, Voller_2016_table_1:row1:col7, Voller_2016_table_1:row2:col7, Voller_2016_table_1:row3:col7, Voller_2016_table_1:row4:col7, Voller_2016_table_1:row5:col7, Voller_2016_table_1:row6:col7, Voller_2016_table_1:row7:col7, Voller_2016_table_1:row8:col7, Voller_2016_table_1:row9:col7, Voller_2016_table_1:row10:col7, Voller_2016_table_1:row11:col7, Voller_2016_table_1:row12:col7, Voller_2016_table_1:row13:col7, Voller_2016_table_1:row14:col7, Voller_2016_table_1:row15:col7, Voller_2016_table_1:row17:col7, Voller_2016_table_1:row19:col7, Voller_2016_table_1:row21:col7, Voller_2016_table_1:row23:col7, Voller_2016_table_1:row25:col7 |
| Cmax (ng/ml) | `Q32` · Cmax | 31433.3 | ng/ml | 0.03143 | kg/m3 | ng/ml | exact (1) | Voller_2016_table_1:row0:col8, Voller_2016_table_1:row1:col8, Voller_2016_table_1:row2:col8, Voller_2016_table_1:row3:col8, Voller_2016_table_1:row4:col8, Voller_2016_table_1:row5:col8, Voller_2016_table_1:row6:col8, Voller_2016_table_1:row7:col8, Voller_2016_table_1:row8:col8, Voller_2016_table_1:row9:col8, Voller_2016_table_1:row10:col8, Voller_2016_table_1:row11:col8, Voller_2016_table_1:row12:col8, Voller_2016_table_1:row13:col8, Voller_2016_table_1:row14:col8, Voller_2016_table_1:row15:col8, Voller_2016_table_1:row17:col8, Voller_2016_table_1:row19:col8, Voller_2016_table_1:row21:col8, Voller_2016_table_1:row23:col8 |
| AUCall (h*ng/ml) | `Q74` · AUClast | 73717.9 | h*ng/ml | 265.4 | kg*s/m3 | (h·ng)/ml | exact (1) | Voller_2016_table_1:row0:col9, Voller_2016_table_1:row1:col9, Voller_2016_table_1:row2:col9, Voller_2016_table_1:row3:col9, Voller_2016_table_1:row4:col9, Voller_2016_table_1:row5:col9, Voller_2016_table_1:row6:col9, Voller_2016_table_1:row7:col9, Voller_2016_table_1:row8:col9, Voller_2016_table_1:row9:col9, Voller_2016_table_1:row10:col9, Voller_2016_table_1:row11:col9, Voller_2016_table_1:row12:col9, Voller_2016_table_1:row13:col9, Voller_2016_table_1:row14:col9, Voller_2016_table_1:row15:col9, Voller_2016_table_1:row17:col9, Voller_2016_table_1:row19:col9, Voller_2016_table_1:row21:col9, Voller_2016_table_1:row23:col9 |
| AUC0-∞ (h*ng/ml) | `Q17` · AUC∞ | 88541.7 | h*ng/ml | 318.8 | kg*s/m3 | (h·ng)/ml | exact (1) | Voller_2016_table_1:row0:col10, Voller_2016_table_1:row1:col10, Voller_2016_table_1:row2:col10, Voller_2016_table_1:row3:col10, Voller_2016_table_1:row4:col10, Voller_2016_table_1:row5:col10, Voller_2016_table_1:row6:col10, Voller_2016_table_1:row7:col10, Voller_2016_table_1:row8:col10, Voller_2016_table_1:row9:col10, Voller_2016_table_1:row10:col10, Voller_2016_table_1:row11:col10, Voller_2016_table_1:row12:col10, Voller_2016_table_1:row13:col10, Voller_2016_table_1:row14:col10, Voller_2016_table_1:row15:col10, Voller_2016_table_1:row17:col10, Voller_2016_table_1:row19:col10, Voller_2016_table_1:row21:col10, Voller_2016_table_1:row23:col10 |
| λz (1/min) | `Q47` · kel | 0.008 | 1/min | 0.0001333 | 1/s | 1/min | exact (1) | Voller_2016_table_1:row0:col11, Voller_2016_table_1:row1:col11, Voller_2016_table_1:row2:col11, Voller_2016_table_1:row3:col11, Voller_2016_table_1:row4:col11, Voller_2016_table_1:row5:col11, Voller_2016_table_1:row6:col11, Voller_2016_table_1:row7:col11, Voller_2016_table_1:row8:col11, Voller_2016_table_1:row9:col11, Voller_2016_table_1:row10:col11, Voller_2016_table_1:row11:col11, Voller_2016_table_1:row12:col11, Voller_2016_table_1:row13:col11, Voller_2016_table_1:row14:col11, Voller_2016_table_1:row15:col11, Voller_2016_table_1:row17:col11, Voller_2016_table_1:row19:col11, Voller_2016_table_1:row21:col11, Voller_2016_table_1:row23:col11, Voller_2016_table_1:row25:col11 |
| t1/2 (min) | `Q57` · t1/2z | 150.1 | min | 9006 | s | min | half_life_rule (0.95) | Voller_2016_table_1:row0:col12, Voller_2016_table_1:row1:col12, Voller_2016_table_1:row2:col12, Voller_2016_table_1:row3:col12, Voller_2016_table_1:row4:col12, Voller_2016_table_1:row5:col12, Voller_2016_table_1:row6:col12, Voller_2016_table_1:row7:col12, Voller_2016_table_1:row8:col12, Voller_2016_table_1:row9:col12, Voller_2016_table_1:row10:col12, Voller_2016_table_1:row11:col12, Voller_2016_table_1:row12:col12, Voller_2016_table_1:row13:col12, Voller_2016_table_1:row14:col12, Voller_2016_table_1:row15:col12, Voller_2016_table_1:row17:col12, Voller_2016_table_1:row19:col12, Voller_2016_table_1:row21:col12, Voller_2016_table_1:row23:col12, Voller_2016_table_1:row25:col12 |
| V d /F | `Q367` · Vm/F | 398 | l | 0.398 | m3 | L | space_fold (0.95) | Voller_2016:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- 'Age (yr)': column 'sd' names a statistic — its '10.7' is not the estimate (kept '67.3')
- 'Weight (kg)': column 'sd' names a statistic — its '22.4' is not the estimate (kept '77.9')
- 'tmax (min)': column 'sd' names a statistic — its '11.5' is not the estimate (kept '46.7')
- 'Cmax (ng/ml)': column 'sd' names a statistic — its '780.1' is not the estimate (kept '4856.7')
- 'AUCall (h*ng/ml)': column 'sd' names a statistic — its '1369.3' is not the estimate (kept '5959.7')
- 'AUC0-∞ (h*ng/ml)': column 'sd' names a statistic — its '2362.0' is not the estimate (kept '7272.8')
- 'λz (1/min)': column 'sd' names a statistic — its '0.005' is not the estimate (kept '0.006')
- 't1/2 (min)': column 'sd' names a statistic — its '125.9' is not the estimate (kept '176.9')
- 'Age (yr)': column 'sd' names a statistic — its '4.2' is not the estimate (kept '73.3')
- 'Weight (kg)': column 'sd' names a statistic — its '13.4' is not the estimate (kept '77.5')
- 'tmax (min)': column 'sd' names a statistic — its '11.5' is not the estimate (kept '33.3')
- 'Cmax (ng/ml)': column 'sd' names a statistic — its '3647.4' is not the estimate (kept '10333.3')
- 'AUCall (h*ng/ml)': column 'sd' names a statistic — its '2183.8' is not the estimate (kept '11345.1')
- 'AUC0-∞ (h*ng/ml)': column 'sd' names a statistic — its '2205.7' is not the estimate (kept '11766.9')
- 'λz (1/min)': column 'sd' names a statistic — its '0.007' is not the estimate (kept '0.009')
- 't1/2 (min)': column 'sd' names a statistic — its '102.2' is not the estimate (kept '130.6')
- 'Age (yr)': column 'sd' names a statistic — its '17.2' is not the estimate (kept '60.3')
- 'Weight (kg)': column 'sd' names a statistic — its '16.4' is not the estimate (kept '80.8')
- 'tmax (min)': column 'sd' names a statistic — its '30.6' is not the estimate (kept '66.7')
- 'Cmax (ng/ml)': column 'sd' names a statistic — its '12224.8' is not the estimate (kept '17896.7')
- 'AUCall (h*ng/ml)': column 'sd' names a statistic — its '7161.9' is not the estimate (kept '19432.3')
- 'AUC0-∞ (h*ng/ml)': column 'sd' names a statistic — its '6934.7' is not the estimate (kept '19872.9')
- 'λz (1/min)': column 'sd' names a statistic — its '0.009' is not the estimate (kept '0.009')
- 't1/2 (min)': column 'sd' names a statistic — its '108.0' is not the estimate (kept '139.6')
- 'Age (yr)': column 'sd' names a statistic — its '4.6' is not the estimate (kept '70.0')
- 'Weight (kg)': column 'sd' names a statistic — its '1.8' is not the estimate (kept '64.9')
- 'tmax (min)': column 'sd' names a statistic — its '0.0' is not the estimate (kept '60.0')
- 'Cmax (ng/ml)': column 'sd' names a statistic — its '1963.0' is not the estimate (kept '31866.7')
- 'AUCall (h*ng/ml)': column 'sd' names a statistic — its '1195.6' is not the estimate (kept '43830.2')
- 'AUC0-∞ (h*ng/ml)': column 'sd' names a statistic — its '1245.4' is not the estimate (kept '44311.2')
- 'λz (1/min)': column 'sd' names a statistic — its '0.007' is not the estimate (kept '0.011')
- 't1/2 (min)': column 'sd' names a statistic — its '33.1' is not the estimate (kept '73.8')
- 'Age (yr)': column 'sd' names a statistic — its '7.5' is not the estimate (kept '72.7')
- 'Weight (kg)': column 'sd' names a statistic — its '10.2' is not the estimate (kept '80.1')
- 'tmax (min)': column 'sd' names a statistic — its '58.6' is not the estimate (kept '83.3')
- 'Cmax (ng/ml)': column 'sd' names a statistic — its '18216.0' is not the estimate (kept '31433.3')
- 'AUCall (h*ng/ml)': column 'sd' names a statistic — its '23503.2' is not the estimate (kept '73717.9')
- 'AUC0-∞ (h*ng/ml)': column 'sd' names a statistic — its '24314.5' is not the estimate (kept '88541.7')
- 'λz (1/min)': column 'sd' names a statistic — its '0.003' is not the estimate (kept '0.004')
- 't1/2 (min)': column 'sd' names a statistic — its '137.7' is not the estimate (kept '229.5')
- 'Age (yr)': column 'sd' names a statistic — its '9.8' is not the estimate (kept '68.7')
- 'Weight (kg)': column 'sd' names a statistic — its '13.7' is not the estimate (kept '76.2')
- 'tmax (min)': column 'sd' names a statistic — its '31.2' is not the estimate (kept '58.0')
- 'λz (1/min)': column 'sd' names a statistic — its '0.006' is not the estimate (kept '0.008')
- 't1/2 (min)': column 'sd' names a statistic — its '105.6' is not the estimate (kept '150.1')
- dropped unlinked row (NIL): 'Dose group (mg/kg)' — extend the ontology if this is a real PK parameter (source ['Voller_2016_table_1:row0:col1', 'Voller_2016_table_1:row1:col1', 'Voller_2016_table_1:row2:col1', 'Voller_2016_table_1:row3:col1', 'Voller_2016_table_1:row4:col1', 'Voller_2016_table_1:row5:col1', 'Voller_2016_table_1:row6:col1', 'Voller_2016_table_1:row7:col1', 'Voller_2016_table_1:row8:col1', 'Voller_2016_table_1:row9:col1', 'Voller_2016_table_1:row10:col1', 'Voller_2016_table_1:row11:col1', 'Voller_2016_table_1:row12:col1', 'Voller_2016_table_1:row13:col1', 'Voller_2016_table_1:row14:col1', 'Voller_2016_table_1:row15:col1', 'Voller_2016_table_1:row17:col1', 'Voller_2016_table_1:row19:col1', 'Voller_2016_table_1:row21:col1', 'Voller_2016_table_1:row23:col1'])
- dropped unlinked row (NIL): 'Age (yr)' — extend the ontology if this is a real PK parameter (source ['Voller_2016_table_1:row0:col2', 'Voller_2016_table_1:row1:col2', 'Voller_2016_table_1:row2:col2', 'Voller_2016_table_1:row3:col2', 'Voller_2016_table_1:row4:col2', 'Voller_2016_table_1:row5:col2', 'Voller_2016_table_1:row6:col2', 'Voller_2016_table_1:row7:col2', 'Voller_2016_table_1:row8:col2', 'Voller_2016_table_1:row9:col2', 'Voller_2016_table_1:row10:col2', 'Voller_2016_table_1:row11:col2', 'Voller_2016_table_1:row12:col2', 'Voller_2016_table_1:row13:col2', 'Voller_2016_table_1:row14:col2', 'Voller_2016_table_1:row15:col2', 'Voller_2016_table_1:row17:col2', 'Voller_2016_table_1:row19:col2', 'Voller_2016_table_1:row21:col2', 'Voller_2016_table_1:row23:col2', 'Voller_2016_table_1:row25:col2'])
- dropped unlinked row (NIL): 'ET (yr)' — extend the ontology if this is a real PK parameter (source ['Voller_2016_table_1:row0:col4', 'Voller_2016_table_1:row1:col4', 'Voller_2016_table_1:row2:col4', 'Voller_2016_table_1:row3:col4', 'Voller_2016_table_1:row4:col4', 'Voller_2016_table_1:row5:col4', 'Voller_2016_table_1:row6:col4', 'Voller_2016_table_1:row7:col4', 'Voller_2016_table_1:row8:col4', 'Voller_2016_table_1:row9:col4', 'Voller_2016_table_1:row10:col4', 'Voller_2016_table_1:row11:col4', 'Voller_2016_table_1:row12:col4', 'Voller_2016_table_1:row13:col4', 'Voller_2016_table_1:row14:col4'])
- dropped unlinked row (NIL): 'TET' — extend the ontology if this is a real PK parameter (source ['Voller_2016_table_1:row0:col5', 'Voller_2016_table_1:row1:col5', 'Voller_2016_table_1:row2:col5', 'Voller_2016_table_1:row3:col5', 'Voller_2016_table_1:row4:col5', 'Voller_2016_table_1:row5:col5', 'Voller_2016_table_1:row6:col5', 'Voller_2016_table_1:row7:col5', 'Voller_2016_table_1:row8:col5', 'Voller_2016_table_1:row9:col5', 'Voller_2016_table_1:row10:col5', 'Voller_2016_table_1:row11:col5', 'Voller_2016_table_1:row12:col5', 'Voller_2016_table_1:row13:col5', 'Voller_2016_table_1:row14:col5'])
- dropped unlinked row (NIL): 'Weight (kg)' — extend the ontology if this is a real PK parameter (source ['Voller_2016_table_1:row0:col6', 'Voller_2016_table_1:row1:col6', 'Voller_2016_table_1:row2:col6', 'Voller_2016_table_1:row3:col6', 'Voller_2016_table_1:row4:col6', 'Voller_2016_table_1:row5:col6', 'Voller_2016_table_1:row6:col6', 'Voller_2016_table_1:row7:col6', 'Voller_2016_table_1:row8:col6', 'Voller_2016_table_1:row9:col6', 'Voller_2016_table_1:row10:col6', 'Voller_2016_table_1:row11:col6', 'Voller_2016_table_1:row12:col6', 'Voller_2016_table_1:row13:col6', 'Voller_2016_table_1:row14:col6', 'Voller_2016_table_1:row15:col6', 'Voller_2016_table_1:row17:col6', 'Voller_2016_table_1:row19:col6', 'Voller_2016_table_1:row21:col6', 'Voller_2016_table_1:row23:col6', 'Voller_2016_table_1:row25:col6'])
- salvaged Q76 ('V d /F'=398) from results prose — parameter table was unreadable
- metabolite octanoic acid: Q76→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=octanoic acid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 11/11 row label(s) assigned, 27 linked by role
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)
- LLM selected parameter table(s) 1
- transposed table Voller_2016_table_1: logical view retains original source coordinates

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.917 (11/12 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[v d /f].parameter_id` | Q367 | Q76 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  | ['Voller_2016_table_1:row0:col10', 'Voller_2016_table_1:row1:col10', 'Voller_2016_table_1:row2:col10', 'Voller_2016_table_1:row3:col10', 'Voller_2016_table_1:row4:col10', 'Voller_2016_table_1:row5:col10', 'Voller_2016_table_1:row6:col10', 'Voller_2016_table_1:row7:col10', 'Voller_2016_table_1:row8:col10', 'Voller_2016_table_1:row9:col10', 'Voller_2016_table_1:row10:col10', 'Voller_2016_table_1:row11:col10', 'Voller_2016_table_1:row12:col10', 'Voller_2016_table_1:row13:col10', 'Voller_2016_table_1:row14:col10', 'Voller_2016_table_1:row15:col10', 'Voller_2016_table_1:row17:col10', 'Voller_2016_table_1:row19:col10', 'Voller_2016_table_1:row21:col10', 'Voller_2016_table_1:row23:col10'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Voller_2016_table_1:row0:col8', 'Voller_2016_table_1:row1:col8', 'Voller_2016_table_1:row2:col8', 'Voller_2016_table_1:row3:col8', 'Voller_2016_table_1:row4:col8', 'Voller_2016_table_1:row5:col8', 'Voller_2016_table_1:row6:col8', 'Voller_2016_table_1:row7:col8', 'Voller_2016_table_1:row8:col8', 'Voller_2016_table_1:row9:col8', 'Voller_2016_table_1:row10:col8', 'Voller_2016_table_1:row11:col8', 'Voller_2016_table_1:row12:col8', 'Voller_2016_table_1:row13:col8', 'Voller_2016_table_1:row14:col8', 'Voller_2016_table_1:row15:col8', 'Voller_2016_table_1:row17:col8', 'Voller_2016_table_1:row19:col8', 'Voller_2016_table_1:row21:col8', 'Voller_2016_table_1:row23:col8'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Voller_2016_table_1:row0:col11', 'Voller_2016_table_1:row1:col11', 'Voller_2016_table_1:row2:col11', 'Voller_2016_table_1:row3:col11', 'Voller_2016_table_1:row4:col11', 'Voller_2016_table_1:row5:col11', 'Voller_2016_table_1:row6:col11', 'Voller_2016_table_1:row7:col11', 'Voller_2016_table_1:row8:col11', 'Voller_2016_table_1:row9:col11', 'Voller_2016_table_1:row10:col11', 'Voller_2016_table_1:row11:col11', 'Voller_2016_table_1:row12:col11', 'Voller_2016_table_1:row13:col11', 'Voller_2016_table_1:row14:col11', 'Voller_2016_table_1:row15:col11', 'Voller_2016_table_1:row17:col11', 'Voller_2016_table_1:row19:col11', 'Voller_2016_table_1:row21:col11', 'Voller_2016_table_1:row23:col11', 'Voller_2016_table_1:row25:col11'] |
| C5_dimension_Q56 | pass | [time] |  | ['Voller_2016_table_1:row0:col7', 'Voller_2016_table_1:row1:col7', 'Voller_2016_table_1:row2:col7', 'Voller_2016_table_1:row3:col7', 'Voller_2016_table_1:row4:col7', 'Voller_2016_table_1:row5:col7', 'Voller_2016_table_1:row6:col7', 'Voller_2016_table_1:row7:col7', 'Voller_2016_table_1:row8:col7', 'Voller_2016_table_1:row9:col7', 'Voller_2016_table_1:row10:col7', 'Voller_2016_table_1:row11:col7', 'Voller_2016_table_1:row12:col7', 'Voller_2016_table_1:row13:col7', 'Voller_2016_table_1:row14:col7', 'Voller_2016_table_1:row15:col7', 'Voller_2016_table_1:row17:col7', 'Voller_2016_table_1:row19:col7', 'Voller_2016_table_1:row21:col7', 'Voller_2016_table_1:row23:col7', 'Voller_2016_table_1:row25:col7'] |
| C5_dimension_Q57 | pass | [time] |  | ['Voller_2016_table_1:row0:col12', 'Voller_2016_table_1:row1:col12', 'Voller_2016_table_1:row2:col12', 'Voller_2016_table_1:row3:col12', 'Voller_2016_table_1:row4:col12', 'Voller_2016_table_1:row5:col12', 'Voller_2016_table_1:row6:col12', 'Voller_2016_table_1:row7:col12', 'Voller_2016_table_1:row8:col12', 'Voller_2016_table_1:row9:col12', 'Voller_2016_table_1:row10:col12', 'Voller_2016_table_1:row11:col12', 'Voller_2016_table_1:row12:col12', 'Voller_2016_table_1:row13:col12', 'Voller_2016_table_1:row14:col12', 'Voller_2016_table_1:row15:col12', 'Voller_2016_table_1:row17:col12', 'Voller_2016_table_1:row19:col12', 'Voller_2016_table_1:row21:col12', 'Voller_2016_table_1:row23:col12', 'Voller_2016_table_1:row25:col12'] |
| C5_dimension_Q74 | pass | [time] * [mass] / [length] ** 3 |  | ['Voller_2016_table_1:row0:col9', 'Voller_2016_table_1:row1:col9', 'Voller_2016_table_1:row2:col9', 'Voller_2016_table_1:row3:col9', 'Voller_2016_table_1:row4:col9', 'Voller_2016_table_1:row5:col9', 'Voller_2016_table_1:row6:col9', 'Voller_2016_table_1:row7:col9', 'Voller_2016_table_1:row8:col9', 'Voller_2016_table_1:row9:col9', 'Voller_2016_table_1:row10:col9', 'Voller_2016_table_1:row11:col9', 'Voller_2016_table_1:row12:col9', 'Voller_2016_table_1:row13:col9', 'Voller_2016_table_1:row14:col9', 'Voller_2016_table_1:row15:col9', 'Voller_2016_table_1:row17:col9', 'Voller_2016_table_1:row19:col9', 'Voller_2016_table_1:row21:col9', 'Voller_2016_table_1:row23:col9'] |
| C7_apparent_coherence | pass |  |  |  |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcaprylic_acid%5D%20CaprylicAcid_Voller2016_reference&amp;body=Drug%3A%20caprylic_acid%0ARecord%3A%20CaprylicAcid_Voller2016_reference%0APaper%3A%20Voller_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_caprylic_acid%2FCaprylicAcid_Voller2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 01:37 UTC</sub>
