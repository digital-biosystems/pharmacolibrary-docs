<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Industrial and workplace toxins&quot;,&quot;href&quot;:&quot;toxins/IND.md&quot;},{&quot;label&quot;:&quot;2,2&#x27;,3,3&#x27;,4,4&#x27;,5,5&#x27;,6,6&#x27;-Decabromobiphenyl&quot;,&quot;href&quot;:&quot;drugs/toxin_2233445566_decabromobiphenyl/&quot;},{&quot;label&quot;:&quot;Liu_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 2,2',3,3',4,4',5,5',6,6'-Decabromobiphenyl — `D_2233445566Decabromobiphenyl_Liu2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

> The record was rejected because no kinetic parameters exist; the abstract-only extraction yielded nonsensical values, including a negative internalization rate of -3.13 1/h.

<div class="pk-model-meta" hidden drug="2,2&#39;,3,3&#39;,4,4&#39;,5,5&#39;,6,6&#39;-Decabromobiphenyl" model-id="D_2233445566Decabromobiphenyl_Liu2025_reference" status="rejected" stale="false" population="marine planktonic food web (Chlorella sp., Brachionus plicatilis, Tigriopus japonicus)" measured-compound="decabromodiphenyl ether (BDE-209)" parameterization="mechanistic" topology="1C"></div>

## Citation
Liu Z, Tang X, Lv M, Li D, Zhang B, Li L et al. A toxicokinetic study of decabromodiphenyl ether (BDE-209) in marine planktonic food web-adsorption/absorption kinetics, biotransformation, transfer patterns along the food chain. Journal of hazardous materials 496:139467 (2025).
  ·  DOI: [10.1016/j.jhazmat.2025.139467](https://doi.org/10.1016/j.jhazmat.2025.139467)

## Population and dosing

**Population:** marine planktonic food web (Chlorella sp., Brachionus plicatilis, Tigriopus japonicus) · condition environmental exposure in laboratory food chain model.

> **Species: other animal.** This record comes from an animal study (other animal), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_decabromodiphenyl_ether_bde_209 kint_decabromodiphenyl_ether_bde_209"></div>

| label | parameter | value | unit |
|---|---|---|---|
| fast adsorption rate | kabs | 12.83 | 1/h |
| kdiff,2 | kint | -3.13 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_2233445566_decabromobiphenyl/D_2233445566Decabromobiphenyl_Liu2025_reference/D_2233445566Decabromobiphenyl_Liu2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because no kinetic parameters exist; the abstract-only extraction yielded nonsensical values, including a negative internalization rate of -3.13 1/h.**

The source was an exposure/outcome paper providing only summary statistics, not a fitted kinetic model, leading to the rejection for lacking valid kinetic quantities. The extracted internalization rate constant for decabromodiphenyl ether (BDE-209) is negative (-3.13 1/h), which is physically impossible for a first-order elimination process. Additionally, the absorption rate constant (12.83 1/h) was derived from abstract text rather than model fitting, rendering the parameter estimates unreliable. Extracted — decabromodiphenyl ether (BDE-209): kabs 12.8 1/h, kint -3.13 1/h.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| fast adsorption rate | `Q49` · kabs | 12.83 | 1/h | 0.003564 | 1/s | 1/h | llm (0.6) | Liu_2025:abstract |
| kdiff,2 | `Q334` · kint | -3.13 | 1/h | -0.0008694 | 1/s | 1/h | llm (0.6) | Liu_2025:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'ng h-1 cell-1' (kabs)
- dropped duplicate Q49 ('fast absorption rate', value 10.04) — already have one for this compound
- dropped unlinked row (NIL): 'kdiff,1' — extend the ontology if this is a real PK parameter (source ['Liu_2025:abstract'])
- unit_dimension_unknown: 'ng h-0.5 cell-1' (kint)
- dropped unlinked row (NIL): 'log BCF' — extend the ontology if this is a real PK parameter (source ['Liu_2025:abstract'])
- implicit units: 'fast adsorption rate' → 1/h (from the popPK convention: 'Priority 2: The parameter kabs is an absorption rate constant. In population PK, first-order rate constants are conventi')
- implicit units: 'kdiff,2' → 1/h (from the popPK convention: 'Priority 2: The parameter kint is described as a first-order internalisation (elimination) rate constant. In population ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=decabromodiphenyl ether (BDE-209)
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- molar mass: no plausible PubChem entry for 'decabromodiphenyl ether (BDE-209)' ('decabromodiphenyl ether (BDE-209)') — left in mass units
- molar mass: none found for 'decabromodiphenyl ether (BDE-209)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Liu_2025_metadata.yaml (5 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q334 | pass | 1 / [time] |  | ['Liu_2025:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Liu_2025:abstract'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B2233445566_decabromobiphenyl%5D%20D_2233445566Decabromobiphenyl_Liu2025_reference&amp;body=Drug%3A%202233445566_decabromobiphenyl%0ARecord%3A%20D_2233445566Decabromobiphenyl_Liu2025_reference%0APaper%3A%20Liu_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_2233445566_decabromobiphenyl%2FD_2233445566Decabromobiphenyl_Liu2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 10:08 UTC</sub>
