<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turoctocog alfa pegol&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa_pegol/&quot;},{&quot;label&quot;:&quot;Klamroth_2020 \u00b7 part_a_12_5_iu_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TuroctocogAlfaPegol_Wu2025_reference&quot;,&quot;label&quot;:&quot;Wu_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa_pegol/TuroctocogAlfaPegol_Wu2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Agers_2012_WBCT&quot;,&quot;label&quot;:&quot;Agers\u00f8_2012 \u00b7 WBCT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa_pegol/pd_Agers_2012_WBCT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Turoctocog alfa pegol — `TuroctocogAlfaPegol_Klamroth2020_part_a_12_5_iu_kg`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Turoctocog alfa pegol" model-id="TuroctocogAlfaPegol_Klamroth2020_part_a_12_5_iu_kg" status="rejected" stale="false" population="previously treated patients with severe hemophilia A" measured-compound="FVIII activity" parameterization="mechanistic" topology="1C"></div>

## Citation
Klamroth R, Feistritzer C, Friedrich U, Lentz SR, Reichwald K, Zak M et al. Pharmacokinetics, immunogenicity, safety, and preliminary efficacy of subcutaneous turoctocog alfa pegol in previously treated patients with severe hemophilia A (alleviate 1). Journal of thrombosis and haemostasis : JTH 18(2):341–351 (2020).
  ·  DOI: [10.1111/jth.14660](https://doi.org/10.1111/jth.14660)

## Population and dosing

**Population:** previously treated patients with severe hemophilia A · condition severe hemophilia A · age group mixed · n = 50.

**Dosing:** 12.5, 25, 50, 100, 2000, 4000, 6000 IU/kg or IU, sc, single.

**Dosed compound ≠ measured compound:** dosed turoctocog_alfa_pegol, measured FVIII activity.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.8). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has FVIII activity, the second reading turoctocog_alfa_pegol. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| AUC0‐Inf (IU*h/dL) | Q17 | llm |

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'AUC0‐Inf (IU*h/dL)'; source reconciliation required
- table representations disagree for 'Estimate (95% CI)'; source reconciliation required
- table representations disagree for 'Geometric mean (CV%)'; source reconciliation required
- unit_dimension_unknown: 'IU*h/dL' (AUC∞)
- dropped unlinked row (NIL): 'Estimate (95% CI)' — extend the ontology if this is a real PK parameter (source ['jth14660-tbl-0002:row3:col1', 'jth14660-tbl-0002:row6:col1', 'jth14660-tbl-0002:row9:col1'])
- dropped unlinked row (NIL): 'Geometric mean (CV%)' — extend the ontology if this is a real PK parameter (source ['jth14660-tbl-0002:row4:col1', 'jth14660-tbl-0002:row7:col1', 'jth14660-tbl-0002:row10:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=FVIII activity
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'part a / 12.5 iu/kg' subgroup of Klamroth_2020 (paper reports 4 populations: part a / 100 iu/kg, part a / 12.5 iu/kg, part a / 25 iu/kg, part a / 50 iu/kg)
- molar mass: no plausible PubChem entry for 'FVIII activity' ('no full name in the paper') — left in mass units
- molar mass: none found for 'turoctocog_alfa_pegol' — its concentrations stay mass-only
- molar mass: none found for 'FVIII activity' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'FVIII activity', not turoctocog_alfa_pegol — the review values are the parent's

**Extraction notes:**
- table jth14660-tbl-0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.8 (4/5 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.primary_analyte` | FVIII activity | turoctocog_alfa_pegol | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | pass |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturoctocog_alfa_pegol%5D%20TuroctocogAlfaPegol_Klamroth2020_part_a_12_5_iu_kg&amp;body=Drug%3A%20turoctocog_alfa_pegol%0ARecord%3A%20TuroctocogAlfaPegol_Klamroth2020_part_a_12_5_iu_kg%0APaper%3A%20Klamroth_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turoctocog_alfa_pegol%2FTuroctocogAlfaPegol_Klamroth2020_part_a_12_5_iu_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 05:23 UTC</sub>
