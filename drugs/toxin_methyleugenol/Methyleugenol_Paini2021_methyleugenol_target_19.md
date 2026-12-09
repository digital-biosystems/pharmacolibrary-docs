<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Methyleugenol&quot;,&quot;href&quot;:&quot;drugs/toxin_methyleugenol/&quot;},{&quot;label&quot;:&quot;Paini_2021 \u00b7 methyleugenol_target_19&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Methyleugenol_Schecter2004_reference&quot;,&quot;label&quot;:&quot;Schecter_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_methyleugenol/Methyleugenol_Schecter2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Methyleugenol — `Methyleugenol_Paini2021_methyleugenol_target_19`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Methyleugenol model rejected for lacking kinetic parameters, incorrect topology, and a molecular weight mismatch.

<div class="pk-model-meta" hidden drug="Methyleugenol" model-id="Methyleugenol_Paini2021_methyleugenol_target_19" status="rejected" stale="false" population="human" measured-compound="Methyleugenol" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Paini A, Worth A, Kulkarni S, Ebbrell D, Madden J. Assessment of the predictive capacity of a physiologically based kinetic model using a read-across approach. Computational toxicology (Amsterdam, Netherlands) 18:100159 (2021).
  ·  DOI: [10.1016/j.comtox.2021.100159](https://doi.org/10.1016/j.comtox.2021.100159)

## Population and dosing

**Population:** human · condition chronic dietary exposure · age group adult.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_1_hydroxymethyleugenol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| MW/ Hydroxyl metabolite MW | MW | 3.03 | g/mol |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_methyleugenol/Methyleugenol_Paini2021_methyleugenol_target_19/Methyleugenol_Paini2021_methyleugenol_target_19_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.375). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Methyleugenol model rejected for lacking kinetic parameters, incorrect topology, and a molecular weight mismatch.**

The record contains no half-life, rate constant, volume, or clearance, as it is an exposure paper. The second reader identified the metabolism pathways as incorrect, arguing all metabolites form directly from methyleugenol rather than in series. Additionally, the molecular weight for 1'-hydroxymethyleugenol was recorded as 3.03 g/mol, but the second reader read it as 3.47 g/mol. Extracted — 1'-hydroxymethyleugenol: MW 3.03 g/mol.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has methyleugenol → 1'-hydroxymethyleugenol (metabolism); 1'-hydroxymethyleugenol → 1'-sulfooxymethyleugenol (metabolism); 1'-hydroxymethyleugenol → 1'-glucuronidymethyleugenol (metabolism), the second reading methyleugenol → 1′-hydroxy-methyleugenol (phase i oxidation); methyleugenol → sulfooxy-methyleugenol (phase ii sulfation); methyleugenol → glucuronide-methyleugenol (phase ii glucuronidation) …; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| MW/ Hydroxyl metabolite MW | `Q374` · MW | 3.03 | g/mol | g/mol | llm_confirmed (0.6) | t0010:row3:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Vmax/Km' — extend the ontology if this is a real PK parameter (source ['t0010:row3:col2'])
- unit_dimension_mismatch: 'Partition coefficient (PC)' → Q410 (unit '[length]' vs ontology 'dimensionless') — route to review
- 'Partition coefficient (PC)' left out of the parameters: its unit 'PC' cannot be Q410 (Kp) — see dimension_conflicts
- implicit units: 'MW/ Hydroxyl metabolite MW' → g/mol (from the popPK convention: 'MW stands for Molecular Weight. In the context of PBK models and general chemical science, molecular weight is conventio')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Methyleugenol
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- status held at "Needs review" — not promoted
- population split: 'methyleugenol target [19]' subgroup of Paini_2021 (paper reports 5 populations: average similarity score (knime workflow), estragole source [14], [15], [20], [24], methyleugenol target [19], safrole [16], value)
- row roles (LLM): model_class=pbpk; 21/21 row label(s) assigned, 2 linked by role; re-tagged Estragole→1'-hydroxymethyleugenol ×1, parent→1'-hydroxymethyleugenol ×1, parent→Estragole ×2, parent→Safrole ×2
- molar mass: no plausible PubChem entry for "1'-sulfooxymethyleugenol" ("1'-sulfooxymethyleugenol") — left in mass units
- molar mass: no plausible PubChem entry for "1'-glucuronidymethyleugenol" ("1'-glucuronidymethyleugenol") — left in mass units
- molar mass: none found for "1'-sulfooxymethyleugenol" — its concentrations stay mass-only
- molar mass: none found for "1'-glucuronidymethyleugenol" — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)

**Extraction notes:**
- table t0010: units_need_context
- table t0010: unparsed_numeric_cell
- transposed table t0010: logical view retains original source coordinates
- table Paini_2021_table_1: missing_unit_binding
- table Paini_2021_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (11 record(s))
- table Paini_2021_table_3: unbound_uncertainty
- table Paini_2021_table_3: units_need_context
- companion parameter table 3 transcribed (14 record(s))
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.375 (3/8 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['methyleugenol', "1'-hydroxymethyleugenol", 'metabolism'], ["1'-hydroxymethyleugenol", "1'-sulfooxymethyleugenol", 'metabolism'], ["1'-hydroxymethyleugenol", "1'-glucuronidymethyleugenol", 'metabolism']] | [['methyleugenol', '1′-hydroxy-methyleugenol', 'phase i oxidation'], ['methyleugenol', 'sulfooxy-methyleugenol', 'phase ii sulfation'], ['methyleugenol', 'glucuronide-methyleugenol', 'phase ii glucuronidation'], ['methyleugenol', '3,4-dimethoxyphenyl-2-propen-1-ol (3dmpoh)', 'phase i oxidation'], ['methyleugenol', '2-hydroxy-4,5-dimethoxyallylbenzene (2hdme)', 'phase i oxidation']] | mismatch |
| `gpt-oss-120b` | `parameters[mw/ hydroxyl metabolite mw].value` | 3.03 | 3.47 | mismatch |
| `gpt-oss-120b` | `parameters[vmax/km]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmax/km]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmax/km]` |  |  | only_one_extracted |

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
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['t0010:row3:col1'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethyleugenol%5D%20Methyleugenol_Paini2021_methyleugenol_target_19&amp;body=Drug%3A%20methyleugenol%0ARecord%3A%20Methyleugenol_Paini2021_methyleugenol_target_19%0APaper%3A%20Paini_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_methyleugenol%2FMethyleugenol_Paini2021_methyleugenol_target_19%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 00:40 UTC</sub>
