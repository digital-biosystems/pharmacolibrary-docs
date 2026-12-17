<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aniline&quot;,&quot;href&quot;:&quot;drugs/drug_aniline/&quot;},{&quot;label&quot;:&quot;Miura_2021 \u00b7 2_5_dimethyl_aniline&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Aniline — `Aniline_Miura2021_2_5_dimethyl_aniline`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Aniline" model-id="Aniline_Miura2021_2_5_dimethyl_aniline" status="rejected" stale="false" population="rats" measured-compound="aniline" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Miura T, Kamiya Y, Murayama N, Shimizu M, Yamazaki H. Differences in Pharmacokinetics and Haematotoxicities of Aniline and Its Dimethyl Derivatives Orally Administered in Rats. Biological & pharmaceutical bulletin 44(11):1775–1780 (2021).
  ·  DOI: [10.1248/bpb.b21-00589](https://doi.org/10.1248/bpb.b21-00589)

## Population and dosing

**Population:** rats · condition healthy · age group adult.

**Dosing:** 1750 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed aniline and its dimethyl derivatives, measured aniline.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_aniline clh_aniline clr_aniline cmax_aniline auc_aniline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fraction absorbed × intestinal avail- | Fab | 0.260 |  |
| Volume of systemic circulation V Hepatic clearance CL h (L/h) | CLH | 0.0323 | L/h |
| Renal clearance | CLR | 0.0033 | L/h |
| C max in plasma | Cmax | 4890 | ng/mL |
| AUC 0-4 in plasma | AUC | 17300 | ng·h/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_aniline/Aniline_Miura2021_2_5_dimethyl_aniline/Aniline_Miura2021_2_5_dimethyl_aniline_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.417). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has aniline and its dimethyl derivatives, the second reading unknown; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fraction absorbed × intestinal avail- | `Q40` · Fab | 0.260 |  | 0.26 |  |  | llm_confirmed (0.6) | tab_1:row3:col5 |
| Volume of systemic circulation V Hepatic clearance CL h (L/h) | `Q25` · CLH | 0.0323 | L/h | 8.972e-09 | m3/s | l/h | llm_confirmed (0.6) | tab_1:row7:col5 |
| Renal clearance | `Q26` · CLR | 0.0033 | L/h | 9.167e-10 | m3/s | L/h | qualified_clearance_head (0.9) | tab_1:row8:col5 |
| C max in plasma | `Q32` · Cmax | 4890 | ng/mL |  |  | ng/mL | llm (0.6) | tab_1:row13:col5 |
| AUC 0-4 in plasma | `Q88` · AUC | 17300 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | tab_1:row14:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Apparent permeability'; source reconciliation required
- table representations disagree for 'Fraction absorbed × intestinal avail-'; source reconciliation required
- table representations disagree for 'Volume of systemic circulation V Hepatic clearance CL h (L/h)'; source reconciliation required
- table representations disagree for 'Renal clearance'; source reconciliation required
- table representations disagree for 'C max in plasma'; source reconciliation required
- table representations disagree for 'AUC 0-4 in plasma'; source reconciliation required
- dropped unlinked row (NIL): 'Apparent permeability' — extend the ontology if this is a real PK parameter (source ['tab_1:row1:col5'])
- implicit units: 'Renal clearance' → L/h (from the popPK convention: 'The paper explicitly states hepatic blood flow Q_h = 0.853 L/h and hepatic intrinsic clearance CL_h,int in L/h, establis')
- implicit units: 'C max in plasma' → ng/mL (from the popPK convention: 'The paper does not state the unit for C_max. Given a 25 mg/kg oral dose in rats and a value of 4890, ng/mL is the standa')
- implicit units: 'AUC 0-4 in plasma' → ng·h/mL (from the popPK convention: 'The paper does not state the unit for AUC_0-4. Given C_max ~4890 ng/mL over a 4-h window, AUC of 17300 ng·h/mL is consis')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=aniline
- topology: 4 first-order transfer(s) across 7 compounds → general_linear
- status held at "Needs review" — not promoted
- population split: '2,5-dimethyl-aniline' subgroup of Miura_2021 (paper reports 7 populations: 2,3-dimethyl-aniline, 2,4-dimethyl-aniline, 2,5-dimethyl-aniline, 2,6-dimethyl-aniline, 3,5-dimethyl-aniline, aniline, n,2-dimethyl-aniline)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_1: unparsed_numeric_cell
- table tab_1: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.417 (5/12 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['aniline', 'acetylated metabolites of aniline', 'metabolism'], ['2,4-dimethylaniline', 'acetylated metabolites of 2,4-dimethylaniline', 'metabolism'], ['3,5-dimethylaniline', 'acetylated metabolites of 3,5-dimethylaniline', 'metabolism'], ['2,4-dimethylaniline', 'aminotoluic acid', 'metabolism']] | [['aniline', 'n-acetyl-aniline', 'metabolism'], ['2,4-dimethylaniline', 'n-acetyl-2,4-dimethylaniline', 'metabolism'], ['3,5-dimethylaniline', 'n-acetyl-3,5-dimethylaniline', 'metabolism'], ['2,4-dimethylaniline', 'aminotoluic acid', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[apparent permeability]` |  | 597 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc 0-4 in plasma].parameter_id` | Q88 | Q19 | mismatch |
| `gpt-oss-120b` | `parameters[fraction absorbed × intestinal avail-]` | 0.260 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal volume]` |  | 3.7 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | aniline and its dimethyl derivatives | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | aniline | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['tab_1:row7:col5'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['tab_1:row8:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['tab_1:row13:col5'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['tab_1:row14:col5'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baniline%5D%20Aniline_Miura2021_2_5_dimethyl_aniline&amp;body=Drug%3A%20aniline%0ARecord%3A%20Aniline_Miura2021_2_5_dimethyl_aniline%0APaper%3A%20Miura_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aniline%2FAniline_Miura2021_2_5_dimethyl_aniline%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-16 14:55 UTC</sub>
