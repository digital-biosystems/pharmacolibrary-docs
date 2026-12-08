<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Hydrogen cyanide&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/&quot;},{&quot;label&quot;:&quot;Wen_2022 \u00b7 cn&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;HydrogenCyanide_Bhandari2014_reference&quot;,&quot;label&quot;:&quot;Bhandari_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Bhandari2014_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;HydrogenCyanide_Michaelis1991_reference&quot;,&quot;label&quot;:&quot;Michaelis_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Michaelis1991_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;HydrogenCyanide_Sousa2003_reference&quot;,&quot;label&quot;:&quot;Sousa_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Sousa2003_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;HydrogenCyanide_Bonanno2021_reference&quot;,&quot;label&quot;:&quot;Bonanno_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Bonanno2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;HydrogenCyanide_Breen2019_value&quot;,&quot;label&quot;:&quot;Breen_2019_value&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Breen2019_value.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;HydrogenCyanide_Hall1987_reference&quot;,&quot;label&quot;:&quot;Hall_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Hall1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Hydrogen cyanide — `HydrogenCyanide_Wen2022_cn`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> AUC recorded as 396.0 with unit '0-t', causing dimension mismatch against mass/volume.

<div class="pk-model-meta" hidden drug="Hydrogen cyanide" model-id="HydrogenCyanide_Wen2022_cn" status="rejected" stale="false" population="pseudo germ-free rats" measured-compound="Hydrogen cyanide" parameterization="apparent" topology="1C"></div>

## Citation
Wen Q, Yu S, Wang S, Qin Y, Xia Q, Wang S et al. Impact of intestinal microbiota on metabolic toxicity and potential detoxification of amygdalin. Frontiers in microbiology 13:1030516 (2022).
  ·  DOI: [10.3389/fmicb.2022.1030516](https://doi.org/10.3389/fmicb.2022.1030516)

## Population and dosing

**Population:** pseudo germ-free rats · condition healthy · age group adult · n = 6.

**Dosing:** 30800 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Amygdalin, measured Hydrogen cyanide.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm,norm/F, Vm,norm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_hydrogen_cyanide tmax_hydrogen_cyanide auc_hydrogen_cyanide t1_2z_hydrogen_cyanide vm_norm_f_hydrogen_cyanide clm_norm_f_hydrogen_cyanide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (μM) | Cmax | 10.1 | μM |
| Tmax (h) | tmax | 13.7 | h |
| AUC(0-t) (h•μM) | AUC | 396.0 | 0-t |
| T1/2 (h) | t1/2z | 82.3 | h |
| Vd (mL•kg−1) | Vm,norm/F | 2192307.7 | mL/kg |
| CL (mL•h−1 •kg−1) | CLm,norm/F | 20076.9 | mL/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_hydrogen_cyanide/HydrogenCyanide_Wen2022_cn/HydrogenCyanide_Wen2022_cn_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUC recorded as 396.0 with unit '0-t', causing dimension mismatch against mass/volume.**

The AUC parameter lists 396.0 but its unit field is incorrectly parsed as '0-t', a time interval descriptor rather than h·µM. This unit failed conversion to SI, triggering a dimension check failure where concentration units conflicted with expected mass per volume. The record was rejected because this structural parameter could not be validated due to the missing or invalid unit definition. Extracted — hydrogen cyanide: Cmax 10.1 μM, tmax 13.7 h, AUC 396 0-t, t1/2z 82.3 h, Vm,norm/F 2.19e+06 mL/kg, CLm,norm/F 2.01e+04 mL/h/kg.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (μM) | `Q32` · Cmax | 10.1 | μM |  |  | µM | exact (1) | tab3:row1:col1 |
| Tmax (h) | `Q56` · tmax | 13.7 | h | 4.932e+04 | s | h | exact (1) | tab3:row1:col2 |
| AUC(0-t) (h•μM) | `Q88` · AUC | 396.0 | 0-t |  |  | 0-·t | space_fold (0.95) | tab3:row1:col3 |
| T1/2 (h) | `Q57` · t1/2z | 82.3 | h | 2.963e+05 | s | h | half_life_rule (0.95) | tab3:row1:col5 |
| Vd (mL•kg−1) | `Q376` · Vm,norm/F | 2192307.7 | mL/kg | 153.5 | m3 | L | exact (1) | tab3:row1:col6 |
| CL (mL•h−1 •kg−1) | `Q375` · CLm,norm/F | 20076.9 | mL/h/kg | 0.0003904 | m3/s | L/h | exact (1) | tab3:row1:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'cn' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Cmax (μM)' → Q32 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: '0-t' (AUC)
- unit_dimension_unknown: 'h•μM' (AUC)
- dropped duplicate Q88 ('AUC(0-∞) (h•μM)', value '894.0') — already have one for this compound
- unit_dimension_unknown: 'mL•kg−1' (V)
- unit_dimension_unknown: 'mL•h−1 •kg−1' (CL)
- dropped value-less row: 'Table 3. Pharmacokinetics parameters of CN and SCN after oral administration of amygdalin for PGF group (mean ± SD, n = 6).'
- implicit units: 'AUC(0-t) (h•μM)' — the LLM proposed 'h•μM', whose dimension does not fit Q88; left unset
- implicit units: 'Vd (mL•kg−1)' → mL/kg (from the paper text: 'Vd (mL•kg−1)')
- implicit units: 'CL (mL•h−1 •kg−1)' → mL/h/kg (from the paper text: 'CL (mL•h−1 •kg−1)')
- metabolite hydrogen cyanide: Q61→Q376 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- metabolite hydrogen cyanide: Q22→Q375 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Hydrogen cyanide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'cn' subgroup of Wen_2022 (paper reports 2 populations: cn, scn)
- row roles: 7 per-group rows of Hydrogen cyanide summary_statistic but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=noncompartmental; 8/8 row label(s) assigned, 0 linked by role; re-tagged parent→Hydrogen cyanide ×14
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table tab3: logical view retains original source coordinates
- LLM selected parameter table(s) 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | μM ([length]) | ['tab3:row1:col1'] |
| C5_dimension_Q375 | pass | [length] ** 3 / [time] |  | ['tab3:row1:col7'] |
| C5_dimension_Q376 | pass | [length] ** 3 |  | ['tab3:row1:col6'] |
| C5_dimension_Q56 | pass | [time] |  | ['tab3:row1:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['tab3:row1:col5'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | 0-t | ['tab3:row1:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydrogen_cyanide%5D%20HydrogenCyanide_Wen2022_cn&amp;body=Drug%3A%20hydrogen_cyanide%0ARecord%3A%20HydrogenCyanide_Wen2022_cn%0APaper%3A%20Wen_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hydrogen_cyanide%2FHydrogenCyanide_Wen2022_cn%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-18 12:10 UTC</sub>
