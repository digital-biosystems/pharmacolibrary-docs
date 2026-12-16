<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aripiprazole lauroxil&quot;,&quot;href&quot;:&quot;drugs/drug_aripiprazole_lauroxil/&quot;},{&quot;label&quot;:&quot;Silva_2025 \u00b7 ar_l&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Aripiprazole lauroxil — `AripiprazoleLauroxil_Silva2025_ar_l`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Aripiprazole lauroxil" model-id="AripiprazoleLauroxil_Silva2025_ar_l" status="rejected" stale="false" population="healthy adults" measured-compound="aripiprazole" parameterization="mechanistic" topology="1C"></div>

## Citation
Silva DA, Le Merdy M, Mullin J, Malavia N, Alam K, Tsakalozou E et al. Mechanistic Modeling of Intramuscular Administration of a Long-acting Injectable Accounting for Tissue Response At the Depot Site. The AAPS journal 28(1):4 (2025).
  ·  DOI: [10.1208/s12248-025-01171-1](https://doi.org/10.1208/s12248-025-01171-1)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

**Dosing:** 2, 15, 20, 30 mg, oral, iv, single.

**Dosed compound ≠ measured compound:** dosed aripiprazole lauroxil, measured aripiprazole.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_aripiprazole fab_aripiprazole fu_tissue_aripiprazole tlag_aripiprazole fu_aripiprazole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Molecular mass (g/mol) | MW | 660.73 | g/mol |
| Fb, plasma (%) | Fab | 0.2 | % |
| Percent Unbound in Muscle Tissue (%) * | fu_tissue | 2.25E-06 |  |
| Lag Time (hr) | tlag | 0 | hr |
| Percent Unbound (%) | fu | 0.34245 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_aripiprazole_lauroxil/AripiprazoleLauroxil_Silva2025_ar_l/AripiprazoleLauroxil_Silva2025_ar_l_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.364). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has none, the second reading aripiprazole lauroxil → aripiprazole (hydrolysis); it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Molecular mass (g/mol) | `Q374` · MW | 660.73 | g/mol | 0.6607 |  | g/(m·ol) | exact (1) | Silva_2025_table_2:row1:col1 |
| Fb, plasma (%) | `Q40` · Fab | 0.2 | % | 0.002 |  | % | llm (0.6) | Silva_2025_table_2:row8:col1 |
| Percent Unbound in Muscle Tissue (%) * | `Q413` · fu_tissue | 2.25E-06 |  |  |  |  | llm_corrected (0.6) | Silva_2025_table_3:row5:col1 |
| Lag Time (hr) | `Q83` · tlag | 0 | hr | 0 | s | h | exact (1) | Silva_2025_table_3:row11:col1 |
| Percent Unbound (%) | `Q46` · fu | 0.34245 | % | 0.003424 |  | % | llm_confirmed (0.6) | Silva_2025_table_3:row15:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Log P' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row2:col1'])
- dropped unlinked row (NIL): 'Precipitation time (s)' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row4:col1'])
- dropped unlinked row (NIL): 'Solubility Factor' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row6:col1'])
- dropped unlinked row (NIL): 'Blood-to-plasma ratio (Rbp)' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row7:col1'])
- dropped unlinked row (NIL): '150 mg AR equivalent dose' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row19:col1', 'Silva_2025_table_3:row2:col1'])
- dropped unlinked row (NIL): '300 mg AR equivalent dose' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row20:col1', 'Silva_2025_table_3:row3:col1'])
- dropped unlinked row (NIL): '400 mg AR equivalent dose' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_2:row21:col1', 'Silva_2025_table_3:row4:col1'])
- unit_dimension_mismatch: 'Muscle/Plasma partition coefficient (Kp) *' → Q410 (unit '[length]' vs ontology 'dimensionless') — route to review
- 'Muscle/Plasma partition coefficient (Kp) *' left out of the parameters: its unit 'Rbp' cannot be Q410 (Kp) — see dimension_conflicts
- dropped unlinked row (NIL): 'Unstirred water layer thickness (μm)' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row7:col1'])
- dropped unlinked row (NIL): 'Particle radius (μm) ± Standard deviation' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row9:col1'])
- dropped unlinked row (NIL): 'Parameter A (cm/hr)' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row12:col1'])
- dropped unlinked row (NIL): 'Parameter B (1/hr)' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row13:col1'])
- dropped unlinked row (NIL): 'Diffusivity (cm2/s)' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row14:col1'])
- dropped unlinked row (NIL): '150 mg AR equivalent Dose' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row17:col1'])
- dropped unlinked row (NIL): '300 mg AR equivalent Dose' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row18:col1'])
- dropped unlinked row (NIL): '400 mg AR equivalent Dose' — extend the ontology if this is a real PK parameter (source ['Silva_2025_table_3:row19:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=aripiprazole
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- population split: 'ar-l' subgroup of Silva_2025 (paper reports 2 populations: ar, ar-l)
- row roles (LLM): model_class=pbpk; 27/27 row label(s) assigned, 1 linked by role; re-tagged aripiprazole→parent ×27
- review gap-fill skipped: this record measures 'aripiprazole', not aripiprazole_lauroxil — the review values are the parent's

**Extraction notes:**
- table Silva_2025_table_2: unparsed_numeric_cell
- companion parameter table 3 transcribed (19 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.364 (4/11 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['aripiprazole lauroxil', 'aripiprazole', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[lag time]` | 0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[percent unbound in muscle tissue (%) *]` | 2.25E-06 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[percent unbound]` | 0.34245 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of central]` |  | 1.5825 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of second]` |  | 2.0831 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['Silva_2025_table_2:row1:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['Silva_2025_table_3:row11:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baripiprazole_lauroxil%5D%20AripiprazoleLauroxil_Silva2025_ar_l&amp;body=Drug%3A%20aripiprazole_lauroxil%0ARecord%3A%20AripiprazoleLauroxil_Silva2025_ar_l%0APaper%3A%20Silva_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aripiprazole_lauroxil%2FAripiprazoleLauroxil_Silva2025_ar_l%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 20:02 UTC</sub>
