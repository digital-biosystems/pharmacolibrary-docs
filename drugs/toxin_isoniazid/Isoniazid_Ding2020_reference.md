<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Isoniazid&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/&quot;},{&quot;label&quot;:&quot;Ding_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Isoniazid_Courtney2026_reference&quot;,&quot;label&quot;:&quot;Courtney_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Courtney2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Isoniazid_Amaeze2023_reference&quot;,&quot;label&quot;:&quot;Amaeze_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Amaeze2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Isoniazid_Yunivita2024_acetylator_phenotypea_non_slow&quot;,&quot;label&quot;:&quot;Yunivita_2024_acetylator_phenotypea_non_slow&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Yunivita2024_acetylator_phenotypea_non_slow.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Isoniazid_Yunivita2024_acetylator_phenotypea_slow&quot;,&quot;label&quot;:&quot;Yunivita_2024_acetylator_phenotypea_slow&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_isoniazid/Isoniazid_Yunivita2024_acetylator_phenotypea_slow.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Isoniazid — `Isoniazid_Ding2020_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The intercompartmental clearance of 0.0344 L/hour is physiologically implausible, likely due to a unit conversion error that left the parameter without an SI value.

<div class="pk-model-meta" hidden drug="Isoniazid" model-id="Isoniazid_Ding2020_reference" status="rejected" stale="false" population="patients with tuberculous meningitis" measured-compound="Isoniazid" parameterization="apparent" topology="2C"></div>

## Citation
Ding J, Thuy Thuong Thuong N, Pham TV, Heemskerk D, Pouplin T, Tran CTH et al. Pharmacokinetics and Pharmacodynamics of Intensive Antituberculosis Treatment of Tuberculous Meningitis. Clinical pharmacology and therapeutics 107(4):1023–1033 (2020).
  ·  DOI: [10.1002/cpt.1783](https://doi.org/10.1002/cpt.1783)

## Population and dosing

**Population:** patients with tuberculous meningitis · condition tuberculous meningitis · age group adult.

**Dosing:** 700, 1050 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, CLm/F, Q/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_isoniazid mtt_isoniazid n_transit_isoniazid cl_f_isoniazid clm_f_isoniazid v_f_isoniazid q_f_isoniazid v2_isoniazid auc_isoniazid kabs_isoniazid"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| F (%) | Fab | 100 | % |  | 46.0 (4.3% RSE) |
| MTT (hour) | MTT | 0.357 | hour | 15.6 | 102.5 (11.9% RSE) |
| No. transit comp. | n_transit | 5 |  |  |  |
| CLslow/F (L/hour) | CL/F | 18.1 | L/hour | 5.9 |  |
| CLfast/F (L/hour) | CLm/F | 40.7 | L/hour | 2.4 |  |
| V/F (L) | V/F | 96.7 | L | 5.7 |  |
| Q/F (L/hour) | Q/F | 0.0344 | L/hour | 9.7 | 71.8 (6.5% RSE) |
| V csf (L) | V2 | 0.15 | L |  |  |
| PC | AUC | 1 |  |  |  |
| Ka reported among pediatric TB patients | kabs | 4.23 | h−1 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_isoniazid/Isoniazid_Ding2020_reference/Isoniazid_Ding2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The intercompartmental clearance of 0.0344 L/hour is physiologically implausible, likely due to a unit conversion error that left the parameter without an SI value.**

The intercompartmental clearance (Q/F) was recorded as 0.0344 L/hour, a magnitude falling outside physiological limits for a two-compartment model. This implausibility coincides with a unit that could not be converted to SI, leaving the parameter without a validated metric. The record was refused because this unconverted value resulted in an physiologically unrealistic clearance estimate. Extracted — isoniazid: Fab 100 %, MTT 0.357 hour, n_transit 5, CL/F 18.1 L/hour, CLm/F 40.7 L/hour, V/F 96.7 L, Q/F 0.0344 L/hour, V2 0.15 L, … (+2).

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| F (%) | `Q40` · Fab | 100 | % |  |  |  |  | exact (1) | cpt1783-tbl-0002:row1:col1 | 46.0 (4.3% RSE) |
| MTT (hour) | `Q81` · MTT | 0.357 | hour | 1285 | s | h | 15.6 | exact (1) | cpt1783-tbl-0002:row2:col1 | 102.5 (11.9% RSE) |
| No. transit comp. | `Q311` · n_transit | 5 |  | 5 |  |  |  | llm (0.6) | cpt1783-tbl-0002:row3:col1 |  |
| CLslow/F (L/hour) | `Q27` · CL/F | 18.1 | L/hour | 5.028e-06 | m3/s | l/h | 5.9 | llm (0.6) | cpt1783-tbl-0002:row4:col1 |  |
| CLfast/F (L/hour) | `Q351` · CLm/F | 40.7 | L/hour | 1.131e-05 | m3/s | l/h | 2.4 | llm (0.6) | cpt1783-tbl-0002:row5:col1 |  |
| V/F (L) | `Q76` · V/F | 96.7 | L | 0.0967 | m3 | l | 5.7 | exact (1) | cpt1783-tbl-0002:row7:col1 |  |
| Q/F (L/hour) | `Q69` · Q/F | 0.0344 | L/hour | 9.556e-09 | m3/s | l/h | 9.7 | exact (1) | cpt1783-tbl-0002:row8:col1 | 71.8 (6.5% RSE) |
| V csf (L) | `Q64` · V2 | 0.15 | L | 0.00015 | m3 | l |  | llm (0.6) | cpt1783-tbl-0002:row9:col1 |  |
| PC | `Q88` · AUC | 1 |  |  |  |  |  | llm (0.6) | cpt1783-tbl-0002:row10:col1 |  |
| Ka reported among pediatric TB patients | `Q49` · kabs | 4.23 | h−1 | 0.001175 | 1/s | 1/h |  | review_gapfill (0.7) | Thomas_2022:review |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'F (%)' routed out of structural estimates ('CV for IIV (%RSE)')
- table section iiv: 'MTT (hour)' routed out of structural estimates ('CV for IIV (%RSE)')
- table section iiv: 'CLslow/F (L/hour)' routed out of structural estimates ('CV for IIV (%RSE)')
- table section iiv: 'Q/F (L/hour)' routed out of structural estimates ('CV for IIV (%RSE)')
- dropped unlinked row (NIL): 'Probability of slow metabolizer' — extend the ontology if this is a real PK parameter (source ['cpt1783-tbl-0002:row6:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Isoniazid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- model equation 'θi = θ·FFMi700.75·exp(ηi,θ) (3)θi=θ·FFWi70·expηi,θ' not bound — neither LHS nor base term 'θ' linked to an ontology parameter
- status held at "Needs review" — not promoted
- gap-filled Q49 (kabs) from Thomas_2022's review values (primary lacked it)

**Extraction notes:**
- table cpt1783-tbl-0002: ragged_grid
- LLM selected parameter table(s) 2
- captured model equation θi = θ·FFMi700.75·exp(ηi,θ) (3)θi=θ·FFWi70·expηi,θ

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cpt1783-tbl-0002:row4:col1'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['cpt1783-tbl-0002:row5:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Thomas_2022:review'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['cpt1783-tbl-0002:row9:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['cpt1783-tbl-0002:row8:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['cpt1783-tbl-0002:row7:col1'] |
| C5_dimension_Q81 | pass | [time] |  | ['cpt1783-tbl-0002:row2:col1'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 |  | ['cpt1783-tbl-0002:row10:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 18.1 L/h | ['cpt1783-tbl-0002:row4:col1'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.15 L | ['cpt1783-tbl-0002:row9:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 96.7 L | ['cpt1783-tbl-0002:row7:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisoniazid%5D%20Isoniazid_Ding2020_reference&amp;body=Drug%3A%20isoniazid%0ARecord%3A%20Isoniazid_Ding2020_reference%0APaper%3A%20Ding_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_isoniazid%2FIsoniazid_Ding2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 01:04 UTC</sub>
