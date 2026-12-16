<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Fluorouracil&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/&quot;},{&quot;label&quot;:&quot;Mielke_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fluorouracil_Janssen2021_reference&quot;,&quot;label&quot;:&quot;Janssen_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/Fluorouracil_Janssen2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fluorouracil_Yang2025_reference&quot;,&quot;label&quot;:&quot;Yang_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/Fluorouracil_Yang2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fluorouracil_Zhao2025_reference&quot;,&quot;label&quot;:&quot;Zhao_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/Fluorouracil_Zhao2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fluorouracil_Daher2014_final_model&quot;,&quot;label&quot;:&quot;Daher_2014_final_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/Fluorouracil_Daher2014_final_model.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fluorouracil_Daryani2016_estimate_se&quot;,&quot;label&quot;:&quot;Daryani_2016_estimate_se&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/Fluorouracil_Daryani2016_estimate_se.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fluorouracil_Schmulenson2023_estimate&quot;,&quot;label&quot;:&quot;Schmulenson_2023_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluorouracil/Fluorouracil_Schmulenson2023_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Fluorouracil — `Fluorouracil_Mielke2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Fluorouracil" model-id="Fluorouracil_Mielke2025_reference" status="rejected" stale="false" population="adult cancer patients treated with 5-FU" measured-compound="5-fluorouracil" parameterization="mechanistic" topology="1C"></div>

## Citation
Mielke H, Algharably EAE, Gundert-Remy U. 5-Fluorouracil Toxicity: Revisiting the Relevance of Pharmacokinetic Parameters. Pharmaceuticals (Basel, Switzerland) 18(5):653 (2025).
  ·  DOI: [10.3390/ph18050653](https://doi.org/10.3390/ph18050653)

## Population and dosing

**Population:** adult cancer patients treated with 5-FU · condition cancer chemotherapy; 5-FU overdose cases; DPD-deficient patients excluded · age group adult · n = 459.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="qb_5_fluorouracil vh_5_fluorouracil equation_variable_5_fluorouracil kp_5_fluorouracil vmax_5_fluorouracil km_5_fluorouracil cl_5_fluorouracil v_5_fluorouracil kabs_5_fluorouracil"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cardiac output (Qc) (L/h) [47] | Qb | 401.7 |  |
| Liver | VH | 99.5 |  |
| Brain | equation variable | 46.8 |  |
| Log Ko/w [49] | Kp | -0.89 |  |
| Vmax (mg/h) | Vmax | 1221.7 | mg/h |
| Km (mg/L) | Km | 11.7 | mg/L |
| CL5FUH2 | CL | 126.0 | L/h |
| plasma | V | 0.7 | mL |
| 5-FU K a | kabs | 0.551 | (1/h) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_fluorouracil/Fluorouracil_Mielke2025_reference/Fluorouracil_Mielke2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss:120b (partly confirmed, agreement 0.4). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — fluorouracil: Qb 402, VH 99.5, Kp -0.89, Vmax 1.22e+03 mg/h, Km 11.7 mg/L, CL 126 L/h, V 0.7 mL, kabs 0.551 (1/h).

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of brain: this record has 46.8, the second reading none; it also differs on 5 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cardiac output (Qc) (L/h) [47] | `Q54` · Qb | 401.7 |  |  |  |  | llm (0.6) | Mielke_2025_table_1:row0:col1 |
| Liver | `Q368` · VH | 99.5 |  |  |  |  | llm_confirmed (0.6) | Mielke_2025_table_1:row4:col1, Mielke_2025_table_1:row4:col2 |
| Brain | `Q900` · equation variable | 46.8 |  | 46.8 |  |  | llm (0.6) | Mielke_2025_table_1:row5:col1, Mielke_2025_table_1:row5:col2 |
| Log Ko/w [49] | `Q410` · Kp | -0.89 |  |  |  |  | llm (0.6) | Mielke_2025_table_1:row13:col1 |
| Vmax (mg/h) | `Q66` · Vmax | 1221.7 | mg/h | 3.394e-07 | kg/s | mg/h | special_case (0.95) | Mielke_2025_table_1:row27:col1 |
| Km (mg/L) | `Q1` · Km | 11.7 | mg/L | 0.0117 | kg/m3 | mg/l | exact (1) | Mielke_2025_table_1:row28:col1 |
| CL5FUH2 | `Q22` · CL | 126.0 | L/h | 3.5e-05 | m3/s | L/h | review_gapfill (0.7) | Arshad_2020:review |
| plasma | `Q61` · V | 0.7 | mL | 7e-07 | m3 | L | review_gapfill (0.7) | Arshad_2020:review |
| 5-FU K a | `Q49` · kabs | 0.551 | (1/h) | 0.0001531 | 1/s | 1/h | review_gapfill (0.7) | Booka_2016:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Body weight (bw) (kg)' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row1:col1'])
- dropped unlinked row (NIL): 'Fat' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row3:col1', 'Mielke_2025_table_1:row3:col2'])
- dropped unlinked row (NIL): 'Kidney' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row6:col1', 'Mielke_2025_table_1:row6:col2'])
- dropped unlinked row (NIL): 'Muscle' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row7:col1', 'Mielke_2025_table_1:row21:col1'])
- dropped unlinked row (NIL): 'Skin' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row8:col1', 'Mielke_2025_table_1:row22:col1'])
- dropped unlinked row (NIL): 'Vessel-rich tissue (excluding red marrow)' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row9:col1', 'Mielke_2025_table_1:row9:col2', 'Mielke_2025_table_1:row23:col1'])
- dropped unlinked row (NIL): 'Skeleton' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row10:col1', 'Mielke_2025_table_1:row10:col2', 'Mielke_2025_table_1:row24:col1'])
- dropped unlinked row (NIL): 'Red marrow' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row11:col1', 'Mielke_2025_table_1:row11:col2', 'Mielke_2025_table_1:row25:col1'])
- dropped unlinked row (NIL): 'pKa [49]' — extend the ontology if this is a real PK parameter (source ['Mielke_2025_table_1:row14:col1'])
- dropped duplicate Q410 ('Fat/blood', value '0.20') — already have one for this compound
- dropped duplicate Q410 ('Liver/blood', value '0.92') — already have one for this compound
- dropped duplicate Q410 ('Brain/blood', value '1.35') — already have one for this compound
- dropped duplicate Q410 ('Kidney/blood', value '0.98') — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 180)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=5-fluorouracil
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- gap-filled Q22 (CL) from Arshad_2020's review values (primary lacked it)
- gap-filled Q61 (V) from Arshad_2020's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Booka_2016's review values (primary lacked it)
- skipped review gap-fill of TLAG from Hill_2020: its label names a different analyte ('tmax') — 'time shift of tmax of the free Pt'

**Extraction notes:**
- table Mielke_2025_table_1: missing_label
- table Mielke_2025_table_1: unbound_uncertainty
- table Mielke_2025_table_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | partly confirmed | 0.4 (4/10 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[brain]` | 46.8 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[cardiac output (qc) (l/h) [47]]` | 401.7 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[km]` | 11.7 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[liver]` | 99.5 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[log ko/w [49]]` | -0.89 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` | 1221.7 |  | only_one_extracted |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Mielke_2025_table_1:row28:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Arshad_2020:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Booka_2016:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Arshad_2020:review'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Mielke_2025_table_1:row27:col1'] |
| C5_unit_missing_Q368 | fail | [length] ** 3 |  | ['Mielke_2025_table_1:row4:col1', 'Mielke_2025_table_1:row4:col2'] |
| C5_unit_missing_Q54 | fail | [length] ** 3 / [time] |  | ['Mielke_2025_table_1:row0:col1'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 126 | ['Arshad_2020:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 126 L/h | ['Arshad_2020:review'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.0007 L | ['Arshad_2020:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfluorouracil%5D%20Fluorouracil_Mielke2025_reference&amp;body=Drug%3A%20fluorouracil%0ARecord%3A%20Fluorouracil_Mielke2025_reference%0APaper%3A%20Mielke_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fluorouracil%2FFluorouracil_Mielke2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 07:05 UTC</sub>
