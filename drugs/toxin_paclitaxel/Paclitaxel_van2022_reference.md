<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;van_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_van2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q3 unit L/h ([length] ** 3 / [time]) vs [length] ** 3 / [mass] / [time]; Q47 unit ng/mL ([mass] / [length] ** 3) vs 1 / [time].

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_van2022_reference" status="rejected" stale="false" population="adult cancer patients treated with oral paclitaxel formulations co-administered with ritonavir" measured-compound="Paclitaxel" parameterization="mechanistic" topology="2C"></div>

## Citation
van Eijk M, Yu H, Sawicki E, de Weger VA, Nuijen B, Dorlo TPC et al. Development of a population pharmacokinetic/pharmacodynamic model for various oral paclitaxel formulations co-administered with ritonavir and thrombospondin-1 based on data from early phase clinical studies. Cancer chemotherapy and pharmacology 90(1):71-82 (2022).
  ·  DOI: [10.1007/s00280-022-04445-z](https://doi.org/10.1007/s00280-022-04445-z)

## Population and dosing

**Population:** adult cancer patients treated with oral paclitaxel formulations co-administered with ritonavir · condition cancer patients in early phase clinical studies · age group adult · n = 58.

**Dosing:** 20, 30, 100 mg, oral, multiple.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clint_paclitaxel kel_paclitaxel v1_paclitaxel q_paclitaxel v2_paclitaxel frel_paclitaxel"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CLint0 | CLint | 746 | L/h | 25.1 (None% RSE) |
| KI | kel | 375 | ng/mL |  |
| Vc | V1 | 128 | L | 53.8 (None% RSE) |
| Q | Q | 33.4 | L/h |  |
| Vp | V2 | 375 | L |  |
| rFtablet | Frel | 0.97 | – |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_van2022_reference/Paclitaxel_van2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.727). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q3 unit L/h ([length] ** 3 / [time]) vs [length] ** 3 / [mass] / [time]; Q47 unit ng/mL ([mass] / [length] ** 3) vs 1 / [time].**

A reported unit could not be converted (CLint and kel), so that value has no SI equivalent. Extracted — paclitaxel: CLint 746 L/h, kel 375 ng/mL, V1 128 L, Q 33.4 L/h, V2 375 L, Frel 0.97 –.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of ki: this record has 375, the second reading none; it also differs on 2 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CLint0 | `Q3` · CLint | 746 | L/h |  |  | l/h | llm_confirmed (0.6) | Tab1:row6:col2 | 25.1 (None% RSE) |
| KI | `Q47` · kel | 375 | ng/mL |  |  | ng/ml | llm (0.6) | Tab1:row7:col2 |  |
| Vc | `Q63` · V1 | 128 | L | 0.128 | m3 | l | exact (1) | Tab1:row9:col2 | 53.8 (None% RSE) |
| Q | `Q30` · Q | 33.4 | L/h | 9.278e-06 | m3/s | l/h | exact (1) | Tab1:row10:col2 |  |
| Vp | `Q64` · V2 | 375 | L | 0.375 | m3 | l | exact (1) | Tab1:row11:col2 |  |
| rFtablet | `Q87` · Frel | 0.97 | – | 0.97 |  | - | llm (0.6) | Tab1:row13:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ALPHA' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'CLint0' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'Vc' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'rFgut' routed out of structural estimates ('Between-subject variability')
- table section iov: 'rFgut' routed out of structural estimates ('Between-occasion variability')
- table representations disagree for 'ALPHA1st daily dose'; source reconciliation required
- table representations disagree for 'ALPHA2nd daily dose'; source reconciliation required
- table representations disagree for 'BETAdrinking solution'; source reconciliation required
- table representations disagree for 'BETAtablet+capsule'; source reconciliation required
- table representations disagree for 'CLint0'; source reconciliation required
- table representations disagree for 'KI'; source reconciliation required
- table representations disagree for 'Imax'; source reconciliation required
- table representations disagree for 'Vc'; source reconciliation required
- table representations disagree for 'Q'; source reconciliation required
- table representations disagree for 'Vp'; source reconciliation required
- table representations disagree for 'rFdrinking solution'; source reconciliation required
- table representations disagree for 'rFtablet'; source reconciliation required
- table representations disagree for 'rFcapsule'; source reconciliation required
- table representations disagree for 'rF2nd/1st'; source reconciliation required
- table representations disagree for 'σprop'; source reconciliation required
- dropped unlinked row (NIL): 'ALPHA1st daily dose' — extend the ontology if this is a real PK parameter (source ['Tab1:row2:col2'])
- dropped PD-category row 'ALPHA2nd daily dose' → Q344 (logit_intercept, category G14) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row3:col2'])
- dropped PD-category row 'BETAdrinking solution' → Q343 (weibull_shape, category G14) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row4:col2'])
- dropped PD-category row 'BETAtablet+capsule' → Q343 (weibull_shape, category G14) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row5:col2'])
- unit_dimension_mismatch: 'CLint0' → Q3 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3 / [mass] / [time]') — route to review
- unit_dimension_mismatch: 'KI' → Q47 (unit '[mass] / [length] ** 3' vs ontology '1 / [time]') — route to review
- dropped PD-category row 'Imax' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row8:col2'])
- dropped PD-category row 'rFdrinking solution' → Q343 (weibull_shape, category G14) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row12:col2'])
- unit_dimension_unknown: '–' (Frel)
- dropped PD-category row 'rFcapsule' → Q343 (weibull_shape, category G14) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row14:col2'])
- dropped PD-category row 'rF2nd/1st' → Q343 (weibull_shape, category G14) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row15:col2'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Tab1: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1
- toxin: the located table(s) gave no kinetic value — 20 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.727 (8/11 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ki]` | 375 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rfdrinking solution]` |  | 1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rftablet]` | 0.97 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q3 | fail | [length] ** 3 / [mass] / [time] | L/h ([length] ** 3 / [time]) | ['Tab1:row6:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab1:row10:col2'] |
| C5_dimension_Q47 | fail | 1 / [time] | ng/mL ([mass] / [length] ** 3) | ['Tab1:row7:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab1:row9:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab1:row11:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 128 L | ['Tab1:row9:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 375 L | ['Tab1:row11:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_van2022_reference&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_van2022_reference%0APaper%3A%20van_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_van2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:02 UTC</sub>
