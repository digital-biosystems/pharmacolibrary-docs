<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;coagulation factor VIII&quot;,&quot;href&quot;:&quot;drugs/drug_coagulation_factor_viii/&quot;},{&quot;label&quot;:&quot;Hua_2019 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# coagulation factor VIII — `CoagulationFactorViii_Hua2019_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="coagulation factor VIII" model-id="CoagulationFactorViii_Hua2019_reference" status="rejected" stale="false" population="adult and paediatric patients with moderate/severe haemophilia A" measured-compound="coagulation factor VIII" parameterization="mechanistic" topology="1C"></div>

## Citation
Hua BL, Chelle P, Yeung C, Gu J, Zhao YQ, Iorio A. [Population pharmacokinetics of two recombinant human coagulation factor Ⅷ preparations in patients with hemophilia A]. Zhonghua xue ye xue za zhi = Zhonghua xueyexue zazhi 40(8):673–677 (2019).
  ·  DOI: [10.3760/cma.j.issn.0253-2727.2019.08.009](https://doi.org/10.3760/cma.j.issn.0253-2727.2019.08.009)

## Population and dosing

**Population:** adult and paediatric patients with moderate/severe haemophilia A · condition haemophilia A · age group mixed.

**Dosed compound ≠ measured compound:** dosed recombinant coagulation factor VIII, measured coagulation factor VIII.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.286). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has recombinant coagulation factor VIII, the second reading unknown; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- column '例数' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- '&lt;12岁': column 'tat2%' names a statistic — its '55.8' is not the estimate (kept '11.1')
- '≥12岁': column 'tat2%' names a statistic — its '68.6' is not the estimate (kept '12.7')
- '&lt;12岁': column 'tat2%' names a statistic — its '45.2' is not the estimate (kept '9.4')
- '≥12岁': column 'tat2%' names a statistic — its '61.1' is not the estimate (kept '11.4')
- '&lt; 20 IU/kg': column 'tat2%' names a statistic — its '61.5' is not the estimate (kept '13.3')
- '20 ~ 29 IU/kg': column 'tat2%' names a statistic — its '63.9' is not the estimate (kept '12.3')
- '30 ~ 39 IU/kg': column 'tat2%' names a statistic — its '67.0' is not the estimate (kept '12.2')
- '≥40 IU/kg': column 'tat2%' names a statistic — its '68.0' is not the estimate (kept '11.6')
- '&lt; 20 IU/kg': column 'tat2%' names a statistic — its '50.8' is not the estimate (kept '11.5')
- '20 ~ 29 IU/kg': column 'tat2%' names a statistic — its '56.7' is not the estimate (kept '11.4')
- '30 ~ 39 IU/kg': column 'tat2%' names a statistic — its '58.2' is not the estimate (kept '11.0')
- '≥40 IU/kg': column 'tat2%' names a statistic — its '58.1' is not the estimate (kept '10.4')
- dropped unlinked row (NIL): '&lt;12岁' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_2:row1:col1', 'Hua_2019_table_2:row1:col2', 'Hua_2019_table_2:row4:col1', 'Hua_2019_table_2:row4:col2'])
- dropped unlinked row (NIL): '≥12岁' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_2:row2:col1', 'Hua_2019_table_2:row2:col2', 'Hua_2019_table_2:row5:col1', 'Hua_2019_table_2:row5:col2'])
- dropped unlinked row (NIL): '&lt; 20 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row1:col1', 'Hua_2019_table_3:row1:col2', 'Hua_2019_table_3:row6:col1', 'Hua_2019_table_3:row6:col2'])
- dropped unlinked row (NIL): '20 ~ 29 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row2:col1', 'Hua_2019_table_3:row2:col2', 'Hua_2019_table_3:row7:col1', 'Hua_2019_table_3:row7:col2'])
- dropped unlinked row (NIL): '30 ~ 39 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row3:col1', 'Hua_2019_table_3:row3:col2', 'Hua_2019_table_3:row8:col1', 'Hua_2019_table_3:row8:col2'])
- dropped unlinked row (NIL): '≥40 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row4:col1', 'Hua_2019_table_3:row4:col2', 'Hua_2019_table_3:row9:col1', 'Hua_2019_table_3:row9:col2'])
- table mostly unlinked (6/6 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=coagulation factor VIII
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.286 (2/7 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[30 - 39]` | 58.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[&lt;20]` |  | 50.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 200.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | recombinant coagulation factor VIII | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | coagulation factor VIII | unknown | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoagulation_factor_viii%5D%20CoagulationFactorViii_Hua2019_reference&amp;body=Drug%3A%20coagulation_factor_viii%0ARecord%3A%20CoagulationFactorViii_Hua2019_reference%0APaper%3A%20Hua_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_coagulation_factor_viii%2FCoagulationFactorViii_Hua2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-13 12:41 UTC</sub>
