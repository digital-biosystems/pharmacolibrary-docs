<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Adapalene&quot;,&quot;href&quot;:&quot;drugs/toxin_adapalene/&quot;},{&quot;label&quot;:&quot;Matharoo_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Adapalene — `Adapalene_Matharoo2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.60).">human + animal</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q410 unit L/S ([length] ** 3 / [time]) vs dimensionless.

<div class="pk-model-meta" hidden drug="Adapalene" model-id="Adapalene_Matharoo2025_reference" status="rejected" stale="false" population="adults with acne (Fitzpatrick phototypes II to VI)" measured-compound="Adapalene" parameterization="mechanistic" topology="1C"></div>

## Citation
Matharoo NS, Garimella HT, Truong TM, Badeti S, Cui JX, Talluri SR et al. A Mechanistic Physiologically Based Pharmacokinetic/Pharmacodynamic Modeling Approach Informed by In Vitro and Clinical Studies for Topical Administration of Adapalene Gels. Pharmaceutics 17(9) (2025).
  ·  DOI: [10.3390/pharmaceutics17091108](https://doi.org/10.3390/pharmaceutics17091108)

## Population and dosing

**Population:** adults with acne (Fitzpatrick phototypes II to VI) · condition acne vulgaris (topical treatment, healthy volunteers) · age group adult · n = 6.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.60).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tlag_adapalene kp_adapalene"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Lag Time [hrs] [Calibrated] | tlag | 4.5 | hrs |
| Kp(L/S) | Kp | 1.0 | L/S |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_adapalene/Adapalene_Matharoo2025_reference/Adapalene_Matharoo2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="a second model re-read this paper; the two readings agree on 0.0 of the compared fields. Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.60).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q410 unit L/S ([length] ** 3 / [time]) vs dimensionless.**

A reported unit could not be converted (Kp), so that value has no SI equivalent. Extracted — adapalene: tlag 4.5 hrs, Kp 1 L/S.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Lag Time [hrs] [Calibrated] | `Q83` · tlag | 4.5 | hrs | 1.62e+04 | s | h | llm_confirmed (0.6) | pharmaceutics-17-01108-t0A1:row4:col1, pharmaceutics-17-01108-t0A1:row4:col2, pharmaceutics-17-01108-t0A1:row4:col3 |
| Kp(L/S) | `Q410` · Kp | 1.0 | L/S |  |  | l/s | exact (1) | pharmaceutics-17-01108-t0A1:row11:col1, pharmaceutics-17-01108-t0A1:row11:col2, pharmaceutics-17-01108-t0A1:row11:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Kp(L/S)' → Q410 (unit '[length] ** 3 / [time]' vs ontology 'dimensionless') — route to review
- unit_dimension_unknown: 'V/D' (Kp)
- dropped duplicate Q410 ('Kp(V/D) [Calibrated]', value '8.51') — already have one for this compound
- dropped value-less row: 'Kp'
- dropped value-less row: 'P'
- dropped value-less row: 'DP'
- dropped value-less row: 'CP'
- dropped value-less row: 'L'
- dropped value-less row: 'C'
- dropped value-less row: 'V'
- dropped value-less row: 'D'
- dropped value-less row: 'S'
- dropped value-less row: 'R'
- dropped value-less row: 'Horizontal'
- dropped value-less row: 'Vertical'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Adapalene
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- base model from table(s) without population columns (pharmaceutics-17-01108-t0A1, pharmaceutics-17-01108-t0A1:footnote); populations acnefree, differin, effaclar kept as separate records
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table pharmaceutics-17-01108-t0A1: unparsed_numeric_cell
- table Matharoo_2025_table_10: unparsed_numeric_cell
- companion parameter table 10 transcribed (3 record(s))
- table Matharoo_2025_table_11: unparsed_numeric_cell
- companion parameter table 11 transcribed (6 record(s))
- table Matharoo_2025_table_12: no_numeric_grid
- table Matharoo_2025_table_12: unparsed_numeric_cell
- companion parameter table 12 transcribed (0 record(s))
- LLM selected parameter table(s) 10, 11, 12

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q410 | fail | dimensionless | L/S ([length] ** 3 / [time]) | ['pharmaceutics-17-01108-t0A1:row11:col1', 'pharmaceutics-17-01108-t0A1:row11:col2', 'pharmaceutics-17-01108-t0A1:row11:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['pharmaceutics-17-01108-t0A1:row4:col1', 'pharmaceutics-17-01108-t0A1:row4:col2', 'pharmaceutics-17-01108-t0A1:row4:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Badapalene%5D%20Adapalene_Matharoo2025_reference&amp;body=Drug%3A%20adapalene%0ARecord%3A%20Adapalene_Matharoo2025_reference%0APaper%3A%20Matharoo_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_adapalene%2FAdapalene_Matharoo2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 10:22 UTC</sub>
