<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Nitrazepam&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/&quot;},{&quot;label&quot;:&quot;Brockmeyer_1990 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nitrazepam_Jochemsen1983_reference&quot;,&quot;label&quot;:&quot;Jochemsen_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/Nitrazepam_Jochemsen1983_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nitrazepam_Kangas1979v2_reference&quot;,&quot;label&quot;:&quot;Kangas_1979_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/Nitrazepam_Kangas1979v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nitrazepam_Abernethy1986_reference&quot;,&quot;label&quot;:&quot;Abernethy_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/Nitrazepam_Abernethy1986_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nitrazepam_Jochemsen1982v2_reference&quot;,&quot;label&quot;:&quot;Jochemsen_1982_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/Nitrazepam_Jochemsen1982v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nitrazepam_Ochs1983_reference&quot;,&quot;label&quot;:&quot;Ochs_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/Nitrazepam_Ochs1983_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nitrazepam_van1998_reference&quot;,&quot;label&quot;:&quot;van_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nitrazepam/Nitrazepam_van1998_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nitrazepam — `Nitrazepam_Brockmeyer1990_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q44 unit mg ([mass]) vs dimensionless; Q26 unit mg ([mass]) vs [length] ** 3 / [time]; Q370 unit mg ([mass]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="Nitrazepam" model-id="Nitrazepam_Brockmeyer1990_reference" status="rejected" stale="false" population="healthy volunteers" measured-compound="Nitrazepam" parameterization="mechanistic" topology="1C"></div>

## Citation
Brockmeyer NH, Mertins L, Klimek K, Goos M, Ohnhaus EE. Comparative effects of rifampin and/or probenecid on the pharmacokinetics of temazepam and nitrazepam. International journal of clinical pharmacology, therapy, and toxicology 28(9):387–393 (1990).

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult · n = 16.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clb_nitrazepam cl_nitrazepam fe_nitrazepam clr_nitrazepam ae_nitrazepam clfm_nitrazepam v_nitrazepam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| total body clearance of antipyrine increased by | CLb | 87 |  |
| total body clearance of nitrazepam increased by | CL | 83 |  |
| urinary clearance of norantipyrine glucuronide fraction (before probenecid) | fe | 211 | mg |
| urinary clearance of norantipyrine glucuronide fraction (after probenecid) | CLR | 159 | mg |
| urinary clearance of 4-OH-antipyrine glucuronide fraction (before probenecid) | Ae | 259 | mg |
| urinary clearance of 4-OH-antipyrine glucuronide fraction (after probenecid) | CLfm | 191 | mg |
| volume of distribution | V | 300.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nitrazepam/Nitrazepam_Brockmeyer1990_reference/Nitrazepam_Brockmeyer1990_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss:120b (partly confirmed, agreement 0.4). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q44 unit mg ([mass]) vs dimensionless; Q26 unit mg ([mass]) vs [length] ** 3 / [time]; Q370 unit mg ([mass]) vs [length] ** 3 / [time].**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — nitrazepam: CLb 87, CL 83, fe 211 mg, CLR 159 mg, Ae 259 mg, CLfm 191 mg, V 300 L.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of total body clearance of antipyrine increased by: this record has 87, the second reading none; it also differs on 5 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| total body clearance of antipyrine increased by | `Q23` · CLb | 87 |  |  |  |  | llm_corrected (0.6) | Brockmeyer_1990:abstract |
| total body clearance of nitrazepam increased by | `Q22` · CL | 83 |  |  |  |  | llm_confirmed (0.6) | Brockmeyer_1990:abstract |
| urinary clearance of norantipyrine glucuronide fraction (before probenecid) | `Q44` · fe | 211 | mg |  |  | mg | llm_corrected (0.6) | Brockmeyer_1990:abstract |
| urinary clearance of norantipyrine glucuronide fraction (after probenecid) | `Q26` · CLR | 159 | mg |  |  | mg | llm_corrected (0.6) | Brockmeyer_1990:abstract |
| urinary clearance of 4-OH-antipyrine glucuronide fraction (before probenecid) | `Q91` · Ae | 259 | mg | 0.000259 | kg | mg | llm_corrected (0.6) | Brockmeyer_1990:abstract |
| urinary clearance of 4-OH-antipyrine glucuronide fraction (after probenecid) | `Q370` · CLfm | 191 | mg |  |  | mg | llm_corrected (0.6) | Brockmeyer_1990:abstract |
| volume of distribution | `Q61` · V | 300.0 | L | 0.3 | m3 | L | review_gapfill (0.7) | Vikingsson_2017:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('total clearance of antipyrine after probenecid decreased by', value 22) — already have one for this compound
- dropped duplicate Q22 ('total clearance of nitrazepam after probenecid decreased by', value 25) — already have one for this compound
- unit_dimension_mismatch: 'urinary clearance of norantipyrine glucuronide fraction (before probenecid)' → Q44 (unit '[mass]' vs ontology 'dimensionless') — route to review
- unit_dimension_mismatch: 'urinary clearance of norantipyrine glucuronide fraction (after probenecid)' → Q26 (unit '[mass]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'urinary clearance of 4-OH-antipyrine glucuronide fraction (after probenecid)' → Q370 (unit '[mass]' vs ontology '[length] ** 3 / [time]') — route to review
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 376)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nitrazepam
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Vikingsson_2017's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Brockmeyer_1990_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model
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
| `gpt-oss:120b` | partly confirmed | 0.4 (4/10 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[glucuronide fraction of norantipyrine]` |  | 211 | only_one_extracted |
| `gpt-oss:120b` | `parameters[total body clearance of antipyrine increased by]` | 87 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[total body clearance of antipyrine increased by]` |  | 87 | only_one_extracted |
| `gpt-oss:120b` | `parameters[total body clearance of nitrazepam increased by]` | 83 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[urinary clearance of 4-oh-antipyrine glucuronide fraction]` | 259 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[urinary clearance of norantipyrine glucuronide fraction]` | 211 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q26 | fail | [length] ** 3 / [time] | mg ([mass]) | ['Brockmeyer_1990:abstract'] |
| C5_dimension_Q370 | fail | [length] ** 3 / [time] | mg ([mass]) | ['Brockmeyer_1990:abstract'] |
| C5_dimension_Q44 | fail | dimensionless | mg ([mass]) | ['Brockmeyer_1990:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Vikingsson_2017:review'] |
| C5_dimension_Q91 | pass | [mass] |  | ['Brockmeyer_1990:abstract'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] |  | ['Brockmeyer_1990:abstract'] |
| C5_unit_missing_Q23 | fail | [length] ** 3 / [time] |  | ['Brockmeyer_1990:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 87 | ['Brockmeyer_1990:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 300 L | ['Vikingsson_2017:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnitrazepam%5D%20Nitrazepam_Brockmeyer1990_reference&amp;body=Drug%3A%20nitrazepam%0ARecord%3A%20Nitrazepam_Brockmeyer1990_reference%0APaper%3A%20Brockmeyer_1990%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nitrazepam%2FNitrazepam_Brockmeyer1990_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 08:09 UTC</sub>
