<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Potassium arsenite&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_arsenite/&quot;},{&quot;label&quot;:&quot;Liu_2021 \u00b7 asiii_i_g&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Potassium arsenite — `PotassiumArsenite_Liu2021_asiii_i_g`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> AUC parameters were rejected because their unit, ng h−1 ml−1, is dimensionally inconsistent with the required area-under-the-curve dimension.

<div class="pk-model-meta" hidden drug="Potassium arsenite" model-id="PotassiumArsenite_Liu2021_asiii_i_g" status="rejected" stale="false" population="rats" measured-compound="Arsenite" parameterization="apparent" topology="1C"></div>

## Citation
Liu W, Wang B, Zhao Y, Wu Z, Dong A, Chen H et al. Pharmacokinetic Characteristics, Tissue Bioaccumulation and Toxicity Profiles of Oral Arsenic Trioxide in Rats: Implications for the Treatment and Risk Assessment of Acute Promyelocytic Leukemia. Frontiers in pharmacology 12:647687 (2021).
  ·  DOI: [10.3389/fphar.2021.647687](https://doi.org/10.3389/fphar.2021.647687)

## Population and dosing

**Population:** rats · condition healthy · age group adult · n = 30.

**Dosing:** 70 mg, other, single.

**Dosed compound ≠ measured compound:** dosed Arsenic trioxide, measured Arsenite.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_arsenite tmax_arsenite t1_2_arsenite mrt_arsenite clm_f_arsenite auct_arsenite auc_arsenite fab_arsenite"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng ml−1) | Cmax | 21.01 | ng ml−1 |
| Tmax (h) | tmax | 0.22 | h |
| t1/2α (h) | t1/2α | 0.39 | h |
| MRT (h) | MRT | 5.21 | h |
| CL (L h−1 kg−1) | CLm/F | 35.14 | L h−1 kg−1 |
| AUC0-t (ng h−1 ml−1) | AUCt | 45.77 | ng h−1 ml−1 |
| AUC0-∞ (ng h−1 ml−1) | AUC∞ | 48.52 | ng h−1 ml−1 |
| F (%) | Fab | 81.03 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_potassium_arsenite/PotassiumArsenite_Liu2021_asiii_i_g/PotassiumArsenite_Liu2021_asiii_i_g_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUC parameters were rejected because their unit, ng h−1 ml−1, is dimensionally inconsistent with the required area-under-the-curve dimension.**

The record lists AUCt and AUC∞ for Arsenite with units of ng h−1 ml−1, which represents a concentration-time product divided by time. This conflicts with the standard dimension for area under the curve, which is concentration times time. Additionally, the apparent clearance CLm/F is reported in L h−1 kg−1, a unit that could not be converted to standard SI units during processing. Because the unit conversion failed, the model builder could not establish a valid SI value for these parameters, leading to a dimension mismatch rejection. Extracted — Arsenite: Cmax 21 ng ml−1, tmax 0.22 h, t1/2α 0.39 h, MRT 5.21 h, CLm/F 35.1 L h−1 kg−1, AUCt 45.8 ng h−1 ml−1, AUC∞ 48.5 ng h−1 ml−1, Fab 81 %.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng ml−1) | `Q32` · Cmax | 21.01 | ng ml−1 | 2.101e-05 | kg/m3 | ng/ml | exact (1) | T1:row2:col1 |
| Tmax (h) | `Q56` · tmax | 0.22 | h | 792 | s | h | exact (1) | T1:row3:col1 |
| t1/2α (h) | `Q59` · t1/2α | 0.39 | h | 1404 | s | h | half_life_rule (0.95) | T1:row4:col1 |
| MRT (h) | `Q53` · MRT | 5.21 | h | 1.876e+04 | s | h | exact (1) | T1:row5:col1 |
| CL (L h−1 kg−1) | `Q351` · CLm/F | 35.14 | L h−1 kg−1 | 0.0006833 | m3/s | l/(h·kg) | exact (1) | T1:row6:col1 |
| AUC0-t (ng h−1 ml−1) | `Q19` · AUCt | 45.77 | ng h−1 ml−1 |  |  | ng/(h·ml) | exact (1) | T1:row7:col1 |
| AUC0-∞ (ng h−1 ml−1) | `Q17` · AUC∞ | 48.52 | ng h−1 ml−1 |  |  | ng/(h·ml) | exact (1) | T1:row8:col1 |
| F (%) | `Q40` · Fab | 81.03 | % |  |  |  | exact (1) | T1:row9:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'AUC0-t (ng h−1 ml−1)' → Q19 (unit '[mass] / [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0-∞ (ng h−1 ml−1)' → Q17 (unit '[mass] / [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- metabolite arsenite: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Arsenite
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 3 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'asiii / i.g.' subgroup of Liu_2021 (paper reports 8 populations: asiii / i.g., asiii / i.v., asv / i.g., asv / i.v., dma / i.g., dma / i.v., mma / i.g., mma / i.v.)
- row roles (LLM): model_class=noncompartmental; 8/8 row label(s) assigned, 0 linked by role; re-tagged parent→Arsenite ×36, AsV→Arsenite ×14

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | ng h−1 ml−1 ([mass] / [time] / [length] ** 3) | ['T1:row8:col1'] |
| C5_dimension_Q19 | fail | [mass] * [time] / [length] ** 3 | ng h−1 ml−1 ([mass] / [time] / [length] ** 3) | ['T1:row7:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['T1:row2:col1'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['T1:row6:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['T1:row5:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['T1:row3:col1'] |
| C5_dimension_Q59 | pass | [time] |  | ['T1:row4:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpotassium_arsenite%5D%20PotassiumArsenite_Liu2021_asiii_i_g&amp;body=Drug%3A%20potassium_arsenite%0ARecord%3A%20PotassiumArsenite_Liu2021_asiii_i_g%0APaper%3A%20Liu_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_potassium_arsenite%2FPotassiumArsenite_Liu2021_asiii_i_g%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 09:31 UTC</sub>
