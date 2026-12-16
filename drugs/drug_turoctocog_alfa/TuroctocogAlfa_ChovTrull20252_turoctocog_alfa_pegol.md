<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turoctocog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa/&quot;},{&quot;label&quot;:&quot;Chov\u00ed-Trull_2025_2 \u00b7 turoctocog_alfa_pegol&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TuroctocogAlfa_Benson2021_reference&quot;,&quot;label&quot;:&quot;Benson_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa/TuroctocogAlfa_Benson2021_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TuroctocogAlfa_Tiede2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Tiede_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_turoctocog_alfa/TuroctocogAlfa_Tiede2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Turoctocog alfa — `TuroctocogAlfa_ChovTrull20252_turoctocog_alfa_pegol`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Turoctocog alfa" model-id="TuroctocogAlfa_ChovTrull20252_turoctocog_alfa_pegol" status="rejected" stale="false" population="adults with severe or moderate hemophilia A" measured-compound="turoctocog_alfa" parameterization="mechanistic" topology="1C"></div>

## Citation
Choví-Trull M, Megías-Vericat JE, Bonanad-Boix S, Haya-Guaita S, Cid-Haro AR, Aguilar-Rodriguez M et al. Real-World Assessment of Pharmacokinetics, Clinical Outcomes, and Costs After Switching from Standard Half-Life to Extended Half-Life FVIII in Well-Controlled Hemophilia A Patients. Hematology reports 17(5) (2025).
  ·  DOI: [10.3390/hematolrep17050053](https://doi.org/10.3390/hematolrep17050053)

## Population and dosing

**Population:** adults with severe or moderate hemophilia A · condition hemophilia A · age group adult · n = 8.

## Model

**Structure:** 1-compartment; no model was built for this record.  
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

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has turoctocog_alfa, the second reading turoctocog alfa pegol; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Dose (IU/kg/week), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row2:col2'])
- dropped unlinked row (NIL): 'Weekly frequency, median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row3:col2'])
- dropped unlinked row (NIL): 'Peak level (IU/dL), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row5:col2'])
- dropped unlinked row (NIL): 'C24 (IU/dL), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row6:col2'])
- dropped unlinked row (NIL): 'C48 (IU/dL), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row7:col2'])
- dropped unlinked row (NIL): 'C72 (IU/dL), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row8:col2'])
- dropped unlinked row (NIL): 'TL (%), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row9:col2'])
- dropped unlinked row (NIL): 'T5% (h), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row10:col2'])
- dropped unlinked row (NIL): 'T2% (h), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row11:col2'])
- dropped unlinked row (NIL): 'T1% (h), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row12:col2'])
- dropped unlinked row (NIL): 't ½ (h), median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row13:col2'])
- dropped unlinked row (NIL): 'ABR, median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row16:col2'])
- dropped unlinked row (NIL): 'AJBR, median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row17:col2'])
- dropped unlinked row (NIL): 'HJHS, median (IQR)' — extend the ontology if this is a real PK parameter (source ['tab_1:row18:col2'])
- table mostly unlinked (14/14 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=turoctocog_alfa
- status held at "Needs review" — not promoted
- population split: 'turoctocog alfa pegol (n = 8)' subgroup of Choví-Trull_2025_2 (paper reports 2 populations: shl factors (n = 8), turoctocog alfa pegol (n = 8))

**Extraction notes:**
- table tab_1: ambiguous_numeric_format
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (2/4 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | turoctocog_alfa | turoctocog alfa pegol | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | turoctocog_alfa | turoctocog alfa pegol | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturoctocog_alfa%5D%20TuroctocogAlfa_ChovTrull20252_turoctocog_alfa_pegol&amp;body=Drug%3A%20turoctocog_alfa%0ARecord%3A%20TuroctocogAlfa_ChovTrull20252_turoctocog_alfa_pegol%0APaper%3A%20Chov%C3%AD-Trull_2025_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turoctocog_alfa%2FTuroctocogAlfa_ChovTrull20252_turoctocog_alfa_pegol%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 18:02 UTC</sub>
