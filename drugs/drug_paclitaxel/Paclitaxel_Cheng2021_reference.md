<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01C&quot;,&quot;href&quot;:&quot;atc/L01C.md&quot;},{&quot;label&quot;:&quot;paclitaxel&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/&quot;},{&quot;label&quot;:&quot;Cheng_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_He2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;He_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_He2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paclitaxel_Zhou2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhou_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_Zhou2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paclitaxel_De2026_reference&quot;,&quot;label&quot;:&quot;De_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_De2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paclitaxel_He2022_reference&quot;,&quot;label&quot;:&quot;He_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_He2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Sun_2025_CIPN8&quot;,&quot;label&quot;:&quot;Sun_2025 \u00b7 CIPN8&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/pd_Sun_2025_CIPN8.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Molins_2018_ACoP_cell_growth_inhibition&quot;,&quot;label&quot;:&quot;Molins_2018_ACoP \u00b7 cell growth inhibition&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/pd_Molins_2018_ACoP_cell_growth_inhibition.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# paclitaxel — `Paclitaxel_Cheng2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">mouse</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="paclitaxel" model-id="Paclitaxel_Cheng2021_reference" status="rejected" stale="false" population="SCID Beige mice with A549 lung tumors" measured-compound="paclitaxel" parameterization="mechanistic" topology="1C"></div>

## Citation
Cheng S, Nethi SK, Al-Kofahi M, Prabha S. Pharmacokinetic-Pharmacodynamic Modeling of Tumor Targeted Drug Delivery Using Nano-Engineered Mesenchymal Stem Cells. Pharmaceutics 13(1) (2021).
  ·  DOI: [10.3390/pharmaceutics13010092](https://doi.org/10.3390/pharmaceutics13010092)

## Population and dosing

**Population:** SCID Beige mice with A549 lung tumors · condition lung cancer (A549 tumor xenografts) · age group adult.

**Dosing:** 17.5, 87.5 mg, iv, single.

**Dosed compound ≠ measured compound:** dosed paclitaxel (as PLGA NPs or nano-MSCs), measured paclitaxel.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Cheng_2021_paclitaxel_nanoMSC_mouse`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Cheng_2021_paclitaxel_nanoMSC_mouse.R) (commit `2a61de6bd8`), imported as [`Paclitaxel_Cheng2021_nlmixr2lib_nanomsc_mouse`](drugs/drug_paclitaxel/Paclitaxel_Cheng2021_nlmixr2lib_nanomsc_mouse.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.222). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has paclitaxel (as PLGA NPs or nano-MSCs), the second reading unknown; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Kcp | Q301 | exact |

## Departures & gaps

**Interpretation flags:**
- column 'units' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'PPTX' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row2:col1'])
- dropped unlinked row (NIL): 'DPTX' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row3:col1', 'pharmaceutics-13-00092-t001:row3:col3'])
- dropped unlinked row (NIL): 'EPTX' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row4:col1'])
- dropped unlinked row (NIL): 'Rkrogh' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row5:col1'])
- dropped unlinked row (NIL): 'Rcap' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row6:col1'])
- dropped unlinked row (NIL): 'PNP' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row14:col1'])
- dropped unlinked row (NIL): 'DNP' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row15:col3'])
- dropped unlinked row (NIL): 'ENP' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row16:col1'])
- dropped unlinked row (NIL): 'Krel' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row17:col1', 'pharmaceutics-13-00092-t001:row17:col3'])
- dropped unlinked row (NIL): 'Kexo' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row23:col1', 'pharmaceutics-13-00092-t001:row23:col3'])
- dropped unlinked row (NIL): 'Kct' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row24:col3'])
- table mostly unlinked (11/12 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=paclitaxel
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- unparsed cell pharmaceutics-13-00092-t001:row2:col4 = 'Literature [31,33]'
- unparsed cell pharmaceutics-13-00092-t001:row3:col4 = 'Literature [31,33]'
- unparsed cell pharmaceutics-13-00092-t001:row4:col4 = 'Literature [31,33]'
- unparsed cell pharmaceutics-13-00092-t001:row5:col4 = 'Assumed [41]'
- unparsed cell pharmaceutics-13-00092-t001:row6:col4 = 'Assumed [42]'
- unparsed cell pharmaceutics-13-00092-t001:row14:col4 = 'Literature [43]'
- unparsed cell pharmaceutics-13-00092-t001:row15:col1 = '3.6 × 10−6'
- unparsed cell pharmaceutics-13-00092-t001:row15:col4 = 'Literature [44]'
- unparsed cell pharmaceutics-13-00092-t001:row16:col4 = 'Literature [33]'
- unparsed cell pharmaceutics-13-00092-t001:row24:col1 = '1.45 (22%)'
- unparsed cell pharmaceutics-13-00092-t001:row24:col2 = '1.39 (1.04, 1.84)'
- unparsed cell pharmaceutics-13-00092-t001:row25:col1 = '10.2 (2%)'
- unparsed cell pharmaceutics-13-00092-t001:row25:col2 = '10.2 (9.8, 10.8)'
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.222 (2/9 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['paclitaxel', 'ptx-plga nps', 'interconversion'], ['nano-mscs', 'ptx-plga nps', 'interconversion']] | mismatch |
| `gpt-oss-120b` | `parameters[eptx]` |  | 0.44 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kct]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kexo]` |  | 0.081 | only_one_extracted |
| `gpt-oss-120b` | `parameters[pptx]` |  | 0.0875 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | paclitaxel (as PLGA NPs or nano-MSCs) | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | paclitaxel | unknown | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Cheng2021_reference&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Cheng2021_reference%0APaper%3A%20Cheng_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_paclitaxel%2FPaclitaxel_Cheng2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 18:21 UTC</sub>
