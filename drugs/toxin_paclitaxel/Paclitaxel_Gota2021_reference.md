<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;Gota_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_Gota2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit µmol/L/h ([substance] / [length] ** 3 / [time]) vs [mass] / [time]; Q1 unit µmol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_Gota2021_reference" status="rejected" stale="false" population="early breast cancer patients (normal BMI and overweight/obese women)" measured-compound="Paclitaxel" parameterization="mechanistic" topology="1C"></div>

## Citation
Gota V, Nookala M, Bonda A, Karanam A, Shriyan B, Kembhavi Y et al. Effect of body mass index on pharmacokinetics of paclitaxel in patients with early breast cancer. Cancer medicine 10(9):3068-3076 (2021).
  ·  DOI: [10.1002/cam4.3865](https://doi.org/10.1002/cam4.3865)

## Population and dosing

**Population:** early breast cancer patients (normal BMI and overweight/obese women) · condition breast cancer chemotherapy · age group adult · n = 36.

**Dosing:** 175 mg/m2, iv, multiple.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_paclitaxel vmax_paclitaxel km_paclitaxel v3_paclitaxel k21_paclitaxel q3_paclitaxel"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| V1: Population 1 (L) | V1 | 23.9 | L | 22 |  |
| VM Elimination (µmol/L/h) | Vmax | 26.7 | µmol/L/h | 26 | 29 (None% RSE) |
| KM Elimination (µmol/L) | Km | 0.412 | µmol/L | 54 |  |
| V3 (L) | V3 | 43.4 | L | 26 |  |
| K21 (/h) | k21 | 3.8 | /h | 70 | 29.5 (None% RSE) |
| Q3 (ml/h) | Q3 | 5.59 | ml/h | 12 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_Gota2021_reference/Paclitaxel_Gota2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit µmol/L/h ([substance] / [length] ** 3 / [time]) vs [mass] / [time]; Q1 unit µmol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3.**

A reported unit could not be converted (Vmax and Km), so that value has no SI equivalent. Extracted — paclitaxel: V1 23.9 L, Vmax 26.7 µmol/L/h, Km 0.412 µmol/L, V3 43.4 L, k21 3.8 /h, Q3 5.59 ml/h.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| V1: Population 1 (L) | `Q63` · V1 | 23.9 | L | 0.0239 | m3 | l | 22 | llm_confirmed (0.6) | cam43865-tbl-0002:row1:col1 |  |
| VM Elimination (µmol/L/h) | `Q66` · Vmax | 26.7 | µmol/L/h |  |  | (µM·ol)/(h·l) | 26 | llm (0.6) | cam43865-tbl-0002:row4:col1 | 29 (None% RSE) |
| KM Elimination (µmol/L) | `Q1` · Km | 0.412 | µmol/L |  |  | (µM·ol)/l | 54 | llm_confirmed (0.6) | cam43865-tbl-0002:row5:col1 |  |
| V3 (L) | `Q77` · V3 | 43.4 | L | 0.0434 | m3 | l | 26 | exact (1) | cam43865-tbl-0002:row8:col1 |  |
| K21 (/h) | `Q302` · k21 | 3.8 | /h | 0.001056 | 1/s | 1/h | 70 | exact (1) | cam43865-tbl-0002:row9:col1 | 29.5 (None% RSE) |
| Q3 (ml/h) | `Q308` · Q3 | 5.59 | ml/h | 1.553e-09 | m3/s | ml/h | 12 | exact (1) | cam43865-tbl-0002:row10:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'VM Elimination (µmol/L/h)' routed out of structural estimates ('BSV (%)')
- table section iiv: 'VM Distribution (µmol/L/h)' routed out of structural estimates ('BSV (%)')
- table section iiv: 'K21 (/h)' routed out of structural estimates ('BSV (%)')
- dropped duplicate Q63 ('V1: Population 2 (L)', value '5.35') — already have one for this compound
- unit_dimension_unknown: '% of total population' (V1)
- dropped duplicate Q63 ('Population with V1 (% of total population)', value '17.3') — already have one for this compound
- unit_dimension_mismatch: 'VM Elimination (µmol/L/h)' → Q66 (unit '[substance] / [length] ** 3 / [time]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_mismatch: 'KM Elimination (µmol/L)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'VM Distribution (µmol/L/h)' → Q66 (unit '[substance] / [length] ** 3 / [time]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q66 ('VM Distribution (µmol/L/h)', value '569') — already have one for this compound
- unit_dimension_mismatch: 'KM Distribution (µmol/L)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('KM Distribution (µmol/L)', value '0.216') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (16/16 fields) | none |

_All readers agree on the compared fields of this record._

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
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['cam43865-tbl-0002:row5:col1'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['cam43865-tbl-0002:row9:col1'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['cam43865-tbl-0002:row10:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['cam43865-tbl-0002:row1:col1'] |
| C5_dimension_Q66 | fail | [mass] / [time] | µmol/L/h ([substance] / [length] ** 3 / [time]) | ['cam43865-tbl-0002:row4:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['cam43865-tbl-0002:row8:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 23.9 L | ['cam43865-tbl-0002:row1:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Gota2021_reference&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Gota2021_reference%0APaper%3A%20Gota_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_Gota2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:01 UTC</sub>
