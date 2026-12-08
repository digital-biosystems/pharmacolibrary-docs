<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Memantine&quot;,&quot;href&quot;:&quot;drugs/toxin_memantine/&quot;},{&quot;label&quot;:&quot;Choi_2018 \u00b7 po_memantine_5_mg_kg_cimetidine_50_mg_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Memantine_Lee2016_reference&quot;,&quot;label&quot;:&quot;Lee_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_memantine/Memantine_Lee2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Memantine_Maekawa2019_dry_syrup&quot;,&quot;label&quot;:&quot;Maekawa_2019_dry_syrup&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_memantine/Memantine_Maekawa2019_dry_syrup.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Memantine_Maekawa2019_tablet&quot;,&quot;label&quot;:&quot;Maekawa_2019_tablet&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_memantine/Memantine_Maekawa2019_tablet.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Memantine_Saleh2022_reference&quot;,&quot;label&quot;:&quot;Saleh_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_memantine/Memantine_Saleh2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Memantine_Wang2026v2_reference&quot;,&quot;label&quot;:&quot;Wang_2026_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_memantine/Memantine_Wang2026v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Memantine — `Memantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Memantine parameters Cmax, tmax, AUC, t1/2z, and CL/F incorrectly list units as mg/kg, rendering them dimensionally invalid for their respective kinetic definitions.

<div class="pk-model-meta" hidden drug="Memantine" model-id="Memantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg" status="rejected" stale="false" population="rats" measured-compound="Memantine" parameterization="apparent" topology="1C"></div>

## Citation
Choi YA, Song IS, Choi MK. Pharmacokinetic Drug-Drug Interaction and Responsible Mechanism between Memantine and Cimetidine. Pharmaceutics 10(3) (2018).
  ·  DOI: [10.3390/pharmaceutics10030119](https://doi.org/10.3390/pharmaceutics10030119)

## Population and dosing

**Population:** rats · condition healthy · n = 4 per group (implied from Figure 2 caption: means ± SD of four rats).

**Dosing:** 210, 350 mg, iv, oral, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_memantine tmax_memantine auc_memantine auc_memantine_2 t1_2z_memantine cl_f_memantine v_f_memantine kabs_memantine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax | Cmax | 486.78 | mg/kg |
| Tmax | tmax | 0.50 | mg/kg |
| AUC24h | AUC | 2392.69 | mg/kg |
| AUC∞ | AUC∞ | 2439.28 | mg/kg |
| t1/2 | t1/2z | 4.70 | mg/kg |
| CL/F | CL/F | 39.06 | mg/kg |
| Vz/F | V/F | 10.86 | L/kg |
| Donepezil Plasma PK model parameters Population Elderly (35) Ka | kabs | 0.022 | min−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_memantine/Memantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg/Memantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Memantine parameters Cmax, tmax, AUC, t1/2z, and CL/F incorrectly list units as mg/kg, rendering them dimensionally invalid for their respective kinetic definitions.**

The record assigns the mass-per-weight unit mg/kg to Cmax, tmax, AUC, terminal half-life, and oral clearance. These quantities require dimensions of concentration, time, concentration-time, time, and volume-per-time per weight, respectively. Consequently, the unit mismatches for tmax, AUC, and t1/2z failed dimensional consistency checks, and the non-convertible mg/kg unit prevented standard SI processing. Extracted — memantine: Cmax 487 mg/kg, tmax 0.5 mg/kg, AUC 2.39e+03 mg/kg, AUC∞ 2.44e+03 mg/kg, t1/2z 4.7 mg/kg, CL/F 39.1 mg/kg, V/F 10.9 L/kg, kabs 0.022 min−1.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax | `Q32` · Cmax | 486.78 | mg/kg |  |  | mg/kg | exact (1) | pharmaceutics-10-00119-t004:row2:col5 |
| Tmax | `Q56` · tmax | 0.50 | mg/kg |  |  | mg/kg | exact (1) | pharmaceutics-10-00119-t004:row3:col5 |
| AUC24h | `Q88` · AUC | 2392.69 | mg/kg |  |  | mg/kg | llm_corrected (0.6) | pharmaceutics-10-00119-t004:row4:col5 |
| AUC∞ | `Q17` · AUC∞ | 2439.28 | mg/kg |  |  | mg/kg | exact (1) | pharmaceutics-10-00119-t004:row5:col5 |
| t1/2 | `Q57` · t1/2z | 4.70 | mg/kg |  |  | mg/kg | half_life_rule (0.95) | pharmaceutics-10-00119-t004:row6:col5 |
| CL/F | `Q27` · CL/F | 39.06 | mg/kg |  |  | mg/kg | exact (1) | pharmaceutics-10-00119-t004:row9:col5 |
| Vz/F | `Q76` · V/F | 10.86 | L/kg | 0.7602 | m3 | L | review_gapfill (0.7) | Wang_2026_2:review |
| Donepezil Plasma PK model parameters Population Elderly (35) Ka | `Q49` · kabs | 0.022 | min−1 | 0.0003667 | 1/s | 1/h | review_gapfill (0.7) | Saleh_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'po / memantine (5 mg/kg) + cimetidine (50 mg/kg)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Cmax' → Q32 (unit '[mass]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'Tmax' → Q56 (unit '[mass]' vs ontology '[time]') — route to review
- unit_dimension_mismatch: 'AUC24h' → Q88 (unit '[mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC∞' → Q17 (unit '[mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 't1/2' → Q57 (unit '[mass]' vs ontology '[time]') — route to review
- unit_dimension_mismatch: 'CL/F' → Q27 (unit '[mass]' vs ontology '[length] ** 3 / [time]') — route to review
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Memantine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- population split: 'po / memantine (5 mg/kg) + cimetidine (50 mg/kg)' subgroup of Choi_2018 (paper reports 4 populations: iv / memantine (3 mg/kg), iv / memantine (3 mg/kg) + cimetidine (10 mg/kg), po / memantine (5 mg/kg), po / memantine (5 mg/kg) + cimetidine (50 mg/kg))
- gap-filled Q76 (V/F) from Wang_2026_2's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Saleh_2022's review values (primary lacked it)

**Extraction notes:**
- LLM selected parameter table(s) 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | mg/kg ([mass]) | ['pharmaceutics-10-00119-t004:row5:col5'] |
| C5_dimension_Q27 | fail | [length] ** 3 / [time] | mg/kg ([mass]) | ['pharmaceutics-10-00119-t004:row9:col5'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | mg/kg ([mass]) | ['pharmaceutics-10-00119-t004:row2:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Saleh_2022:review'] |
| C5_dimension_Q56 | fail | [time] | mg/kg ([mass]) | ['pharmaceutics-10-00119-t004:row3:col5'] |
| C5_dimension_Q57 | fail | [time] | mg/kg ([mass]) | ['pharmaceutics-10-00119-t004:row6:col5'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Wang_2026_2:review'] |
| C5_dimension_Q88 | fail | [mass] * [time] / [length] ** 3 | mg/kg ([mass]) | ['pharmaceutics-10-00119-t004:row4:col5'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q76 | pass | volume within physiological range | 760 L | ['Wang_2026_2:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmemantine%5D%20Memantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg&amp;body=Drug%3A%20memantine%0ARecord%3A%20Memantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg%0APaper%3A%20Choi_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_memantine%2FMemantine_Choi2018_po_memantine_5_mg_kg_cimetidine_50_mg_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 01:09 UTC</sub>
