<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;2,3,7,8-Tetrachlorodibenzofuran&quot;,&quot;href&quot;:&quot;drugs/toxin_2378_tetrachlorodibenzofuran/&quot;},{&quot;label&quot;:&quot;Steward_1996_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;D_2378Tetrachlorodibenzofuran_Ioannou1983_reference&quot;,&quot;label&quot;:&quot;Ioannou_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_2378_tetrachlorodibenzofuran/D_2378Tetrachlorodibenzofuran_Ioannou1983_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_2378Tetrachlorodibenzofuran_DeVito1995_reference&quot;,&quot;label&quot;:&quot;DeVito_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_2378_tetrachlorodibenzofuran/D_2378Tetrachlorodibenzofuran_DeVito1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_2378Tetrachlorodibenzofuran_Muir1992_reference&quot;,&quot;label&quot;:&quot;Muir_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_2378_tetrachlorodibenzofuran/D_2378Tetrachlorodibenzofuran_Muir1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_2378Tetrachlorodibenzofuran_Steward1996_reference&quot;,&quot;label&quot;:&quot;Steward_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_2378_tetrachlorodibenzofuran/D_2378Tetrachlorodibenzofuran_Steward1996_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 2,3,7,8-Tetrachlorodibenzofuran — `D_2378Tetrachlorodibenzofuran_Steward1996v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> The assimilated body burden parameter carries a time unit that contradicts its mass-based definition, causing a dimensional rejection.

<div class="pk-model-meta" hidden drug="2,3,7,8-Tetrachlorodibenzofuran" model-id="D_2378Tetrachlorodibenzofuran_Steward1996v2_reference" status="rejected" stale="false" population="rainbow trout (Oncorhynchus mykiss)" measured-compound="2" parameterization="mechanistic" topology="retention"></div>

## Citation
Steward AR, Maslanka R, Pangrekar J, Kumar S, Sikka HC. Disposition and metabolism of 2,3,7,8-tetrachlorodibenzofuran by rainbow trout (Oncorhynchus mykiss). Toxicology and applied pharmacology 139(2):418–429 (1996).
  ·  DOI: [10.1006/taap.1996.0183](https://doi.org/10.1006/taap.1996.0183)

## Population and dosing

**Population:** rainbow trout (Oncorhynchus mykiss) · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed 2,3,7,8-Tetrachlorodibenzofuran, measured 2.

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="body_burden_2 ct_2 t1_2z_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| The assimilated body burden of TCDF equivalents | body_burden | 14.8 | days |
| concentrations of TCDF equivalents in liver | Ct | 0.37 | ng/g liver |
| whole body half-life | t1/2z | 14.15 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_2378_tetrachlorodibenzofuran/D_2378Tetrachlorodibenzofuran_Steward1996v2_reference/D_2378Tetrachlorodibenzofuran_Steward1996v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.4). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The assimilated body burden parameter carries a time unit that contradicts its mass-based definition, causing a dimensional rejection.**

The record lists the assimilated body burden as 14.8 days, yet defines it as the amount of substance retained in the body. This creates a conflict between the time unit and the required mass dimension. The second reader also disagreed on several parameters, noting that some values were present in the record while others were missing. Extracted — 2: body_burden 14.8 days, Ct 0.37 ng/g liver, t1/2z 14.2 days.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of concentration of tcdf equivalents in liver: this record has none, the second reading 0.37; it also differs on 5 more fields. That field does not shape the model.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| The assimilated body burden of TCDF equivalents | `Q414` · body_burden | 14.8 | days |  |  | d | llm_confirmed (0.6) | Steward_1996_2:abstract |
| concentrations of TCDF equivalents in liver | `Q75` · Ct | 0.37 | ng/g liver |  |  | ng/(g·l·iver) | llm (0.6) | Steward_1996_2:abstract, Steward_1996_2:abstract |
| whole body half-life | `Q57` · t1/2z | 14.15 | days | 1.223e+06 | s | d | llm_confirmed (0.6) | Steward_1996_2:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'The fish were dosed orally with [3H]TCDF' — extend the ontology if this is a real PK parameter (source ['Steward_1996_2:abstract'])
- dropped unlinked row (NIL): 'fish were terminated at' — extend the ontology if this is a real PK parameter (source ['Steward_1996_2:abstract'])
- dropped unlinked row (NIL): 'determination of tissue distribution' — extend the ontology if this is a real PK parameter (source ['Steward_1996_2:abstract'])
- dropped unlinked row (NIL): 'Unassimilated TCDF' — extend the ontology if this is a real PK parameter (source ['Steward_1996_2:abstract', 'Steward_1996_2:abstract'])
- unit_dimension_mismatch: 'The assimilated body burden of TCDF equivalents' → Q414 (unit '[time]' vs ontology '[mass]') — route to review
- unit_dimension_unknown: '% of the body burden of TCDF equivalents' (body_burden)
- dropped duplicate Q414 ('Trout muscle', value 32) — already have one for this compound
- unit_dimension_unknown: 'ng/g liver' (Ct)
- dropped unlinked row (NIL): 'concentrations of TCDF equivalents in bile' — extend the ontology if this is a real PK parameter (source ['Steward_1996_2:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=2
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- toxin: whole body half-life printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for '2' ('no full name in the paper') — left in mass units
- molar mass: none found for '2' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures '2', not 2378_tetrachlorodibenzofuran — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Steward_1996_2_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.4 (4/10 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[concentration of tcdf equivalents in liver]` |  | 0.37 | only_one_extracted |
| `gpt-oss-120b` | `parameters[concentrations of tcdf equivalents in liver]` | 0.37 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life of unassimilated tcdf elimination]` |  | 0.84 | only_one_extracted |
| `gpt-oss-120b` | `parameters[percentage of body burden in trout muscle at 3 days]` |  | 32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[the assimilated body burden of tcdf equivalents]` | 14.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[whole body half-life]` | 14.15 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q414 | fail | [mass] | days ([time]) | ['Steward_1996_2:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Steward_1996_2:abstract'] |
| C5_unit_missing_Q75 | fail | [mass] / [length] ** 3 | ng/g liver | ['Steward_1996_2:abstract', 'Steward_1996_2:abstract'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B2378_tetrachlorodibenzofuran%5D%20D_2378Tetrachlorodibenzofuran_Steward1996v2_reference&amp;body=Drug%3A%202378_tetrachlorodibenzofuran%0ARecord%3A%20D_2378Tetrachlorodibenzofuran_Steward1996v2_reference%0APaper%3A%20Steward_1996_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_2378_tetrachlorodibenzofuran%2FD_2378Tetrachlorodibenzofuran_Steward1996v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 00:59 UTC</sub>
