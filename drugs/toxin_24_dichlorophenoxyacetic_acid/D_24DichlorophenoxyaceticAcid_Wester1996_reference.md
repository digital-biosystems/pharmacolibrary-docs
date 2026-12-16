<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;2,4-Dichlorophenoxyacetic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_24_dichlorophenoxyacetic_acid/&quot;},{&quot;label&quot;:&quot;Wester_1996 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 2,4-Dichlorophenoxyacetic acid — `D_24DichlorophenoxyaceticAcid_Wester1996_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> The 24-dichlorophenoxyacetic acid record lacks kinetic parameters, listing only an 8.6 exposure value that the second reader assigned to absorption.

<div class="pk-model-meta" hidden drug="2,4-Dichlorophenoxyacetic acid" model-id="D_24DichlorophenoxyaceticAcid_Wester1996_reference" status="rejected" stale="false" population="rhesus monkeys and human skin" measured-compound="2" parameterization="mechanistic" topology="1C"></div>

## Citation
Wester RC, Melendres J, Logan F, Hui X, Maiback HI, Wade M et al. Percutaneous absorption of 2,4-dichlorophenoxyacetic acid from soil with respect to soil load and skin contact time: in vivo absorption in rhesus monkey and in vitro absorption in human skin. Journal of toxicology and environmental health 47(4):335–344 (1996).
  ·  DOI: [10.1080/009841096161681](https://doi.org/10.1080/009841096161681)

## Population and dosing

**Population:** rhesus monkeys and human skin · condition percutaneous exposure to soil · age group adult.

**Dosed compound ≠ measured compound:** dosed 2,4-dichlorophenoxyacetic acid, measured 2.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| over 24 h | AUCt | 8.6 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_24_dichlorophenoxyacetic_acid/D_24DichlorophenoxyaceticAcid_Wester1996_reference/D_24DichlorophenoxyaceticAcid_Wester1996_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.667). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The 24-dichlorophenoxyacetic acid record lacks kinetic parameters, listing only an 8.6 exposure value that the second reader assigned to absorption.**

The record provides no half-life, rate constant, volume, or clearance, making it impossible to describe the drug's kinetics. The single parameter is an 8.6 area under the curve over 24 hours. The second reader disagreed on its meaning, interpreting 8.6 as in vivo absorption rather than the recorded exposure metric. Extracted — 2: AUCt 8.6.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of in vivo absorption of 2,4-d in the rhesus monkey: this record has none, the second reading 8.6; it also differs on 1 more field. That field does not shape the model.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|
| over 24 h | `Q19` · AUCt | 8.6 |  | llm (0.6) | Wester_1996:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'in vivo absorption of 2,4-D in the rhesus monkey' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'published human absorption' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'Percutaneous absorption from soil loads of 1 mg/cm2' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'Percutaneous absorption from soil loads of 40 mg/cm2' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'In vitro absorption in human skin calculated from skin contact accumulation over 24 h for soil loads of 5 mg/cm2' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'In vitro absorption in human skin calculated from skin contact accumulation over 24 h for soil loads of 10 mg/cm2' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'In vitro absorption in human skin calculated from skin contact accumulation over 24 h for soil loads of 40 mg/cm2' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'Percutaneous absorption of 2,4-D from acetone vehicle for 8 h dosing period' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'absorption for 8 h for 40 mg/cm2 soil load' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'absorption for 8 h for 1 mg/cm2 soil load' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- dropped unlinked row (NIL): 'Absorption for 16 h' — extend the ontology if this is a real PK parameter (source ['Wester_1996:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=2
- molar mass: none found for '2' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures '2', not 24_dichlorophenoxyacetic_acid — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Wester_1996_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.667 (4/6 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[in vivo absorption of 2,4-d in the rhesus monkey]` |  | 8.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[over 24 h]` | 8.6 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 |  | ['Wester_1996:abstract'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B24_dichlorophenoxyacetic_acid%5D%20D_24DichlorophenoxyaceticAcid_Wester1996_reference&amp;body=Drug%3A%2024_dichlorophenoxyacetic_acid%0ARecord%3A%20D_24DichlorophenoxyaceticAcid_Wester1996_reference%0APaper%3A%20Wester_1996%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_24_dichlorophenoxyacetic_acid%2FD_24DichlorophenoxyaceticAcid_Wester1996_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 01:19 UTC</sub>
