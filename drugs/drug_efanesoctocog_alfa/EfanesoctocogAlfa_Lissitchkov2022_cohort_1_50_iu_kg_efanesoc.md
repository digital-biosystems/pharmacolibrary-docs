<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efanesoctocog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/&quot;},{&quot;label&quot;:&quot;Lissitchkov_2022 \u00b7 cohort_1_50_iu_kg_efanesoctocog_alfa_day_22&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EfanesoctocogAlfa_Lissitchkov2023_reference&quot;,&quot;label&quot;:&quot;Lissitchkov_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_Lissitchkov2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EfanesoctocogAlfa_Sattler2026_reference&quot;,&quot;label&quot;:&quot;Sattler_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_Sattler2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EfanesoctocogAlfa_von2023_reference&quot;,&quot;label&quot;:&quot;von_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_von2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Efanesoctocog alfa — `EfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Efanesoctocog alfa" model-id="EfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc" status="needs_review" stale="false" population="adult males with severe hemophilia A" measured-compound="efanesoctocog_alfa" parameterization="mechanistic" topology="1C"></div>

## Citation
Lissitchkov T, Willemze A, Katragadda S, Rice K, Poloskey S, Benson C. Efanesoctocog alfa for hemophilia A: results from a phase 1 repeat-dose study. Blood advances 6(4):1089–1094 (2022).
  ·  DOI: [10.1182/bloodadvances.2021006119](https://doi.org/10.1182/bloodadvances.2021006119)

## Population and dosing

**Population:** adult males with severe hemophilia A · condition hemophilia A · age group adult.

**Dosing:** 50, 65 IU/kg, iv, multiple, every 168 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_efanesoctocog_alfa cmax_efanesoctocog_alfa auct_efanesoctocog_alfa mrt_efanesoctocog_alfa cl_efanesoctocog_alfa v_efanesoctocog_alfa"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2, h | t1/2z | 41.3 | h |
| Cmax, IU/dL† | Cmax | 131 | IU/dL |
| AUC0-τ, h × IU/dL | AUCt | 8290 | h × IU/dL |
| MRTinf, h | MRT | 62.3 | h |
| Geometric mean clearance at-steady state (CLss) | CL | 0.6 | mL/h per kilogram |
| volume of distribution | V | 31.0 | mL/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc/EfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.545). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has efanesoctocog_alfa, the second reading efanesoctocog alfa; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2, h | `Q57` · t1/2z | 41.3 | h | 1.487e+05 | s | h | half_life_rule (0.95) | T2:row2:col2 |
| Cmax, IU/dL† | `Q32` · Cmax | 131 | IU/dL |  |  | IU/dl | llm_confirmed (0.6) | T2:row3:col2 |
| AUC0-τ, h × IU/dL | `Q19` · AUCt | 8290 | h × IU/dL |  |  | (h·IU)/dl | exact (1) | T2:row4:col2 |
| MRTinf, h | `Q53` · MRT | 62.3 | h | 2.243e+05 | s | h | exact (1) | T2:row7:col2 |
| Geometric mean clearance at-steady state (CLss) | `Q22` · CL | 0.6 | mL/h per kilogram | 1.167e-08 | m3/s | L/h | boundary (0.8) | Lissitchkov_2022:other_prose |
| volume of distribution | `Q61` · V | 31.0 | mL/kg | 0.00217 | m3 | L | review_gapfill (0.7) | Sattler_2026:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'IU/dL' (Cmax)
- unit_dimension_unknown: 'h × IU/dL' (AUCt)
- dropped unlinked row (NIL): 'CLss, mL/h/kg' — extend the ontology if this is a real PK parameter (source ['T2:row5:col2'])
- dropped unlinked row (NIL): 'IR, IU/dL per IU/kg' — extend the ontology if this is a real PK parameter (source ['T2:row6:col2'])
- dropped unlinked row (NIL): 'Accumulation index‡' — extend the ontology if this is a real PK parameter (source ['T2:row8:col2'])
- salvaged Q22 ('Geometric mean clearance at-steady state (CLss)'=0.6) from results prose — parameter table was unreadable
- implicit units: 'Cmax, IU/dL†' — the LLM proposed 'IU/dL', whose dimension does not fit Q32; left unset
- implicit units: 'AUC0-τ, h × IU/dL' — the LLM proposed 'h × IU/dL', whose dimension does not fit Q19; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=efanesoctocog_alfa
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'cohort 1 (50 iu/kg efanesoctocog alfa [n = 9]) / day 22' subgroup of Lissitchkov_2022 (paper reports 4 populations: cohort 1 (50 iu/kg efanesoctocog alfa [n = 9]) / day 1*, cohort 1 (50 iu/kg efanesoctocog alfa [n = 9]) / day 22, cohort 2 (65 iu/kg efanesoctocog alfa [n = 14]) / day 1*, cohort 2 (65 iu/kg efanesoctocog alfa [n = 14]) / day 22)
- molar mass: none found for 'efanesoctocog_alfa' — its concentrations stay mass-only
- gap-filled Q61 (V) from Sattler_2026's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table T2: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.545 (6/11 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[accumulation index]` |  | 1.07 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clss]` |  | 0.60 | only_one_extracted |
| `gpt-oss-120b` | `parameters[geometric mean clearance at-steady state]` | 0.6 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | efanesoctocog_alfa | efanesoctocog alfa | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | efanesoctocog_alfa | efanesoctocog alfa | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | fail |  |  |  |  |  |
| C1_half_life_beta | pass | 41.3 | 35.81 | 0.8671 | 0.25 | reported t½β |
| C5_dimension_Q53 | pass | [time] |  |  |  | ['T2:row7:col2'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['T2:row2:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['Sattler_2026:review'] |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 | h × IU/dL |  |  | ['T2:row4:col2'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 | IU/dL |  |  | ['T2:row3:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.6 |  |  | ['Lissitchkov_2022:other_prose'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.042 L/h |  |  | ['Lissitchkov_2022:other_prose'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.17 L |  |  | ['Sattler_2026:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befanesoctocog_alfa%5D%20EfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc&amp;body=Drug%3A%20efanesoctocog_alfa%0ARecord%3A%20EfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc%0APaper%3A%20Lissitchkov_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efanesoctocog_alfa%2FEfanesoctocogAlfa_Lissitchkov2022_cohort_1_50_iu_kg_efanesoc%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 02:51 UTC</sub>
