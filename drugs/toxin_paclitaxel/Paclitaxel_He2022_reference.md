<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;He_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_He2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_He2022_reference" status="rejected" stale="false" population="patients with advanced/metastatic solid tumors" measured-compound="Paclitaxel" parameterization="mechanistic" topology="1C"></div>

## Citation
He J, Jackson CGCA, Deva S, Hung T, Clarke K, Segelov E et al. Population pharmacokinetics for oral paclitaxel in patients with advanced/metastatic solid tumors. CPT: pharmacometrics & systems pharmacology 11(7):867-879 (2022).
  ·  DOI: [10.1002/psp4.12799](https://doi.org/10.1002/psp4.12799)

## Population and dosing

**Population:** patients with advanced/metastatic solid tumors · condition advanced/metastatic solid tumors (cancer patients) · age group mixed · n = 197.

**Dosing:** 60, 420 mg/m2, oral, multiple.

**Dosed compound ≠ measured compound:** dosed Paclitaxel (oral), measured Paclitaxel.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clr_paclitaxel v2_paclitaxel q_paclitaxel v3_paclitaxel kabs_paclitaxel tlag_paclitaxel fab_paclitaxel theta_v2_race_paclitaxel theta_fab_formulation_paclitaxel v_paclitaxel"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/h) a | CLR | 33.7 | L/h |
| V2 (L) | V2 | 50.7 | L |
| Q (L/h) | Q | 40.6 | L/h |
| V3 (L) | V3 | 855 | L |
| KA (1/h) | kabs | 0.724 | 1/h |
| ALAG1 (h) | tlag | 0.215 | h |
| F1 | Fab | 0.119 |  |
| theta_v2_race | theta_v2_race | 0.696 |  |
| theta_fab_formulation | theta_fab_formulation | 0.895 |  |
| VNPcentral | V | 1.32 | mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_He2022_reference/Paclitaxel_He2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.706). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — paclitaxel: CLR 33.7 L/h, V2 50.7 L, Q 40.6 L/h, V3 855 L, kabs 0.724 1/h, tlag 0.215 h, Fab 0.119, V 1.32 mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Paclitaxel (oral), the second reading paclitaxel; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/h) a | `Q26` · CLR | 33.7 | L/h | 9.361e-06 | m3/s | l/h | llm_corrected (0.6) | psp412799-tbl-0002:row2:col1 |
| V2 (L) | `Q64` · V2 | 50.7 | L | 0.0507 | m3 | l | exact (1) | psp412799-tbl-0002:row3:col1 |
| Q (L/h) | `Q30` · Q | 40.6 | L/h | 1.128e-05 | m3/s | l/h | exact (1) | psp412799-tbl-0002:row4:col1 |
| V3 (L) | `Q77` · V3 | 855 | L | 0.855 | m3 | l | exact (1) | psp412799-tbl-0002:row5:col1 |
| KA (1/h) | `Q49` · kabs | 0.724 | 1/h | 0.0002011 | 1/s | 1/h | exact (1) | psp412799-tbl-0002:row6:col1 |
| ALAG1 (h) | `Q83` · tlag | 0.215 | h | 774 | s | h | llm_confirmed (0.6) | psp412799-tbl-0002:row7:col1 |
| F1 | `Q40` · Fab | 0.119 |  | 0.119 |  |  | exact (1) | psp412799-tbl-0002:row8:col1 |
| theta_v2_race | `Q900` · theta_v2_race | 0.696 |  |  |  |  |  | psp412799-tbl-0002:row10:col1 |
| theta_fab_formulation | `Q900` · theta_fab_formulation | 0.895 |  |  |  |  |  | psp412799-tbl-0002:row11:col1 |
| VNPcentral | `Q61` · V | 1.32 | mL | 1.32e-06 | m3 | L | review_gapfill (0.7) | Cheng_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ETA CL (CV%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ETA V2 (CV%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ETA Q (CV%)' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'Log additive' routed out of structural estimates ('Residual variability')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- gap-filled Q61 (V) from Cheng_2021's review values (primary lacked it)

**Extraction notes:**
- table psp412799-tbl-0002: unbound_uncertainty
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.706 (12/17 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl (l/h) a].parameter_id` | Q26 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[f1].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[theta_fab_formulation]` | 0.895 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q87_formulation]` |  | 0.895 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Paclitaxel (oral) | paclitaxel | mismatch |

</details>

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['psp412799-tbl-0002:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['psp412799-tbl-0002:row4:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['psp412799-tbl-0002:row6:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Cheng_2021:review'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['psp412799-tbl-0002:row3:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['psp412799-tbl-0002:row5:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['psp412799-tbl-0002:row7:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.00132 L | ['Cheng_2021:review'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 50.7 L | ['psp412799-tbl-0002:row3:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_He2022_reference&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_He2022_reference%0APaper%3A%20He_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_He2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:01 UTC</sub>
