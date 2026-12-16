<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Trimethylamine N-oxide&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine_n_oxide/&quot;},{&quot;label&quot;:&quot;Zimmer_2026 \u00b7 after_intervention&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TrimethylamineNOxide_Nnane2001_reference&quot;,&quot;label&quot;:&quot;Nnane_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine_n_oxide/TrimethylamineNOxide_Nnane2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trimethylamine N-oxide — `TrimethylamineNOxide_Zimmer2026_after_intervention`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record contains only a renal clearance value for trimethylamine N-oxide, lacking half-life, volume, or exposure data required for a kinetic model.

<div class="pk-model-meta" hidden drug="Trimethylamine N-oxide" model-id="TrimethylamineNOxide_Zimmer2026_after_intervention" status="rejected" stale="false" population="patients with Type-2 diabetes" measured-compound="Trimethylamine N-oxide" parameterization="mechanistic" topology="1C"></div>

## Citation
Zimmer KB, Gessner A, Kannenkeril D, Bosch A, Ströbel A, Schmieder RE et al. Effects of SGLT-2 Inhibitors on Plasma Concentrations and Renal Clearance of the Risk Marker Trimethylamine-N-Oxide in Patients With Type-2 Diabetes. Endocrinology, diabetes & metabolism 9(6):e70318 (2026).
  ·  DOI: [10.1002/edm2.70318](https://doi.org/10.1002/edm2.70318)

## Population and dosing

**Population:** patients with Type-2 diabetes · condition Type 2 diabetes · age group adult · n = 123.

**Dosing:** 10, 25 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed SGLT-2 inhibitors (empagliflozin/dapagliflozin), measured Trimethylamine N-oxide.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clr_trimethylamine_n_oxide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Renal Clearance (mL/min) | CLR | 83.9 | mL/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trimethylamine_n_oxide/TrimethylamineNOxide_Zimmer2026_after_intervention/TrimethylamineNOxide_Zimmer2026_after_intervention_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record contains only a renal clearance value for trimethylamine N-oxide, lacking half-life, volume, or exposure data required for a kinetic model.**

The extraction identified renal clearance as 83.9 mL/min but failed to extract any rate constants, half-lives, or volumes of distribution. Consequently, the record was classified as an exposure or outcome paper rather than a kinetic model record. The second reader also disagreed on the presence of dose compound and primary analyte fields, leaving the parameter set incomplete. Extracted — trimethylamine n oxide: CLR 83.9 mL/min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has SGLT-2 inhibitors (empagliflozin/dapagliflozin), the second reading none; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Renal Clearance (mL/min) | `Q26` · CLR | 83.9 | mL/min | 1.398e-06 | m3/s | ml/min | qualified_clearance_head (0.9) | edm270318-tbl-0002:row4:col3, edm270318-tbl-0002:row10:col3, edm270318-tbl-0002:row16:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Plasma TMAO (μmol/L)'; source reconciliation required
- table representations disagree for 'Amount excreted in 24 h urine (μmol)'; source reconciliation required
- table representations disagree for 'Renal Clearance (mL/min)'; source reconciliation required
- table representations disagree for 'eGFR (mL/min/1.73m2)'; source reconciliation required
- table representations disagree for '24 h urine volume (L)'; source reconciliation required
- table representations disagree for '24 h urine volume (l)'; source reconciliation required
- unit_dimension_mismatch: 'Plasma TMAO (μmol/L)' → Q75 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Plasma TMAO (μmol/L)' left out of the parameters: its unit 'μmol/L' cannot be Q75 (Ct) — see dimension_conflicts
- unit_dimension_mismatch: 'Amount excreted in 24 h urine (μmol)' → Q91 (unit '[substance]' vs ontology '[mass]') — route to review
- 'Amount excreted in 24 h urine (μmol)' left out of the parameters: its unit 'μmol' cannot be Q91 (Ae ) — see dimension_conflicts
- dropped unlinked row (NIL): 'eGFR (mL/min/1.73m2)' — extend the ontology if this is a real PK parameter (source ['edm270318-tbl-0002:row5:col3', 'edm270318-tbl-0002:row11:col3', 'edm270318-tbl-0002:row17:col3'])
- dropped unlinked row (NIL): '24 h urine volume (L)' — extend the ontology if this is a real PK parameter (source ['edm270318-tbl-0002:row6:col3', 'edm270318-tbl-0002:row18:col3'])
- dropped unlinked row (NIL): '24 h urine volume (l)' — extend the ontology if this is a real PK parameter (source ['edm270318-tbl-0002:row12:col3'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Trimethylamine N-oxide
- status held at "Needs review" — not promoted
- population split: 'after intervention' subgroup of Zimmer_2026 (paper reports 3 populations: after intervention, after placebo, at baseline)
- molar mass: none found for 'Trimethylamine N-oxide' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table edm270318-tbl-0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (2/6 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[24 h urine volume]` |  | 0.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal clearance]` | 83.9 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | SGLT-2 inhibitors (empagliflozin/dapagliflozin) |  | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Trimethylamine N-oxide |  | mismatch |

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
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['edm270318-tbl-0002:row4:col3', 'edm270318-tbl-0002:row10:col3', 'edm270318-tbl-0002:row16:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethylamine_n_oxide%5D%20TrimethylamineNOxide_Zimmer2026_after_intervention&amp;body=Drug%3A%20trimethylamine_n_oxide%0ARecord%3A%20TrimethylamineNOxide_Zimmer2026_after_intervention%0APaper%3A%20Zimmer_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimethylamine_n_oxide%2FTrimethylamineNOxide_Zimmer2026_after_intervention%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 21:53 UTC</sub>
