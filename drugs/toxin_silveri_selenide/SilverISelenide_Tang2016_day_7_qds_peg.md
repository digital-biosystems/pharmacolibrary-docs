<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Silver(I) selenide&quot;,&quot;href&quot;:&quot;drugs/toxin_silveri_selenide/&quot;},{&quot;label&quot;:&quot;Tang_2016 \u00b7 day_7_qds_peg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SilveriSelenide_Tang2016_reference&quot;,&quot;label&quot;:&quot;Tang_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silveri_selenide/SilveriSelenide_Tang2016_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Silver(I) selenide — `SilverISelenide_Tang2016_day_7_qds_peg`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper).

<div class="pk-model-meta" hidden drug="Silver(I) selenide" model-id="SilverISelenide_Tang2016_day_7_qds_peg" status="rejected" stale="false" population="Male CD-1 (ICR) mice" measured-compound="Silver(I) selenide quantum dots (Ag2Se QDs-PEG)" parameterization="mechanistic" topology="1C"></div>

## Citation
Tang H, Yang ST, Yang YF, Ke DM, Liu JH, Chen X et al. Blood Clearance, Distribution, Transformation, Excretion, and Toxicity of Near-Infrared Quantum Dots Ag2Se in Mice. ACS applied materials & interfaces 8(28):17859–17869 (2016).
  ·  DOI: [10.1021/acsami.6b05057](https://doi.org/10.1021/acsami.6b05057)

## Population and dosing

**Population:** Male CD-1 (ICR) mice · condition healthy · age group adult.

**Dosing:** 8 µmol/kg, iv, single.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ct_silver_i_selenide_quantum_dots_ag2se_qds_peg"></div>

| label | parameter | value | unit |
|---|---|---|---|
| GLB (g/L) | Ct | 19.96 | g/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_silveri_selenide/SilverISelenide_Tang2016_day_7_qds_peg/SilverISelenide_Tang2016_day_7_qds_peg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper).**

Extracted — silveri selenide: Ct 20 g/L.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| GLB (g/L) | `Q75` · Ct | 19.96 | g/L | 19.96 | kg/m3 | g/l | llm (0.6) | Tang_2016_table_4:row4:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'CR (µmol/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row0:col2'])
- dropped unlinked row (NIL): 'TBIL (µmol/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row1:col2'])
- dropped unlinked row (NIL): 'TP (g/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row2:col2'])
- dropped unlinked row (NIL): 'ALB (g/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row3:col2'])
- dropped unlinked row (NIL): 'A/G' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row5:col2'])
- dropped unlinked row (NIL): 'ALT (U/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row6:col2'])
- dropped unlinked row (NIL): 'ALP (U/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row7:col2'])
- dropped unlinked row (NIL): 'BUN (mmol/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row8:col2'])
- dropped unlinked row (NIL): 'UA (µmol/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row9:col2'])
- dropped unlinked row (NIL): 'GLU (mmol/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row10:col2'])
- dropped unlinked row (NIL): 'AST (U/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row11:col2'])
- dropped unlinked row (NIL): 'LDH (U/L)' — extend the ontology if this is a real PK parameter (source ['Tang_2016_table_4:row12:col2'])
- table mostly unlinked (12/13 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Silver(I) selenide quantum dots (Ag2Se QDs-PEG)
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'day 7: qds-peg' subgroup of Tang_2016 (paper reports 4 populations: day 28: control, day 28: qds-peg, day 7: control, day 7: qds-peg)
- row roles (LLM): model_class=noncompartmental; 18/18 row label(s) assigned, 0 linked by role
- molar mass: no plausible PubChem entry for 'Ag2Se QDs-PEG' ('Ag2Se QDs-PEG') — left in mass units
- molar mass: no plausible PubChem entry for 'Silver(I) selenide quantum dots (Ag2Se QDs-PEG)' ('Silver(I) selenide quantum dots (Ag2Se QDs-PEG)') — left in mass units
- molar mass: none found for 'Ag2Se QDs-PEG' — its concentrations stay mass-only
- molar mass: none found for 'Silver(I) selenide quantum dots (Ag2Se QDs-PEG)' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Tang_2016_table_1: unbound_uncertainty
- companion parameter table 1 transcribed (10 record(s))
- LLM selected parameter table(s) 1

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q75 | pass | [mass] / [length] ** 3 |  | ['Tang_2016_table_4:row4:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsilveri_selenide%5D%20SilverISelenide_Tang2016_day_7_qds_peg&amp;body=Drug%3A%20silveri_selenide%0ARecord%3A%20SilverISelenide_Tang2016_day_7_qds_peg%0APaper%3A%20Tang_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_silveri_selenide%2FSilverISelenide_Tang2016_day_7_qds_peg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-08 23:20 UTC</sub>
