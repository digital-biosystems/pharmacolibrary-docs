<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Quetiapine&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/&quot;},{&quot;label&quot;:&quot;Zaki_2022 \u00b7 qtf_lipospheres_in_suspension_brain&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quetiapine_Chen2024_reference&quot;,&quot;label&quot;:&quot;Chen_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/Quetiapine_Chen2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quetiapine_Chen2024v2_reference&quot;,&quot;label&quot;:&quot;Chen_2024_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/Quetiapine_Chen2024v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quetiapine_Chen2025_reference&quot;,&quot;label&quot;:&quot;Chen_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/Quetiapine_Chen2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quetiapine_Fukushi2020_reference&quot;,&quot;label&quot;:&quot;Fukushi_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/Quetiapine_Fukushi2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quetiapine_Zheng2024_reference&quot;,&quot;label&quot;:&quot;Zheng_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/Quetiapine_Zheng2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quetiapine_Li2026_reference&quot;,&quot;label&quot;:&quot;Li_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quetiapine/Quetiapine_Li2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quetiapine — `Quetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Rejected due to unit conversion errors for quetiapine AUC, where the reported concentration-time units lacked the necessary mass-to-volume dimension for clearance calculations.

<div class="pk-model-meta" hidden drug="Quetiapine" model-id="Quetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain" status="rejected" stale="false" population="Wistar mice" measured-compound="Quetiapine" parameterization="mechanistic" topology="retention"></div>

## Citation
Zaki RM, Aldawsari MF, Alossaimi MA, Alzaid SF, Devanathadesikan Seshadri V, Almurshedi AS et al. Brain Targeting of Quetiapine Fumarate via Intranasal Delivery of Loaded Lipospheres: Fabrication, In-Vitro Evaluation, Optimization, and In-Vivo Assessment. Pharmaceuticals (Basel, Switzerland) 15(9) (2022).
  ·  DOI: [10.3390/ph15091083](https://doi.org/10.3390/ph15091083)

## Population and dosing

**Population:** Wistar mice · condition healthy.

**Dosing:** 1400 mg, other, single.

**Dosed compound ≠ measured compound:** dosed Quetiapine fumarate, measured Quetiapine.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_quetiapine tmax_quetiapine auc_quetiapine auc_quetiapine_2 mrt_quetiapine t1_2z_quetiapine e_quetiapine cl_quetiapine v_quetiapine kabs_quetiapine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (µg/mL) | Cmax | 237.86 | µg/mL |
| tmax (hr) | tmax | 4 | hr |
| AUC0-24hr (µg hr/g) | AUC | 2361.04 | µg hr/g |
| AUC0-∞ (µg hr/g) | AUC∞ | 2478.14 | µg hr/g |
| MRT (hr) | MRT | 9.41 | hr |
| t1/2 (hr) | t1/2z | 4.87 | hr |
| DTE % | E | 228.36 |  |
| Creatinine clearance (mL/min) | CL | 129.0 | mL/min |
| Volume of distribution (clozapine/published) | V | 950.0 | L |
| Absorption rate constant ka (1/h) | kabs | 0.372 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quetiapine/Quetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain/Quetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Rejected due to unit conversion errors for quetiapine AUC, where the reported concentration-time units lacked the necessary mass-to-volume dimension for clearance calculations.**

The model was refused because the area under the curve parameters for quetiapine were recorded in mass per gram of tissue per time (µg hr/g) rather than mass per volume per time (µg h/L). This dimensional mismatch prevented the correct conversion to SI units, as the system could not reconcile the tissue mass denominator with the required volume dimension for clearance calculations. Consequently, the structural parameter definitions failed validation due to incompatible unit dimensions. Extracted — quetiapine: Cmax 238 µg/mL, tmax 4 hr, AUC 2.36e+03 µg hr/g, AUC∞ 2.48e+03 µg hr/g, MRT 9.41 hr, t1/2z 4.87 hr, E 228, CL 129 mL/min, … (+2).

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (µg/mL) | `Q32` · Cmax | 237.86 | µg/mL | 0.2379 | kg/m3 | µg/ml | exact (1) | pharmaceuticals-15-01083-t005:row2:col2 |
| tmax (hr) | `Q56` · tmax | 4 | hr | 1.44e+04 | s | h | exact (1) | pharmaceuticals-15-01083-t005:row3:col2 |
| AUC0-24hr (µg hr/g) | `Q88` · AUC | 2361.04 | µg hr/g |  |  | (h·µg)/g | llm (0.6) | pharmaceuticals-15-01083-t005:row4:col2 |
| AUC0-∞ (µg hr/g) | `Q17` · AUC∞ | 2478.14 | µg hr/g |  |  | (h·µg)/g | exact (1) | pharmaceuticals-15-01083-t005:row5:col2 |
| MRT (hr) | `Q53` · MRT | 9.41 | hr | 3.388e+04 | s | h | exact (1) | pharmaceuticals-15-01083-t005:row6:col2 |
| t1/2 (hr) | `Q57` · t1/2z | 4.87 | hr | 1.753e+04 | s | h | half_life_rule (0.95) | pharmaceuticals-15-01083-t005:row7:col2 |
| DTE % | `Q38` · E | 228.36 |  | 228.4 |  |  | llm (0.6) | pharmaceuticals-15-01083-t005:row8:col2 |
| Creatinine clearance (mL/min) | `Q22` · CL | 129.0 | mL/min | 2.15e-06 | m3/s | L/h | review_gapfill (0.7) | Adachi_2021:review |
| Volume of distribution (clozapine/published) | `Q61` · V | 950.0 | L | 0.95 | m3 | L | review_gapfill (0.7) | Li_2026:review |
| Absorption rate constant ka (1/h) | `Q49` · kabs | 0.372 | 1/h | 0.0001033 | 1/s | 1/h | review_gapfill (0.7) | Adachi_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'AUC0-24hr (µg hr/g)' → Q88 (unit '[time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0-∞ (µg hr/g)' → Q17 (unit '[time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'DPT %' — extend the ontology if this is a real PK parameter (source ['pharmaceuticals-15-01083-t005:row9:col2'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Quetiapine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'qtf lipospheres in suspension / brain' subgroup of Zaki_2022 (paper reports 6 populations: qtf in suspension / brain, qtf in suspension / plasma, qtf lipospheres in suspension / brain, qtf lipospheres in suspension / plasma, qtf oral suspension / brain, qtf oral suspension / plasma)
- gap-filled Q22 (CL) from Adachi_2021's review values (primary lacked it)
- gap-filled Q61 (V) from Li_2026's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Adachi_2021's review values (primary lacked it)

**Extraction notes:**
- LLM selected parameter table(s) 5

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | µg hr/g ([time]) | ['pharmaceuticals-15-01083-t005:row5:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Adachi_2021:review'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['pharmaceuticals-15-01083-t005:row2:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Adachi_2021:review'] |
| C5_dimension_Q53 | pass | [time] |  | ['pharmaceuticals-15-01083-t005:row6:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['pharmaceuticals-15-01083-t005:row3:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['pharmaceuticals-15-01083-t005:row7:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Li_2026:review'] |
| C5_dimension_Q88 | fail | [mass] * [time] / [length] ** 3 | µg hr/g ([time]) | ['pharmaceuticals-15-01083-t005:row4:col2'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 129 | ['Adachi_2021:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 7.74 L/h | ['Adachi_2021:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 950 L | ['Li_2026:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquetiapine%5D%20Quetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain&amp;body=Drug%3A%20quetiapine%0ARecord%3A%20Quetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain%0APaper%3A%20Zaki_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quetiapine%2FQuetiapine_Zaki2022_qtf_lipospheres_in_suspension_brain%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 23:44 UTC</sub>
