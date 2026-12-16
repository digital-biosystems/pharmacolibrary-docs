<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aripiprazole lauroxil&quot;,&quot;href&quot;:&quot;drugs/drug_aripiprazole_lauroxil/&quot;},{&quot;label&quot;:&quot;Hard_2018 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Aripiprazole lauroxil — `AripiprazoleLauroxil_Hard2018_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Aripiprazole lauroxil" model-id="AripiprazoleLauroxil_Hard2018_reference" status="rejected" stale="false" population="patients with schizophrenia" measured-compound="aripiprazole" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Hard ML, Wehr AY, Sadler BM, Mills RJ, von Moltke L. Population Pharmacokinetic Analysis and Model-Based Simulations of Aripiprazole for a 1-Day Initiation Regimen for the Long-Acting Antipsychotic Aripiprazole Lauroxil. European journal of drug metabolism and pharmacokinetics 43(4):461–469 (2018).
  ·  DOI: [10.1007/s13318-018-0488-4](https://doi.org/10.1007/s13318-018-0488-4)

## Population and dosing

**Population:** patients with schizophrenia · condition schizophrenia · age group adult · n = 343.

**Dosed compound ≠ measured compound:** dosed aripiprazole lauroxil (and ALNCD and oral aripiprazole), measured aripiprazole.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has aripiprazole lauroxil (and ALNCD and oral aripiprazole), the second reading aripiprazole lauroxil; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'All studiesN = 343'; source reconciliation required
- table representations disagree for 'Mean age, years, (SD)'; source reconciliation required
- table representations disagree for 'Male, n (%)'; source reconciliation required
- table representations disagree for 'Hispanic or Latino'; source reconciliation required
- table representations disagree for 'Other'; source reconciliation required
- table representations disagree for 'Black or African American'; source reconciliation required
- table representations disagree for 'White'; source reconciliation required
- table representations disagree for 'Mean weight, kg (SD)'; source reconciliation required
- dropped unlinked row (NIL): 'All studiesN = 343' — extend the ontology if this is a real PK parameter (source ['Tab1:row1:col1', 'Tab1:row1:col2', 'Tab1:row1:col3', 'Tab1:row1:col4'])
- dropped unlinked row (NIL): 'Mean age, years, (SD)' — extend the ontology if this is a real PK parameter (source ['Tab1:row2:col1', 'Tab1:row2:col2', 'Tab1:row2:col3', 'Tab1:row2:col4', 'Tab1:row2:col5'])
- dropped unlinked row (NIL): 'Male, n (%)' — extend the ontology if this is a real PK parameter (source ['Tab1:row3:col1', 'Tab1:row3:col2', 'Tab1:row3:col3', 'Tab1:row3:col4', 'Tab1:row3:col5'])
- dropped unlinked row (NIL): 'Hispanic or Latino' — extend the ontology if this is a real PK parameter (source ['Tab1:row5:col1', 'Tab1:row5:col2', 'Tab1:row5:col3', 'Tab1:row5:col4', 'Tab1:row5:col5'])
- dropped unlinked row (NIL): 'Other' — extend the ontology if this is a real PK parameter (source ['Tab1:row6:col1', 'Tab1:row6:col2', 'Tab1:row6:col3', 'Tab1:row6:col4', 'Tab1:row6:col5', 'Tab1:row10:col1', 'Tab1:row10:col2', 'Tab1:row10:col3', 'Tab1:row10:col4', 'Tab1:row10:col5'])
- dropped unlinked row (NIL): 'Black or African American' — extend the ontology if this is a real PK parameter (source ['Tab1:row8:col1', 'Tab1:row8:col2', 'Tab1:row8:col3', 'Tab1:row8:col4', 'Tab1:row8:col5'])
- dropped unlinked row (NIL): 'White' — extend the ontology if this is a real PK parameter (source ['Tab1:row9:col1', 'Tab1:row9:col2', 'Tab1:row9:col3', 'Tab1:row9:col4', 'Tab1:row9:col5'])
- dropped unlinked row (NIL): 'Mean weight, kg (SD)' — extend the ontology if this is a real PK parameter (source ['Tab1:row11:col1', 'Tab1:row11:col2', 'Tab1:row11:col3', 'Tab1:row11:col4', 'Tab1:row11:col5'])
- table mostly unlinked (8/8 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=aripiprazole
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 8/8 row label(s) assigned, 0 linked by role
- review gap-fill skipped: this record measures 'aripiprazole', not aripiprazole_lauroxil — the review values are the parent's

**Extraction notes:**
- table Tab1: ragged_grid
- table Tab1: representations disagree; selected evidence retained, not merged

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (2/4 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['aripiprazole lauroxil', 'aripiprazole', 'metabolism'], ['aripiprazole lauroxil nanocrystal dispersion', 'aripiprazole', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | aripiprazole lauroxil (and ALNCD and oral aripiprazole) | aripiprazole lauroxil | mismatch |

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
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baripiprazole_lauroxil%5D%20AripiprazoleLauroxil_Hard2018_reference&amp;body=Drug%3A%20aripiprazole_lauroxil%0ARecord%3A%20AripiprazoleLauroxil_Hard2018_reference%0APaper%3A%20Hard_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aripiprazole_lauroxil%2FAripiprazoleLauroxil_Hard2018_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 20:00 UTC</sub>
