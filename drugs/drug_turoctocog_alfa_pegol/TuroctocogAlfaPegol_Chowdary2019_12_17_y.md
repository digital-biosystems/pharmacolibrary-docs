<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turoctocog alfa pegol&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa_pegol/&quot;},{&quot;label&quot;:&quot;Chowdary_2019 \u00b7 12_17_y&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TuroctocogAlfaPegol_Wu2025_reference&quot;,&quot;label&quot;:&quot;Wu_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa_pegol/TuroctocogAlfaPegol_Wu2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Agers_2012_WBCT&quot;,&quot;label&quot;:&quot;Agers\u00f8_2012 \u00b7 WBCT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa_pegol/pd_Agers_2012_WBCT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Turoctocog alfa pegol — `TuroctocogAlfaPegol_Chowdary2019_12_17_y`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Turoctocog alfa pegol" model-id="TuroctocogAlfaPegol_Chowdary2019_12_17_y" status="rejected" stale="false" population="patients with severe hemophilia A" measured-compound="FVIII" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Chowdary P, Carcao M, Holme PA, Jiménez-Yuste V, Lentz SR, Møss J et al. Fixed doses of N8-GP prophylaxis maintain moderate-to-mild factor VIII levels in the majority of patients with severe hemophilia A. Research and practice in thrombosis and haemostasis 3(3):542–554 (2019).
  ·  DOI: [10.1002/rth2.12220](https://doi.org/10.1002/rth2.12220)

## Population and dosing

**Population:** patients with severe hemophilia A · condition severe hemophilia A · age group mixed.

**Dosed compound ≠ measured compound:** dosed N8-GP, measured FVIII.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has N8-GP, the second reading turoctocog_alfa_pegol; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

## Departures & gaps

**Interpretation flags:**
- substance matrix Chowdary_2019_table_4 ('TABLE 4 Mean (range) half-life of N8-GP in adults (≥18 y) according to blood type'): no row names this substance — its 4 row(s) (A, AB, O, Missing) are other substances' values; none taken
- substance matrix Chowdary_2019_table_5 ('TABLE 5 Mean (range) half-life of N8-GP and patients' previous FVIII product in children ('): no row names this substance — its 3 row(s) (O, Non-O, N/A) are other substances' values; none taken
- dropped unlinked row (NIL): 'Number of profiles' — extend the ontology if this is a real PK parameter (source ['Chowdary_2019_table_2:row1:col3', 'Chowdary_2019_table_2:row4:col3', 'Chowdary_2019_table_2:row7:col3', 'Chowdary_2019_table_2:row10:col3', 'Chowdary_2019_table_2:row13:col3', 'Chowdary_2019_table_2:row16:col3', 'Chowdary_2019_table_2:row19:col3'])
- dropped unlinked row (NIL): 'Geometric mean (CV %)' — extend the ontology if this is a real PK parameter (source ['Chowdary_2019_table_2:row2:col3', 'Chowdary_2019_table_2:row5:col3', 'Chowdary_2019_table_2:row8:col3', 'Chowdary_2019_table_2:row11:col3', 'Chowdary_2019_table_2:row14:col3', 'Chowdary_2019_table_2:row17:col3', 'Chowdary_2019_table_2:row20:col3'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=FVIII
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- population split: '12-17 y (n = 3)' subgroup of Chowdary_2019 (paper reports 4 populations: 0-5 y (n = 13), 12-17 y (n = 3), 6-11 y (n = 11), ≥18 y (n = 42))
- review gap-fill skipped: this record measures 'FVIII', not turoctocog_alfa_pegol — the review values are the parent's

**Extraction notes:**
- table rth212220-tbl-0003: ragged_grid
- table rth212220-tbl-0003: unparsed_numeric_cell
- companion parameter table 2 transcribed (48 record(s))
- companion parameter table 4 transcribed (8 record(s))
- table Chowdary_2019_table_5: units_need_context
- companion parameter table 5 transcribed (13 record(s))
- LLM selected parameter table(s) 2, 3, 4, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (1/4 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['n8-gp', 'fviii', 'interconversion']] | [] | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | N8-GP | turoctocog_alfa_pegol | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | FVIII | turoctocog_alfa_pegol | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained |
|---|---|---|---|
| C0_has_structural_params | fail |  | 0 |
| C0b_disposition_core | fail |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturoctocog_alfa_pegol%5D%20TuroctocogAlfaPegol_Chowdary2019_12_17_y&amp;body=Drug%3A%20turoctocog_alfa_pegol%0ARecord%3A%20TuroctocogAlfaPegol_Chowdary2019_12_17_y%0APaper%3A%20Chowdary_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turoctocog_alfa_pegol%2FTuroctocogAlfaPegol_Chowdary2019_12_17_y%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 05:23 UTC</sub>
