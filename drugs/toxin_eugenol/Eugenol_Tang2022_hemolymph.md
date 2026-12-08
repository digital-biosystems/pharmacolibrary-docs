<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Eugenol&quot;,&quot;href&quot;:&quot;drugs/toxin_eugenol/&quot;},{&quot;label&quot;:&quot;Tang_2022 \u00b7 hemolymph&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Eugenol_Farias2025_reference&quot;,&quot;label&quot;:&quot;Farias_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_eugenol/Eugenol_Farias2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Eugenol_Gunette20072_reference&quot;,&quot;label&quot;:&quot;Gu\u00e9nette_2007_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_eugenol/Eugenol_Gunette20072_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Eugenol_Cui2019_reference&quot;,&quot;label&quot;:&quot;Cui_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_eugenol/Eugenol_Cui2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Eugenol_Zhao2017_reference&quot;,&quot;label&quot;:&quot;Zhao_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_eugenol/Eugenol_Zhao2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Eugenol — `Eugenol_Tang2022_hemolymph`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

> The V/F parameter of 141.8 L/kg is dimensionally inconsistent with its reported μg/kg unit, causing a dimension mismatch rejection.

<div class="pk-model-meta" hidden drug="Eugenol" model-id="Eugenol_Tang2022_hemolymph" status="rejected" stale="false" population="Pacific white shrimp (Litopenaeus vannamei)" measured-compound="Eugenol" parameterization="apparent" topology="1C"></div>

## Citation
Tang Y, Zhang H, Yang G, Fang C, Kong C, Tian L et al. Pharmacokinetics studies of eugenol in Pacific white shrimp (Litopenaeus vannamei) after immersion bath. BMC veterinary research 18(1):122 (2022).
  ·  DOI: [10.1186/s12917-022-03145-3](https://doi.org/10.1186/s12917-022-03145-3)

## Population and dosing

**Population:** Pacific white shrimp (Litopenaeus vannamei) · condition simulated transportation (immersion-bath anesthesia).

**Dosing:** 10, 300 mg L−1, other (immersion), multiple.

> **Species: other animal.** This record comes from an animal study (other animal), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_eugenol tmax_eugenol t1_2z_eugenol auct_eugenol auc_eugenol mrt_eugenol v_f_eugenol cl_f_eugenol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax | Cmax | 50.0 | μg/kg |
| Tmax | tmax | 1 | h |
| t1/2z | t1/2z | 4.7 | h |
| AUC0-t | AUCt | 471.8 | ug/L*h |
| AUC0-∞ | AUC∞ | 481.8 | ug/L*h |
| MRT0-t | MRT | 10.5 | h |
| Vz/F | V/F | 141.8 | L/kg |
| CL/F | CL/F | 20.8 | L/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_eugenol/Eugenol_Tang2022_hemolymph/Eugenol_Tang2022_hemolymph_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The V/F parameter of 141.8 L/kg is dimensionally inconsistent with its reported μg/kg unit, causing a dimension mismatch rejection.**

The record lists the volume of distribution (V/F) as 141.8 with a unit of μg/kg, which has dimensions of mass only. The expected dimension for a volume of distribution parameter is volume per mass, such as [mass]/[length]³. This conflict triggered a dimension mismatch rejection because the reported unit could not be converted to a compatible SI standard. Extracted — eugenol: Cmax 50 μg/kg, tmax 1 h, t1/2z 4.7 h, AUCt 472 ug/L*h, AUC∞ 482 ug/L*h, MRT 10.5 h, V/F 142 L/kg, CL/F 20.8 L/h/kg.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax | `Q32` · Cmax | 50.0 | μg/kg |  |  | µg/kg | exact (1) | Tab6:row1:col2, Tang_2022_table_5:row0:col2 |
| Tmax | `Q56` · tmax | 1 | h | 3600 | s | h | exact (1) | Tab6:row2:col2, Tang_2022_table_5:row1:col2 |
| t1/2z | `Q57` · t1/2z | 4.7 | h | 1.692e+04 | s | h | half_life_rule (0.95) | Tab6:row3:col2, Tang_2022_table_5:row2:col2 |
| AUC0-t | `Q19` · AUCt | 471.8 | ug/L*h | 1.698 | kg*s/m3 | µg/(h·l) | exact (1) | Tab6:row4:col2, Tang_2022_table_5:row3:col2 |
| AUC0-∞ | `Q17` · AUC∞ | 481.8 | ug/L*h | 1.734 | kg*s/m3 | µg/(h·l) | exact (1) | Tab6:row5:col2, Tang_2022_table_5:row4:col2 |
| MRT0-t | `Q53` · MRT | 10.5 | h | 3.78e+04 | s | h | exact (1) | Tab6:row6:col2, Tang_2022_table_5:row5:col2 |
| Vz/F | `Q76` · V/F | 141.8 | L/kg | 9.926 | m3 | l/kg | exact (1) | Tab6:row8:col2, Tang_2022_table_5:row7:col2 |
| CL/F | `Q27` · CL/F | 20.8 | L/h/kg | 0.0004044 | m3/s | l/(h·kg) | exact (1) | Tab6:row9:col2, Tang_2022_table_5:row8:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'hemolymph' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Cmax' → Q32 (unit '[mass]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q53 ('MRT0-∞', value '10.9') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Eugenol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'hemolymph' subgroup of Tang_2022 (paper reports 3 populations: hemolymph, hepatopancreas, muscle)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Tang_2022_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (8 record(s))
- companion parameter table 5 transcribed (27 record(s))
- LLM selected parameter table(s) 4, 5, 6

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab6:row5:col2', 'Tang_2022_table_5:row4:col2'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab6:row4:col2', 'Tang_2022_table_5:row3:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Tab6:row9:col2', 'Tang_2022_table_5:row8:col2'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | μg/kg ([mass]) | ['Tab6:row1:col2', 'Tang_2022_table_5:row0:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['Tab6:row6:col2', 'Tang_2022_table_5:row5:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Tab6:row2:col2', 'Tang_2022_table_5:row1:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tab6:row3:col2', 'Tang_2022_table_5:row2:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tab6:row8:col2', 'Tang_2022_table_5:row7:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.46e+03 L/h | ['Tab6:row9:col2', 'Tang_2022_table_5:row8:col2'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 9.93e+03 L | ['Tab6:row8:col2', 'Tang_2022_table_5:row7:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beugenol%5D%20Eugenol_Tang2022_hemolymph&amp;body=Drug%3A%20eugenol%0ARecord%3A%20Eugenol_Tang2022_hemolymph%0APaper%3A%20Tang_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_eugenol%2FEugenol_Tang2022_hemolymph%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 04:03 UTC</sub>
