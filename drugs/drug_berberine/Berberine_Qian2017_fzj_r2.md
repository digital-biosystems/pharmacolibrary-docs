<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Berberine&quot;,&quot;href&quot;:&quot;drugs/drug_berberine/&quot;},{&quot;label&quot;:&quot;Qian_2017 \u00b7 fzj_r2&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Berberine_Park2022_reference&quot;,&quot;label&quot;:&quot;Park_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_berberine/Berberine_Park2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Yu_2016_PPARalpha_activation&quot;,&quot;label&quot;:&quot;Yu_2016 \u00b7 PPARalpha activation&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_berberine/pd_Yu_2016_PPARalpha_activation.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Berberine — `Berberine_Qian2017_fzj_r2`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Berberine" model-id="Berberine_Qian2017_fzj_r2" status="rejected" stale="false" population="rats" measured-compound="berberine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Qian P, Zhang YB, Yang YF, Xu W, Yang XW. Pharmacokinetics Studies of 12 Alkaloids in Rat Plasma after Oral Administration of Zuojin and Fan-Zuojin Formulas. Molecules (Basel, Switzerland) 22(2) (2017).
  ·  DOI: [10.3390/molecules22020214](https://doi.org/10.3390/molecules22020214)

## Population and dosing

**Population:** rats · condition healthy · n = 12.

**Dosed compound ≠ measured compound:** dosed Zuojin and Fan-Zuojin formulas, measured berberine.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (primary re-run, agreement 0.2). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Zuojin and Fan-Zuojin formulas, the second reading Zuojin formula (ZJ) / Fan‑Zuojin formula (FZJ); it also differs on 7 more fields. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'noroxyhydrastinine' — extend the ontology if this is a real PK parameter (source ['molecules-22-00214-t002:row2:col3'])
- dropped unlinked row (NIL): 'corydaldine' — extend the ontology if this is a real PK parameter (source ['molecules-22-00214-t002:row3:col3'])
- dropped unlinked row (NIL): 'dehydroevodiamine' — extend the ontology if this is a real PK parameter (source ['molecules-22-00214-t002:row4:col3'])
- dropped unlinked row (NIL): 'evodiamine' — extend the ontology if this is a real PK parameter (source ['molecules-22-00214-t002:row5:col3'])
- dropped unlinked row (NIL): 'wuchuyuamide-I' — extend the ontology if this is a real PK parameter (source ['molecules-22-00214-t002:row6:col3'])
- dropped unlinked row (NIL): 'evocarpine' — extend the ontology if this is a real PK parameter (source ['molecules-22-00214-t002:row7:col3'])
- table mostly unlinked (6/6 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=berberine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'fzj / r2' subgroup of Qian_2017 (paper reports 5 populations: 8-oxoepiberberine, berberine, epiberberine, fzj / r2, zj / r2)
- row roles: 107 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=noncompartmental; 14/14 row label(s) assigned, 0 linked by role; re-tagged parent→noroxyhydrastinine ×2, parent→corydaldine ×2, parent→dehydroevodiamine ×2, parent→evodiamine ×2, parent→wuchuyuamide-I ×2, parent→evocarpine ×2, coptisine→noroxyhydrastinine ×25, epiberberine→noroxyhydrastinine ×16, palmatine→noroxyhydrastinine ×18, berberine→noroxyhydrastinine ×18, epiberberine→8-oxocoptisine ×9, noroxyhydrastinine→8-oxoepiberberine ×16, corydaldine→8-oxoepiberberine ×16, parent→8-oxoepiberberine ×32, evodiamine→8-oxoepiberberine ×18, evocarpine→8-oxoepiberberine ×16
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- table molecules-22-00214-t002: units_need_context
- transposed table Qian_2017_table_1: logical view retains original source coordinates
- companion parameter table 1 transcribed (184 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | primary re-run | 0.2 (2/10 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['coptisine', '8-oxocoptisine', 'metabolism'], ['epiberberine', '8-oxoepiberberine', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[auc0--inf]` |  | 14.30 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 2.38 | only_one_extracted |
| `gpt-oss-120b` | `parameters[csec]` |  | 1.85 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt0--t]` |  | 450.77 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` |  | 592.65 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax]` |  | 90 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Zuojin and Fan-Zuojin formulas | Zuojin formula (ZJ) / Fan‑Zuojin formula (FZJ) | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bberberine%5D%20Berberine_Qian2017_fzj_r2&amp;body=Drug%3A%20berberine%0ARecord%3A%20Berberine_Qian2017_fzj_r2%0APaper%3A%20Qian_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_berberine%2FBerberine_Qian2017_fzj_r2%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 02:40 UTC</sub>
