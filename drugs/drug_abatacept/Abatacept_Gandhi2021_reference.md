<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;abatacept&quot;,&quot;href&quot;:&quot;drugs/drug_abatacept/&quot;},{&quot;label&quot;:&quot;Gandhi_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Abatacept_Takahashi2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Takahashi_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_abatacept/Abatacept_Takahashi2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Abatacept_Zhong2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhong_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_abatacept/Abatacept_Zhong2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Li_2019_DAS28&quot;,&quot;label&quot;:&quot;Li_2019 \u00b7 DAS28&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_abatacept/pd_Li_2019_DAS28.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# abatacept — `Abatacept_Gandhi2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> No volume or clearance — not a compartmental population PK model; parameter(s) whose unit cannot belong to their code left out: 'KA (L/h)' 0.00521 L/h ≠ Q49; 'VC (L) a' 3.29 Units ≠ Q63; 'CL (L/h) a' 0.0179 Units ≠ Q22.

<div class="pk-model-meta" hidden drug="abatacept" model-id="Abatacept_Gandhi2021_reference" status="rejected" stale="false" population="adults with rheumatoid arthritis and children with polyarticular juvenile idiopathic arthritis" measured-compound="abatacept" parameterization="mechanistic" topology="1C"></div>

## Citation
Gandhi Y, Passarell JA, Roy A, Murthy B. Model-Based Selection and Recommendation for Subcutaneous Abatacept Dose in Patients With Polyarticular Juvenile Idiopathic Arthritis. Journal of clinical pharmacology 61(5):688–699 (2021).
  ·  DOI: [10.1002/jcph.1797](https://doi.org/10.1002/jcph.1797)

## Population and dosing

**Population:** adults with rheumatoid arthritis and children with polyarticular juvenile idiopathic arthritis · condition rheumatoid arthritis and polyarticular juvenile idiopathic arthritis · age group mixed.

**Dosing:** 50, 87.5, 125 mg, subcutaneous, multiple, every 168 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted, plus 5 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="q_abatacept fab_abatacept allometric_exponent_abatacept theta_allometric_exponent_body_weight_power_abatacept theta_allometric_exponent_albumin_power_abatacept theta_q23_weight_power_abatacept theta_allometric_exponent_weight_power_abatacept theta_q22_sex_power_abatacept"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| Intercompartmental CL (L/h) | Q | 0.0231 | L/h |  |
| Bioavailability of SC formulation a | Fab | 0.770 | Units | 0.516 (None% RSE) |
| Power of body weight on bioavailability | allometric_exponent | -0.506 | Units |  |
| theta_allometric_exponent_body_weight_power | theta_allometric_exponent_body_weight_power | 0.706 |  |  |
| theta_allometric_exponent_albumin_power | theta_allometric_exponent_albumin_power | -0.722 |  |  |
| theta_q23_weight_power | theta_q23_weight_power | 0.0742 |  |  |
| theta_allometric_exponent_weight_power | theta_allometric_exponent_weight_power | 0.102 |  |  |
| theta_q22_sex_power | theta_q22_sex_power | 0.0674 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_abatacept/Abatacept_Gandhi2021_reference/Abatacept_Gandhi2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.344). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No volume or clearance — not a compartmental population PK model; parameter(s) whose unit cannot belong to their code left out: 'KA (L/h)' 0.00521 L/h ≠ Q49; 'VC (L) a' 3.29 Units ≠ Q63; 'CL (L/h) a' 0.0179 Units ≠ Q22.**

The paper reports no distribution volume and no clearance or elimination rate; it is an exposure/outcome paper. A reported unit could not be converted (Fab and allometric_exponent), so that value has no SI equivalent. Extracted — abatacept: Q 0.0231 L/h, Fab 0.77 Units, allometric_exponent -0.506 Units.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[bioavailability of sc formulation a].parameter_id`: this record has Q44, the second reading Q40; it also differs on 20 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| Intercompartmental CL (L/h) | `Q30` · Q | 0.0231 | L/h | 6.417e-09 | m3/s | l/h | llm_corrected (0.6) | jcph1797-tbl-0002:row19:col1, jcph1797-tbl-0002:row19:col2 |  |
| Bioavailability of SC formulation a | `Q40` · Fab | 0.770 | Units |  |  |  | llm_confirmed (0.6) | jcph1797-tbl-0002:row20:col1, jcph1797-tbl-0002:row20:col2 | 0.516 (None% RSE) |
| Power of body weight on bioavailability | `Q319` · allometric_exponent | -0.506 | Units |  |  |  | llm_corrected (0.6) | jcph1797-tbl-0002:row22:col1, jcph1797-tbl-0002:row22:col2 |  |
| theta_allometric_exponent_body_weight_power | `Q900` · theta_allometric_exponent_body_weight_power | 0.706 |  |  |  |  |  | jcph1797-tbl-0002:row9:col1, jcph1797-tbl-0002:row9:col2 |  |
| theta_allometric_exponent_albumin_power | `Q900` · theta_allometric_exponent_albumin_power | -0.722 |  |  |  |  |  | jcph1797-tbl-0002:row11:col1, jcph1797-tbl-0002:row11:col2 |  |
| theta_q23_weight_power | `Q900` · theta_q23_weight_power | 0.0742 |  |  |  |  |  | jcph1797-tbl-0002:row12:col1, jcph1797-tbl-0002:row12:col2 |  |
| theta_allometric_exponent_weight_power | `Q900` · theta_allometric_exponent_weight_power | 0.102 |  |  |  |  |  | jcph1797-tbl-0002:row13:col1, jcph1797-tbl-0002:row13:col2 |  |
| theta_q22_sex_power | `Q900` · theta_q22_sex_power | 0.0674 |  |  |  |  |  | jcph1797-tbl-0002:row14:col1, jcph1797-tbl-0002:row14:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'KA (L/h)' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'Power of body weight on VC' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'Power of albumin on CL b' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'VP (L) a' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'Bioavailability of SC formulation a' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'Proportional residual error' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'Additive residual error' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- table section iiv: 'Minimum value of the objective function = 65 061.705' routed out of structural estimates ('Interindividual Variability/Residual Variability')
- unit_dimension_mismatch: 'KA (L/h)' → Q49 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'KA (L/h)' left out of the parameters: its unit 'L/h' cannot be Q49 (kabs) — see dimension_conflicts
- unit_dimension_mismatch: 'VC (L) a' → Q63 (unit '[luminosity] / [length] ** 2' vs ontology '[length] ** 3') — route to review
- 'VC (L) a' left out of the parameters: its unit 'Units' cannot be Q63 (V1) — see dimension_conflicts
- dropped unlinked row (NIL): 'Power of body weight on VC' — extend the ontology if this is a real PK parameter (source ['jcph1797-tbl-0002:row5:col1', 'jcph1797-tbl-0002:row5:col2'])
- dropped unlinked row (NIL): 'Power of age on VC' — extend the ontology if this is a real PK parameter (source ['jcph1797-tbl-0002:row6:col1', 'jcph1797-tbl-0002:row6:col2'])
- unit_dimension_mismatch: 'CL (L/h) a' → Q22 (unit '[luminosity] / [length] ** 2' vs ontology '[length] ** 3 / [time]') — route to review
- 'CL (L/h) a' left out of the parameters: its unit 'Units' cannot be Q22 (CL) — see dimension_conflicts
- dropped unlinked row (NIL): 'Power of GFR on CL b' — extend the ontology if this is a real PK parameter (source ['jcph1797-tbl-0002:row10:col1', 'jcph1797-tbl-0002:row10:col2'])
- unit_dimension_mismatch: 'VP (L) a' → Q64 (unit '[luminosity] / [length] ** 2' vs ontology '[length] ** 3') — route to review
- 'VP (L) a' left out of the parameters: its unit 'Units' cannot be Q64 (V2) — see dimension_conflicts
- dropped unlinked row (NIL): 'Power of body weight on VP' — extend the ontology if this is a real PK parameter (source ['jcph1797-tbl-0002:row17:col1', 'jcph1797-tbl-0002:row17:col2'])
- dropped unlinked row (NIL): 'Minimum value of the objective function = 65 061.705' — extend the ontology if this is a real PK parameter (source ['jcph1797-tbl-0002:row27:col1', 'jcph1797-tbl-0002:row27:col2'])
- covariate effect for Q23 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q22 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=abatacept
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'abatacept' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell jcph1797-tbl-0002:row2:col5 = '74.9%'
- unparsed cell jcph1797-tbl-0002:row5:col5 = '61.5%'
- unparsed cell jcph1797-tbl-0002:row11:col5 = '14.3%'
- unparsed cell jcph1797-tbl-0002:row16:col5 = '54.7%'
- unparsed cell jcph1797-tbl-0002:row20:col5 = '49.2%'
- unparsed cell jcph1797-tbl-0002:row25:col5 = '12.3%'
- unparsed cell jcph1797-tbl-0002:row26:col5 = '12.3%'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.344 (11/32 fields) | 21 |

<details><summary>21 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bioavailability of sc formulation a].parameter_id` | Q44 | Q40 | mismatch |
| `gpt-oss-120b` | `parameters[cl (l/h) a].covariate_forms` | ['power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[intercompartmental cl]` | 7.25 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[power of age on bioavailability]` | 27.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[power of body weight on bioavailability].covariate_forms` | ['power', 'power', 'power', 'power'] | ['power'] | mismatch |
| `gpt-oss-120b` | `parameters[theta_allometric_exponent_body_weight_power]` | 6.99 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_allometric_exponent_sex_power]` |  | 21.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_allometric_exponent_weight_power]` | 12.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_sex_power]` | 21.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q23_albumin_power]` |  | 9.69 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q23_body_weight_power]` |  | 2.93 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q23_gfr_power]` |  | 7.19 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q23_weight_power]` |  | 12.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q314_albumin_power]` | 9.69 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q900_gfr_power]` | 7.19 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q900_weight_power]` | 12.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_age_power]` |  | 23.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_body_weight_power]` |  | 6.99 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v2_body_weight_power]` |  | 7.20 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc (l) a].covariate_forms` | [] | ['power', 'power'] | mismatch |
| `gpt-oss-120b` | `parameters[vp (l) a].covariate_forms` | [] | ['power'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | fail |  |  |  |
| C2_reference | fail |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['jcph1797-tbl-0002:row19:col1', 'jcph1797-tbl-0002:row19:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Babatacept%5D%20Abatacept_Gandhi2021_reference&amp;body=Drug%3A%20abatacept%0ARecord%3A%20Abatacept_Gandhi2021_reference%0APaper%3A%20Gandhi_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_abatacept%2FAbatacept_Gandhi2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 23:32 UTC</sub>
