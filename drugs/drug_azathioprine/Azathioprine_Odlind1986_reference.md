<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;azathioprine&quot;,&quot;href&quot;:&quot;drugs/drug_azathioprine/&quot;},{&quot;label&quot;:&quot;Odlind_1986 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Simon_1997_RCR&quot;,&quot;label&quot;:&quot;Simon_1997 \u00b7 RCR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_azathioprine/pd_Simon_1997_RCR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# azathioprine — `Azathioprine_Odlind1986_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> KD, AUC and Ct have no unit.

<div class="pk-model-meta" hidden drug="azathioprine" model-id="Azathioprine_Odlind1986_reference" status="needs_review" stale="false" population="uremic patients" measured-compound="azathioprine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Odlind B, Hartvig P, Lindström B, Lönnerholm G, Tufveson G, Grefberg N. Serum azathioprine and 6-mercaptopurine levels and immunosuppressive activity after azathioprine in uremic patients. International journal of immunopharmacology 8(1):1–11 (1986).
  ·  DOI: [10.1016/0192-0561(86)90067-6](https://doi.org/10.1016/0192-0561(86)90067-6)

## Population and dosing

**Population:** uremic patients · condition uremia · age group adult · n = 23.

**Dosing:** 100 mg, iv, single.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kd_azathioprine q_azathioprine kel_azathioprine t1_2z_azathioprine auc_azathioprine cl_azathioprine v1_azathioprine ct_azathioprine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KD | KD | 15 |  |
| GU | Q | 5 | L/min |
| t ,:, | kel | 5.3 | 1/min |
| t~.a | t1/2z | 65 | min |
| A UC | AUC | 66 |  |
| Cl | CL | 5.4 | L/min |
| Vc, | V1 | 510 | L |
| C,n~ | Ct | 1.38 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_azathioprine/Azathioprine_Odlind1986_reference/Azathioprine_Odlind1986_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.25). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**KD, AUC and Ct have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — azathioprine: KD 15, Q 5 L/min, kel 5.3 1/min, t1/2z 65 min, AUC 66, CL 5.4 L/min, V1 510 L, Ct 1.38.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of 2: this record has none, the second reading 62.7; it also differs on 11 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KD | `Q331` · KD | 15 |  |  |  |  | exact (1) | tab_1:row5:col1, tab_1:row5:col2, tab_1:row5:col4, tab_1:row5:col5, tab_1:row5:col7, Odlind_1986_table_4:row1:col1, Odlind_1986_table_4:row1:col2, Odlind_1986_table_4:row1:col4, Odlind_1986_table_4:row1:col5 |
| GU | `Q30` · Q | 5 | L/min | 8.333e-05 | m3/s | L/h | llm (0.6) | tab_1:row18:col1, tab_1:row18:col2, tab_1:row18:col3, tab_1:row18:col5, tab_1:row18:col7, Odlind_1986_table_4:row7:col1, Odlind_1986_table_4:row7:col2, Odlind_1986_table_4:row7:col3, Odlind_1986_table_4:row7:col4, Odlind_1986_table_4:row7:col5 |
| t ,:, | `Q47` · kel | 5.3 | 1/min | 0.08833 | 1/s | 1/h | exact (1) | Odlind_1986_table_3:row1:col3, Odlind_1986_table_3:row2:col3, Odlind_1986_table_3:row3:col3, Odlind_1986_table_3:row5:col3, Odlind_1986_table_3:row6:col3, Odlind_1986_table_3:row7:col3, Odlind_1986_table_3:row8:col3, Odlind_1986_table_3:row11:col3, Odlind_1986_table_3:row12:col3, Odlind_1986_table_3:row13:col3, Odlind_1986_table_3:row14:col3, Odlind_1986_table_3:row15:col3, Odlind_1986_table_3:row17:col3, Odlind_1986_table_3:row18:col3 |
| t~.a | `Q57` · t1/2z | 65 | min | 3900 | s | h | llm (0.6) | Odlind_1986_table_3:row1:col4, Odlind_1986_table_3:row2:col4, Odlind_1986_table_3:row3:col4, Odlind_1986_table_3:row4:col4, Odlind_1986_table_3:row5:col4, Odlind_1986_table_3:row6:col4, Odlind_1986_table_3:row7:col4, Odlind_1986_table_3:row8:col4, Odlind_1986_table_3:row9:col4, Odlind_1986_table_3:row11:col4, Odlind_1986_table_3:row12:col4, Odlind_1986_table_3:row13:col4, Odlind_1986_table_3:row14:col4, Odlind_1986_table_3:row15:col4, Odlind_1986_table_3:row17:col4, Odlind_1986_table_3:row18:col4 |
| A UC | `Q88` · AUC | 66 |  |  |  |  | space_fold (0.95) | Odlind_1986_table_3:row1:col5, Odlind_1986_table_3:row2:col5, Odlind_1986_table_3:row3:col5, Odlind_1986_table_3:row4:col5, Odlind_1986_table_3:row5:col5, Odlind_1986_table_3:row6:col5, Odlind_1986_table_3:row7:col5, Odlind_1986_table_3:row8:col5, Odlind_1986_table_3:row9:col5, Odlind_1986_table_3:row11:col5, Odlind_1986_table_3:row12:col5, Odlind_1986_table_3:row13:col5, Odlind_1986_table_3:row14:col5, Odlind_1986_table_3:row15:col5, Odlind_1986_table_3:row17:col5, Odlind_1986_table_3:row18:col5 |
| Cl | `Q22` · CL | 5.4 | L/min | 9e-05 | m3/s | L/h | exact (1) | Odlind_1986_table_3:row1:col6, Odlind_1986_table_3:row2:col6, Odlind_1986_table_3:row3:col6, Odlind_1986_table_3:row4:col6, Odlind_1986_table_3:row5:col6, Odlind_1986_table_3:row6:col6, Odlind_1986_table_3:row7:col6, Odlind_1986_table_3:row8:col6, Odlind_1986_table_3:row9:col6, Odlind_1986_table_3:row11:col6, Odlind_1986_table_3:row12:col6, Odlind_1986_table_3:row13:col6, Odlind_1986_table_3:row14:col6, Odlind_1986_table_3:row15:col6, Odlind_1986_table_3:row17:col6, Odlind_1986_table_3:row18:col6 |
| Vc, | `Q63` · V1 | 510 | L | 0.51 | m3 | L | llm_confirmed (0.6) | Odlind_1986_table_3:row1:col7, Odlind_1986_table_3:row2:col7, Odlind_1986_table_3:row3:col7, Odlind_1986_table_3:row4:col7, Odlind_1986_table_3:row5:col7, Odlind_1986_table_3:row6:col7, Odlind_1986_table_3:row7:col7, Odlind_1986_table_3:row8:col7, Odlind_1986_table_3:row9:col7, Odlind_1986_table_3:row11:col7, Odlind_1986_table_3:row12:col7, Odlind_1986_table_3:row13:col7, Odlind_1986_table_3:row14:col7, Odlind_1986_table_3:row15:col7, Odlind_1986_table_3:row17:col7, Odlind_1986_table_3:row18:col7 |
| C,n~ | `Q75` · Ct | 1.38 |  |  |  |  | llm (0.6) | Odlind_1986_table_3:row2:col1, Odlind_1986_table_3:row3:col1, Odlind_1986_table_3:row4:col1, Odlind_1986_table_3:row5:col1, Odlind_1986_table_3:row6:col1, Odlind_1986_table_3:row7:col1, Odlind_1986_table_3:row8:col1, Odlind_1986_table_3:row9:col1, Odlind_1986_table_3:row11:col1, Odlind_1986_table_3:row12:col1, Odlind_1986_table_3:row13:col1, Odlind_1986_table_3:row14:col1, Odlind_1986_table_3:row15:col1, Odlind_1986_table_3:row17:col1, Odlind_1986_table_3:row18:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'c~ax' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'a uc' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'v~' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'ba' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mb' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mc' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'kd' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'bh' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'lej' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'jl' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'kal' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'un' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'jo' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'hp' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'gu' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '.f' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- 'C,n~': column 's.d.' names a statistic — its '0.87' is not the estimate (kept '1.38')
- 't ,:,': column 's.d.' names a statistic — its '2.21' is not the estimate (kept '5.3')
- 't~.a': column 's.d.' names a statistic — its '58.0' is not the estimate (kept '65')
- 'A UC': column 's.d.' names a statistic — its '35.4' is not the estimate (kept '66')
- 'Cl': column 's.d.' names a statistic — its '5.80' is not the estimate (kept '5.4')
- 'Vc,': column 's.d.' names a statistic — its '929' is not the estimate (kept '510')
- column 'cm~x' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 't , ~, ~' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'BA' — extend the ontology if this is a real PK parameter (source ['tab_1:row2:col1', 'tab_1:row2:col2', 'tab_1:row2:col3', 'tab_1:row2:col4', 'tab_1:row2:col5', 'tab_1:row2:col7'])
- dropped unlinked row (NIL): 'MB' — extend the ontology if this is a real PK parameter (source ['tab_1:row3:col1', 'tab_1:row3:col2', 'tab_1:row3:col3', 'tab_1:row3:col4', 'tab_1:row3:col5', 'tab_1:row3:col7'])
- dropped unlinked row (NIL): 'MC' — extend the ontology if this is a real PK parameter (source ['tab_1:row4:col1', 'tab_1:row4:col2', 'tab_1:row4:col3', 'tab_1:row4:col4', 'tab_1:row4:col5', 'tab_1:row4:col7'])
- dropped unlinked row (NIL): 'BH' — extend the ontology if this is a real PK parameter (source ['tab_1:row6:col1', 'tab_1:row6:col2', 'tab_1:row6:col3', 'tab_1:row6:col4', 'tab_1:row6:col5', 'tab_1:row6:col7', 'Odlind_1986_table_4:row2:col1', 'Odlind_1986_table_4:row2:col2', 'Odlind_1986_table_4:row2:col4', 'Odlind_1986_table_4:row2:col5'])
- dropped unlinked row (NIL): 'LEJ' — extend the ontology if this is a real PK parameter (source ['tab_1:row7:col1', 'tab_1:row7:col2', 'tab_1:row7:col3', 'tab_1:row7:col4', 'tab_1:row7:col5', 'tab_1:row7:col7', 'Odlind_1986_table_4:row3:col1', 'Odlind_1986_table_4:row3:col2', 'Odlind_1986_table_4:row3:col3', 'Odlind_1986_table_4:row3:col4', 'Odlind_1986_table_4:row3:col5'])
- dropped unlinked row (NIL): 'JL' — extend the ontology if this is a real PK parameter (source ['tab_1:row8:col1', 'tab_1:row8:col2', 'tab_1:row8:col3', 'tab_1:row8:col4', 'tab_1:row8:col5', 'tab_1:row8:col7'])
- dropped unlinked row (NIL): 'KAL' — extend the ontology if this is a real PK parameter (source ['tab_1:row9:col1', 'tab_1:row9:col2', 'tab_1:row9:col3', 'tab_1:row9:col4', 'tab_1:row9:col5', 'tab_1:row9:col7'])
- dropped unlinked row (NIL): 'TM 1' — extend the ontology if this is a real PK parameter (source ['tab_1:row10:col1', 'tab_1:row10:col2', 'tab_1:row10:col3', 'tab_1:row10:col4', 'tab_1:row10:col5', 'tab_1:row10:col7'])
- dropped unlinked row (NIL): 'UN' — extend the ontology if this is a real PK parameter (source ['tab_1:row12:col1', 'tab_1:row12:col2', 'tab_1:row12:col3', 'tab_1:row12:col4', 'tab_1:row12:col5', 'tab_1:row12:col7'])
- dropped unlinked row (NIL): 'JO' — extend the ontology if this is a real PK parameter (source ['tab_1:row13:col1', 'tab_1:row13:col2', 'tab_1:row13:col4', 'tab_1:row13:col5', 'tab_1:row13:col7'])
- dropped unlinked row (NIL): 'TO' — extend the ontology if this is a real PK parameter (source ['tab_1:row14:col1', 'tab_1:row14:col2', 'tab_1:row14:col3', 'tab_1:row14:col4', 'tab_1:row14:col5', 'tab_1:row14:col7'])
- dropped unlinked row (NIL): 'HP' — extend the ontology if this is a real PK parameter (source ['tab_1:row15:col1', 'tab_1:row15:col2', 'tab_1:row15:col3', 'tab_1:row15:col4', 'tab_1:row15:col5', 'tab_1:row15:col7', 'Odlind_1986_table_4:row5:col1', 'Odlind_1986_table_4:row5:col2', 'Odlind_1986_table_4:row5:col4', 'Odlind_1986_table_4:row5:col5'])
- dropped unlinked row (NIL): 'MR 1' — extend the ontology if this is a real PK parameter (source ['tab_1:row16:col1', 'tab_1:row16:col2', 'tab_1:row16:col3', 'tab_1:row16:col4', 'tab_1:row16:col5', 'tab_1:row16:col7', 'Odlind_1986_table_4:row6:col1', 'Odlind_1986_table_4:row6:col2', 'Odlind_1986_table_4:row6:col3', 'Odlind_1986_table_4:row6:col4', 'Odlind_1986_table_4:row6:col5'])
- dropped unlinked row (NIL): '2' — extend the ontology if this is a real PK parameter (source ['tab_1:row19:col1', 'tab_1:row19:col3', 'tab_1:row19:col4', 'tab_1:row19:col5', 'tab_1:row19:col7'])
- dropped unlinked row (NIL): 'S.D.' — extend the ontology if this is a real PK parameter (source ['tab_1:row20:col1', 'tab_1:row20:col3', 'tab_1:row20:col4', 'tab_1:row20:col5', 'tab_1:row20:col7', 'Odlind_1986_table_4:row9:col1', 'Odlind_1986_table_4:row9:col4', 'Odlind_1986_table_4:row9:col5'])
- dropped unlinked row (NIL): 't,,,a,' — extend the ontology if this is a real PK parameter (source ['Odlind_1986_table_3:row1:col2', 'Odlind_1986_table_3:row2:col2', 'Odlind_1986_table_3:row3:col2', 'Odlind_1986_table_3:row4:col2', 'Odlind_1986_table_3:row5:col2', 'Odlind_1986_table_3:row6:col2', 'Odlind_1986_table_3:row7:col2', 'Odlind_1986_table_3:row8:col2', 'Odlind_1986_table_3:row9:col2', 'Odlind_1986_table_3:row11:col2', 'Odlind_1986_table_3:row12:col2', 'Odlind_1986_table_3:row13:col2', 'Odlind_1986_table_3:row14:col2', 'Odlind_1986_table_3:row15:col2', 'Odlind_1986_table_3:row17:col2'])
- linked 't ,:,' as 'kel' → Q47 (kel) for  — compound marker removed
- dropped unlinked row (NIL): 'TM 2' — extend the ontology if this is a real PK parameter (source ['Odlind_1986_table_4:row4:col1', 'Odlind_1986_table_4:row4:col2', 'Odlind_1986_table_4:row4:col3', 'Odlind_1986_table_4:row4:col4', 'Odlind_1986_table_4:row4:col5'])
- dropped unlinked row (NIL): '.~' — extend the ontology if this is a real PK parameter (source ['Odlind_1986_table_4:row8:col1', 'Odlind_1986_table_4:row8:col3', 'Odlind_1986_table_4:row8:col4', 'Odlind_1986_table_4:row8:col5'])
- implicit units: 'GU' → L/min (from the popPK convention: "The paper reports clearances (e.g., Cl, AUC context) in 'l./min' (L/min) in the text for Table 2. Intercompartmental cle")
- implicit units: 't ,:,' → 1/min (from the popPK convention: "The parameter is an elimination rate constant (kel). The text reports time parameters (like half-lives) in minutes ('min")
- implicit units: 't~.a' → min (from the paper text: "The text explicitly states: 'The mean half-time of elimination of the terminal phase (t1/2) was 50 min, range 15-137 min")
- implicit units: 'A UC' — the LLM proposed 'μM × min', whose dimension does not fit Q88; left unset
- implicit units: 'Cl' → L/min (from the paper text: "The text explicitly states: 'The mean total plasma clearance (Cl) was 6.9 l./min (range 3.3-12.0).' The notation 'l./min")
- implicit units: 'Vc,' → L (from the paper text: "The text explicitly states: 'The mean VD was 438 l. (range 115 -1010).' The notation 'l.' corresponds to Liters.")
- implicit units: 'C,n~' — the LLM proposed 'μM', whose dimension does not fit Q75; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=azathioprine
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- base model from table(s) without population columns (Odlind_1986:other_prose, Odlind_1986_table_3, Odlind_1986_table_4, tab_1); populations 6-mp, aza kept as separate records
- row roles (LLM): model_class=noncompartmental; 28/28 row label(s) assigned, 66 linked by role
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_1: unbound_uncertainty
- table Odlind_1986_table_3: ragged_grid
- table Odlind_1986_table_3: unparsed_numeric_cell
- transposed table Odlind_1986_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (114 record(s))
- table Odlind_1986_table_4: units_need_context
- table Odlind_1986_table_4: unparsed_numeric_cell
- companion parameter table 4 transcribed (39 record(s))
- table Odlind_1986_table_5: unknown_column_role
- table Odlind_1986_table_5: units_need_context
- table Odlind_1986_table_5: ragged_grid
- companion parameter table 5 transcribed (74 record(s))
- LLM selected parameter table(s) 2, 3, 4, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.25 (4/16 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[2]` |  | 62.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[a uc]` | 138 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bh]` | 102 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 2.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[jl]` | 29 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kal]` |  | 108 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kd].value` | 89 | 315 | mismatch |
| `gpt-oss-120b` | `parameters[lej]` |  | 57 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mb]` |  | 74 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mr 1]` |  | 171 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tm 1]` |  | 38 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc,]` | 150 |  | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Odlind_1986_table_3:row1:col6', 'Odlind_1986_table_3:row2:col6', 'Odlind_1986_table_3:row3:col6', 'Odlind_1986_table_3:row4:col6', 'Odlind_1986_table_3:row5:col6', 'Odlind_1986_table_3:row6:col6', 'Odlind_1986_table_3:row7:col6', 'Odlind_1986_table_3:row8:col6', 'Odlind_1986_table_3:row9:col6', 'Odlind_1986_table_3:row11:col6', 'Odlind_1986_table_3:row12:col6', 'Odlind_1986_table_3:row13:col6', 'Odlind_1986_table_3:row14:col6', 'Odlind_1986_table_3:row15:col6', 'Odlind_1986_table_3:row17:col6', 'Odlind_1986_table_3:row18:col6'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_1:row18:col1', 'tab_1:row18:col2', 'tab_1:row18:col3', 'tab_1:row18:col5', 'tab_1:row18:col7', 'Odlind_1986_table_4:row7:col1', 'Odlind_1986_table_4:row7:col2', 'Odlind_1986_table_4:row7:col3', 'Odlind_1986_table_4:row7:col4', 'Odlind_1986_table_4:row7:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Odlind_1986_table_3:row1:col3', 'Odlind_1986_table_3:row2:col3', 'Odlind_1986_table_3:row3:col3', 'Odlind_1986_table_3:row5:col3', 'Odlind_1986_table_3:row6:col3', 'Odlind_1986_table_3:row7:col3', 'Odlind_1986_table_3:row8:col3', 'Odlind_1986_table_3:row11:col3', 'Odlind_1986_table_3:row12:col3', 'Odlind_1986_table_3:row13:col3', 'Odlind_1986_table_3:row14:col3', 'Odlind_1986_table_3:row15:col3', 'Odlind_1986_table_3:row17:col3', 'Odlind_1986_table_3:row18:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Odlind_1986_table_3:row1:col4', 'Odlind_1986_table_3:row2:col4', 'Odlind_1986_table_3:row3:col4', 'Odlind_1986_table_3:row4:col4', 'Odlind_1986_table_3:row5:col4', 'Odlind_1986_table_3:row6:col4', 'Odlind_1986_table_3:row7:col4', 'Odlind_1986_table_3:row8:col4', 'Odlind_1986_table_3:row9:col4', 'Odlind_1986_table_3:row11:col4', 'Odlind_1986_table_3:row12:col4', 'Odlind_1986_table_3:row13:col4', 'Odlind_1986_table_3:row14:col4', 'Odlind_1986_table_3:row15:col4', 'Odlind_1986_table_3:row17:col4', 'Odlind_1986_table_3:row18:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Odlind_1986_table_3:row1:col7', 'Odlind_1986_table_3:row2:col7', 'Odlind_1986_table_3:row3:col7', 'Odlind_1986_table_3:row4:col7', 'Odlind_1986_table_3:row5:col7', 'Odlind_1986_table_3:row6:col7', 'Odlind_1986_table_3:row7:col7', 'Odlind_1986_table_3:row8:col7', 'Odlind_1986_table_3:row9:col7', 'Odlind_1986_table_3:row11:col7', 'Odlind_1986_table_3:row12:col7', 'Odlind_1986_table_3:row13:col7', 'Odlind_1986_table_3:row14:col7', 'Odlind_1986_table_3:row15:col7', 'Odlind_1986_table_3:row17:col7', 'Odlind_1986_table_3:row18:col7'] |
| C5_unit_missing_Q331 | fail | [mass] / [length] ** 3 |  | ['tab_1:row5:col1', 'tab_1:row5:col2', 'tab_1:row5:col4', 'tab_1:row5:col5', 'tab_1:row5:col7', 'Odlind_1986_table_4:row1:col1', 'Odlind_1986_table_4:row1:col2', 'Odlind_1986_table_4:row1:col4', 'Odlind_1986_table_4:row1:col5'] |
| C5_unit_missing_Q75 | fail | [mass] / [length] ** 3 |  | ['Odlind_1986_table_3:row2:col1', 'Odlind_1986_table_3:row3:col1', 'Odlind_1986_table_3:row4:col1', 'Odlind_1986_table_3:row5:col1', 'Odlind_1986_table_3:row6:col1', 'Odlind_1986_table_3:row7:col1', 'Odlind_1986_table_3:row8:col1', 'Odlind_1986_table_3:row9:col1', 'Odlind_1986_table_3:row11:col1', 'Odlind_1986_table_3:row12:col1', 'Odlind_1986_table_3:row13:col1', 'Odlind_1986_table_3:row14:col1', 'Odlind_1986_table_3:row15:col1', 'Odlind_1986_table_3:row17:col1', 'Odlind_1986_table_3:row18:col1'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 |  | ['Odlind_1986_table_3:row1:col5', 'Odlind_1986_table_3:row2:col5', 'Odlind_1986_table_3:row3:col5', 'Odlind_1986_table_3:row4:col5', 'Odlind_1986_table_3:row5:col5', 'Odlind_1986_table_3:row6:col5', 'Odlind_1986_table_3:row7:col5', 'Odlind_1986_table_3:row8:col5', 'Odlind_1986_table_3:row9:col5', 'Odlind_1986_table_3:row11:col5', 'Odlind_1986_table_3:row12:col5', 'Odlind_1986_table_3:row13:col5', 'Odlind_1986_table_3:row14:col5', 'Odlind_1986_table_3:row15:col5', 'Odlind_1986_table_3:row17:col5', 'Odlind_1986_table_3:row18:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.4 | ['Odlind_1986_table_3:row1:col6', 'Odlind_1986_table_3:row2:col6', 'Odlind_1986_table_3:row3:col6', 'Odlind_1986_table_3:row4:col6', 'Odlind_1986_table_3:row5:col6', 'Odlind_1986_table_3:row6:col6', 'Odlind_1986_table_3:row7:col6', 'Odlind_1986_table_3:row8:col6', 'Odlind_1986_table_3:row9:col6', 'Odlind_1986_table_3:row11:col6', 'Odlind_1986_table_3:row12:col6', 'Odlind_1986_table_3:row13:col6', 'Odlind_1986_table_3:row14:col6', 'Odlind_1986_table_3:row15:col6', 'Odlind_1986_table_3:row17:col6', 'Odlind_1986_table_3:row18:col6'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 324 L/h | ['Odlind_1986_table_3:row1:col6', 'Odlind_1986_table_3:row2:col6', 'Odlind_1986_table_3:row3:col6', 'Odlind_1986_table_3:row4:col6', 'Odlind_1986_table_3:row5:col6', 'Odlind_1986_table_3:row6:col6', 'Odlind_1986_table_3:row7:col6', 'Odlind_1986_table_3:row8:col6', 'Odlind_1986_table_3:row9:col6', 'Odlind_1986_table_3:row11:col6', 'Odlind_1986_table_3:row12:col6', 'Odlind_1986_table_3:row13:col6', 'Odlind_1986_table_3:row14:col6', 'Odlind_1986_table_3:row15:col6', 'Odlind_1986_table_3:row17:col6', 'Odlind_1986_table_3:row18:col6'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 510 L | ['Odlind_1986_table_3:row1:col7', 'Odlind_1986_table_3:row2:col7', 'Odlind_1986_table_3:row3:col7', 'Odlind_1986_table_3:row4:col7', 'Odlind_1986_table_3:row5:col7', 'Odlind_1986_table_3:row6:col7', 'Odlind_1986_table_3:row7:col7', 'Odlind_1986_table_3:row8:col7', 'Odlind_1986_table_3:row9:col7', 'Odlind_1986_table_3:row11:col7', 'Odlind_1986_table_3:row12:col7', 'Odlind_1986_table_3:row13:col7', 'Odlind_1986_table_3:row14:col7', 'Odlind_1986_table_3:row15:col7', 'Odlind_1986_table_3:row17:col7', 'Odlind_1986_table_3:row18:col7'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazathioprine%5D%20Azathioprine_Odlind1986_reference&amp;body=Drug%3A%20azathioprine%0ARecord%3A%20Azathioprine_Odlind1986_reference%0APaper%3A%20Odlind_1986%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_azathioprine%2FAzathioprine_Odlind1986_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 02:09 UTC</sub>
