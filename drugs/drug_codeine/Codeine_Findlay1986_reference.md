<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02A&quot;,&quot;href&quot;:&quot;atc/N02A.md&quot;},{&quot;label&quot;:&quot;codeine&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/&quot;},{&quot;label&quot;:&quot;Findlay_1986 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Codeine_Guay1987_reference&quot;,&quot;label&quot;:&quot;Guay_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_Guay1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Codeine_Guay1988_reference&quot;,&quot;label&quot;:&quot;Guay_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_Guay1988_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Codeine_KuKanich2016_reference&quot;,&quot;label&quot;:&quot;KuKanich_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_KuKanich2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Carliss_2009_Ca2&quot;,&quot;label&quot;:&quot;Carliss_2009 \u00b7 Ca2+&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/pd_Carliss_2009_Ca2.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# codeine — `Codeine_Findlay1986_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> This paper's disposition core is incomplete; the clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="codeine" model-id="Codeine_Findlay1986_reference" status="needs_review" stale="false" population="healthy male subjects" measured-compound="codeine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Findlay JW, Fowle AS, Butz RF, Jones EC, Weatherley BC, Welch RM et al. Comparative disposition of codeine and pholcodine in man after single oral doses. British journal of clinical pharmacology 22(1):61–71 (1986).
  ·  DOI: [10.1111/j.1365-2125.1986.tb02881.x](https://doi.org/10.1111/j.1365-2125.1986.tb02881.x)

## Population and dosing

**Population:** healthy male subjects · condition healthy · age group adult · n = 10.

**Dosing:** 15, 30, 60 mg, oral, single.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_codeine tmax_codeine auct_codeine cl_codeine v_codeine tlag_codeine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng ml-1) | Cmax | 50.7 | ng ml-1 |
| tmax (h) | tmax | 5.5 | h |
| AUC* (ng ml-1 h) | AUCt | 933 | ng ml-1 h |
| clearance (CL/F) | CL | 1286 | ml min-1 |
| mean volume of distribution | V | 6.0 | L/kg |
| tlapo | tlag | 2.35 | (h) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_codeine/Codeine_Findlay1986_reference/Codeine_Findlay1986_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete; the clearance plausibility check could not be computed.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Guay_1987, Persson_1992) cannot stand in for this paper's evidence. The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — codeine: Cmax 50.7 ng ml-1, tmax 5.5 h, AUCt 933 ng ml-1 h, CL 1.29e+03 ml min-1, V 6 L/kg, tlag 2.35 (h).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on how the model is parameterised: this record has mechanistic, the second reading apparent; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng ml-1) | `Q32` · Cmax | 50.7 | ng ml-1 | 5.07e-05 | kg/m3 | ng/ml | exact (1) | Findlay_1986_table_2:row0:col1, Findlay_1986_table_2:row0:col4, Findlay_1986_table_2:row1:col1, Findlay_1986_table_2:row1:col4, Findlay_1986_table_2:row2:col1, Findlay_1986_table_2:row2:col4, Findlay_1986_table_2:row3:col1, Findlay_1986_table_2:row3:col4, Findlay_1986_table_2:row4:col1, Findlay_1986_table_2:row4:col4, Findlay_1986_table_2:row5:col1, Findlay_1986_table_2:row5:col4, Findlay_1986_table_2:row6:col1, Findlay_1986_table_2:row6:col4, Findlay_1986_table_3:row0:col1, Findlay_1986_table_3:row0:col4, Findlay_1986_table_3:row1:col1, Findlay_1986_table_3:row1:col4, Findlay_1986_table_3:row2:col1, Findlay_1986_table_3:row2:col4, Findlay_1986_table_3:row3:col1, Findlay_1986_table_3:row3:col4, Findlay_1986_table_3:row4:col1, Findlay_1986_table_3:row4:col4, Findlay_1986_table_3:row5:col1, Findlay_1986_table_3:row5:col4, Findlay_1986_table_3:row6:col1, Findlay_1986_table_3:row6:col4 |
| tmax (h) | `Q56` · tmax | 5.5 | h | 1.98e+04 | s | h | exact (1) | Findlay_1986_table_2:row0:col2, Findlay_1986_table_2:row0:col5, Findlay_1986_table_2:row1:col2, Findlay_1986_table_2:row1:col5, Findlay_1986_table_2:row2:col2, Findlay_1986_table_2:row2:col5, Findlay_1986_table_2:row3:col2, Findlay_1986_table_2:row3:col5, Findlay_1986_table_2:row4:col2, Findlay_1986_table_2:row4:col5, Findlay_1986_table_2:row5:col2, Findlay_1986_table_2:row5:col5, Findlay_1986_table_2:row6:col2, Findlay_1986_table_2:row6:col5, Findlay_1986_table_3:row0:col2, Findlay_1986_table_3:row0:col5, Findlay_1986_table_3:row1:col2, Findlay_1986_table_3:row1:col5, Findlay_1986_table_3:row2:col2, Findlay_1986_table_3:row2:col5, Findlay_1986_table_3:row3:col2, Findlay_1986_table_3:row3:col5, Findlay_1986_table_3:row4:col2, Findlay_1986_table_3:row4:col5, Findlay_1986_table_3:row5:col2, Findlay_1986_table_3:row5:col5, Findlay_1986_table_3:row6:col2, Findlay_1986_table_3:row6:col5, Findlay_1986_table_4:row0:col2, Findlay_1986_table_4:row0:col5, Findlay_1986_table_4:row1:col2, Findlay_1986_table_4:row1:col5, Findlay_1986_table_4:row2:col2, Findlay_1986_table_4:row2:col5, Findlay_1986_table_4:row3:col2, Findlay_1986_table_4:row3:col5, Findlay_1986_table_4:row4:col2, Findlay_1986_table_4:row4:col5, Findlay_1986_table_4:row5:col2, Findlay_1986_table_4:row5:col5 |
| AUC* (ng ml-1 h) | `Q19` · AUCt | 933 | ng ml-1 h | 3.359 | kg*s/m3 | ng/(h·ml) | llm_corrected (0.6) | Findlay_1986_table_2:row0:col3, Findlay_1986_table_2:row0:col6, Findlay_1986_table_2:row1:col3, Findlay_1986_table_2:row1:col6, Findlay_1986_table_2:row2:col3, Findlay_1986_table_2:row2:col6, Findlay_1986_table_2:row3:col3, Findlay_1986_table_2:row3:col6, Findlay_1986_table_2:row4:col3, Findlay_1986_table_2:row4:col6, Findlay_1986_table_2:row5:col3, Findlay_1986_table_2:row5:col6, Findlay_1986_table_2:row6:col3, Findlay_1986_table_2:row6:col6, Findlay_1986_table_3:row0:col3, Findlay_1986_table_3:row0:col6, Findlay_1986_table_3:row1:col3, Findlay_1986_table_3:row1:col6, Findlay_1986_table_3:row2:col3, Findlay_1986_table_3:row2:col6, Findlay_1986_table_3:row3:col3, Findlay_1986_table_3:row3:col6, Findlay_1986_table_3:row4:col3, Findlay_1986_table_3:row4:col6, Findlay_1986_table_3:row5:col3, Findlay_1986_table_3:row5:col6, Findlay_1986_table_3:row6:col3, Findlay_1986_table_3:row6:col6 |
| clearance (CL/F) | `Q22` · CL | 1286 | ml min-1 | 2.143e-05 | m3/s | L/h | exact (1) | Findlay_1986:results_prose |
| mean volume of distribution | `Q61` · V | 6.0 | L/kg | 0.42 | m3 | L | review_gapfill (0.7) | Guay_1987:review |
| tlapo | `Q83` · tlag | 2.35 | (h) | 8460 | s | h | review_gapfill (0.7) | Persson_1992:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column '1' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '2' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '3' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '4' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '5' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '6' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- competing summary columns for 'Cmax (ng ml-1)'; not population strata
- competing summary columns for 'tmax (h)'; not population strata
- competing summary columns for 'AUC* (ng ml-1 h)'; not population strata
- 'Cmax (ng ml-1)': column 's.d.' names a statistic — its '48' is not the estimate (kept '198')
- 'tmax (h)': column 's.d.' names a statistic — its '0.6' is not the estimate (kept '1.1')
- 'AUC* (ng ml-1 h)': column 's.d.' names a statistic — its '151' is not the estimate (kept '870')
- 'Cmax (ng ml-1)': column 's.d.' names a statistic — its '459' is not the estimate (kept '198')
- 'tmax (h)': column 's.d.' names a statistic — its '0.5' is not the estimate (kept '1.1')
- 'AUC* (ng ml-1 h)': column 's.d.' names a statistic — its '564' is not the estimate (kept '870')
- 'Cmax (ng ml-1)': column 's.d.' names a statistic — its '7.5' is not the estimate (kept '50.7')
- 'tmax (h)': column 's.d.' names a statistic — its '0.8' is not the estimate (kept '5.5')
- 'AUC* (ng ml-1 h)': column 's.d.' names a statistic — its '64' is not the estimate (kept '933')
- 'Cmax (ng ml-1)': column 's.d.' names a statistic — its '11.0' is not the estimate (kept '50.7')
- 'AUC* (ng ml-1 h)': column 's.d.' names a statistic — its '99' is not the estimate (kept '933')
- dropped duplicate Q32 ('Cmax (ng ml⁻¹)', value '2.0') — already have one for this compound
- dropped duplicate Q19 ('AUC* (ng ml⁻¹ h)', value '14.5') — already have one for this compound
- salvaged Q22 ('clearance (CL/F)'=1286) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=codeine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- base model from table(s) without population columns (Findlay_1986:results_prose, Findlay_1986_table_2, Findlay_1986_table_3, Findlay_1986_table_4); populations codeine kept as separate records
- gap-filled Q61 (V) from Guay_1987's review values (primary lacked it)
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Persson_1992's review values (primary lacked it)

**Extraction notes:**
- table Findlay_1986_table_2: competing_summary_estimates
- transposed table Findlay_1986_table_2: logical view retains original source coordinates
- transposed table Findlay_1986_table_1: logical view retains original source coordinates
- companion parameter table 1 transcribed (116 record(s))
- table Findlay_1986_table_3: competing_summary_estimates
- transposed table Findlay_1986_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (48 record(s))
- transposed table Findlay_1986_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (36 record(s))
- LLM selected parameter table(s) 1, 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (7/14 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[auc*].parameter_id` | Q88 | Q19 | mismatch |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 3423 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean volume of distribution]` | 6.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tlapo]` | 2.35 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f]` |  | 5.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1/f]` |  | 392 | only_one_extracted |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Findlay_1986_table_2:row0:col3', 'Findlay_1986_table_2:row0:col6', 'Findlay_1986_table_2:row1:col3', 'Findlay_1986_table_2:row1:col6', 'Findlay_1986_table_2:row2:col3', 'Findlay_1986_table_2:row2:col6', 'Findlay_1986_table_2:row3:col3', 'Findlay_1986_table_2:row3:col6', 'Findlay_1986_table_2:row4:col3', 'Findlay_1986_table_2:row4:col6', 'Findlay_1986_table_2:row5:col3', 'Findlay_1986_table_2:row5:col6', 'Findlay_1986_table_2:row6:col3', 'Findlay_1986_table_2:row6:col6', 'Findlay_1986_table_3:row0:col3', 'Findlay_1986_table_3:row0:col6', 'Findlay_1986_table_3:row1:col3', 'Findlay_1986_table_3:row1:col6', 'Findlay_1986_table_3:row2:col3', 'Findlay_1986_table_3:row2:col6', 'Findlay_1986_table_3:row3:col3', 'Findlay_1986_table_3:row3:col6', 'Findlay_1986_table_3:row4:col3', 'Findlay_1986_table_3:row4:col6', 'Findlay_1986_table_3:row5:col3', 'Findlay_1986_table_3:row5:col6', 'Findlay_1986_table_3:row6:col3', 'Findlay_1986_table_3:row6:col6'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Findlay_1986_table_2:row0:col1', 'Findlay_1986_table_2:row0:col4', 'Findlay_1986_table_2:row1:col1', 'Findlay_1986_table_2:row1:col4', 'Findlay_1986_table_2:row2:col1', 'Findlay_1986_table_2:row2:col4', 'Findlay_1986_table_2:row3:col1', 'Findlay_1986_table_2:row3:col4', 'Findlay_1986_table_2:row4:col1', 'Findlay_1986_table_2:row4:col4', 'Findlay_1986_table_2:row5:col1', 'Findlay_1986_table_2:row5:col4', 'Findlay_1986_table_2:row6:col1', 'Findlay_1986_table_2:row6:col4', 'Findlay_1986_table_3:row0:col1', 'Findlay_1986_table_3:row0:col4', 'Findlay_1986_table_3:row1:col1', 'Findlay_1986_table_3:row1:col4', 'Findlay_1986_table_3:row2:col1', 'Findlay_1986_table_3:row2:col4', 'Findlay_1986_table_3:row3:col1', 'Findlay_1986_table_3:row3:col4', 'Findlay_1986_table_3:row4:col1', 'Findlay_1986_table_3:row4:col4', 'Findlay_1986_table_3:row5:col1', 'Findlay_1986_table_3:row5:col4', 'Findlay_1986_table_3:row6:col1', 'Findlay_1986_table_3:row6:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['Findlay_1986_table_2:row0:col2', 'Findlay_1986_table_2:row0:col5', 'Findlay_1986_table_2:row1:col2', 'Findlay_1986_table_2:row1:col5', 'Findlay_1986_table_2:row2:col2', 'Findlay_1986_table_2:row2:col5', 'Findlay_1986_table_2:row3:col2', 'Findlay_1986_table_2:row3:col5', 'Findlay_1986_table_2:row4:col2', 'Findlay_1986_table_2:row4:col5', 'Findlay_1986_table_2:row5:col2', 'Findlay_1986_table_2:row5:col5', 'Findlay_1986_table_2:row6:col2', 'Findlay_1986_table_2:row6:col5', 'Findlay_1986_table_3:row0:col2', 'Findlay_1986_table_3:row0:col5', 'Findlay_1986_table_3:row1:col2', 'Findlay_1986_table_3:row1:col5', 'Findlay_1986_table_3:row2:col2', 'Findlay_1986_table_3:row2:col5', 'Findlay_1986_table_3:row3:col2', 'Findlay_1986_table_3:row3:col5', 'Findlay_1986_table_3:row4:col2', 'Findlay_1986_table_3:row4:col5', 'Findlay_1986_table_3:row5:col2', 'Findlay_1986_table_3:row5:col5', 'Findlay_1986_table_3:row6:col2', 'Findlay_1986_table_3:row6:col5', 'Findlay_1986_table_4:row0:col2', 'Findlay_1986_table_4:row0:col5', 'Findlay_1986_table_4:row1:col2', 'Findlay_1986_table_4:row1:col5', 'Findlay_1986_table_4:row2:col2', 'Findlay_1986_table_4:row2:col5', 'Findlay_1986_table_4:row3:col2', 'Findlay_1986_table_4:row3:col5', 'Findlay_1986_table_4:row4:col2', 'Findlay_1986_table_4:row4:col5', 'Findlay_1986_table_4:row5:col2', 'Findlay_1986_table_4:row5:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Guay_1987:review'] |
| C5_dimension_Q83 | pass | [time] |  | ['Persson_1992:review'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 1286 | ['Findlay_1986:results_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 77.2 L/h | ['Findlay_1986:results_prose'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 420 L | ['Guay_1987:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcodeine%5D%20Codeine_Findlay1986_reference&amp;body=Drug%3A%20codeine%0ARecord%3A%20Codeine_Findlay1986_reference%0APaper%3A%20Findlay_1986%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_codeine%2FCodeine_Findlay1986_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 08:52 UTC</sub>
