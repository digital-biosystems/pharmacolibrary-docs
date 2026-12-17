<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interferon beta&quot;,&quot;href&quot;:&quot;drugs/drug_human_interferon_beta/&quot;},{&quot;label&quot;:&quot;Hu_2015_2 \u00b7 moderate_renal_impairment_b&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Human interferon beta — `HumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Human interferon beta" model-id="HumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b" status="needs_review" stale="false" population="subjects with normal or impaired renal function" measured-compound="peginterferon beta-1a" parameterization="apparent" topology="1C"></div>

## Citation
Hu X, Seddighzadeh A, Stecher S, Zhu Y, Goyal J, Matson M et al. Pharmacokinetics, pharmacodynamics, and safety of peginterferon beta-1a in subjects with normal or impaired renal function. Journal of clinical pharmacology 55(2):179–188 (2015).
  ·  DOI: [10.1002/jcph.390](https://doi.org/10.1002/jcph.390)

## Population and dosing

**Population:** subjects with normal or impaired renal function · condition renal impairment · age group adult.

**Dosing:** 0.063, 0.125 mg, subcutaneous, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_peginterferon_beta_1a cmax_peginterferon_beta_1a cl_f_peginterferon_beta_1a tmax_peginterferon_beta_1a t1_2z_peginterferon_beta_1a"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC336 h (h · ng/mL) | AUCt | 48.2 | h · ng/mL |
| Cmax (pg/mL) | Cmax | 413 | pg/mL |
| CL/F (L/h) | CL/F | 2.47 | L/h |
| Tmax (hours) | tmax | 35.3 | hours |
| t½ (hours) | t1/2z | 46.9 | hours |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_human_interferon_beta/HumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b/HumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.9). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of neopterin eauc672 h: this record has none, the second reading 6.06. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC336 h (h · ng/mL) | `Q19` · AUCt | 48.2 | h · ng/mL | 0.1735 | kg*s/m3 | (h·ng)/ml | llm (0.6) | Hu_2015_2_table_2:row2:col6 |
| Cmax (pg/mL) | `Q32` · Cmax | 413 | pg/mL | 4.13e-07 | kg/m3 | pg/ml | exact (1) | Hu_2015_2_table_2:row3:col6 |
| CL/F (L/h) | `Q27` · CL/F | 2.47 | L/h | 6.861e-07 | m3/s | l/h | exact (1) | Hu_2015_2_table_2:row4:col6 |
| Tmax (hours) | `Q56` · tmax | 35.3 | hours | 1.271e+05 | s | h | exact (1) | Hu_2015_2_table_2:row5:col6 |
| t½ (hours) | `Q57` · t1/2z | 46.9 | hours | 1.688e+05 | s | h | half_life_rule (0.95) | Hu_2015_2_table_2:row6:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Baseline neopterin concentration (ng/mL)' — extend the ontology if this is a real PK parameter (source ['Hu_2015_2_table_2:row8:col6'])
- dropped duplicate Q19 ('Neopterin EAUC672 h (h · μg/mL)', value '6.06') — already have one for this compound
- dropped duplicate Q32 ('Neopterin Epeak (ng/mL)', value '35.0') — already have one for this compound
- dropped duplicate Q56 ('Neopterin ETmax (hours)', value '57.7') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=peginterferon beta-1a
- population split: 'moderate renal impairment (n = 6) / b (n = 6)' subgroup of Hu_2015_2 (paper reports 11 populations: esrd on hemodialysis (n = 6) / a (n = 6), esrd on hemodialysis (n = 6) / b (n = 6), estimated value, mild renal impairment (n = 6) / a (n = 6), mild renal impairment (n = 6) / b (n = 6), moderate renal impairment (n = 6) / a (n = 6), moderate renal impairment (n = 6) / b (n = 6), normal renal function (n = 6) / a (n = 6), normal renal function (n = 6) / b (n = 4), severe renal impairment (n = 6) / a (n = 6), severe renal impairment (n = 6) / b (n = 8))
- molar mass: no plausible PubChem entry for 'peginterferon beta-1a' ('peginterferon beta-1a') — left in mass units
- molar mass: none found for 'human_interferon_beta' — its concentrations stay mass-only
- molar mass: none found for 'peginterferon beta-1a' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table tbl3: unbound_uncertainty
- companion parameter table 2 transcribed (90 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.9 (9/10 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[neopterin eauc672 h]` |  | 6.06 | only_one_extracted |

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
| C2_base_Q32 | fail | 413 | 346 | 0.8378 | 0.05 | footnote reference category |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  |  |  | ['Hu_2015_2_table_2:row2:col6'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Hu_2015_2_table_2:row4:col6'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Hu_2015_2_table_2:row3:col6'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['Hu_2015_2_table_2:row5:col6'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Hu_2015_2_table_2:row6:col6'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 2.47 L/h |  |  | ['Hu_2015_2_table_2:row4:col6'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interferon_beta%5D%20HumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b&amp;body=Drug%3A%20human_interferon_beta%0ARecord%3A%20HumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b%0APaper%3A%20Hu_2015_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interferon_beta%2FHumanInterferonBeta_Hu2015v2_moderate_renal_impairment_b%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 23:16 UTC</sub>
