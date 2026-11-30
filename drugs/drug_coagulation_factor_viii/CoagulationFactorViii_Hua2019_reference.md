<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;coagulation factor VIII&quot;,&quot;href&quot;:&quot;drugs/drug_coagulation_factor_viii/&quot;},{&quot;label&quot;:&quot;Hua_2019 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# coagulation factor VIII — `CoagulationFactorViii_Hua2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> This paper's disposition core is incomplete; tau_interdialytic has no unit (+1 more).

<div class="pk-model-meta" hidden drug="coagulation factor VIII" model-id="CoagulationFactorViii_Hua2019_reference" status="needs_review" stale="false" population="adult and paediatric patients with moderate/severe haemophilia A" measured-compound="coagulation factor VIII" parameterization="mechanistic" topology="1C"></div>

## Citation
Hua BL, Chelle P, Yeung C, Gu J, Zhao YQ, Iorio A. [Population pharmacokinetics of two recombinant human coagulation factor Ⅷ preparations in patients with hemophilia A]. Zhonghua xue ye xue za zhi = Zhonghua xueyexue zazhi 40(8):673–677 (2019).
  ·  DOI: [10.3760/cma.j.issn.0253-2727.2019.08.009](https://doi.org/10.3760/cma.j.issn.0253-2727.2019.08.009)

## Population and dosing

**Population:** adult and paediatric patients with moderate/severe haemophilia A · condition haemophilia A · age group mixed.

**Dosing:** 31.5 IU/kg, iv, multiple.

**Dosed compound ≠ measured compound:** dosed recombinant coagulation factor VIII, measured coagulation factor VIII.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tau_interdialytic_recombinant_coagulation_factor_viii cl_coagulation_factor_viii"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 30 ~ 39 IU/kg | tau_interdialytic | 58.2 |  |
| Cl, L/h | CL | 200.0 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_coagulation_factor_viii/CoagulationFactorViii_Hua2019_reference/CoagulationFactorViii_Hua2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete; tau_interdialytic has no unit (+1 more).**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Delavenne_2020) cannot stand in for this paper's evidence. Without a unit the value cannot be converted, so the model cannot use it. The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — recombinant coagulation factor VIII: tau_interdialytic 58.2; coagulation factor viii: CL 200 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has recombinant coagulation factor VIII, the second reading unknown; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 30 ~ 39 IU/kg | `Q362` · tau_interdialytic | 58.2 |  |  |  |  | llm (0.6) | Hua_2019_table_3:row3:col1, Hua_2019_table_3:row3:col2, Hua_2019_table_3:row3:col3, Hua_2019_table_3:row8:col1, Hua_2019_table_3:row8:col2, Hua_2019_table_3:row8:col3 |
| Cl, L/h | `Q22` · CL | 200.0 | L/h | 5.556e-05 | m3/s | L/h | review_gapfill (0.7) | Delavenne_2020:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column '例数' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '&lt;12岁' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_2:row1:col1', 'Hua_2019_table_2:row1:col2', 'Hua_2019_table_2:row1:col3', 'Hua_2019_table_2:row4:col1', 'Hua_2019_table_2:row4:col2', 'Hua_2019_table_2:row4:col3'])
- dropped unlinked row (NIL): '≥12岁' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_2:row2:col1', 'Hua_2019_table_2:row2:col2', 'Hua_2019_table_2:row2:col3', 'Hua_2019_table_2:row5:col1', 'Hua_2019_table_2:row5:col2', 'Hua_2019_table_2:row5:col3'])
- dropped unlinked row (NIL): '&lt; 20 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row1:col1', 'Hua_2019_table_3:row1:col2', 'Hua_2019_table_3:row1:col3', 'Hua_2019_table_3:row6:col1', 'Hua_2019_table_3:row6:col2', 'Hua_2019_table_3:row6:col3'])
- dropped unlinked row (NIL): '20 ~ 29 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row2:col1', 'Hua_2019_table_3:row2:col2', 'Hua_2019_table_3:row2:col3', 'Hua_2019_table_3:row7:col1', 'Hua_2019_table_3:row7:col2', 'Hua_2019_table_3:row7:col3'])
- dropped unlinked row (NIL): '≥40 IU/kg' — extend the ontology if this is a real PK parameter (source ['Hua_2019_table_3:row4:col1', 'Hua_2019_table_3:row4:col2', 'Hua_2019_table_3:row4:col3', 'Hua_2019_table_3:row9:col1', 'Hua_2019_table_3:row9:col2', 'Hua_2019_table_3:row9:col3'])
- table mostly unlinked (5/6 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- implicit units: '30 ~ 39 IU/kg' — the LLM proposed 'IU/kg', whose dimension does not fit Q362; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=coagulation factor VIII
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'coagulation_factor_viii' — its concentrations stay mass-only
- molar mass: none found for 'coagulation factor VIII' — its concentrations stay mass-only
- gap-filled Q22 (CL) from Delavenne_2020's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (2/6 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[30 - 39 iu/kg]` | 58.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[&lt;20 iu/kg]` |  | 50.8 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | recombinant coagulation factor VIII | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | coagulation factor VIII | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Delavenne_2020:review'] |
| C5_unit_missing_Q362 | fail | [time] |  | ['Hua_2019_table_3:row3:col1', 'Hua_2019_table_3:row3:col2', 'Hua_2019_table_3:row3:col3', 'Hua_2019_table_3:row8:col1', 'Hua_2019_table_3:row8:col2', 'Hua_2019_table_3:row8:col3'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 200 | ['Delavenne_2020:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 200 L/h | ['Delavenne_2020:review'] |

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
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bcoagulation_factor_viii%5D%20CoagulationFactorViii_Hua2019_reference&body=Drug%3A%20coagulation_factor_viii%0ARecord%3A%20CoagulationFactorViii_Hua2019_reference%0APaper%3A%20Hua_2019%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_coagulation_factor_viii/CoagulationFactorViii_Hua2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-13 12:41 UTC</sub>
