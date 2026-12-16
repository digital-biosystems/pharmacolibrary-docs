<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Mercuric chloride&quot;,&quot;href&quot;:&quot;drugs/toxin_mercuric_chloride/&quot;},{&quot;label&quot;:&quot;Schultz_1996 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MercuricChloride_KomstaSzumska1984_reference&quot;,&quot;label&quot;:&quot;Komsta-Szumska_1984_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_mercuric_chloride/MercuricChloride_KomstaSzumska1984_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MercuricChloride_Sundberg1998_reference&quot;,&quot;label&quot;:&quot;Sundberg_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_mercuric_chloride/MercuricChloride_Sundberg1998_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Mercuric chloride — `MercuricChloride_Schultz1996_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q65 unit ml/g ([length] ** 3 / [mass]) vs [length] ** 3; Q22 unit ml/day/g ([length] ** 3 / [time] / [mass]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="Mercuric chloride" model-id="MercuricChloride_Schultz1996_reference" status="rejected" stale="false" population="channel catfish (Ictalurus punctatus)" measured-compound="Mercury (203Hg)" parameterization="mechanistic" topology="1C"></div>

## Citation
Schultz IR, Peters EL, Newman MC. Toxicokinetics and disposition of inorganic mercury and cadmium in channel catfish after intravascular administration. Toxicology and applied pharmacology 140(1):39–50 (1996).
  ·  DOI: [10.1006/taap.1996.0195](https://doi.org/10.1006/taap.1996.0195)

## Population and dosing

**Population:** channel catfish (Ictalurus punctatus) · condition intravascular administration.

**Dosed compound ≠ measured compound:** dosed Mercuric chloride, measured Mercury (203Hg).

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vss_mercury_203hg cl_mercury_203hg t1_2_mercury_203hg"></div>

| label | parameter | value | unit |
|---|---|---|---|
| steady-state volume of distribution (Hg) | Vss | 13.8 | ml/g |
| total body clearance (Hg) | CL | 0.021 | ml/day/g |
| biological half-life (t1/2, beta) (Hg) | t1/2β | 722 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_mercuric_chloride/MercuricChloride_Schultz1996_reference/MercuricChloride_Schultz1996_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q65 unit ml/g ([length] ** 3 / [mass]) vs [length] ** 3; Q22 unit ml/day/g ([length] ** 3 / [time] / [mass]) vs [length] ** 3 / [time].**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is mercuric chloride's own; they describe Mercury (203Hg). Extracted — Mercury (203Hg): Vss 13.8 ml/g, CL 0.021 ml/day/g, t1/2β 722 days.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| steady-state volume of distribution (Hg) | `Q65` · Vss | 13.8 | ml/g | 0.966 | m3 | ml/g | llm_corrected (0.6) | Schultz_1996:abstract |
| total body clearance (Hg) | `Q22` · CL | 0.021 | ml/day/g | 1.701e-08 | m3/s | ml/(d·g) | llm_confirmed (0.6) | Schultz_1996:abstract |
| biological half-life (t1/2, beta) (Hg) | `Q60` · t1/2β | 722 | days | 6.238e+07 | s | d | half_life_rule (0.95) | Schultz_1996:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'steady-state volume of distribution (Hg)' → Q65 (unit '[length] ** 3 / [mass]' vs ontology '[length] ** 3') — route to review
- unit_dimension_mismatch: 'steady-state volume of distribution (Cd)' → Q65 (unit '[length] ** 3 / [mass]' vs ontology '[length] ** 3') — route to review
- dropped duplicate Q65 ('steady-state volume of distribution (Cd)', value 41.4) — already have one for this compound
- unit_dimension_mismatch: 'total body clearance (Hg)' → Q22 (unit '[length] ** 3 / [time] / [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'total body clearance (Cd)' → Q22 (unit '[length] ** 3 / [time] / [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q22 ('total body clearance (Cd)', value 0.0031) — already have one for this compound
- dropped duplicate Q60 ('biological half-life (t1/2, beta) (Cd)', value 9627) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Mercury (203Hg)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- molar mass: none found for 'Mercury (203Hg)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures 'Mercury (203Hg)', not mercuric_chloride — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Schultz_1996_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | fail | [length] ** 3 / [time] | ml/day/g ([length] ** 3 / [time] / [mass]) | ['Schultz_1996:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Schultz_1996:abstract'] |
| C5_dimension_Q65 | fail | [length] ** 3 | ml/g ([length] ** 3 / [mass]) | ['Schultz_1996:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.021 | ['Schultz_1996:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0612 L/h | ['Schultz_1996:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 966 L | ['Schultz_1996:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmercuric_chloride%5D%20MercuricChloride_Schultz1996_reference&amp;body=Drug%3A%20mercuric_chloride%0ARecord%3A%20MercuricChloride_Schultz1996_reference%0APaper%3A%20Schultz_1996%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_mercuric_chloride%2FMercuricChloride_Schultz1996_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 13:22 UTC</sub>
