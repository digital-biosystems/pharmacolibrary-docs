<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Arsenic trioxide&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/&quot;},{&quot;label&quot;:&quot;Liu_2021 \u00b7 asv_i_v&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ArsenicTrioxide_Ni1998_reference&quot;,&quot;label&quot;:&quot;Ni_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ni1998_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2025_sy_2101_oral_fasted_treatment_n&quot;,&quot;label&quot;:&quot;Ravandi_2025_sy_2101_oral_fasted_treatment_n&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2025_sy_2101_oral_fasted_treatment_n.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2020_reference&quot;,&quot;label&quot;:&quot;Ravandi_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2025_ato_iv_treatment_median&quot;,&quot;label&quot;:&quot;Ravandi_2025_ato_iv_treatment_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2025_ato_iv_treatment_median.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2025_sy_2101_oral_fed_treatment_media&quot;,&quot;label&quot;:&quot;Ravandi_2025_sy_2101_oral_fed_treatment_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2025_sy_2101_oral_fed_treatment_media.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Wang2020_reference&quot;,&quot;label&quot;:&quot;Wang_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Wang2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Arsenic trioxide — `ArsenicTrioxide_Liu2021_asv_i_v`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q19 unit ng h−1 ml−1 ([mass] / [time] / [length] ** 3) vs [mass] * [time] / [length] ** 3; Q17 unit ng h−1 ml−1 ([mass] / [time] / [length] ** 3) vs [mass] * [time] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Arsenic trioxide" model-id="ArsenicTrioxide_Liu2021_asv_i_v" status="rejected" stale="false" population="Rats" measured-compound="Arsenite (AsIII)" parameterization="mechanistic" topology="1C"></div>

## Citation
Liu W, Wang B, Zhao Y, Wu Z, Dong A, Chen H et al. Pharmacokinetic Characteristics, Tissue Bioaccumulation and Toxicity Profiles of Oral Arsenic Trioxide in Rats: Implications for the Treatment and Risk Assessment of Acute Promyelocytic Leukemia. Frontiers in pharmacology 12:647687 (2021).
  ·  DOI: [10.3389/fphar.2021.647687](https://doi.org/10.3389/fphar.2021.647687)

## Population and dosing

**Population:** Rats · condition healthy · age group adult.

**Dosing:** 70 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Arsenic trioxide, measured Arsenite (AsIII).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_arsenite_asiii tmax_arsenite_asiii t1_2_arsenite_asiii mrt_arsenite_asiii cl_arsenite_asiii auct_arsenite_asiii auc_arsenite_asiii"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng ml−1) | Cmax | 21.15 | ng ml−1 |
| Tmax (h) | tmax | 0.28 | h |
| t1/2α (h) | t1/2α | 0.49 | h |
| MRT (h) | MRT | 5.78 | h |
| CL (L h−1 kg−1) | CL | 37.77 | L h−1 kg−1 |
| AUC0-t (ng h−1 ml−1) | AUCt | 35.83 | ng h−1 ml−1 |
| AUC0-∞ (ng h−1 ml−1) | AUC∞ | 39.40 | ng h−1 ml−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Liu2021_asv_i_v/ArsenicTrioxide_Liu2021_asv_i_v_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q19 unit ng h−1 ml−1 ([mass] / [time] / [length] ** 3) vs [mass] * [time] / [length] ** 3; Q17 unit ng h−1 ml−1 ([mass] / [time] / [length] ** 3) vs [mass] * [time] / [length] ** 3.**

A reported unit could not be converted (AUCt and AUC∞), so that value has no SI equivalent. None of the extracted parameters is arsenic trioxide's own; they describe Arsenite (AsIII). Extracted — Arsenite (AsIII): Cmax 21.1 ng ml−1, tmax 0.28 h, t1/2α 0.49 h, MRT 5.78 h, CL 37.8 L h−1 kg−1, AUCt 35.8 ng h−1 ml−1, AUC∞ 39.4 ng h−1 ml−1.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng ml−1) | `Q32` · Cmax | 21.15 | ng ml−1 | 2.115e-05 | kg/m3 | ng/ml | exact (1) | T1:row2:col4 |
| Tmax (h) | `Q56` · tmax | 0.28 | h | 1008 | s | h | exact (1) | T1:row3:col4 |
| t1/2α (h) | `Q59` · t1/2α | 0.49 | h | 1764 | s | h | half_life_rule (0.95) | T1:row4:col4 |
| MRT (h) | `Q53` · MRT | 5.78 | h | 2.081e+04 | s | h | exact (1) | T1:row5:col4 |
| CL (L h−1 kg−1) | `Q22` · CL | 37.77 | L h−1 kg−1 | 0.0007344 | m3/s | l/(h·kg) | exact (1) | T1:row6:col4 |
| AUC0-t (ng h−1 ml−1) | `Q19` · AUCt | 35.83 | ng h−1 ml−1 |  |  | ng/(h·ml) | exact (1) | T1:row7:col4 |
| AUC0-∞ (ng h−1 ml−1) | `Q17` · AUC∞ | 39.40 | ng h−1 ml−1 |  |  | ng/(h·ml) | exact (1) | T1:row8:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'AUC0-t (ng h−1 ml−1)' → Q19 (unit '[mass] / [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0-∞ (ng h−1 ml−1)' → Q17 (unit '[mass] / [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Arsenite (AsIII)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 4 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'asv / i.v.' subgroup of Liu_2021 (paper reports 8 populations: asiii / i.g., asiii / i.v., asv / i.g., asv / i.v., dma / i.g., dma / i.v., mma / i.g., mma / i.v.)
- row roles (LLM): model_class=noncompartmental; 8/8 row label(s) assigned, 0 linked by role; re-tagged parent→Arsenite (AsIII) ×50
- molar mass: no plausible PubChem entry for 'Asenite (AsIII)' ('Asenite (AsIII)') — left in mass units
- molar mass: no plausible PubChem entry for 'Arsenic (AsV)' ('Arsenic (AsV)') — left in mass units
- molar mass: no plausible PubChem entry for 'Monomethylated arsenic (MMAV)' ('Monomethylated arsenic (MMAV)') — left in mass units
- molar mass: no plausible PubChem entry for 'Dimethylated arsenic (DMAV)' ('Dimethylated arsenic (DMAV)') — left in mass units
- molar mass: no plausible PubChem entry for 'Arsenite (AsIII)' ('Arsenite (AsIII)') — left in mass units
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 1 PubChem candidate(s) is 'Arsenic trioxide' (LLM) — left in mass units
- molar mass: none found for 'Arsenic trioxide' — its concentrations stay mass-only
- molar mass: none found for 'Asenite (AsIII)' — its concentrations stay mass-only
- molar mass: none found for 'Arsenic (AsV)' — its concentrations stay mass-only
- molar mass: none found for 'Monomethylated arsenic (MMAV)' — its concentrations stay mass-only
- molar mass: none found for 'Dimethylated arsenic (DMAV)' — its concentrations stay mass-only
- molar mass: none found for 'Arsenite (AsIII)' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Arsenite (AsIII)', not arsenic_trioxide — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (11/11 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | ng h−1 ml−1 ([mass] / [time] / [length] ** 3) | ['T1:row8:col4'] |
| C5_dimension_Q19 | fail | [mass] * [time] / [length] ** 3 | ng h−1 ml−1 ([mass] / [time] / [length] ** 3) | ['T1:row7:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['T1:row6:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['T1:row2:col4'] |
| C5_dimension_Q53 | pass | [time] |  | ['T1:row5:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['T1:row3:col4'] |
| C5_dimension_Q59 | pass | [time] |  | ['T1:row4:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 37.77 | ['T1:row6:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 2.64e+03 L/h | ['T1:row6:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barsenic_trioxide%5D%20ArsenicTrioxide_Liu2021_asv_i_v&amp;body=Drug%3A%20arsenic_trioxide%0ARecord%3A%20ArsenicTrioxide_Liu2021_asv_i_v%0APaper%3A%20Liu_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_arsenic_trioxide%2FArsenicTrioxide_Liu2021_asv_i_v%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 07:08 UTC</sub>
