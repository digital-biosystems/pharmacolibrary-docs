<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Oxyfluorfen&quot;,&quot;href&quot;:&quot;drugs/toxin_oxyfluorfen/&quot;},{&quot;label&quot;:&quot;Decrane_2023 \u00b7 rat_value&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Oxyfluorfen — `Oxyfluorfen_Decrane2023_rat_value`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The oxyfluorfen model was rejected because the intercompartmental clearance parameter between central and second peripheral compartments has a mass concentration unit (mg/L) incompatible with clearance dimensions.

<div class="pk-model-meta" hidden drug="Oxyfluorfen" model-id="Oxyfluorfen_Decrane2023_rat_value" status="rejected" stale="false" population="rat and human (computational model)" measured-compound="Oxyfluorfen" parameterization="mechanistic" topology="retention"></div>

## Citation
Decrane R, Stoker T, Murr A, Ford J, El-Masri H. Cross species extrapolation of the disruption of thyroid hormone synthesis by oxyfluorfen using in vitro data, physiologically based pharmacokinetic (PBPK), and thyroid hormone kinetics models. Current research in toxicology 5:100138 (2023).
  ·  DOI: [10.1016/j.crtox.2023.100138](https://doi.org/10.1016/j.crtox.2023.100138)

## Population and dosing

**Population:** rat and human (computational model) · condition chronic dietary exposure.

**Dosing:** 56.875, 113.75, 227.5, 525, 1050, 2187.5, 4375 mg, oral, multiple, every 24 h.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_oxyfluorfen fr_oxyfluorfen kmet_oxyfluorfen q_oxyfluorfen q3_oxyfluorfen equation_variable_oxyfluorfen kel_oxyfluorfen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ka | kabs | 0.003755 | 1/hr |
| fr | FR | 0.228 | Unitless |
| T4met | kmet | 0.0651 | 1/hr |
| T3_BL_srm | Q | 1.26e-3 | mg/L |
| NF2 | Q3 | 1.95 | Unitless |
| NF3 | equation variable | 0.115 | Unitless |
| T4met_srm | kel | 0.0851 | 1/hr |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_oxyfluorfen/Oxyfluorfen_Decrane2023_rat_value/Oxyfluorfen_Decrane2023_rat_value_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.438). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The oxyfluorfen model was rejected because the intercompartmental clearance parameter between central and second peripheral compartments has a mass concentration unit (mg/L) incompatible with clearance dimensions.**

The record lists this structural parameter with a value of 1.95 in unitless terms, but a related parameter is flagged as having units of mg/L. This concentration unit dimensionally conflicts with the required clearance dimension of volume per time. Consequently, the model structure cannot be resolved for simulation. Extracted — oxyfluorfen: kabs 0.00376 1/hr, FR 0.228 Unitless, kmet 0.0651 1/hr, Q 0.00126 mg/L, Q3 1.95 Unitless, kel 0.0851 1/hr.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of fr: this record has 0.228, the second reading none; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ka | `Q49` · kabs | 0.003755 | 1/hr | 1.043e-06 | 1/s | 1/h | exact (1) | t0020:row3:col2 |
| fr | `Q43` · FR | 0.228 | Unitless |  |  | unitless | exact (1) | Decrane_2023_table_5:row1:col2 |
| T4met | `Q51` · kmet | 0.0651 | 1/hr | 1.808e-05 | 1/s | 1/h | llm (0.6) | Decrane_2023_table_5:row4:col2 |
| T3_BL_srm | `Q30` · Q | 1.26e-3 | mg/L |  |  | mg/l | llm (0.6) | Decrane_2023_table_5:row11:col2 |
| NF2 | `Q308` · Q3 | 1.95 | Unitless |  |  | unitless | llm (0.6) | Decrane_2023_table_5:row16:col2 |
| NF3 | `Q900` · equation variable | 0.115 | Unitless |  |  | unitless | llm (0.6) | Decrane_2023_table_5:row17:col2 |
| T4met_srm | `Q47` · kel | 0.0851 | 1/hr | 2.364e-05 | 1/s | 1/h | llm (0.6) | Decrane_2023_table_5:row21:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CLR | Q26 | exact |
| GFR | Q54 | llm |
| VDT3 | Q61 | llm |

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'PAThy' — extend the ontology if this is a real PK parameter (source ['t0020:row1:col2'])
- dropped unlinked row (NIL): 'frac' — extend the ontology if this is a real PK parameter (source ['t0020:row4:col2'])
- unit_dimension_unknown: 'Unitless' (FR)
- dropped unlinked row (NIL): 'T4prod' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row2:col2'])
- dropped unlinked row (NIL): 'T3prod' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row3:col2'])
- dropped duplicate Q51 ('T3met', value '0.0451') — already have one for this compound
- dropped unlinked row (NIL): 'T4_BL' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row7:col2'])
- dropped unlinked row (NIL): 'T3_BL' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row8:col2'])
- dropped unlinked row (NIL): 'TSH_BL' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row9:col2'])
- dropped unlinked row (NIL): 'T4_BL_srm' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row10:col2'])
- unit_dimension_mismatch: 'T3_BL_srm' → Q30 (unit '[mass] / [length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- dropped unlinked row (NIL): 'k_TSH' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row13:col2'])
- dropped unlinked row (NIL): 'NF1' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row15:col2'])
- unit_dimension_unknown: 'Unitless' (Q3)
- unit_dimension_unknown: 'Unitless' (equation variable)
- dropped unlinked row (NIL): 'fT4' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row19:col2'])
- dropped unlinked row (NIL): 'fT3' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row20:col2'])
- dropped duplicate Q51 ('T3met_srm', value '0.0451') — already have one for this compound
- dropped unlinked row (NIL): 'T4loss_srm' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row23:col2'])
- dropped unlinked row (NIL): 'VDT4' — extend the ontology if this is a real PK parameter (source ['Decrane_2023_table_5:row24:col2'])
- dropped duplicate Q61 ('VDTSH', value None) — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q30 (T3_BL_srm); Q61 (VDT3)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Oxyfluorfen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'rat value' subgroup of Decrane_2023 (paper reports 2 populations: human value, rat value)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- companion parameter table 5 transcribed (44 record(s))
- LLM selected parameter table(s) 5
- toxin: the located table(s) gave no kinetic value — 30 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.438 (7/16 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[fr]` | 0.228 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[gfr].parameter_id` | Q54 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[nf2]` | 1.95 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[nf3]` | 0.115 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[pathy]` |  | 0.0055 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t3_bl_srm]` | 1.26e-3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t4met]` | 0.0651 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t4met_srm]` | 0.0851 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vdt3]` |  |  | only_one_extracted |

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
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['t0020:row2:col2'] |
| C5_dimension_Q30 | fail | [length] ** 3 / [time] | mg/L ([mass] / [length] ** 3) | ['Decrane_2023_table_5:row11:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Decrane_2023_table_5:row21:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['t0020:row3:col2'] |
| C5_dimension_Q51 | pass | 1 / [time] |  | ['Decrane_2023_table_5:row4:col2'] |
| C5_dimension_Q54 | pass | [length] ** 3 / [time] |  | ['t0020:row5:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Decrane_2023_table_5:row25:col2'] |
| C5_unit_missing_Q308 | fail | [length] ** 3 / [time] | Unitless | ['Decrane_2023_table_5:row16:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxyfluorfen%5D%20Oxyfluorfen_Decrane2023_rat_value&amp;body=Drug%3A%20oxyfluorfen%0ARecord%3A%20Oxyfluorfen_Decrane2023_rat_value%0APaper%3A%20Decrane_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_oxyfluorfen%2FOxyfluorfen_Decrane2023_rat_value%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 21:40 UTC</sub>
