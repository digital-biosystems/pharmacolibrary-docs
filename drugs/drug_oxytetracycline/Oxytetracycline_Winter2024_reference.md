<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A01A&quot;,&quot;href&quot;:&quot;atc/A01A.md&quot;},{&quot;label&quot;:&quot;oxytetracycline&quot;,&quot;href&quot;:&quot;drugs/drug_oxytetracycline/&quot;},{&quot;label&quot;:&quot;Winter_2024 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# oxytetracycline — `Oxytetracycline_Winter2024_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">cattle</span>

> C8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="oxytetracycline" model-id="Oxytetracycline_Winter2024_reference" status="rejected" stale="false" population="calves and adult cattle" measured-compound="oxytetracycline" parameterization="mechanistic" topology="2C"></div>

## Citation
Winter EA, Pelligand L, Toutain PL, Lees P, Milanova A, Gehring R. Determination of pharmacokinetic-pharmacodynamic cutoff values of oxytetracycline in calves and adult cattle using population pharmacokinetic modeling. Frontiers in microbiology 15:1498219 (2024).
  ·  DOI: [10.3389/fmicb.2024.1498219](https://doi.org/10.3389/fmicb.2024.1498219)

## Population and dosing

**Population:** calves and adult cattle · condition healthy · age group mixed.

**Dosing:** 1400, 2800 mg, intramuscular and intravenous, single.

> **Species: cattle.** This record comes from an animal study (cattle), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 12 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_oxytetracycline v2_oxytetracycline v3_oxytetracycline cl_oxytetracycline kabs_oxytetracycline equation_variable_oxytetracycline fab_oxytetracycline allometric_exponent_oxytetracycline d1_oxytetracycline tlag_oxytetracycline n_transit_oxytetracycline km_oxytetracycline clint_oxytetracycline theta_tlag_category_oxytetracycline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| tvV1 (adult) | V1 | 126 | L |
| tvV2 (adult) | V2 | 914 | L |
| tvV3 (adult) | V3 | 2564 | L |
| tvCl (adult) | CL | 62.67 | L/h |
| tvKa1 | kabs | 0.214 | 1/h |
| tvFrapid | equation variable | 0.757 |  |
| tvF1 | Fab | 1.281 |  |
| dadult_calfCld2b | allometric_exponent | 0.190 |  |
| dadult_calfV1d | D1 | 0.320 | h |
| nTlag | tlag | 0.040549 | h |
| nFrapid | n_transit | 0.015948 |  |
| nCl2 | Km | 0.047794 |  |
| nCl3 | CLint | 0.19877 |  |
| theta_tlag_category | theta_tlag_category | 14.96 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_oxytetracycline/Oxytetracycline_Winter2024_reference/Oxytetracycline_Winter2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.136). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">cattle</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite.**

Extracted — oxytetracycline: V1 126 L, V2 914 L, V3 2.56e+03 L, CL 62.7 L/h, kabs 0.214 1/h, Fab 1.28, allometric_exponent 0.19, D1 0.32 h, … (+4).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on how the model is parameterised: this record has mechanistic, the second reading apparent; it also differs on 18 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| tvV1 (adult) | `Q63` · V1 | 126 | L | 0.126 | m3 | L | tv_prefix (0.95) | tab1:row3:col1, tab1:row3:col3, tab1:row3:col4, tab1:row3:col5, tab1:row3:col6 |
| tvV2 (adult) | `Q64` · V2 | 914 | L | 0.914 | m3 | L | tv_prefix (0.95) | tab1:row4:col1, tab1:row4:col3, tab1:row4:col4, tab1:row4:col5, tab1:row4:col6 |
| tvV3 (adult) | `Q77` · V3 | 2564 | L | 2.564 | m3 | L | tv_prefix (0.95) | tab1:row5:col1, tab1:row5:col3, tab1:row5:col4, tab1:row5:col5, tab1:row5:col6 |
| tvCl (adult) | `Q22` · CL | 62.67 | L/h | 1.741e-05 | m3/s | L/h | tv_prefix (0.95) | tab1:row6:col1, tab1:row6:col3, tab1:row6:col4, tab1:row6:col5, tab1:row6:col6 |
| tvKa1 | `Q49` · kabs | 0.214 | 1/h | 5.944e-05 | 1/s | 1/h | llm (0.6) | tab1:row9:col1, tab1:row9:col2, tab1:row9:col3, tab1:row9:col4, tab1:row9:col5, tab1:row9:col6 |
| tvFrapid | `Q900` · equation variable | 0.757 |  | 0.757 |  |  | llm (0.6) | tab1:row12:col1, tab1:row12:col3, tab1:row12:col4, tab1:row12:col5, tab1:row12:col6, tab1:row12:col7 |
| tvF1 | `Q40` · Fab | 1.281 |  | 0.01281 |  |  | tv_prefix (0.95) | tab1:row13:col1, tab1:row13:col3, tab1:row13:col4, tab1:row13:col5, tab1:row13:col6, tab1:row13:col7 |
| dadult_calfCld2b | `Q319` · allometric_exponent | 0.190 |  | 0.19 |  |  | llm (0.6) | tab1:row15:col1, tab1:row15:col3, tab1:row15:col4, tab1:row15:col5, tab1:row15:col6 |
| dadult_calfV1d | `Q310` · D1 | 0.320 | h | 1152 | s | h | llm (0.6) | tab1:row17:col1, tab1:row17:col3, tab1:row17:col4, tab1:row17:col5, tab1:row17:col6 |
| nTlag | `Q83` · tlag | 0.040549 | h | 146 | s | h | llm (0.6) | Winter_2024_table_2:row4:col1, Winter_2024_table_2:row4:col2, Winter_2024_table_2:row4:col3, Winter_2024_table_2:row4:col4 |
| nFrapid | `Q311` · n_transit | 0.015948 |  | 0.01595 |  |  | llm (0.6) | Winter_2024_table_2:row5:col1, Winter_2024_table_2:row5:col2, Winter_2024_table_2:row5:col3, Winter_2024_table_2:row5:col4, Winter_2024_table_2:row5:col5 |
| nCl2 | `Q1` · Km | 0.047794 |  |  |  |  | llm (0.6) | Winter_2024_table_2:row10:col6, Winter_2024_table_2:row10:col7, Winter_2024_table_2:row10:col8, Winter_2024_table_2:row10:col9, Winter_2024_table_2:row10:col10 |
| nCl3 | `Q3` · CLint | 0.19877 |  |  |  |  | llm (0.6) | Winter_2024_table_2:row11:col6, Winter_2024_table_2:row11:col7, Winter_2024_table_2:row11:col8, Winter_2024_table_2:row11:col9, Winter_2024_table_2:row11:col10, Winter_2024_table_2:row11:col11 |
| theta_tlag_category | `Q900` · theta_tlag_category | 14.96 |  |  |  |  |  | tab1:row11:col1, tab1:row11:col3, tab1:row11:col4, tab1:row11:col5, tab1:row11:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section covariance: 'nKa1' routed out of structural estimates ('Correlation')
- table section covariance: 'nKa2' routed out of structural estimates ('Correlation')
- table section covariance: 'nF1' routed out of structural estimates ('Correlation')
- table section covariance: 'nTlag' routed out of structural estimates ('Correlation')
- table section covariance: 'nFrapid' routed out of structural estimates ('Correlation')
- table section covariance: 'nV1' routed out of structural estimates ('Correlation')
- table section covariance: 'nV2' routed out of structural estimates ('Correlation')
- table section covariance: 'nV3' routed out of structural estimates ('Correlation')
- table section covariance: 'nCl' routed out of structural estimates ('Correlation')
- table section covariance: 'nCl2' routed out of structural estimates ('Correlation')
- table section covariance: 'nCl3' routed out of structural estimates ('Correlation')
- column 'definition' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'adult' (V1)
- unit_dimension_unknown: 'adult' (V2)
- unit_dimension_unknown: 'adult' (V3)
- unit_dimension_unknown: 'adult' (CL)
- dropped unlinked row (NIL): 'tvCld2 (adult)' — extend the ontology if this is a real PK parameter (source ['tab1:row7:col1', 'tab1:row7:col3', 'tab1:row7:col4', 'tab1:row7:col5', 'tab1:row7:col6'])
- dropped duplicate Q22 ('tvCld3 (adult)', value '19.96') — already have one for this compound
- dropped duplicate Q49 ('tvKa2', value '0.0441') — already have one for this compound
- 'tvF1' → Q40: printed without a unit and above 1 — read as a percentage
- dropped unlinked row (NIL): 'dadult_calfCla' — extend the ontology if this is a real PK parameter (source ['tab1:row14:col1', 'tab1:row14:col3', 'tab1:row14:col4', 'tab1:row14:col5', 'tab1:row14:col6'])
- dropped duplicate Q900 ('dadult_calfCld3c', value '0.293') — already have one for this compound
- dropped duplicate Q64 ('dadult_calfV2e', value '0.159') — already have one for this compound
- dropped unlinked row (NIL): 'dadult_calfV3f' — extend the ontology if this is a real PK parameter (source ['tab1:row19:col1', 'tab1:row19:col3', 'tab1:row19:col4', 'tab1:row19:col5', 'tab1:row19:col6'])
- routed 'tvCMultStdev' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- dropped duplicate Q900 ('stdev0', value '0.0069') — already have one for this compound
- dropped unlinked row (NIL): 'nKa1' — extend the ontology if this is a real PK parameter (source ['Winter_2024_table_2:row1:col1'])
- dropped duplicate Q900 ('nKa2', value '0.19011') — already have one for this compound
- dropped unlinked row (NIL): 'nF1' — extend the ontology if this is a real PK parameter (source ['Winter_2024_table_2:row3:col1', 'Winter_2024_table_2:row3:col2', 'Winter_2024_table_2:row3:col3'])
- dropped duplicate Q63 ('nV1', value '0.527444') — already have one for this compound
- dropped duplicate Q64 ('nV2', value '0.031032') — already have one for this compound
- dropped duplicate Q77 ('nV3', value '0.107616') — already have one for this compound
- dropped unlinked row (NIL): 'nCl' — extend the ontology if this is a real PK parameter (source ['Winter_2024_table_2:row9:col6', 'Winter_2024_table_2:row9:col7', 'Winter_2024_table_2:row9:col8', 'Winter_2024_table_2:row9:col9'])
- covariate category for CL from footnote/prose kept as documentation only (['tab1:footnote', 'tab1:footnote'])
- covariate category for Q from footnote/prose kept as documentation only (['tab1:footnote', 'tab1:footnote'])
- covariate category for V1 from footnote/prose kept as documentation only (['tab1:footnote', 'tab1:footnote'])
- covariate category for V2 from footnote/prose kept as documentation only (['tab1:footnote', 'tab1:footnote'])
- covariate category for V3 from footnote/prose kept as documentation only (['tab1:footnote', 'tab1:footnote'])
- implicit units: 'tvV1 (adult)' → L (from the popPK convention: 'The table caption and text do not explicitly state a unit for V1. Based on population PK conventions and the magnitude o')
- implicit units: 'tvV2 (adult)' → L (from the popPK convention: 'The table caption and text do not explicitly state a unit for V2. Based on population PK conventions and the magnitude o')
- implicit units: 'tvV3 (adult)' → L (from the popPK convention: 'The table caption and text do not explicitly state a unit for V3. Based on population PK conventions and the magnitude o')
- implicit units: 'tvCl (adult)' → L/h (from the popPK convention: 'The table caption and text do not explicitly state a unit for CL. Based on population PK conventions and the magnitude o')
- implicit units: 'tvKa1' → 1/h (from the popPK convention: 'The table caption and text do not explicitly state a unit for Ka1. Based on population PK conventions and the nature of ')
- implicit units: 'dadult_calfV1d' → h (from the popPK convention: 'The table caption and text do not explicitly state a unit for dadult_calfV1d. Based on population PK conventions and the')
- implicit units: 'nTlag' → h (from the popPK convention: 'The table caption and text do not explicitly state a unit for nTlag. Based on population PK conventions and the paramete')
- implicit units: 'nCl2' — the LLM proposed 'L/h', whose dimension does not fit Q1; left unset
- implicit units: 'nCl3' — the LLM proposed 'L/h', whose dimension does not fit Q3; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=oxytetracycline
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count

**Extraction notes:**
- unparsed cell tab1:row7:col7 = 'Clearance of distribution to V2 (adult)'
- unparsed cell tab1:row8:col7 = 'Clearance of distribution to V3 (adult)'
- unparsed cell tab1:row9:col7 = 'first rate constant of absorption corresponding to a Mean Absorption Time of 4.57 h'
- unparsed cell tab1:row10:col7 = 'second rate of absorption corresponding to a Mean Absorption Time of 22.1 h'
- unparsed cell tab1:row11:col7 = 'Lag-time between Ka1 and Ka2'
- unparsed cell tab1:row15:col7 = 'Categorical covariate on Cld2'
- unparsed cell tab1:row16:col7 = 'Categorical covariate on Cld3'
- unparsed cell tab1:row17:col7 = 'Categorical covariate on V1'
- unparsed cell tab1:row18:col7 = 'Categorical covariate on V2'
- unparsed cell tab1:row19:col7 = 'Categorical covariate on V3'
- companion parameter table 2 transcribed (83 record(s))
- LLM selected parameter table(s) 2
- dropped sensitivity-analysis table(s) 1 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.136 (3/22 fields) | 19 |

<details><summary>19 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[dadult_calfcla]` | 0.570 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[dadult_calfv3f]` |  | 0.358 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ntlag]` | 0.040549 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q83_category]` |  | 14.96 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_tlag_category]` | 15.74 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tvcl].rse_percent` |  | 68.35 | mismatch |
| `gpt-oss-120b` | `parameters[tvcl].value` | 68.35 | 62.67 | mismatch |
| `gpt-oss-120b` | `parameters[tvcld2]` |  | 485 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tvf1]` | 1.422 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tvfrapid]` |  | 0.757 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tvka1].rse_percent` |  | 0.235 | mismatch |
| `gpt-oss-120b` | `parameters[tvka1].value` | 0.235 | 0.214 | mismatch |
| `gpt-oss-120b` | `parameters[tvv1].rse_percent` |  | 143 | mismatch |
| `gpt-oss-120b` | `parameters[tvv1].value` | 143 | 126 | mismatch |
| `gpt-oss-120b` | `parameters[tvv2].rse_percent` |  | 973 | mismatch |
| `gpt-oss-120b` | `parameters[tvv2].value` | 973 | 914 | mismatch |
| `gpt-oss-120b` | `parameters[tvv3].rse_percent` |  | 2458 | mismatch |
| `gpt-oss-120b` | `parameters[tvv3].value` | 2458 | 2564 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 12 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab1:row6:col1', 'tab1:row6:col3', 'tab1:row6:col4', 'tab1:row6:col5', 'tab1:row6:col6'] |
| C5_dimension_Q310 | pass | [time] |  | ['tab1:row17:col1', 'tab1:row17:col3', 'tab1:row17:col4', 'tab1:row17:col5', 'tab1:row17:col6'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab1:row9:col1', 'tab1:row9:col2', 'tab1:row9:col3', 'tab1:row9:col4', 'tab1:row9:col5', 'tab1:row9:col6'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['tab1:row3:col1', 'tab1:row3:col3', 'tab1:row3:col4', 'tab1:row3:col5', 'tab1:row3:col6'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['tab1:row4:col1', 'tab1:row4:col3', 'tab1:row4:col4', 'tab1:row4:col5', 'tab1:row4:col6'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['tab1:row5:col1', 'tab1:row5:col3', 'tab1:row5:col4', 'tab1:row5:col5', 'tab1:row5:col6'] |
| C5_dimension_Q83 | pass | [time] |  | ['Winter_2024_table_2:row4:col1', 'Winter_2024_table_2:row4:col2', 'Winter_2024_table_2:row4:col3', 'Winter_2024_table_2:row4:col4'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['Winter_2024_table_2:row10:col6', 'Winter_2024_table_2:row10:col7', 'Winter_2024_table_2:row10:col8', 'Winter_2024_table_2:row10:col9', 'Winter_2024_table_2:row10:col10'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [time] / [mass] |  | ['Winter_2024_table_2:row11:col6', 'Winter_2024_table_2:row11:col7', 'Winter_2024_table_2:row11:col8', 'Winter_2024_table_2:row11:col9', 'Winter_2024_table_2:row11:col10', 'Winter_2024_table_2:row11:col11'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 62.67 | ['tab1:row6:col1', 'tab1:row6:col3', 'tab1:row6:col4', 'tab1:row6:col5', 'tab1:row6:col6'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 62.7 L/h | ['tab1:row6:col1', 'tab1:row6:col3', 'tab1:row6:col4', 'tab1:row6:col5', 'tab1:row6:col6'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 126 L | ['tab1:row3:col1', 'tab1:row3:col3', 'tab1:row3:col4', 'tab1:row3:col5', 'tab1:row3:col6'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 914 L | ['tab1:row4:col1', 'tab1:row4:col3', 'tab1:row4:col4', 'tab1:row4:col5', 'tab1:row4:col6'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxytetracycline%5D%20Oxytetracycline_Winter2024_reference&amp;body=Drug%3A%20oxytetracycline%0ARecord%3A%20Oxytetracycline_Winter2024_reference%0APaper%3A%20Winter_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oxytetracycline%2FOxytetracycline_Winter2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-04 02:53 UTC</sub>
