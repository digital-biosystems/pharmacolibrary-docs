<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;vonicog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_vonicog_alfa/&quot;},{&quot;label&quot;:&quot;Daniel_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# vonicog alfa — `VonicogAlfa_Daniel2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="vonicog alfa" model-id="VonicogAlfa_Daniel2026_reference" status="rejected" stale="false" population="patients with von Willebrand disease undergoing surgery" measured-compound="von Willebrand factor" parameterization="apparent" topology="general_linear"></div>

## Citation
Daniel MY, Rauch A, Paris C, Jeanpierre E, Goudemand J, Marichez C et al. Modeling response to high-purity von Willebrand factor: toward tailored dosing during surgery in von Willebrand disease. Blood advances 10(3):903-914 (2026).
  ·  DOI: [10.1182/bloodadvances.2025017898](https://doi.org/10.1182/bloodadvances.2025017898)

## Population and dosing

**Population:** patients with von Willebrand disease undergoing surgery · condition von Willebrand disease · age group mixed.

**Dosing:** 170 IU/kg, iv, multiple.

**Dosed compound ≠ measured compound:** dosed von Willebrand factor concentrate, measured von Willebrand factor.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_von_willebrand_factor cl_von_willebrand_factor cl_f_von_willebrand_factor equation_variable_von_willebrand_factor theta_v_wf_on_vvwf_von_willebrand_factor"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| V VWF (mL) | V | 4537 | mL | 7.9 |
| CLVWF (mL/h) | CL | 74.2 | mL/h | 17.3 |
| CLFVIII (mL/h) | CL/F | 598.0 | mL/h | 6.3 |
| βpropeptide× BaselineVWF | equation variable | 0.24 |  | 16.4 |
| theta_v_wf_on_vvwf | theta_v_wf_on_vvwf | 0.76 |  | 23.6 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_vonicog_alfa/VonicogAlfa_Daniel2026_reference/VonicogAlfa_Daniel2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has von Willebrand factor concentrate, the second reading high-purity VWF concentrate; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| V VWF (mL) | `Q61` · V | 4537 | mL | 0.004537 | m3 | ml | 7.9 | llm (0.6) | Daniel_2026_table_2:row2:col1 |
| CLVWF (mL/h) | `Q22` · CL | 74.2 | mL/h | 2.061e-08 | m3/s | ml/h | 17.3 | llm (0.6) | Daniel_2026_table_2:row3:col1 |
| CLFVIII (mL/h) | `Q27` · CL/F | 598.0 | mL/h | 1.661e-07 | m3/s | ml/h | 6.3 | llm (0.6) | Daniel_2026_table_2:row6:col1 |
| βpropeptide× BaselineVWF | `Q900` · equation variable | 0.24 |  | 0.24 |  |  | 16.4 | llm (0.6) | Daniel_2026_table_2:row20:col1 |
| theta_v_wf_on_vvwf | `Q900` · theta_v_wf_on_vvwf | 0.76 |  |  |  |  | 23.6 |  | Daniel_2026_table_2:row21:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'BaselineVWF (IU/mL)' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row1:col1'])
- dropped unlinked row (NIL): 'BaselineFVIII' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row4:col1'])
- dropped duplicate Q61 ('VFVIII (mL)', value '4944') — already have one for this compound
- dropped PD-category row 'Imax' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Daniel_2026_table_2:row7:col1'])
- dropped PD-category row 'IC50 (IU/mL)' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Daniel_2026_table_2:row8:col1'])
- dropped unlinked row (NIL): 'RVWF' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row9:col1'])
- dropped unlinked row (NIL): 'CLVWF A, B, AB blood group' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row11:col1'])
- dropped unlinked row (NIL): 'CLVWF O blood group' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row12:col1'])
- dropped PD-category row 'IC50 VWD type 2N and 3' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Daniel_2026_table_2:row13:col1'])
- dropped PD-category row 'IC50 VWD type 1, 2A/B/M' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Daniel_2026_table_2:row14:col1'])
- dropped unlinked row (NIL): 'RVWF VWD type 1, 2N, 3' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row15:col1'])
- dropped unlinked row (NIL): 'RVWF VWD type 2A/B/M' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row16:col1'])
- covariate level 'βVWF on VVWF' → Q900:theta_v_wf_on_vvwf = 0.76 (linear_fractional on Q61)
- dropped unlinked row (NIL): 'βblood group O on CLVWF' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row22:col1'])
- routed 'βAge on BaselineVWF' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'βVWD on IC50 (VWD 2N, 3)' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row24:col1'])
- 'βVWD on RVWF (VWD 2A/B/M)' is a β covariate effect on V, not Q312 (llm link set aside)
- dropped unlinked row (NIL): 'βVWD on RVWF (VWD 2A/B/M)' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row25:col1'])
- dropped unlinked row (NIL): 'pVWF:Ag' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row34:col1'])
- dropped unlinked row (NIL): 'aVWF:Ag' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row35:col1'])
- dropped unlinked row (NIL): 'pVWF:Act' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row36:col1'])
- dropped unlinked row (NIL): 'aFVIII:C' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row37:col1'])
- dropped unlinked row (NIL): 'pFVIII:C' — extend the ontology if this is a real PK parameter (source ['Daniel_2026_table_2:row38:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=von Willebrand factor
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'von Willebrand factor' ('von Willebrand factor') — left in mass units
- molar mass: none found for 'vonicog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'von Willebrand factor' — its concentrations stay mass-only

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (7/14 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['von willebrand factor', 'factor viii', 'interconversion']] | [['vwf:ag', 'fviii:c', 'interconversion'], ['vwf:ag', 'vwf:act', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[baselinevwf]` |  | 0.28 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clfviii]` | 598.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[βpropeptide× baselinevwf]` | 0.24 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | von Willebrand factor concentrate | high-purity VWF concentrate | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | von Willebrand factor | VWF:Ag | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Daniel_2026_table_2:row3:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Daniel_2026_table_2:row6:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Daniel_2026_table_2:row2:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0742 L/h | ['Daniel_2026_table_2:row3:col1'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.598 L/h | ['Daniel_2026_table_2:row6:col1'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 4.54 L | ['Daniel_2026_table_2:row2:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvonicog_alfa%5D%20VonicogAlfa_Daniel2026_reference&amp;body=Drug%3A%20vonicog_alfa%0ARecord%3A%20VonicogAlfa_Daniel2026_reference%0APaper%3A%20Daniel_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vonicog_alfa%2FVonicogAlfa_Daniel2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 18:31 UTC</sub>
