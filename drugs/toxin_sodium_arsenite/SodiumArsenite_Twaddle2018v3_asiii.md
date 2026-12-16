<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Sodium arsenite&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenite/&quot;},{&quot;label&quot;:&quot;Twaddle_2018_3 \u00b7 asiii&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SodiumArsenite_Hershberger2026_reference&quot;,&quot;label&quot;:&quot;Hershberger_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenite/SodiumArsenite_Hershberger2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumArsenite_Leffler1984_reference&quot;,&quot;label&quot;:&quot;Leffler_1984_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_arsenite/SodiumArsenite_Leffler1984_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Sodium arsenite — `SodiumArsenite_Twaddle2018v3_asiii`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q17 unit nM x h ([length] * [time]) vs [mass] * [time] / [length] ** 3; Q32 unit nM ([length]) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Sodium arsenite" model-id="SodiumArsenite_Twaddle2018v3_asiii" status="rejected" stale="false" population="adult female CD-1 mice" measured-compound="DMA V" parameterization="apparent" topology="1C"></div>

## Citation
Twaddle NC, Vanlandingham M, Fisher JW, Doerge DR. Metabolism and disposition of arsenic species from controlled dosing with sodium arsenite in adult female CD-1 mice. III. Toxicokinetic studies following oral and intravenous administration. Food and chemical toxicology : an international journal published for the British Industrial Biological Research Association 121:676–686 (2018).
  ·  DOI: [10.1016/j.fct.2018.09.068](https://doi.org/10.1016/j.fct.2018.09.068)

## Population and dosing

**Population:** adult female CD-1 mice · condition acute exposure · age group adult · n = 5-6.

**Dosing:** 3.5 mg, oral and iv, single.

**Dosed compound ≠ measured compound:** dosed Sodium arsenite, measured DMA V.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm/F, Vm,norm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_dma_v auc_dma_v clm_f_dma_v vm_norm_f_dma_v cmax_dma_v tmax_dma_v fab_dma_v"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2Elim (h) | t1/2z | 0.55 | h |
| AUC0-∞ (nM x h) | AUC∞ | 21 | nM x h |
| Cl (L/h x kg bw) | CLm/F | 32 | L/h |
| Vd (L/kg bw) | Vm,norm/F | 25 | L |
| Cmax (nM) | Cmax | 1.0 | nM |
| Tmax (h) | tmax | 0.5 | h |
| Fraction absorbed | Fab | 0.043 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_sodium_arsenite/SodiumArsenite_Twaddle2018v3_asiii/SodiumArsenite_Twaddle2018v3_asiii_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q17 unit nM x h ([length] * [time]) vs [mass] * [time] / [length] ** 3; Q32 unit nM ([length]) vs [mass] / [length] ** 3.**

A reported unit could not be converted (AUC∞ and Cmax), so that value has no SI equivalent. Extracted — sodium arsenite: t1/2z 0.55 h, AUC∞ 21 nM x h, CLm/F 32 L/h, Vm,norm/F 25 L, Cmax 1 nM, tmax 0.5 h, Fab 0.043.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2Elim (h) | `Q57` · t1/2z | 0.55 | h | 1980 | s | h | half_life_rule (0.95) | Twaddle_2018_3_table_2:row2:col1, Twaddle_2018_3_table_1:row2:col2, Twaddle_2018_3_table_4:row2:col1 |
| AUC0-∞ (nM x h) | `Q17` · AUC∞ | 21 | nM x h |  |  | h·nM | exact (1) | Twaddle_2018_3_table_2:row2:col2, Twaddle_2018_3_table_1:row2:col3, Twaddle_2018_3_table_3:row2:col2, Twaddle_2018_3_table_4:row2:col2 |
| Cl (L/h x kg bw) | `Q351` · CLm/F | 32 | L/h | 8.889e-06 | m3/s | L/h | exact (1) | Twaddle_2018_3_table_2:row2:col5 |
| Vd (L/kg bw) | `Q376` · Vm,norm/F | 25 | L | 0.025 | m3 | L | exact (1) | Twaddle_2018_3_table_2:row2:col6, Twaddle_2018_3_table_4:row2:col6 |
| Cmax (nM) | `Q32` · Cmax | 1.0 | nM |  |  | nM | exact (1) | Twaddle_2018_3_table_1:row2:col4, Twaddle_2018_3_table_3:row2:col3 |
| Tmax (h) | `Q56` · tmax | 0.5 | h | 1800 | s | h | exact (1) | Twaddle_2018_3_table_1:row2:col5, Twaddle_2018_3_table_3:row2:col4 |
| Fraction absorbed | `Q40` · Fab | 0.043 |  | 0.043 |  |  | exact (1) | Twaddle_2018_3_table_1:row2:col6, Twaddle_2018_3_table_3:row2:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'asiii' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'AUC0-∞ (nM x h)' → Q17 (unit '[length] * [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_unknown: 'L/h x kg bw' (CL)
- unit_dimension_unknown: 'L/kg bw' (V)
- relinked 't1/2Abs or Form (h)' Q49 → Q57: a half-life by its label (the unit decides, not the label)
- dropped duplicate Q57 ('t1/2Abs or Form (h)', value '0.02') — already have one for this compound
- unit_dimension_mismatch: 'Cmax (nM)' → Q32 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'L/ h x kg bw' (CL)
- dropped duplicate Q22 ('Cl (L/ h x kg bw)', value '16') — already have one for this compound
- implicit units: 'Cl (L/h x kg bw)' → L/h (from the popPK convention: 'Although the paper text mentions dosing in µg/kg bw, the specific parameter value is not tied to a body weight normaliza')
- implicit units: 'Vd (L/kg bw)' → L (from the popPK convention: 'Standard convention for volume of distribution (Vd) is L. The magnitude of 25 is consistent with a volume in liters for ')
- metabolite dma v: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite dma v: Q61→Q376 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=DMA V
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'asiii' subgroup of Twaddle_2018_3 (paper reports 9 populations: asi-bound, asiii, asv, dmaiii, dmasv, dmav, mmaiii, mmasv, mmav)
- row roles (LLM): model_class=noncompartmental; 9/9 row label(s) assigned, 8 linked by role
- review gap-fill skipped: this record measures 'DMA V', not sodium_arsenite — the review values are the parent's

**Extraction notes:**
- transposed table Twaddle_2018_3_table_2: logical view retains original source coordinates
- transposed table Twaddle_2018_3_table_1: logical view retains original source coordinates
- companion parameter table 1 transcribed (21 record(s))
- transposed table Twaddle_2018_3_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (23 record(s))
- transposed table Twaddle_2018_3_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (24 record(s))
- LLM selected parameter table(s) 1, 2, 3, 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | nM x h ([length] * [time]) | ['Twaddle_2018_3_table_2:row2:col2', 'Twaddle_2018_3_table_1:row2:col3', 'Twaddle_2018_3_table_3:row2:col2', 'Twaddle_2018_3_table_4:row2:col2'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | nM ([length]) | ['Twaddle_2018_3_table_1:row2:col4', 'Twaddle_2018_3_table_3:row2:col3'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Twaddle_2018_3_table_2:row2:col5'] |
| C5_dimension_Q376 | pass | [length] ** 3 |  | ['Twaddle_2018_3_table_2:row2:col6', 'Twaddle_2018_3_table_4:row2:col6'] |
| C5_dimension_Q56 | pass | [time] |  | ['Twaddle_2018_3_table_1:row2:col5', 'Twaddle_2018_3_table_3:row2:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Twaddle_2018_3_table_2:row2:col1', 'Twaddle_2018_3_table_1:row2:col2', 'Twaddle_2018_3_table_4:row2:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsodium_arsenite%5D%20SodiumArsenite_Twaddle2018v3_asiii&amp;body=Drug%3A%20sodium_arsenite%0ARecord%3A%20SodiumArsenite_Twaddle2018v3_asiii%0APaper%3A%20Twaddle_2018_3%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_sodium_arsenite%2FSodiumArsenite_Twaddle2018v3_asiii%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-08 23:37 UTC</sub>
