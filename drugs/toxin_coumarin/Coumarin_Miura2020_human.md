<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Coumarin&quot;,&quot;href&quot;:&quot;drugs/toxin_coumarin/&quot;},{&quot;label&quot;:&quot;Miura_2020 \u00b7 human&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Coumarin — `Coumarin_Miura2020_human`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.90).">human + animal</span>

> The coumarin model record was rejected because it lacks kinetic quantities and contains unreachable orphan metabolites.

<div class="pk-model-meta" hidden drug="Coumarin" model-id="Coumarin_Miura2020_human" status="rejected" stale="false" population="Humans (modeled; parameters extrapolated from rat data)" measured-compound="Coumarin" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Miura T, Kamiya Y, Hina S, Kobayashi Y, Murayama N, Shimizu M et al. Metabolic profiles of coumarin in human plasma extrapolated from a rat data set with a simplified physiologically based pharmacokinetic model. The Journal of toxicological sciences 45(11):695–700 (2020).
  ·  DOI: [10.2131/jts.45.695](https://doi.org/10.2131/jts.45.695)

## Population and dosing

**Population:** Humans (modeled; parameters extrapolated from rat data) · condition Virtual oral administration; dietary exposure modeled · age group adult.

**Dosing:** 60.2 mg, oral, single.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.90).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted, plus 10 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_coumarin kabs_coumarin theta_q61_category_coumarin theta_q3_hepatic_coumarin theta_q25_hepatic_coumarin theta_q26_renal_coumarin theta_q63_category_o_hydroxyphenylacetic_acid theta_q63_category_7_hydroxycoumarin theta_q22_hepatic_o_hydroxyphenylacetic_acid theta_q22_hepatic_7_hydroxycoumarin theta_q22_renal_o_hydroxyphenylacetic_acid theta_q22_renal_7_hydroxycoumarin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fraction absorbed × intestinal availability | Fab | 0.837 |  |
| Absorption rate constant | kabs | 3.76 | 1/h |
| theta_q61_category | theta_q61_category | 245 |  |
| theta_q3_hepatic | theta_q3_hepatic | 5150 |  |
| theta_q25_hepatic | theta_q25_hepatic | 92.4 |  |
| theta_q26_renal | theta_q26_renal | 0.967 |  |
| theta_q63_category | theta_q63_category | 205 |  |
| theta_q63_category | theta_q63_category | 272 |  |
| theta_q22_hepatic | theta_q22_hepatic | 11300 |  |
| theta_q22_hepatic | theta_q22_hepatic | 12400 |  |
| theta_q22_renal | theta_q22_renal | 6.52 |  |
| theta_q22_renal | theta_q22_renal | 6.73 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_coumarin/Coumarin_Miura2020_human/Coumarin_Miura2020_human_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.90).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The coumarin model record was rejected because it lacks kinetic quantities and contains unreachable orphan metabolites.**

The extracted parameters consist only of covariate effects (e.g., 245, 5150) and bioavailability (0.837), with no clearance, volume, or half-life. The metabolites 7-hydroxycoumarin and o-hydroxyphenylacetic acid are flagged as unreachable compartments with no path from the dose. Consequently, the record describes an exposure outcome rather than a fitted pharmacokinetic model. Extracted — coumarin: Fab 0.837, kabs 3.76 1/h.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fraction absorbed × intestinal availability | `Q40` · Fab | 0.837 |  | 0.837 |  |  | llm_confirmed (0.6) | Miura_2020_table_p4_2:row0:col3 |
| Absorption rate constant | `Q49` · kabs | 3.76 | 1/h | 0.001044 | 1/s | 1/h | exact (1) | Miura_2020_table_p4_2:row1:col3 |
| theta_q61_category | `Q900` · theta_q61_category | 245 |  |  |  |  |  | Miura_2020_table_p4_2:row2:col3 |
| theta_q3_hepatic | `Q900` · theta_q3_hepatic | 5150 |  |  |  |  |  | Miura_2020_table_p4_2:row3:col3 |
| theta_q25_hepatic | `Q900` · theta_q25_hepatic | 92.4 |  |  |  |  |  | Miura_2020_table_p4_2:row4:col3 |
| theta_q26_renal | `Q900` · theta_q26_renal | 0.967 |  |  |  |  |  | Miura_2020_table_p4_2:row5:col3 |
| theta_q63_category | `Q900` · theta_q63_category | 205 |  |  |  |  |  | Miura_2020_table_p4_2:row6:col3 |
| theta_q63_category | `Q900` · theta_q63_category | 272 |  |  |  |  |  | Miura_2020_table_p4_2:row7:col3 |
| theta_q22_hepatic | `Q900` · theta_q22_hepatic | 11300 |  |  |  |  |  | Miura_2020_table_p4_2:row8:col3 |
| theta_q22_hepatic | `Q900` · theta_q22_hepatic | 12400 |  |  |  |  |  | Miura_2020_table_p4_2:row9:col3 |
| theta_q22_renal | `Q900` · theta_q22_renal | 6.52 |  |  |  |  |  | Miura_2020_table_p4_2:row12:col3 |
| theta_q22_renal | `Q900` · theta_q22_renal | 6.73 |  |  |  |  |  | Miura_2020_table_p4_2:row13:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- covariate category for V1 from footnote/prose kept as documentation only (['tab_1:footnote'])
- covariate hepatic for CL from footnote/prose kept as documentation only (['tab_1:footnote'])
- dropped value-less row: 'Hepatic clearance for o-hydroxyphenylacetic acid CL h_o-hydroxyphenylacetic acid'
- covariate effect for Q61 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q3 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q25 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q26 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q63 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q22 has no base parameter row (kept as unattached equation-variable)
- dropped duplicate covariate effect 'hepatic'/'' on Q22 — ambiguous identity (two shifts cannot share one category)
- implicit units: 'Absorption rate constant' → 1/h (from the popPK convention: 'No unit is stated for the absorption rate constant. Absorption rate constants are first-order rate constants and are con')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Coumarin
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'human' subgroup of Miura_2020 (paper reports 2 populations: human, rat)
- row roles (LLM): model_class=pbpk; 18/18 row label(s) assigned, 27 linked by role; re-tagged parent→o-hydroxyphenylacetic acid ×6, parent→7-hydroxycoumarin ×9, Coumarin→7-hydroxycoumarin ×2, Coumarin→o-hydroxyphenylacetic acid ×2
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Miura_2020_table_p4_2: units_need_context
- table Miura_2020_table_p4_2: unparsed_numeric_cell

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Miura_2020_table_p4_2:row1:col3'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['Metabolic ratio 0.9', 'Metabolic ratio 0.1'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoumarin%5D%20Coumarin_Miura2020_human&amp;body=Drug%3A%20coumarin%0ARecord%3A%20Coumarin_Miura2020_human%0APaper%3A%20Miura_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_coumarin%2FCoumarin_Miura2020_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 21:58 UTC</sub>
