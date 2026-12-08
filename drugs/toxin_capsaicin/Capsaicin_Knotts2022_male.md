<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Capsaicin&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/&quot;},{&quot;label&quot;:&quot;Knotts_2022 \u00b7 male&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Capsaicin_Robinson2021_po_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_po_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_po_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Capsaicin_Robinson2021_top_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_top_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_top_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Capsaicin — `Capsaicin_Knotts2022_male`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

> Capsaicin Cmax is 43.5 ng/mL, but the record reports exposure and lag-time measures rather than a half-life, rate constant, volume, or clearance.

<div class="pk-model-meta" hidden drug="Capsaicin" model-id="Capsaicin_Knotts2022_male" status="rejected" stale="false" population="male and female New Zealand White rabbits" measured-compound="capsaicin" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Knotts T, Mease K, Sangameswaran L, Felx M, Kramer S, Donovan J. Pharmacokinetics and local tissue response to local instillation of vocacapsaicin, a novel capsaicin prodrug, in rat and rabbit osteotomy models. Journal of orthopaedic research : official publication of the Orthopaedic Research Society 40(10):2281–2293 (2022).
  ·  DOI: [10.1002/jor.25271](https://doi.org/10.1002/jor.25271)

## Population and dosing

**Population:** male and female New Zealand White rabbits · condition perioperative local administration during ulnar osteotomy · age group adult.

**Dosing:** 0.256, 0.52 mg.

**Dosed compound ≠ measured compound:** dosed vocacapsaicin, measured capsaicin.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_capsaicin auc_capsaicin cmax_ca_101 auc_ca_101 cmax_capsaicin_2 auc_capsaicin_2 tlag_capsaicin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vocacapsaicin Cmax | Cmax | 12.1 | ng/mL |
| Vocacapsaicin AUC | AUC | 6.2 | ng·h/mL |
| CA-101 Cmax | Cmax | 25.5 | ng/mL |
| CA-101 AUC | AUC | 25.1 | ng·h/mL |
| Capsaicin Cmax | Cmax | 43.5 | ng/mL |
| Capsaicin AUC | AUC | 41.1 | ng·h/mL |
| Tfirst (20 mg) | tlag | 1.0 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_capsaicin/Capsaicin_Knotts2022_male/Capsaicin_Knotts2022_male_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Capsaicin Cmax is 43.5 ng/mL, but the record reports exposure and lag-time measures rather than a half-life, rate constant, volume, or clearance.**

The record lists capsaicin Cmax of 43.5 ng/mL, AUC of 41.1 ng·h/mL, and an absorption lag time of 1.0 min, but no kinetic quantity. Its metabolite links run from vocacapsaicin to capsaicin and CA-101, with no path from a dose represented. One reported unit could not be converted to SI, so the corresponding parameter reached modeling without an SI value. Extracted — capsaicin: Cmax 12.1 ng/mL, AUC 6.2 ng·h/mL, Cmax 43.5 ng/mL, AUC 41.1 ng·h/mL, tlag 1 min; CA-101: Cmax 25.5 ng/mL, AUC 25.1 ng·h/mL.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Vocacapsaicin Cmax | `Q32` · Cmax | 12.1 | ng/mL |  |  | ng/mL | llm_confirmed (0.6) | Knotts_2022_table_5:row0:col2, Knotts_2022_table_5:row1:col2 |
| Vocacapsaicin AUC | `Q88` · AUC | 6.2 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | Knotts_2022_table_5:row0:col3, Knotts_2022_table_5:row1:col3 |
| CA-101 Cmax | `Q32` · Cmax | 25.5 | ng/mL |  |  | ng/mL | llm_confirmed (0.6) | Knotts_2022_table_5:row0:col4, Knotts_2022_table_5:row1:col4 |
| CA-101 AUC | `Q88` · AUC | 25.1 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | Knotts_2022_table_5:row0:col5, Knotts_2022_table_5:row1:col5 |
| Capsaicin Cmax | `Q32` · Cmax | 43.5 | ng/mL |  |  | ng/mL | llm_confirmed (0.6) | Knotts_2022_table_5:row0:col6, Knotts_2022_table_5:row1:col6 |
| Capsaicin AUC | `Q88` · AUC | 41.1 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | Knotts_2022_table_5:row0:col7, Knotts_2022_table_5:row1:col7 |
| Tfirst (20 mg) | `Q83` · tlag | 1.0 | min | 60 | s | h | review_gapfill (0.7) | Hutson_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- implicit units: 'Vocacapsaicin Cmax' → ng/mL (from the popPK convention: 'The provided text defines Cmax but states no unit. ng/mL is conventional for plasma concentration, and is consistent wit')
- implicit units: 'Vocacapsaicin AUC' → ng·h/mL (from the popPK convention: 'The provided text defines AUC but states no unit. ng·h/mL is conventional for plasma concentration–time AUC, and is cons')
- implicit units: 'CA-101 Cmax' → ng/mL (from the popPK convention: 'The provided text defines Cmax but states no unit. ng/mL is conventional for plasma concentration, and is consistent wit')
- implicit units: 'CA-101 AUC' → ng·h/mL (from the popPK convention: 'The provided text defines AUC but states no unit. ng·h/mL is conventional for plasma concentration–time AUC, and is cons')
- implicit units: 'Capsaicin Cmax' → ng/mL (from the popPK convention: 'The provided text defines Cmax but states no unit. ng/mL is conventional for plasma concentration, and is consistent wit')
- implicit units: 'Capsaicin AUC' → ng·h/mL (from the popPK convention: 'The provided text defines AUC but states no unit. ng·h/mL is conventional for plasma concentration–time AUC, and is cons')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=capsaicin
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'male' subgroup of Knotts_2022 (paper reports 2 populations: female, male)
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 0 linked by role; re-tagged parent→CA-101 ×8, parent→capsaicin ×8
- molar mass: no plausible PubChem entry for 'CA-101' ('cyclic urea') — left in mass units
- molar mass: none found for 'CA-101' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Hutson_2022's review values (primary lacked it)

**Extraction notes:**
- table Knotts_2022_table_5: units_need_context
- transposed table Knotts_2022_table_5: logical view retains original source coordinates
- LLM selected parameter table(s) 5

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Knotts_2022_table_5:row0:col2', 'Knotts_2022_table_5:row1:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Knotts_2022_table_5:row0:col4', 'Knotts_2022_table_5:row1:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Knotts_2022_table_5:row0:col6', 'Knotts_2022_table_5:row1:col6'] |
| C5_dimension_Q83 | pass | [time] |  | ['Hutson_2022:review'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Knotts_2022_table_5:row0:col3', 'Knotts_2022_table_5:row1:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Knotts_2022_table_5:row0:col5', 'Knotts_2022_table_5:row1:col5'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Knotts_2022_table_5:row0:col7', 'Knotts_2022_table_5:row1:col7'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['unknown', 'unknown'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcapsaicin%5D%20Capsaicin_Knotts2022_male&amp;body=Drug%3A%20capsaicin%0ARecord%3A%20Capsaicin_Knotts2022_male%0APaper%3A%20Knotts_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_capsaicin%2FCapsaicin_Knotts2022_male%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:37 UTC</sub>
