<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Capsaicin&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/&quot;},{&quot;label&quot;:&quot;Kim_2018 \u00b7 pretreatment_capsaicin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Capsaicin_Robinson2021_po_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_po_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_po_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Capsaicin_Robinson2021_top_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_top_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_top_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Capsaicin — `Capsaicin_Kim2018_pretreatment_capsaicin`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> Doxorubicin AUC∞ (661.02 ng·h/mL) was rejected because the dimension finding treated its unit as concentration (ng/mL), not concentration multiplied by time.

<div class="pk-model-meta" hidden drug="Capsaicin" model-id="Capsaicin_Kim2018_pretreatment_capsaicin" status="rejected" stale="false" population="Mice" measured-compound="Capsaicin" parameterization="mechanistic" topology="1C"></div>

## Citation
Kim TH, Shin S, Yoo SD, Shin BS. Effects of Phytochemical P-Glycoprotein Modulators on the Pharmacokinetics and Tissue Distribution of Doxorubicin in Mice. Molecules (Basel, Switzerland) 23(2) (2018).
  ·  DOI: [10.3390/molecules23020349](https://doi.org/10.3390/molecules23020349)

## Population and dosing

**Population:** Mice.

**Dosing:** 70 mg, iv, single.

**Dosed compound ≠ measured compound:** dosed Capsaicin (intraperitoneal pretreatment), measured Capsaicin.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_doxorubicin c0_doxorubicin auc_doxorubicin cl_doxorubicin v_doxorubicin tlag_capsaicin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 (h) | t1/2z | 13.27 | h |
| C0 (ng/mL) | C0 | 4428.01 | ng/mL |
| AUCinf (ng·h/mL) | AUC∞ | 661.02 | ng·h/mL |
| CL (mL/min/kg) | CL | 25.21 | mL/min/kg |
| Vz (L/kg) | V | 28.96 | L/kg |
| Tfirst (20 mg) | tlag | 1.0 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_capsaicin/Capsaicin_Kim2018_pretreatment_capsaicin/Capsaicin_Kim2018_pretreatment_capsaicin_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Doxorubicin AUC∞ (661.02 ng·h/mL) was rejected because the dimension finding treated its unit as concentration (ng/mL), not concentration multiplied by time.**

The record reports AUC∞ in ng·h/mL, while the finding gives ng/mL, a concentration unit; those dimensions conflict. Separately, a reported unit could not be converted to SI, leaving its parameter without an SI value. Extracted — Doxorubicin: t1/2z 13.3 h, C0 4.43e+03 ng/mL, AUC∞ 661 ng·h/mL, CL 25.2 mL/min/kg, V 29 L/kg; capsaicin: tlag 1 min.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 (h) | `Q57` · t1/2z | 13.27 | h | 4.777e+04 | s | h | half_life_rule (0.95) | molecules-23-00349-t003:row2:col3 |
| C0 (ng/mL) | `Q86` · C0 | 4428.01 | ng/mL |  |  | ng/ml | exact (1) | molecules-23-00349-t003:row3:col3 |
| AUCinf (ng·h/mL) | `Q17` · AUC∞ | 661.02 | ng·h/mL | 2.38 | kg*s/m3 | (h·ng)/ml | exact (1) | molecules-23-00349-t003:row4:col3 |
| CL (mL/min/kg) | `Q22` · CL | 25.21 | mL/min/kg | 2.941e-05 | m3/s | ml/(min·kg) | exact (1) | molecules-23-00349-t003:row5:col3 |
| Vz (L/kg) | `Q61` · V | 28.96 | L/kg | 2.027 | m3 | l/kg | exact (1) | molecules-23-00349-t003:row6:col3 |
| Tfirst (20 mg) | `Q83` · tlag | 1.0 | min | 60 | s | h | review_gapfill (0.7) | Hutson_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'C0 (ng/mL)' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Capsaicin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'pretreatment / capsaicin' subgroup of Kim_2018 (paper reports 12 populations: 2 h, 24 h, 8 h, brain, capsaicin (5 mg/kg), heart, kidney, liver, lung, pretreatment / capsaicin, pretreatment / control, testis)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Hutson_2022's review values (primary lacked it)

**Extraction notes:**
- companion parameter table 2 transcribed (18 record(s))
- table Kim_2018_table_4: missing_label
- table Kim_2018_table_4: ragged_grid
- transposed table Kim_2018_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (124 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['molecules-23-00349-t003:row4:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['molecules-23-00349-t003:row5:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['molecules-23-00349-t003:row2:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['molecules-23-00349-t003:row6:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['Hutson_2022:review'] |
| C5_dimension_Q86 | fail | [mass] * [time] / [length] ** 3 | ng/mL ([mass] / [length] ** 3) | ['molecules-23-00349-t003:row3:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 25.21 | ['molecules-23-00349-t003:row5:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 106 L/h | ['molecules-23-00349-t003:row5:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.03e+03 L | ['molecules-23-00349-t003:row6:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcapsaicin%5D%20Capsaicin_Kim2018_pretreatment_capsaicin&amp;body=Drug%3A%20capsaicin%0ARecord%3A%20Capsaicin_Kim2018_pretreatment_capsaicin%0APaper%3A%20Kim_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_capsaicin%2FCapsaicin_Kim2018_pretreatment_capsaicin%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:37 UTC</sub>
