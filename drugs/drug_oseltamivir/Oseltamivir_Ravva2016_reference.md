<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;oseltamivir&quot;,&quot;href&quot;:&quot;drugs/drug_oseltamivir/&quot;},{&quot;label&quot;:&quot;Ravva_2016_ACoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Oseltamivir_Lin2012_reference&quot;,&quot;label&quot;:&quot;Lin_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oseltamivir/Oseltamivir_Lin2012_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# oseltamivir — `Oseltamivir_Ravva2016_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> No volume or clearance — not a compartmental population PK model; parameter(s) whose unit cannot belong to their code left out: '2.9-128' None kg ≠ Q374.

<div class="pk-model-meta" hidden drug="oseltamivir" model-id="Oseltamivir_Ravva2016_reference" status="rejected" stale="false" population="neonates to young adult patients with normal renal function" measured-compound="oseltamivir" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Patanjali Ravva, Stefan Sturm, Neil John Parrott, Rajinder Bhardwaj, Barry Clinch, Leonid Gibiansky. Mechanistic Population Pharmacokinetics of Oseltamivir in neonates to young adult patients with normal renal function (2016).

## Population and dosing

**Population:** neonates to young adult patients with normal renal function · condition normal renal function · age group mixed · n = 436.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kout_peripheral_oseltamivir equation_variable_oseltamivir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 346 | kout_peripheral | 346 | 1/h |
| c | equation variable | 2.35 | sigmoidicity parameters |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_oseltamivir/Oseltamivir_Ravva2016_reference/Oseltamivir_Ravva2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.273). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No volume or clearance — not a compartmental population PK model; parameter(s) whose unit cannot belong to their code left out: '2.9-128' None kg ≠ Q374.**

The paper reports no distribution volume and no clearance or elimination rate; it is an exposure/outcome paper. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — oseltamivir: kout_peripheral 346 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has oseltamivir, the second reading oseltamivir carboxylate; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 346 | `Q346` · kout_peripheral | 346 | 1/h | 0.09611 | 1/s | 1/h | llm (0.6) | Ravva_2016_ACoP:abstract |
| c | `Q900` · equation variable | 2.35 | sigmoidicity parameters |  |  | s·igmoidicity·parameters | llm (0.6) | Ravva_2016_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CLM,AGE | Q351 | llm_confirmed |

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): '3100' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- dropped unlinked row (NIL): '3560' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- dropped unlinked row (NIL): '436' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- dropped unlinked row (NIL): '13' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- dropped unlinked row (NIL): '2 weeks-40 years' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- dropped unlinked row (NIL): 'PMA[38.6 weeks' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- unit_dimension_mismatch: '2.9-128' → Q374 (unit '[mass]' vs ontology '[mass] / [substance]') — route to review
- '2.9-128' left out of the parameters: its unit 'kg' cannot be Q374 (MW) — see dimension_conflicts
- dropped unlinked row (NIL): '90' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- dropped unlinked row (NIL): 'WT C 43 kg' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract'])
- covariate category for CL from footnote/prose kept as documentation only (['Ravva_2016_ACoP:abstract'])
- unit_dimension_unknown: 'PMA' (CLm/F)
- unit_dimension_unknown: 'sigmoidicity parameters' (equation variable)
- dropped unlinked row (NIL): 'doses' — extend the ontology if this is a real PK parameter (source ['Ravva_2016_ACoP:abstract', 'Ravva_2016_ACoP:abstract'])
- implicit units: '346' → 1/h (from the popPK convention: 'First-order rate constants in population pharmacokinetics are standardly reported in reciprocal time (1/h). The value 34')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=oseltamivir
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — other model — not a compartmental parent–metabolite model
- amount-only peripheral compartment: a peripheral output rate (kout_peripheral) is present with no reported volume — model its AMOUNT; concentration is not identifiable without an assumed volume
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 15/15 row label(s) assigned, 2 linked by role; re-tagged oseltamivir→parent ×2, oseltamivir→oseltamivir carboxylate ×3
- molar mass: none of 1 PubChem candidate(s) is 'oseltamivir carboxylate' (LLM) — left in mass units
- molar mass: none found for 'oseltamivir carboxylate' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Ravva_2016_ACoP_metadata.yaml (16 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.273 (3/11 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[346]` | 346 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[c]` | 2.35 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 197 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 27.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm,age]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[oc concentrations]` |  | 3560 | only_one_extracted |
| `gpt-oss-120b` | `parameters[op concentrations]` |  | 3100 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | oseltamivir | oseltamivir carboxylate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q346 | pass | 1 / [time] |  | ['Ravva_2016_ACoP:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boseltamivir%5D%20Oseltamivir_Ravva2016_reference&amp;body=Drug%3A%20oseltamivir%0ARecord%3A%20Oseltamivir_Ravva2016_reference%0APaper%3A%20Ravva_2016_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oseltamivir%2FOseltamivir_Ravva2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 01:08 UTC</sub>
