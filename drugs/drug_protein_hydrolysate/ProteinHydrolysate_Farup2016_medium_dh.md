<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Protein hydrolysate&quot;,&quot;href&quot;:&quot;drugs/drug_protein_hydrolysate/&quot;},{&quot;label&quot;:&quot;Farup_2016 \u00b7 medium_dh&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Protein hydrolysate — `ProteinHydrolysate_Farup2016_medium_dh`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Protein hydrolysate" model-id="ProteinHydrolysate_Farup2016_medium_dh" status="rejected" stale="false" population="healthy adults" measured-compound="total amino acids" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Farup J, Rahbek SK, Storm AC, Klitgaard S, Jørgensen H, Bibby BM et al. Effect of degree of hydrolysis of whey protein on in vivo plasma amino acid appearance in humans. SpringerPlus 5:382 (2016).
  ·  DOI: [10.1186/s40064-016-1995-x](https://doi.org/10.1186/s40064-016-1995-x)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult · n = 19.

**Dosing:** 20000 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed whey protein hydrolysate, measured total amino acids.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_total_amino_acids kabs_essential_amino_acids kabs_leucine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k 1 TAA† | kabs | 0.0594 |  |
| k 1 EAA† | kabs | 0.0338 |  |
| k 1 Leucine† | kabs | 0.0076 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_protein_hydrolysate/ProteinHydrolysate_Farup2016_medium_dh/ProteinHydrolysate_Farup2016_medium_dh_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has whey protein hydrolysate, the second reading unknown; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|
| k 1 TAA† | `Q49` · kabs | 0.0594 |  | exact (1) | Tab4:row1:col2 |
| k 1 EAA† | `Q49` · kabs | 0.0338 |  | exact (1) | Tab4:row2:col2 |
| k 1 Leucine† | `Q49` · kabs | 0.0076 |  | exact (1) | Tab4:row3:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- implicit units: 'k 1 TAA†' — the LLM proposed 'mol L-1 min-1', whose dimension does not fit Q49; left unset
- implicit units: 'k 1 EAA†' — the LLM proposed 'mol L-1 min-1', whose dimension does not fit Q49; left unset
- implicit units: 'k 1 Leucine†' — the LLM proposed 'mol L-1 min-1', whose dimension does not fit Q49; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=total amino acids
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- population split: 'medium dh' subgroup of Farup_2016 (paper reports 3 populations: high dh, low dh, medium dh)
- row roles (LLM): model_class=compartmental; 3/3 row label(s) assigned, 12 linked by role; re-tagged parent→total amino acids ×4, parent→essential amino acids ×4, parent→leucine ×4
- molar mass: no plausible PubChem entry for 'whey protein hydrolysate' ('whey protein hydrolysate') — left in mass units
- molar mass: no plausible PubChem entry for 'total amino acids' ('total amino acids') — left in mass units
- molar mass: no plausible PubChem entry for 'essential amino acids' ('essential amino acids') — left in mass units
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 2 PubChem candidate(s) is 'leucine' (LLM) — left in mass units
- molar mass: none found for 'whey protein hydrolysate' — its concentrations stay mass-only
- molar mass: none found for 'total amino acids' — its concentrations stay mass-only
- molar mass: none found for 'essential amino acids' — its concentrations stay mass-only
- molar mass: none found for 'leucine' — its concentrations stay mass-only

**Extraction notes:**
- table Tab4: units_need_context
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (3/9 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['whey protein hydrolysate', 'total amino acids', 'hydrolysis'], ['whey protein hydrolysate', 'essential amino acids', 'hydrolysis'], ['whey protein hydrolysate', 'leucine', 'hydrolysis']] | [['whey protein hydrolysate', 'total amino acids', 'hydrolysis'], ['casein protein', 'total amino acids', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[k 1 eaa]` | 0.0338 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k 1 leucine].parameter_id` | Q49 | Q51 | mismatch |
| `gpt-oss-120b` | `parameters[k 1 taa].parameter_id` | Q49 | Q47 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | whey protein hydrolysate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | total amino acids | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_unit_missing_Q49 | fail | 1 / [time] |  | ['Tab4:row1:col2'] |
| C5_unit_missing_Q49 | fail | 1 / [time] |  | ['Tab4:row2:col2'] |
| C5_unit_missing_Q49 | fail | 1 / [time] |  | ['Tab4:row3:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none', 'none'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprotein_hydrolysate%5D%20ProteinHydrolysate_Farup2016_medium_dh&amp;body=Drug%3A%20protein_hydrolysate%0ARecord%3A%20ProteinHydrolysate_Farup2016_medium_dh%0APaper%3A%20Farup_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_protein_hydrolysate%2FProteinHydrolysate_Farup2016_medium_dh%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 00:43 UTC</sub>
