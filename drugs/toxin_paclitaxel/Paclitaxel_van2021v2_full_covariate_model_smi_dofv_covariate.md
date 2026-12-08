<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;van_2021_2 \u00b7 full_covariate_model_smi_dofv_covariate_model_smi_estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit μmol/h ([substance] / [time]) vs [mass] / [time]; Q1 unit μmol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3; c9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate" status="rejected" stale="false" population="esophageal cancer patients" measured-compound="Paclitaxel" parameterization="mechanistic" topology="2C"></div>

## Citation
van Doorn L, Crombag MBS, Rier HN, van Vugt JLA, van Kesteren C, Bins S et al. The Influence of Body Composition on the Systemic Exposure of Paclitaxel in Esophageal Cancer Patients. Pharmaceuticals (Basel, Switzerland) 14(1):47 (2021).
  ·  DOI: [10.3390/ph14010047](https://doi.org/10.3390/ph14010047)

## Population and dosing

**Population:** esophageal cancer patients · condition esophageal cancer (chemotherapy patients) · age group adult · n = 184.

**Dosing:** 50, 100, 175 mg/m2, iv, multiple, every 168 h.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 3 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vmax_paclitaxel v1_paclitaxel v2_paclitaxel km_paclitaxel q_paclitaxel age_on_vmel_paclitaxel bilirubin_on_vmel_paclitaxel theta_q314_gender_paclitaxel cl_paclitaxel"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| VMEL (μmol/h) | Vmax | 32.4 | μmol/h |  |
| V1 (L) | V1 | 24.7 | L | 38.1 (None% RSE) |
| V2 (L) | V2 | 267 | L |  |
| KMEL (μmol/L) | Km | 0.51 | μmol/L |  |
| Q (L/h) | Q | 19.8 | L/h | 62.8 (None% RSE) |
| age_on_vmel | age_on_vmel | -0.30 |  |  |
| bilirubin_on_vmel | bilirubin_on_vmel | -0.17 |  |  |
| theta_q314_gender | theta_q314_gender | 1.20 |  |  |
| CLPTX | CL | 0.909 | mL/h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate/Paclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit μmol/h ([substance] / [time]) vs [mass] / [time]; Q1 unit μmol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3; c9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

A reported unit could not be converted (Vmax and Km), so that value has no SI equivalent. Extracted — paclitaxel: Vmax 32.4 μmol/h, V1 24.7 L, V2 267 L, Km 0.51 μmol/L, Q 19.8 L/h, CL 0.909 mL/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of age_on_vmel: this record has -0.30, the second reading none; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| VMEL (μmol/h) | `Q66` · Vmax | 32.4 | μmol/h |  |  | (µM·ol)/h | llm (0.6) | van_2021_2_table_p4_1:row0:col5 |  |
| V1 (L) | `Q63` · V1 | 24.7 | L | 0.0247 | m3 | l | exact (1) | van_2021_2_table_p4_1:row1:col5 | 38.1 (None% RSE) |
| V2 (L) | `Q64` · V2 | 267 | L | 0.267 | m3 | l | exact (1) | van_2021_2_table_p4_1:row2:col5 |  |
| KMEL (μmol/L) | `Q1` · Km | 0.51 | μmol/L |  |  | (µM·ol)/l | llm (0.6) | van_2021_2_table_p4_1:row3:col5 |  |
| Q (L/h) | `Q30` · Q | 19.8 | L/h | 5.5e-06 | m3/s | l/h | exact (1) | van_2021_2_table_p4_1:row7:col5 | 62.8 (None% RSE) |
| age_on_vmel | `Q900` · age_on_vmel | -0.30 |  |  |  |  |  | van_2021_2_table_p4_1:row9:col5 |  |
| bilirubin_on_vmel | `Q900` · bilirubin_on_vmel | -0.17 |  |  |  |  |  | van_2021_2_table_p4_1:row11:col5 |  |
| theta_q314_gender | `Q900` · theta_q314_gender | 1.20 |  |  |  |  |  | van_2021_2_table_p4_1:row10:col5 |  |
| CLPTX | `Q22` · CL | 0.909 | mL/h | 2.525e-10 | m3/s | L/h | review_gapfill (0.7) | Cheng_2021:review |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'VMEL (%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'V1 (%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'Q (%)' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'qprop (%)' routed out of structural estimates ('Residual variability')
- unit_dimension_mismatch: 'VMEL (μmol/h)' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_mismatch: 'KMEL (μmol/L)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'VMTR (μmol/h)' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q66 ('VMTR (μmol/h)', value '153') — already have one for this compound
- unit_dimension_mismatch: 'KMTR (μmol/L)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('KMTR (μmol/L)', value '1.80') — already have one for this compound
- dropped duplicate Q64 ('Vp (L)', value '2.16') — already have one for this compound
- dropped unlinked row (NIL): 'Body composition on VMEL' — extend the ontology if this is a real PK parameter (source ['van_2021_2_table_p4_1:row8:col5'])
- covariate level 'Age on VMEL' → Q900:age_on_vmel = -0.30 (linear_fractional on Q30)
- covariate level 'Bilirubin on VMEL' → Q900:bilirubin_on_vmel = -0.17 (linear_fractional on Q30)
- dropped value-less row: 'BSA'
- dropped value-less row: 'SMI'
- dropped value-less row: 'VAT'
- dropped value-less row: 'SMD'
- covariate effect for Q314 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- model-stage split: 'covariate model smi dofv / covariate model smi estimate' is the full model of van_2021_2 (paper reports 4 stages: covariate model bsa dofv / covariate model bsa estimate, covariate model smd dofv / covariate model smd estimate, covariate model smi dofv / covariate model smi estimate, covariate model vat dofv / covariate model vat estimate); same population, different model-building step
- gap-filled Q22 (CL) from Cheng_2021's review values (primary lacked it)

**Extraction notes:**
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 7 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (10/15 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[age_on_vmel]` | -0.30 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[theta_q314_gender]` | 1.20 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_age]` |  | -0.30 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_gender]` |  | 1.20 | only_one_extracted |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μmol/L ([substance] / [length] ** 3) | ['van_2021_2_table_p4_1:row3:col5'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Cheng_2021:review'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['van_2021_2_table_p4_1:row7:col5'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['van_2021_2_table_p4_1:row1:col5'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['van_2021_2_table_p4_1:row2:col5'] |
| C5_dimension_Q66 | fail | [mass] / [time] | μmol/h ([substance] / [time]) | ['van_2021_2_table_p4_1:row0:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.909 | ['Cheng_2021:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 0.000909 L/h | ['Cheng_2021:review'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 24.7 L | ['van_2021_2_table_p4_1:row1:col5'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 267 L | ['van_2021_2_table_p4_1:row2:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate%0APaper%3A%20van_2021_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_van2021v2_full_covariate_model_smi_dofv_covariate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:02 UTC</sub>
