<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avibactam&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/&quot;},{&quot;label&quot;:&quot;Li_2019 \u00b7 avibactam&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Avibactam_Chen2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Chen2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Dimelow2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dimelow_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Dimelow2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_nonrrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_nonrrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_nonrrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_rrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_rrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_rrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Li2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Li_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Li2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Zhou2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhou_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Zhou2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Avibactam — `Avibactam_Li2019_avibactam`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> No volume or clearance — not a compartmental population PK model.

<div class="pk-model-meta" hidden drug="Avibactam" model-id="Avibactam_Li2019_avibactam" status="rejected" stale="false" population="adults with complicated intra-abdominal infection, complicated urinary tract infection, or pneumonia" measured-compound="avibactam" parameterization="mechanistic" topology="1C"></div>

## Citation
Li J, Lovern M, Green ML, Chiu J, Zhou D, Comisar C et al. Ceftazidime-Avibactam Population Pharmacokinetic Modeling and Pharmacodynamic Target Attainment Across Adult Indications and Patient Subgroups. Clinical and translational science 12(2):151–163 (2019).
  ·  DOI: [10.1111/cts.12585](https://doi.org/10.1111/cts.12585)

## Population and dosing

**Population:** adults with complicated intra-abdominal infection, complicated urinary tract infection, or pneumonia · condition serious bacterial infections · age group adult · n = 4224.

**Dosing:** 500, 2000 mg, iv, multiple, every 8 h.

**Dosed compound ≠ measured compound:** dosed ceftazidime-avibactam, measured avibactam.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="k14_avibactam kout_peripheral_avibactam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Severe 1 impairment | k14 | 8.88 | 1/h |
| q48 h | kout_peripheral | 105 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_avibactam/Avibactam_Li2019_avibactam/Avibactam_Li2019_avibactam_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No volume or clearance — not a compartmental population PK model.**

The paper reports no distribution volume and no clearance or elimination rate; it is an exposure/outcome paper.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has ceftazidime-avibactam, the second reading avibactam; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Severe 1 impairment | `Q347` · k14 | 8.88 | 1/h | 0.002467 | 1/s | 1/h | llm (0.6) | Li_2019_table_4:row19:col4 |
| q48 h | `Q346` · kout_peripheral | 105 | 1/h | 0.02917 | 1/s | 1/h | llm (0.6) | Li_2019_table_4:row31:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Normal (&gt; 80 mL/min);' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row2:col4'])
- dropped unlinked row (NIL): '2000-500 mg q8 h' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row3:col4'])
- dropped unlinked row (NIL): 'Mild impairment' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row8:col4'])
- dropped unlinked row (NIL): 'Moderate impairment' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row13:col4'])
- dropped unlinked row (NIL): '(31 to &lt; 50 mL/min);' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row14:col4'])
- dropped unlinked row (NIL): '1000-250 mg q8 h' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row15:col4'])
- dropped unlinked row (NIL): 'Severe 2 impairment' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row24:col4'])
- dropped unlinked row (NIL): '(6 to &lt; 15 mL/min);' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row25:col4'])
- dropped unlinked row (NIL): '750-187.5 mg q24 h' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row26:col4'])
- dropped unlinked row (NIL): 'ESRD; 750-187.5 mg' — extend the ontology if this is a real PK parameter (source ['Li_2019_table_4:row30:col4'])
- implicit units: 'Severe 1 impairment' → 1/h (from the popPK convention: 'The parameter is described as a first-order transfer rate constant. In population pharmacokinetics, first-order rate con')
- implicit units: 'q48 h' → 1/h (from the popPK convention: 'The parameter is described as a first-order rate constant for irreversible elimination. First-order elimination rate con')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=avibactam
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- amount-only peripheral compartment: a peripheral output rate (kout_peripheral) is present with no reported volume — model its AMOUNT; concentration is not identifiable without an assumed volume
- population split: 'avibactam' subgroup of Li_2019 (paper reports 3 populations: auc ss,0-24 geometric mean (cv), m•h/l, avibactam, estimate)

**Extraction notes:**
- table Li_2019_table_3: ragged_grid
- table Li_2019_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (209 record(s))
- table Li_2019_table_4: unknown_column_role
- table Li_2019_table_4: missing_label
- table Li_2019_table_4: unparsed_numeric_cell
- companion parameter table 4 transcribed (62 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.2 (3/15 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[q48 h]` | 105 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[severe 1 impairment]` | 8.88 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_category]` |  | 0.0678 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_crcl]` |  | 0.00279 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_crcl_power]` |  | 1.05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q356_category]` |  | 20.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_wt_power]` |  | 1.08 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ1: cl]` |  | 10.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ2: vc]` |  | 11.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ3: q]` |  | 5.44 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ4: vp]` |  | 6.91 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | ceftazidime-avibactam | avibactam | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q346 | pass | 1 / [time] |  | ['Li_2019_table_4:row31:col4'] |
| C5_dimension_Q347 | pass | 1 / [time] |  | ['Li_2019_table_4:row19:col4'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavibactam%5D%20Avibactam_Li2019_avibactam&amp;body=Drug%3A%20avibactam%0ARecord%3A%20Avibactam_Li2019_avibactam%0APaper%3A%20Li_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avibactam%2FAvibactam_Li2019_avibactam%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-09 16:28 UTC</sub>
