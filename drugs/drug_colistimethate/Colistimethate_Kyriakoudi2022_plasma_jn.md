<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Colistimethate&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/&quot;},{&quot;label&quot;:&quot;Kyriakoudi_2022 \u00b7 plasma_jn&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Colistimethate_De2024_reference&quot;,&quot;label&quot;:&quot;De_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_De2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Lee2024_reference&quot;,&quot;label&quot;:&quot;Lee_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Lee2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Zamri2025_reference&quot;,&quot;label&quot;:&quot;Zamri_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Zamri2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Colistimethate — `Colistimethate_Kyriakoudi2022_plasma_jn`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Colistimethate" model-id="Colistimethate_Kyriakoudi2022_plasma_jn" status="needs_review" stale="false" population="critically ill patients with ventilator-associated respiratory infections" measured-compound="colistin" parameterization="apparent" topology="1C"></div>

## Citation
Kyriakoudi A, Pontikis K, Valsami G, Avgeropoulou S, Neroutsos E, Christodoulou E et al. Pharmacokinetic Characteristics of Nebulized Colistimethate Sodium Using Two Different Types of Nebulizers in Critically Ill Patients with Ventilator-Associated Respiratory Infections. Antibiotics (Basel, Switzerland) 11(11) (2022).
  ·  DOI: [10.3390/antibiotics11111528](https://doi.org/10.3390/antibiotics11111528)

## Population and dosing

**Population:** critically ill patients with ventilator-associated respiratory infections · condition ventilator-associated respiratory infections · age group adult · n = 24.

**Dosing:** 2 mIU, inhaled, single.

**Dosed compound ≠ measured compound:** dosed colistimethate, measured colistin.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_colistin cmin_colistin tmax_colistin vm_f_colistin clm_f_colistin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax, mg/L | Cmax | 0.3 | mg/L |
| Cmin, mg/L | Cmin | 0.1 | mg/L |
| Tmax, h | tmax | 2.2 | h |
| Volume of distribution/ fraction of dose absorbed (L) | Vm/F | 129.8 | L |
| Clearance/fraction of dose absorbed (L/h) | CLm/F | 37.6 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_colistimethate/Colistimethate_Kyriakoudi2022_plasma_jn/Colistimethate_Kyriakoudi2022_plasma_jn_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.615). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has colistimethate, the second reading colistimethate sodium; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax, mg/L | `Q32` · Cmax | 0.3 | mg/L | 0.0003 | kg/m3 | mg/l | exact (1) | antibiotics-11-01528-t002:row16:col5 |
| Cmin, mg/L | `Q36` · Cmin | 0.1 | mg/L | 0.0001 | kg/m3 | mg/l | exact (1) | antibiotics-11-01528-t002:row17:col5 |
| Tmax, h | `Q56` · tmax | 2.2 | h | 7920 | s | h | exact (1) | antibiotics-11-01528-t002:row18:col5 |
| Volume of distribution/ fraction of dose absorbed (L) | `Q367` · Vm/F | 129.8 | L | 0.1298 | m3 | l | llm_confirmed (0.6) | antibiotics-11-01528-t002:row19:col5 |
| Clearance/fraction of dose absorbed (L/h) | `Q351` · CLm/F | 37.6 | L/h | 1.044e-05 | m3/s | l/h | llm (0.6) | antibiotics-11-01528-t002:row20:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'AUC0–8 h, mg/L∙h' → Q19 (unit '[length] ** 3 / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'AUC0–8 h, mg/L∙h' left out of the parameters: its unit 'PK/PD' cannot be Q19 (AUCt) — see dimension_conflicts
- unit_dimension_mismatch: 'AUC0–24, mg/L∙h' → Q19 (unit '[length] ** 3 / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'AUC0–24, mg/L∙h' left out of the parameters: its unit 'PK/PD' cannot be Q19 (AUCt) — see dimension_conflicts
- dropped unlinked row (NIL): '30 min, %' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row5:col5'])
- dropped unlinked row (NIL): '60 min, %' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row6:col5'])
- dropped unlinked row (NIL): '120 min, %' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row7:col5'])
- dropped unlinked row (NIL): '240 min, %' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row8:col5'])
- dropped unlinked row (NIL): '360 min, %' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row9:col5'])
- dropped unlinked row (NIL): '480 min, %' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row10:col5'])
- dropped unlinked row (NIL): 'Mean T1/2, h (SD)' — extend the ontology if this is a real PK parameter (source ['antibiotics-11-01528-t002:row21:col5'])
- metabolite colistin: Q61→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite colistin: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=colistin
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- population split: 'plasma / jn' subgroup of Kyriakoudi_2022 (paper reports 4 populations: elf / jn, elf / vmn, plasma / jn, plasma / vmn)
- row roles: 15 per-group rows of colistin summary_statistic but 15 reference group(s) — kept as printed
- row roles (LLM): model_class=noncompartmental; 15/15 row label(s) assigned, 0 linked by role
- molar mass: none of 1 PubChem candidate(s) is 'colistin' (LLM) — left in mass units
- molar mass: none found for 'colistin' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'colistin', not colistimethate — the review values are the parent's

**Extraction notes:**
- table antibiotics-11-01528-t002: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.615 (8/13 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[120 min, %]` |  | 16.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[480 min, %]` |  | 0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance/fraction of dose absorbed].parameter_id` | Q351 | Q27 | mismatch |
| `gpt-oss-120b` | `parameters[volume of distribution/ fraction of dose absorbed].parameter_id` | Q367 | Q76 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | colistimethate | colistimethate sodium | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['antibiotics-11-01528-t002:row16:col5'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['antibiotics-11-01528-t002:row20:col5'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  | ['antibiotics-11-01528-t002:row17:col5'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['antibiotics-11-01528-t002:row19:col5'] |
| C5_dimension_Q56 | pass | [time] |  | ['antibiotics-11-01528-t002:row18:col5'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcolistimethate%5D%20Colistimethate_Kyriakoudi2022_plasma_jn&amp;body=Drug%3A%20colistimethate%0ARecord%3A%20Colistimethate_Kyriakoudi2022_plasma_jn%0APaper%3A%20Kyriakoudi_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_colistimethate%2FColistimethate_Kyriakoudi2022_plasma_jn%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 05:40 UTC</sub>
