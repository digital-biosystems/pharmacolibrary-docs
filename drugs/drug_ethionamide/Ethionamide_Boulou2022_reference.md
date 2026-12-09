<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J04A&quot;,&quot;href&quot;:&quot;atc/J04A.md&quot;},{&quot;label&quot;:&quot;ethionamide&quot;,&quot;href&quot;:&quot;drugs/drug_ethionamide/&quot;},{&quot;label&quot;:&quot;Boulou_2022_WCoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ethionamide_Nyberg2018_reference&quot;,&quot;label&quot;:&quot;Nyberg_2018_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ethionamide/Ethionamide_Nyberg2018_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ethionamide_AlShaer2020_reference&quot;,&quot;label&quot;:&quot;Al-Shaer_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ethionamide/Ethionamide_AlShaer2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ethionamide_Zhu2002_reference&quot;,&quot;label&quot;:&quot;Zhu_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ethionamide/Ethionamide_Zhu2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ethionamide — `Ethionamide_Boulou2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q88 unit % (dimensionless) vs [mass] * [time] / [length] ** 3.

<div class="pk-model-meta" hidden drug="ethionamide" model-id="Ethionamide_Boulou2022_reference" status="rejected" stale="false" population="patients with multidrug-resistant tuberculosis" measured-compound="ethionamide" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Boulou, Fanya. Population pharmacokinetics of ethionamide and ethionamide sulfoxide in patients with multidrug- resistant tuberculosis. CPT: Pharmacometrics & Systems Pharmacology 11(Suppl 1):S9-S42 (2022).

## Population and dosing

**Population:** patients with multidrug-resistant tuberculosis · condition multidrug-resistant tuberculosis · age group adult.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_ethionamide auct_ethionamide_sulfoxide cmax_ethionamide cmax_ethionamide_sulfoxide v_ethionamide v_ethionamide_sulfoxide cl_f_ethionamide cl_f_ethionamide_sulfoxide auc_ethionamide tmax_ethionamide_sulfoxide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC 0- 24 (µg/ml −1 h) ETH | AUCt | 0.887 | µg/ml −1 h |
| AUC 0- 24 (µg/ml −1 h) ETHSO | AUCt | 41.13 | µg/ml −1 h |
| C max (µg/ml) ETH | Cmax | 0.27 | µg/ml |
| C max (µg/ml) ETHSO | Cmax | 10.55 | µg/ml |
| V F (ml) ETH | V | 1705.23 | ml |
| V F (ml) ETHSO | V | 31.44 | ml |
| Cl - F (ml h −1 ) ETH | CL/F | 351.04 | ml h −1 |
| Cl - F (ml h −1 ) ETHSO | CL/F | 16.37 | ml h −1 |
| Proportion of individual achieve AUC &gt; 3650 ng*hr/mL (%) | AUC | 71.37 | % |
| T max | tmax | 3 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ethionamide/Ethionamide_Boulou2022_reference/Ethionamide_Boulou2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.526). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q88 unit % (dimensionless) vs [mass] * [time] / [length] ** 3.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — ethionamide: AUCt 0.887 µg/ml −1 h, Cmax 0.27 µg/ml, V 1.71e+03 ml, CL/F 351 ml h −1, AUC 71.4 %; ethionamide sulfoxide: AUCt 41.1 µg/ml −1 h, Cmax 10.6 µg/ml, V 31.4 ml, CL/F 16.4 ml h −1, tmax 3 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc 0- 24 (ug/ml -1 h) eth: this record has 0.887, the second reading none; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC 0- 24 (µg/ml −1 h) ETH | `Q19` · AUCt | 0.887 | µg/ml −1 h |  |  | (µg·ml)/h | llm_corrected (0.6) | Boulou_2022_WCoP:abstract |
| AUC 0- 24 (µg/ml −1 h) ETHSO | `Q19` · AUCt | 41.13 | µg/ml −1 h |  |  | (µg·ml)/h | llm_corrected (0.6) | Boulou_2022_WCoP:abstract |
| C max (µg/ml) ETH | `Q32` · Cmax | 0.27 | µg/ml | 0.00027 | kg/m3 | µg/ml | llm (0.6) | Boulou_2022_WCoP:abstract |
| C max (µg/ml) ETHSO | `Q32` · Cmax | 10.55 | µg/ml | 0.01055 | kg/m3 | µg/ml | llm (0.6) | Boulou_2022_WCoP:abstract |
| V F (ml) ETH | `Q61` · V | 1705.23 | ml | 0.001705 | m3 | ml | llm (0.6) | Boulou_2022_WCoP:abstract |
| V F (ml) ETHSO | `Q61` · V | 31.44 | ml | 3.144e-05 | m3 | ml | llm (0.6) | Boulou_2022_WCoP:abstract |
| Cl - F (ml h −1 ) ETH | `Q27` · CL/F | 351.04 | ml h −1 | 9.751e-08 | m3/s | ml/h | llm_corrected (0.6) | Boulou_2022_WCoP:abstract |
| Cl - F (ml h −1 ) ETHSO | `Q27` · CL/F | 16.37 | ml h −1 | 4.547e-09 | m3/s | ml/h | llm_corrected (0.6) | Boulou_2022_WCoP:abstract |
| Proportion of individual achieve AUC &gt; 3650 ng*hr/mL (%) | `Q88` · AUC | 71.37 | % |  |  | % | llm_confirmed (0.6) | Boulou_2022_WCoP:abstract, Boulou_2022_WCoP:abstract, Boulou_2022_WCoP:abstract, Boulou_2022_WCoP:abstract |
| T max | `Q56` · tmax | 3 | h | 1.08e+04 | s | h | space_fold (0.95) | Boulou_2022_WCoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'µg/ml −1 h' (AUCt)
- dropped value-less row: 'AUC 0- 24 (µg/ml −1 h) P- value'
- dropped value-less row: 'C max (µg/ml) P- value'
- dropped value-less row: 'V F (ml) P- value'
- dropped value-less row: 'Cl - F (ml h −1 ) P- value'
- dropped unlinked row (NIL): 'Dose (mg/ kg)' — extend the ontology if this is a real PK parameter (source ['Boulou_2022_WCoP:abstract', 'Boulou_2022_WCoP:abstract', 'Boulou_2022_WCoP:abstract', 'Boulou_2022_WCoP:abstract'])
- unit_dimension_mismatch: 'Proportion of individual achieve AUC &gt; 3650 ng*hr/mL (%)' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q19 ('ETHSO AUC 0- 24', value 41.13) — already have one for this compound
- dropped duplicate Q32 ('C max', value 10.5) — already have one for this compound
- implicit units: 'AUC 0- 24 (µg/ml −1 h) ETH' — the LLM proposed 'µg/ml−1 h', whose dimension does not fit Q19; left unset
- implicit units: 'AUC 0- 24 (µg/ml −1 h) ETHSO' — the LLM proposed 'µg/ml−1 h', whose dimension does not fit Q19; left unset
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=ethionamide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 17/17 row label(s) assigned, 0 linked by role; re-tagged ethionamide→parent ×4, ethionamide→ethionamide sulfoxide ×7
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Boulou_2022_WCoP_metadata.yaml (23 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.526 (10/19 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc 0- 24 (ug/ml -1 h) eth]` | 0.887 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc 0- 24 (ug/ml -1 h) ethso]` | 41.13 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc 0-24 (ug/ml -1 h) eth]` |  | 0.887 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc 0-24 (ug/ml -1 h) ethso]` |  | 41.13 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl - f (ml h -1 ) eth].parameter_id` | Q27 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[cl - f (ml h -1 ) ethso].parameter_id` | Q27 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[proportion of individual achieve auc &gt; 3650]` | 71.37 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` | 3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v f (ml) eth].parameter_id` | Q61 | Q76 | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Boulou_2022_WCoP:abstract'] |
| C5_dimension_Q88 | fail | [mass] * [time] / [length] ** 3 | % (dimensionless) | ['Boulou_2022_WCoP:abstract', 'Boulou_2022_WCoP:abstract', 'Boulou_2022_WCoP:abstract', 'Boulou_2022_WCoP:abstract'] |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 | µg/ml −1 h | ['Boulou_2022_WCoP:abstract'] |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 | µg/ml −1 h | ['Boulou_2022_WCoP:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.351 L/h | ['Boulou_2022_WCoP:abstract'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0164 L/h | ['Boulou_2022_WCoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.71 L | ['Boulou_2022_WCoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 0.0314 L | ['Boulou_2022_WCoP:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethionamide%5D%20Ethionamide_Boulou2022_reference&amp;body=Drug%3A%20ethionamide%0ARecord%3A%20Ethionamide_Boulou2022_reference%0APaper%3A%20Boulou_2022_WCoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ethionamide%2FEthionamide_Boulou2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 16:51 UTC</sub>
