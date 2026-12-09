<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;ertapenem&quot;,&quot;href&quot;:&quot;drugs/drug_ertapenem/&quot;},{&quot;label&quot;:&quot;Muangkasem_2025 \u00b7 mic_mg_l&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ertapenem_Eyler2014_nlmixr2lib&quot;,&quot;label&quot;:&quot;Eyler_2014_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertapenem/Ertapenem_Eyler2014_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ertapenem_Lakota2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Lakota_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertapenem/Ertapenem_Lakota2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ertapenem_Muangkasem2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Muangkasem_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertapenem/Ertapenem_Muangkasem2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ertapenem_Wittau2017_reference&quot;,&quot;label&quot;:&quot;Wittau_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertapenem/Ertapenem_Wittau2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ertapenem — `Ertapenem_Muangkasem2025_mic_mg_l`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="ertapenem" model-id="Ertapenem_Muangkasem2025_mic_mg_l" status="rejected" stale="false" population="critically ill patients" measured-compound="ertapenem" parameterization="mechanistic" topology="2C"></div>

## Citation
Muangkasem A, Nosoongnoen W, Sririttha S, Aramruang T, Montakantikul P. Dosage Regimen Optimization of Ertapenem Against ESBL-Producing Enterobacterales Infection in Critically Ill Patients Using Monte Carlo Simulation. Clinical and translational science 18(7):e70274 (2025).
  ·  DOI: [10.1111/cts.70274](https://doi.org/10.1111/cts.70274)

## Population and dosing

**Population:** critically ill patients · condition ESBL-producing Enterobacterales infection · age group adult · n = 10000.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_ertapenem ct_ertapenem cl_ertapenem v1_ertapenem v2_ertapenem"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 0.5 | equation variable | 97.5 | mg/L |
| 2 | Ct | 40.1 | mg/L |
| clearance | CL | 2.63 | L/h |
| central volume of distribution | V1 | 10.6 | L |
| peripheral volume of distribution | V2 | 4.24 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ertapenem/Ertapenem_Muangkasem2025_mic_mg_l/Ertapenem_Muangkasem2025_mic_mg_l_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite.**

A reported unit could not be converted (equation variable), so that value has no SI equivalent. Extracted — ertapenem: Ct 40.1 mg/L, CL 2.63 L/h, V1 10.6 L, V2 4.24 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has ertapenem, the second reading unknown; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 0.5 | `Q900` · equation variable | 97.5 | mg/L |  |  | mg/l | llm (0.6) | Muangkasem_2025_table_1:row6:col2, Muangkasem_2025_table_1:row11:col2, Muangkasem_2025_table_1:row16:col2, Muangkasem_2025_table_1:row21:col2, Muangkasem_2025_table_1:row26:col2, Muangkasem_2025_table_1:row31:col2, Muangkasem_2025_table_1:row36:col2, Muangkasem_2025_table_1:row41:col2, Muangkasem_2025_table_1:row46:col2, Muangkasem_2025_table_1:row51:col2 |
| 2 | `Q75` · Ct | 40.1 | mg/L | 0.0401 | kg/m3 | mg/l | llm (0.6) | Muangkasem_2025_table_1:row8:col2, Muangkasem_2025_table_1:row13:col2, Muangkasem_2025_table_1:row18:col2, Muangkasem_2025_table_1:row23:col2, Muangkasem_2025_table_1:row28:col2, Muangkasem_2025_table_1:row33:col2, Muangkasem_2025_table_1:row38:col2, Muangkasem_2025_table_1:row43:col2, Muangkasem_2025_table_1:row48:col2, Muangkasem_2025_table_1:row53:col2 |
| clearance | `Q22` · CL | 2.63 | L/h | 7.306e-07 | m3/s | L/h | exact (1) | Muangkasem_2025:other_prose |
| central volume of distribution | `Q63` · V1 | 10.6 | L | 0.0106 | m3 | L | boundary_compartment (0.9) | Muangkasem_2025:other_prose |
| peripheral volume of distribution | `Q64` · V2 | 4.24 | L | 0.00424 | m3 | L | boundary_compartment (0.9) | Muangkasem_2025:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'mic (mg/l)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '15–29' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row1:col2'])
- dropped unlinked row (NIL): '20–24.9' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row3:col2'])
- dropped unlinked row (NIL): '0.5 g IV q 24 h' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row4:col2'])
- dropped unlinked row (NIL): '0.25' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row5:col2', 'Muangkasem_2025_table_1:row10:col2', 'Muangkasem_2025_table_1:row15:col2', 'Muangkasem_2025_table_1:row20:col2', 'Muangkasem_2025_table_1:row25:col2', 'Muangkasem_2025_table_1:row30:col2', 'Muangkasem_2025_table_1:row35:col2', 'Muangkasem_2025_table_1:row40:col2', 'Muangkasem_2025_table_1:row45:col2', 'Muangkasem_2025_table_1:row50:col2'])
- dropped duplicate Q900 ('1', value '78.4') — already have one for this compound
- dropped unlinked row (NIL): '3' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row9:col2', 'Muangkasem_2025_table_1:row19:col2', 'Muangkasem_2025_table_1:row29:col2', 'Muangkasem_2025_table_1:row39:col2', 'Muangkasem_2025_table_1:row49:col2'])
- dropped unlinked row (NIL): '0.5 g IV q 12 h' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row14:col2'])
- dropped unlinked row (NIL): '1 g IV q 24 h' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row24:col2'])
- dropped unlinked row (NIL): '1 g IV q 12 h' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row34:col2'])
- dropped unlinked row (NIL): '2 g IV q 24 h' — extend the ontology if this is a real PK parameter (source ['Muangkasem_2025_table_1:row44:col2'])
- salvaged Q22 ('clearance'=2.63) from results prose — parameter table was unreadable
- salvaged Q63 ('central volume of distribution'=10.6) from results prose — parameter table was unreadable
- salvaged Q64 ('peripheral volume of distribution'=4.24) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=ertapenem
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'mic (mg/l)' subgroup of Muangkasem_2025 (paper reports 2 populations: infusion time (h), mic (mg/l))

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.2 (3/15 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[0.25].parameter_id` | Q900 | Q75 | mismatch |
| `gpt-oss-120b` | `parameters[1]` |  | 6.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[3]` |  | 66.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[central volume of distribution]` | 10.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[central volume of distribution]` |  | 10.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` | 2.63 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 2.63 | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartmental clearance]` | 0.315 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution]` | 4.24 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution]` |  | 4.24 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | ertapenem | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | ertapenem | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q75 | pass | [mass] / [length] ** 3 |  | ['Muangkasem_2025_table_1:row8:col2', 'Muangkasem_2025_table_1:row13:col2', 'Muangkasem_2025_table_1:row18:col2', 'Muangkasem_2025_table_1:row23:col2', 'Muangkasem_2025_table_1:row28:col2', 'Muangkasem_2025_table_1:row33:col2', 'Muangkasem_2025_table_1:row38:col2', 'Muangkasem_2025_table_1:row43:col2', 'Muangkasem_2025_table_1:row48:col2', 'Muangkasem_2025_table_1:row53:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 2.63 | ['Muangkasem_2025:other_prose'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 2.63 L/h | ['Muangkasem_2025:other_prose'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 10.6 L | ['Muangkasem_2025:other_prose'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.24 L | ['Muangkasem_2025:other_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bertapenem%5D%20Ertapenem_Muangkasem2025_mic_mg_l&amp;body=Drug%3A%20ertapenem%0ARecord%3A%20Ertapenem_Muangkasem2025_mic_mg_l%0APaper%3A%20Muangkasem_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ertapenem%2FErtapenem_Muangkasem2025_mic_mg_l%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:51 UTC</sub>
