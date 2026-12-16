<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Betamethasone phosphate&quot;,&quot;href&quot;:&quot;drugs/drug_betamethasone_phosphate/&quot;},{&quot;label&quot;:&quot;Krzyzanski_2021_2 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Betamethasone phosphate — `BetamethasonePhosphate_Krzyzanski2021v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Betamethasone phosphate" model-id="BetamethasonePhosphate_Krzyzanski2021v2_reference" status="rejected" stale="false" population="healthy nonpregnant Indian women" measured-compound="betamethasone" parameterization="mechanistic" topology="1C"></div>

## Citation
Krzyzanski W, Milad MA, Jobe AH, Peppard T, Bies RR, Jusko WJ. Population pharmacodynamic modeling of intramuscular and oral dexamethasone and betamethasone effects on six biomarkers with circadian complexities in Indian women. Journal of pharmacokinetics and pharmacodynamics 48(3):411–438 (2021).
  ·  DOI: [10.1007/s10928-021-09755-y](https://doi.org/10.1007/s10928-021-09755-y)

## Population and dosing

**Population:** healthy nonpregnant Indian women · condition healthy · age group adult.

**Dosing:** 6, 12 mg, im, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed betamethasone_phosphate, dexamethasone_phosphate, betamethasone_phosphate/acetate, measured betamethasone.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="a1_betamethasone equation_variable_betamethasone a2_betamethasone cmin_betamethasone kout_peripheral_betamethasone"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| a1, ng/L | A1 | 23.6 | ng/L | 4.2 |  |
| b1, ng/L | equation variable | 1.70 | ng/L | 54.0 |  |
| a2, ng/L | A2 | -2.51 | ng/L | 21.7 | 0 (None% RSE) |
| b2ANC, cells/μL | Cmin | -59.7 |  | 53.3 |  |
| kbe, 1/h | kout_peripheral | 0.448 | 1/h | 2.6 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_betamethasone_phosphate/BetamethasonePhosphate_Krzyzanski2021v2_reference/BetamethasonePhosphate_Krzyzanski2021v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has betamethasone_phosphate, dexamethasone_phosphate, betamethasone_phosphate/acetate, the second reading unknown; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| a1, ng/L | `Q415` · A1 | 23.6 | ng/L |  |  | ng/l | 4.2 | exact (1) | Tab1:row2:col2 |  |
| b1, ng/L | `Q900` · equation variable | 1.70 | ng/L |  |  | ng/l | 54.0 | llm (0.6) | Tab1:row3:col2 |  |
| a2, ng/L | `Q416` · A2 | -2.51 | ng/L |  |  | ng/l | 21.7 | exact (1) | Tab1:row4:col2 | 0 (None% RSE) |
| b2ANC, cells/μL | `Q36` · Cmin | -59.7 |  |  |  |  | 53.3 | llm (0.6) | Krzyzanski_2021_2_table_3:row4:col2 |  |
| kbe, 1/h | `Q346` · kout_peripheral | 0.448 | 1/h | 0.0001244 | 1/s | 1/h | 2.6 | llm (0.6) | Krzyzanski_2021_2_table_4:row1:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'a2, ng/L' routed out of structural estimates ('Variance of IIV (%RSE)')
- table section iiv: 'kout, 1/h' routed out of structural estimates ('Variance of IIV (%RSE)')
- table section iiv: 'σ2' routed out of structural estimates ('Variance of IIV (%RSE)')
- table section iiv: 'kp, 1/h' routed out of structural estimates ('Variance of IIV (%RSE)')
- table section iiv: 'koutBASO, 1/h' routed out of structural estimates ('Variance of IIV (%RSE)')
- table section iiv: 'σBASO2, (cells/μL)2' routed out of structural estimates ('Variance of IIV (%RSE)')
- table section iiv: 'b1ANC, cells/μL' routed out of structural estimates ('Variance of IIV (%RSE)')
- dropped unlinked row (NIL): 'A0, ng/L' — extend the ontology if this is a real PK parameter (source ['Tab1:row1:col2'])
- dropped unlinked row (NIL): 'b2, ng/L' — extend the ontology if this is a real PK parameter (source ['Tab1:row5:col2'])
- dropped PD-category row 'kout, 1/h' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row6:col2'])
- dropped PD-category row 'IC50DEX, ng/L' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row7:col2'])
- dropped PD-category row 'IC50BET, ng/L' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab1:row8:col2'])
- dropped duplicate Q900 ('Cort0, ng/L', value '3.93') — already have one for this compound
- dropped unlinked row (NIL): 'BASO0, cells/μL' — extend the ontology if this is a real PK parameter (source ['Krzyzanski_2021_2_table_2:row0:col2'])
- unit_dimension_mismatch: 'kp, 1/h' → Q410 (unit '1 / [time]' vs ontology 'dimensionless') — route to review
- 'kp, 1/h' left out of the parameters: its unit '1/h' cannot be Q410 (Kp) — see dimension_conflicts
- dropped PD-category row 'koutBASO, 1/h' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_2:row2:col2'])
- dropped PD-category row 'IC50BASODEX, ng/L' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_2:row3:col2'])
- dropped PD-category row 'IC50BASOBET, ng/L' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_2:row4:col2'])
- dropped PD-category row 'ImaxBASODEX' → Q323 (Imax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_2:row5:col2'])
- dropped PD-category row 'ICmaxBASOBET' → Q340 (alpha_progression, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_2:row6:col2'])
- dropped PD-category row 'a0ANC, cells/μL' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_3:row0:col2'])
- dropped duplicate Q900 ('a1ANC, cells/μL', value '112') — already have one for this compound
- dropped PD-category row 'b1ANC, cells/μL' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_3:row2:col2'])
- dropped PD-category row 'a2ANC, cells/μL' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_3:row3:col2'])
- dropped PD-category row 'koutANC, 1/h' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_3:row5:col2'])
- dropped unlinked row (NIL): 'SC50ANCDEX, ng/L' — extend the ontology if this is a real PK parameter (source ['Krzyzanski_2021_2_table_3:row6:col2'])
- dropped unlinked row (NIL): 'SC50ANCBET, ng/L' — extend the ontology if this is a real PK parameter (source ['Krzyzanski_2021_2_table_3:row7:col2'])
- dropped unlinked row (NIL): 'SmaxANCDEX' — extend the ontology if this is a real PK parameter (source ['Krzyzanski_2021_2_table_3:row8:col2'])
- dropped unlinked row (NIL): 'SmaxANCBET' — extend the ontology if this is a real PK parameter (source ['Krzyzanski_2021_2_table_3:row9:col2'])
- dropped PD-category row 'kinTH, cells/uL/h' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_4:row0:col2'])
- dropped PD-category row 'IC50THDEX, ng/mL' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_4:row2:col2'])
- dropped PD-category row 'IC50THBET, ng/mL' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_4:row3:col2'])
- dropped PD-category row 'IC50THC, ng/mL' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Krzyzanski_2021_2_table_4:row4:col2'])
- implicit units: 'b2ANC, cells/μL' — the LLM proposed 'cells/μL', whose dimension does not fit Q36; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=betamethasone
- amount-only peripheral compartment: a peripheral output rate (kout_peripheral) is present with no reported volume — model its AMOUNT; concentration is not identifiable without an assumed volume
- review gap-fill skipped: this record measures 'betamethasone', not betamethasone_phosphate — the review values are the parent's

**Extraction notes:**
- table Tab1: unparsed_numeric_cell
- table Krzyzanski_2021_2_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (10 record(s))
- table Krzyzanski_2021_2_table_3: unbound_uncertainty
- table Krzyzanski_2021_2_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (15 record(s))
- table Krzyzanski_2021_2_table_4: unparsed_numeric_cell
- companion parameter table 4 transcribed (6 record(s))
- no LLM table selection; kept 4 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (10/15 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[b1].parameter_id` | Q900 | Q34 | mismatch |
| `gpt-oss-120b` | `parameters[b2anc, cells/ul]` | -59.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kbe].parameter_id` | Q346 | Q47 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | betamethasone_phosphate, dexamethasone_phosphate, betamethasone_phosphate/acetate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | betamethasone | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q346 | pass | 1 / [time] |  | ['Krzyzanski_2021_2_table_4:row1:col2'] |
| C5_unit_missing_Q36 | fail | [mass] / [length] ** 3 |  | ['Krzyzanski_2021_2_table_3:row4:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbetamethasone_phosphate%5D%20BetamethasonePhosphate_Krzyzanski2021v2_reference&amp;body=Drug%3A%20betamethasone_phosphate%0ARecord%3A%20BetamethasonePhosphate_Krzyzanski2021v2_reference%0APaper%3A%20Krzyzanski_2021_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_betamethasone_phosphate%2FBetamethasonePhosphate_Krzyzanski2021v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 22:24 UTC</sub>
