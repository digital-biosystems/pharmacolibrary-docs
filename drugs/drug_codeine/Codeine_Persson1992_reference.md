<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02A&quot;,&quot;href&quot;:&quot;atc/N02A.md&quot;},{&quot;label&quot;:&quot;codeine&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/&quot;},{&quot;label&quot;:&quot;Persson_1992 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Codeine_Guay1987_reference&quot;,&quot;label&quot;:&quot;Guay_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_Guay1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Codeine_Guay1988_reference&quot;,&quot;label&quot;:&quot;Guay_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_Guay1988_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Codeine_KuKanich2016_reference&quot;,&quot;label&quot;:&quot;KuKanich_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_KuKanich2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Codeine_Thigpen2019_reference&quot;,&quot;label&quot;:&quot;Thigpen_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_Thigpen2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Codeine_Thigpen2019v2_reference&quot;,&quot;label&quot;:&quot;Thigpen_2019_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/Codeine_Thigpen2019v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Carliss_2009_Ca2&quot;,&quot;label&quot;:&quot;Carliss_2009 \u00b7 Ca2+&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_codeine/pd_Carliss_2009_Ca2.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# codeine — `Codeine_Persson1992_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q22 unit h ([time]) vs [length] ** 3 / [time]; c8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="codeine" model-id="Codeine_Persson1992_reference" status="rejected" stale="false" population="postoperative cholecystectomy patients" measured-compound="codeine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Persson K, Hammarlund-Udenaes M, Mortimer O, Rane A. The postoperative pharmacokinetics of codeine. European journal of clinical pharmacology 42(6):663–666 (1992).
  ·  DOI: [10.1007/BF00265933](https://doi.org/10.1007/BF00265933)

## Population and dosing

**Population:** postoperative cholecystectomy patients · condition postoperative cholecystectomy · age group adult.

**Dosing:** 20, 50 mg, iv, single.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_codeine v2_codeine tlag_codeine fu_codeine tmax_codeine equation_variable_codeine v_codeine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL / (h) | CL | 10.8 | h |
| Vs~ / (1-kg i) | V2 | 2.2 | L/kg |
| tlapo / (h) | tlag | 2.35 | h |
| f / (%) | fu | 40 | % |
| tmax / (h) | tmax | 1.3 | h |
| C~ / (nmol.l-') | equation variable | 342 | nmol.l-' |
| mean volume of distribution | V | 6.0 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_codeine/Codeine_Persson1992_reference/Codeine_Persson1992_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q22 unit h ([time]) vs [length] ** 3 / [time]; c8 unreachable/orphan compartment or unlinked metabolite.**

A reported unit could not be converted (CL and equation variable), so that value has no SI equivalent. Extracted — codeine: CL 10.8 h, V2 2.2 L/kg, tlag 2.35 h, fu 40 %, tmax 1.3 h, V 6 L/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has codeine → morphine (metabolism); codeine → norcodeine (metabolism); codeine → codeine-6-glucuronide (metabolism), the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL / (h) | `Q22` · CL | 10.8 | h |  |  | h | llm_confirmed (0.6) | Persson_1992_table_1:row1:col2, Persson_1992_table_1:row2:col2, Persson_1992_table_1:row3:col2, Persson_1992_table_1:row4:col2, Persson_1992_table_1:row5:col2, Persson_1992_table_1:row6:col2, Persson_1992_table_1:row7:col2, Persson_1992_table_1:row8:col2, Persson_1992_table_1:row9:col2, Persson_1992_table_1:row10:col2, Persson_1992_table_1:row11:col2, Persson_1992_table_1:row12:col2, Persson_1992_table_1:row13:col2 |
| Vs~ / (1-kg i) | `Q64` · V2 | 2.2 | L/kg | 0.154 | m3 | L | llm (0.6) | Persson_1992_table_1:row1:col4, Persson_1992_table_1:row2:col4, Persson_1992_table_1:row3:col4, Persson_1992_table_1:row4:col4, Persson_1992_table_1:row5:col4, Persson_1992_table_1:row6:col4, Persson_1992_table_1:row7:col4, Persson_1992_table_1:row8:col4, Persson_1992_table_1:row9:col4, Persson_1992_table_1:row10:col4, Persson_1992_table_1:row11:col4, Persson_1992_table_1:row12:col4, Persson_1992_table_1:row13:col4 |
| tlapo / (h) | `Q83` · tlag | 2.35 | h | 8460 | s | h | llm (0.6) | Persson_1992_table_1:row1:col5, Persson_1992_table_1:row2:col5, Persson_1992_table_1:row3:col5, Persson_1992_table_1:row4:col5, Persson_1992_table_1:row5:col5, Persson_1992_table_1:row6:col5, Persson_1992_table_1:row7:col5, Persson_1992_table_1:row8:col5, Persson_1992_table_1:row9:col5, Persson_1992_table_1:row10:col5, Persson_1992_table_1:row11:col5, Persson_1992_table_1:row12:col5, Persson_1992_table_1:row13:col5 |
| f / (%) | `Q46` · fu | 40 | % | 0.4 |  | % | llm (0.6) | Persson_1992_table_1:row1:col6, Persson_1992_table_1:row2:col6, Persson_1992_table_1:row3:col6, Persson_1992_table_1:row4:col6, Persson_1992_table_1:row5:col6, Persson_1992_table_1:row6:col6, Persson_1992_table_1:row7:col6, Persson_1992_table_1:row8:col6, Persson_1992_table_1:row9:col6, Persson_1992_table_1:row10:col6, Persson_1992_table_1:row11:col6, Persson_1992_table_1:row12:col6, Persson_1992_table_1:row13:col6 |
| tmax / (h) | `Q56` · tmax | 1.3 | h | 4680 | s | h | llm_confirmed (0.6) | Persson_1992_table_1:row1:col7, Persson_1992_table_1:row2:col7, Persson_1992_table_1:row3:col7, Persson_1992_table_1:row4:col7, Persson_1992_table_1:row5:col7, Persson_1992_table_1:row6:col7, Persson_1992_table_1:row7:col7, Persson_1992_table_1:row8:col7, Persson_1992_table_1:row9:col7, Persson_1992_table_1:row10:col7, Persson_1992_table_1:row11:col7, Persson_1992_table_1:row12:col7, Persson_1992_table_1:row13:col7 |
| C~ / (nmol.l-') | `Q900` · equation variable | 342 | nmol.l-' |  |  | nM·l-' | llm (0.6) | Persson_1992_table_1:row1:col8, Persson_1992_table_1:row2:col8, Persson_1992_table_1:row3:col8, Persson_1992_table_1:row4:col8, Persson_1992_table_1:row5:col8, Persson_1992_table_1:row6:col8, Persson_1992_table_1:row7:col8, Persson_1992_table_1:row8:col8, Persson_1992_table_1:row9:col8, Persson_1992_table_1:row10:col8, Persson_1992_table_1:row11:col8, Persson_1992_table_1:row12:col8, Persson_1992_table_1:row13:col8 |
| mean volume of distribution | `Q61` · V | 6.0 | L/kg | 0.42 | m3 | L | review_gapfill (0.7) | Guay_1987:review |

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
- column '7' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '8' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '9' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '10' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '11' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '12' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mean (sd)' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- dropped unlinked row (NIL): 'tla / no' — extend the ontology if this is a real PK parameter (source ['Persson_1992_table_1:row1:col1', 'Persson_1992_table_1:row2:col1', 'Persson_1992_table_1:row3:col1', 'Persson_1992_table_1:row4:col1', 'Persson_1992_table_1:row5:col1', 'Persson_1992_table_1:row6:col1', 'Persson_1992_table_1:row7:col1', 'Persson_1992_table_1:row8:col1', 'Persson_1992_table_1:row9:col1', 'Persson_1992_table_1:row10:col1', 'Persson_1992_table_1:row11:col1', 'Persson_1992_table_1:row12:col1', 'Persson_1992_table_1:row13:col1', 'Persson_1992_table_1:row19:col1', 'Persson_1992_table_1:row20:col1', 'Persson_1992_table_1:row22:col1', 'Persson_1992_table_1:row23:col1', 'Persson_1992_table_1:row24:col1', 'Persson_1992_table_1:row25:col1', 'Persson_1992_table_1:row26:col1', 'Persson_1992_table_1:row27:col1', 'Persson_1992_table_1:row28:col1', 'Persson_1992_table_1:row29:col1', 'Persson_1992_table_1:row30:col1', 'Persson_1992_table_1:row31:col1'])
- unit_dimension_mismatch: 'CL / (h)' → Q22 (unit '[time]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_unknown: "nmol.l-'" (equation variable)
- linked '(ml.min i-kg -l)' as 'CL' → Q22 (CL) for  — compound marker removed
- unit_dimension_unknown: 'ml.min i-kg -l' (CL)
- dropped duplicate Q22 ('(ml.min i-kg -l)', value '1.10') — already have one for this compound
- implicit units: 'Vs~ / (1-kg i)' → L/kg (from the paper text: "Results section states: 'volume of distribution (Vss) of 2.2 (0.6) 1-kg -1' and Discussion states: 'volume of distributi")
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL / (h)); Q64 (Vs~ / (1-kg i))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=codeine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 8/8 row label(s) assigned, 26 linked by role
- gap-filled Q61 (V) from Guay_1987's review values (primary lacked it)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table Persson_1992_table_1: ragged_grid
- transposed table Persson_1992_table_1: logical view retains original source coordinates
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (8/14 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['codeine', 'morphine', 'metabolism'], ['codeine', 'norcodeine', 'metabolism'], ['codeine', 'codeine-6-glucuronide', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[c- /].parameter_id` | Q900 | Q75 | mismatch |
| `gpt-oss-120b` | `parameters[f /].parameter_id` | Q46 | Q44 | mismatch |
| `gpt-oss-120b` | `parameters[tla / no]` |  | 2.57 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tlapo /]` | 2.35 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vs- /].parameter_id` | Q64 | Q65 | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | fail | [length] ** 3 / [time] | h ([time]) | ['Persson_1992_table_1:row1:col2', 'Persson_1992_table_1:row2:col2', 'Persson_1992_table_1:row3:col2', 'Persson_1992_table_1:row4:col2', 'Persson_1992_table_1:row5:col2', 'Persson_1992_table_1:row6:col2', 'Persson_1992_table_1:row7:col2', 'Persson_1992_table_1:row8:col2', 'Persson_1992_table_1:row9:col2', 'Persson_1992_table_1:row10:col2', 'Persson_1992_table_1:row11:col2', 'Persson_1992_table_1:row12:col2', 'Persson_1992_table_1:row13:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Persson_1992_table_1:row1:col7', 'Persson_1992_table_1:row2:col7', 'Persson_1992_table_1:row3:col7', 'Persson_1992_table_1:row4:col7', 'Persson_1992_table_1:row5:col7', 'Persson_1992_table_1:row6:col7', 'Persson_1992_table_1:row7:col7', 'Persson_1992_table_1:row8:col7', 'Persson_1992_table_1:row9:col7', 'Persson_1992_table_1:row10:col7', 'Persson_1992_table_1:row11:col7', 'Persson_1992_table_1:row12:col7', 'Persson_1992_table_1:row13:col7'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Guay_1987:review'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Persson_1992_table_1:row1:col4', 'Persson_1992_table_1:row2:col4', 'Persson_1992_table_1:row3:col4', 'Persson_1992_table_1:row4:col4', 'Persson_1992_table_1:row5:col4', 'Persson_1992_table_1:row6:col4', 'Persson_1992_table_1:row7:col4', 'Persson_1992_table_1:row8:col4', 'Persson_1992_table_1:row9:col4', 'Persson_1992_table_1:row10:col4', 'Persson_1992_table_1:row11:col4', 'Persson_1992_table_1:row12:col4', 'Persson_1992_table_1:row13:col4'] |
| C5_dimension_Q83 | pass | [time] |  | ['Persson_1992_table_1:row1:col5', 'Persson_1992_table_1:row2:col5', 'Persson_1992_table_1:row3:col5', 'Persson_1992_table_1:row4:col5', 'Persson_1992_table_1:row5:col5', 'Persson_1992_table_1:row6:col5', 'Persson_1992_table_1:row7:col5', 'Persson_1992_table_1:row8:col5', 'Persson_1992_table_1:row9:col5', 'Persson_1992_table_1:row10:col5', 'Persson_1992_table_1:row11:col5', 'Persson_1992_table_1:row12:col5', 'Persson_1992_table_1:row13:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 10.8 | ['Persson_1992_table_1:row1:col2', 'Persson_1992_table_1:row2:col2', 'Persson_1992_table_1:row3:col2', 'Persson_1992_table_1:row4:col2', 'Persson_1992_table_1:row5:col2', 'Persson_1992_table_1:row6:col2', 'Persson_1992_table_1:row7:col2', 'Persson_1992_table_1:row8:col2', 'Persson_1992_table_1:row9:col2', 'Persson_1992_table_1:row10:col2', 'Persson_1992_table_1:row11:col2', 'Persson_1992_table_1:row12:col2', 'Persson_1992_table_1:row13:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none', 'none'] |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 420 L | ['Guay_1987:review'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 154 L | ['Persson_1992_table_1:row1:col4', 'Persson_1992_table_1:row2:col4', 'Persson_1992_table_1:row3:col4', 'Persson_1992_table_1:row4:col4', 'Persson_1992_table_1:row5:col4', 'Persson_1992_table_1:row6:col4', 'Persson_1992_table_1:row7:col4', 'Persson_1992_table_1:row8:col4', 'Persson_1992_table_1:row9:col4', 'Persson_1992_table_1:row10:col4', 'Persson_1992_table_1:row11:col4', 'Persson_1992_table_1:row12:col4', 'Persson_1992_table_1:row13:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bcodeine%5D%20Codeine_Persson1992_reference&body=Drug%3A%20codeine%0ARecord%3A%20Codeine_Persson1992_reference%0APaper%3A%20Persson_1992%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_codeine/Codeine_Persson1992_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 08:58 UTC</sub>
