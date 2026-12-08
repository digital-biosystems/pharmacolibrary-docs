<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Isoniazid&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/&quot;},{&quot;label&quot;:&quot;Ju_2025 \u00b7 software_algorithm&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Isoniazid_Courtney2026_reference&quot;,&quot;label&quot;:&quot;Courtney_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Courtney2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Isoniazid_Amaeze2023_reference&quot;,&quot;label&quot;:&quot;Amaeze_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Amaeze2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Isoniazid_Yunivita2024_acetylator_phenotypea_non_slow&quot;,&quot;label&quot;:&quot;Yunivita_2024_acetylator_phenotypea_non_slow&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Yunivita2024_acetylator_phenotypea_non_slow.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Isoniazid_Yunivita2024_acetylator_phenotypea_slow&quot;,&quot;label&quot;:&quot;Yunivita_2024_acetylator_phenotypea_slow&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Yunivita2024_acetylator_phenotypea_slow.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Isoniazid — `Isoniazid_Ju2025_software_algorithm`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record for isoniazid was rejected due to a structural deficiency in the model topology, specifically the presence of an unreachable or orphaned compartment.

<div class="pk-model-meta" hidden drug="Isoniazid" model-id="Isoniazid_Ju2025_software_algorithm" status="rejected" stale="false" population="East Asian pediatric populations" measured-compound="Isoniazid" parameterization="mechanistic" topology="2C"></div>

## Citation
Ju G, Liu X, Peng Y, Yang W, Xu N, He Q et al. Optimized Sampling Strategies for Isoniazid in East Asian Pediatric Populations Using Population Pharmacokinetics-Informed Approaches. Drug design, development and therapy 19:3555-3576 (2025).
  ·  DOI: [10.2147/dddt.s503987](https://doi.org/10.2147/dddt.s503987)

## Population and dosing

**Population:** East Asian pediatric populations · condition healthy · age group mixed.

**Dosing:** 30, 120, 270 mg, oral, single.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_isoniazid v2_isoniazid tlag_isoniazid d1_isoniazid mtt_isoniazid n_transit_isoniazid q_isoniazid f_isoniazid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vc | V1 | 21.1 | L |
| Vp | V2 | 27.7 | L |
| Tlag | tlag | 0.02 | h |
| D0 | D1 | 0.47 | h |
| MTT | MTT | 0.179 | h |
| NN | n_transit | 4 |  |
| Q | Q | 43.7 | L/h |
| F | F | 1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_isoniazid/Isoniazid_Ju2025_software_algorithm/Isoniazid_Ju2025_software_algorithm_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for isoniazid was rejected due to a structural deficiency in the model topology, specifically the presence of an unreachable or orphaned compartment.**

The review identified a violation regarding model connectivity, flagged as an unreachable or orphaned compartment or unlinked metabolite. Although parameters for central and peripheral volumes and intercompartmental clearance are present, the structural analysis determined that a compartment in the two-compartment model lacks a valid path from the dose administration point. Extracted — isoniazid: V1 21.1 L, V2 27.7 L, tlag 0.02 h, D1 0.47 h, MTT 0.179 h, n_transit 4.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Vc | `Q63` · V1 | 21.1 | L | 0.0211 | m3 | L | exact (1) | t0002:row3:col1, t0002:row8:col1, t0002:row13:col1, t0002:row18:col1, t0002:row25:col1, t0002:row34:col1, t0002:row39:col1, t0002:row43:col1 |
| Vp | `Q64` · V2 | 27.7 | L | 0.0277 | m3 | L | exact (1) | t0002:row5:col1, t0002:row10:col1, t0002:row20:col1, t0002:row27:col1 |
| Tlag | `Q83` · tlag | 0.02 | h | 72 | s | h | exact (1) | t0002:row15:col1 |
| D0 | `Q310` · D1 | 0.47 | h | 1692 | s | h | llm (0.6) | t0002:row16:col1 |
| MTT | `Q81` · MTT | 0.179 | h | 644.4 | s | h | exact (1) | t0002:row22:col1, t0002:row36:col1 |
| NN | `Q311` · n_transit | 4 |  | 4 |  |  | exact (1) | t0002:row23:col1, t0002:row30:col1, t0002:row37:col1 |
| Q | `Q900` · Q | 43.7 | L/h | 1.214e-05 | m3/s |  |  | t0002:row4:col1, t0002:row9:col1, t0002:row19:col1, t0002:row26:col1 |
| F | `Q900` · F | 1 |  |  |  |  |  | t0002:row28:col1, t0002:row32:col1, t0002:row40:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CL | Q22 | exact |
| Q | Q30 | exact |
| F | Q40 | exact |
| Ka | Q49 | exact |

## Departures & gaps

**Interpretation flags:**
- column 'software (algorithm)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'CL'; source reconciliation required
- table representations disagree for 'Vc'; source reconciliation required
- table representations disagree for 'Q'; source reconciliation required
- table representations disagree for 'Vp'; source reconciliation required
- table representations disagree for 'Tlag'; source reconciliation required
- table representations disagree for 'D0'; source reconciliation required
- table representations disagree for 'MTT'; source reconciliation required
- table representations disagree for 'NN'; source reconciliation required
- table representations disagree for 'F'; source reconciliation required
- table representations disagree for 'Ka'; source reconciliation required
- implicit units: 'Vc' → L (from the paper text: "Table 2 footnotes state: 'The unit of PK parameters: ... Vc or Vp (V)'. Given the magnitude of 21.1 and typical INH volu")
- implicit units: 'Vp' → L (from the paper text: "Table 2 footnotes state: 'The unit of PK parameters: ... Vc or Vp (V)'. Given the magnitude of 27.7 and typical INH volu")
- implicit units: 'D0' → h (from the popPK convention: 'The paper does not state units for zero-order input duration (D0). D0 represents a time duration for infusion/absorption')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Isoniazid
- bound model equation to Q22 (CL): CL = 31.4*(BW/58)^0.75
- model equation 'LCL = NAT2*(BW/50)^0.75' not bound — neither LHS nor base term 'NAT2' linked to an ontology parameter
- bound model equation to Q30 (Q): Q = 2.0*(BW/12.5)^0.75
- bound model equation to Q40 (Fab): F = 1*(1-0.195*HIV)*(1-NAT2*0.214)*(BW/17.8)^0.75
- Q22 (CL) is equation-defined: value moved to equation-variable 'CL'; equation kept verbatim
- Q30 (Q) is equation-defined: value moved to equation-variable 'Q'; equation kept verbatim
- Q40 (Fab) is equation-defined: value moved to equation-variable 'F'; equation kept verbatim
- status held at "Needs review" — not promoted
- population split: 'software (algorithm)' subgroup of Ju_2025 (paper reports 2 populations: software (algorithm), structural model)

**Extraction notes:**
- table t0002: conflicting_units
- table t0002: ragged_grid
- table t0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2
- captured model equation CL = 31.4*(BW/58)^0.75
- captured model equation LCL = NAT2*(BW/50)^0.75
- captured model equation Q = 2.0*(BW/12.5)^0.75
- captured model equation F = 1*(1-0.195*HIV)*(1-NAT2*0.214)*(BW/17.8)^0.75

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['t0002:row2:col1', 't0002:row7:col1', 't0002:row12:col1', 't0002:row17:col1', 't0002:row24:col1', 't0002:row33:col1', 't0002:row38:col1', 't0002:row42:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['t0002:row4:col1', 't0002:row9:col1', 't0002:row19:col1', 't0002:row26:col1'] |
| C5_dimension_Q310 | pass | [time] |  | ['t0002:row16:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['t0002:row31:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['t0002:row3:col1', 't0002:row8:col1', 't0002:row13:col1', 't0002:row18:col1', 't0002:row25:col1', 't0002:row34:col1', 't0002:row39:col1', 't0002:row43:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['t0002:row5:col1', 't0002:row10:col1', 't0002:row20:col1', 't0002:row27:col1'] |
| C5_dimension_Q81 | pass | [time] |  | ['t0002:row22:col1', 't0002:row36:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['t0002:row15:col1'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 21.1 L | ['t0002:row3:col1', 't0002:row8:col1', 't0002:row13:col1', 't0002:row18:col1', 't0002:row25:col1', 't0002:row34:col1', 't0002:row39:col1', 't0002:row43:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 27.7 L | ['t0002:row5:col1', 't0002:row10:col1', 't0002:row20:col1', 't0002:row27:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisoniazid%5D%20Isoniazid_Ju2025_software_algorithm&amp;body=Drug%3A%20isoniazid%0ARecord%3A%20Isoniazid_Ju2025_software_algorithm%0APaper%3A%20Ju_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_isoniazid%2FIsoniazid_Ju2025_software_algorithm%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 01:04 UTC</sub>
