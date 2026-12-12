<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cianidanol&quot;,&quot;href&quot;:&quot;drugs/drug_cianidanol/&quot;},{&quot;label&quot;:&quot;Law_2017 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cianidanol — `Cianidanol_Law2017_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Cianidanol" model-id="Cianidanol_Law2017_reference" status="needs_review" stale="false" population="healthy adults" measured-compound="tea catechin mixture" parameterization="mechanistic" topology="1C"></div>

## Citation
Law FCP, Yao M, Bi HC, Lam S. Physiologically based pharmacokinetic modeling of tea catechin mixture in rats and humans. Pharmacology research & perspectives 5(3):e00305 (2017).
  ·  DOI: [10.1002/prp2.305](https://doi.org/10.1002/prp2.305)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

**Dosing:** 93, 111, 600 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_tea_catechin_mixture tlag_tea_catechin_mixture equation_variable_tea_catechin_mixture fu_tea_catechin_mixture clu_tea_catechin_mixture clr_tea_catechin_mixture clb_tea_catechin_mixture"></div>

| label | parameter | value | unit |
|---|---|---|---|
| F | Fab | 0.06 |  |
| tlag (min) | tlag | 10.00 | min |
| k rac (/min·kg)b | equation variable | 0.67 |  |
| k fc (/min·kg)b | fu | 0.13 |  |
| CLbc (mL/min·kg)c | CLu | 9.13 | mL/min·kg |
| CLrc (mL/min·kg)d | CLR | 0.36 | mL/min·kg |
| CLbc (L/h ·kg)c | CLb | 2.70 | L/h ·kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cianidanol/Cianidanol_Law2017_reference/Cianidanol_Law2017_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.429). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has tea catechin mixture, the second reading tea catechin mixture (TCM); it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| F | `Q40` · Fab | 0.06 |  |  |  |  | exact (1) | Law_2017_table_3:row1:col2, Law_2017_table_3:row1:col3 |
| tlag (min) | `Q83` · tlag | 10.00 | min | 600 | s | min | exact (1) | Law_2017_table_3:row2:col1, Law_2017_table_3:row2:col2, Law_2017_table_3:row2:col3 |
| k rac (/min·kg)b | `Q900` · equation variable | 0.67 |  | 0.67 |  |  | llm (0.6) | Law_2017_table_3:row4:col1, Law_2017_table_3:row4:col2, Law_2017_table_3:row4:col3 |
| k fc (/min·kg)b | `Q46` · fu | 0.13 |  | 0.13 |  |  | llm (0.6) | Law_2017_table_3:row5:col1, Law_2017_table_3:row5:col2, Law_2017_table_3:row5:col3 |
| CLbc (mL/min·kg)c | `Q24` · CLu | 9.13 | mL/min·kg | 1.065e-05 | m3/s | ml/(min·kg) | llm (0.6) | Law_2017_table_3:row6:col1, Law_2017_table_3:row6:col2, Law_2017_table_3:row6:col3 |
| CLrc (mL/min·kg)d | `Q26` · CLR | 0.36 | mL/min·kg | 4.2e-07 | m3/s | ml/(min·kg) | llm (0.6) | Law_2017_table_3:row7:col1, Law_2017_table_3:row7:col2, Law_2017_table_3:row7:col3 |
| CLbc (L/h ·kg)c | `Q23` · CLb | 2.70 | L/h ·kg | 5.25e-05 | m3/s | l/(h·kg) | llm (0.6) | Law_2017_table_5:row6:col1, Law_2017_table_5:row6:col2, Law_2017_table_5:row6:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'blood flowa (% co)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'tissue volumeb(% bw)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Adipose' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row2:col1', 'prp2305-tbl-0004:row2:col2', 'prp2305-tbl-0004:row2:col3', 'prp2305-tbl-0004:row2:col4', 'prp2305-tbl-0004:row2:col5'])
- dropped unlinked row (NIL): 'Blood' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row3:col2'])
- dropped unlinked row (NIL): 'Bone' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row4:col1', 'prp2305-tbl-0004:row4:col2', 'prp2305-tbl-0004:row4:col3', 'prp2305-tbl-0004:row4:col4', 'prp2305-tbl-0004:row4:col5'])
- dropped unlinked row (NIL): 'Brain' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row5:col1', 'prp2305-tbl-0004:row5:col2', 'prp2305-tbl-0004:row5:col3', 'prp2305-tbl-0004:row5:col4', 'prp2305-tbl-0004:row5:col5'])
- dropped unlinked row (NIL): 'GI tract' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row6:col1', 'prp2305-tbl-0004:row6:col2', 'prp2305-tbl-0004:row6:col3', 'prp2305-tbl-0004:row6:col4', 'prp2305-tbl-0004:row6:col5'])
- dropped unlinked row (NIL): 'Heart' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row7:col1', 'prp2305-tbl-0004:row7:col2', 'prp2305-tbl-0004:row7:col3', 'prp2305-tbl-0004:row7:col4', 'prp2305-tbl-0004:row7:col5'])
- dropped unlinked row (NIL): 'Kidney' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row8:col1', 'prp2305-tbl-0004:row8:col2', 'prp2305-tbl-0004:row8:col3', 'prp2305-tbl-0004:row8:col4', 'prp2305-tbl-0004:row8:col5'])
- dropped unlinked row (NIL): 'Liver' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row9:col1', 'prp2305-tbl-0004:row9:col2', 'prp2305-tbl-0004:row9:col3', 'prp2305-tbl-0004:row9:col4', 'prp2305-tbl-0004:row9:col5'])
- dropped unlinked row (NIL): 'Lung' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row10:col2', 'prp2305-tbl-0004:row10:col3', 'prp2305-tbl-0004:row10:col4', 'prp2305-tbl-0004:row10:col5'])
- dropped unlinked row (NIL): 'Muscle' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row11:col1', 'prp2305-tbl-0004:row11:col2', 'prp2305-tbl-0004:row11:col3', 'prp2305-tbl-0004:row11:col4', 'prp2305-tbl-0004:row11:col5'])
- dropped unlinked row (NIL): 'Skin' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row12:col1', 'prp2305-tbl-0004:row12:col2', 'prp2305-tbl-0004:row12:col3', 'prp2305-tbl-0004:row12:col4', 'prp2305-tbl-0004:row12:col5'])
- dropped unlinked row (NIL): 'Spleen' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row13:col1', 'prp2305-tbl-0004:row13:col2', 'prp2305-tbl-0004:row13:col3', 'prp2305-tbl-0004:row13:col4', 'prp2305-tbl-0004:row13:col5'])
- dropped unlinked row (NIL): 'Rest of body' — extend the ontology if this is a real PK parameter (source ['prp2305-tbl-0004:row14:col1', 'prp2305-tbl-0004:row14:col2', 'prp2305-tbl-0004:row14:col3', 'prp2305-tbl-0004:row14:col4', 'prp2305-tbl-0004:row14:col5'])
- dropped unlinked row (NIL): 'k ac (/min·kg)b' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_3:row0:col1', 'Law_2017_table_3:row0:col2', 'Law_2017_table_3:row0:col3'])
- dropped unlinked row (NIL): 'R t (min)' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_3:row3:col1', 'Law_2017_table_3:row3:col2', 'Law_2017_table_3:row3:col3'])
- dropped unlinked row (NIL): 'k ac (/h·kg)b' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_5:row0:col2', 'Law_2017_table_5:row0:col3'])
- dropped duplicate Q83 ('tlag (h)', value '0.50') — already have one for this compound
- dropped unlinked row (NIL): 'k fc (/h·kg)b' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_5:row3:col1', 'Law_2017_table_5:row3:col2', 'Law_2017_table_5:row3:col3'])
- dropped unlinked row (NIL): 'R t (h)' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_5:row4:col1', 'Law_2017_table_5:row4:col2', 'Law_2017_table_5:row4:col3'])
- dropped unlinked row (NIL): 'k rac (/h ·kg)b' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_5:row5:col1', 'Law_2017_table_5:row5:col2', 'Law_2017_table_5:row5:col3'])
- dropped unlinked row (NIL): 'CLrc (L/h ·kg)d' — extend the ontology if this is a real PK parameter (source ['Law_2017_table_5:row7:col1', 'Law_2017_table_5:row7:col2', 'Law_2017_table_5:row7:col3'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=tea catechin mixture
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- molar mass: no plausible PubChem entry for 'tea catechin mixture' ('no full name in the paper') — left in mass units
- molar mass: none found for 'tea catechin mixture' — its concentrations stay mass-only

**Extraction notes:**
- table Law_2017_table_3: unbound_uncertainty
- companion parameter table 3 transcribed (24 record(s))
- companion parameter table 5 transcribed (20 record(s))
- LLM selected parameter table(s) 3, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.429 (9/21 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[adipose]` |  | 5.00 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clbc (ml/min kg)c].parameter_id` | Q24 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[heart]` |  | 4.00 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k ac (/min kg)b]` |  | 0.003 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k fc (/h kg)b]` |  | 25.60 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k fc (/min kg)b].parameter_id` | Q46 | Q47 | mismatch |
| `gpt-oss-120b` | `parameters[k rac (/min kg)b]` | 0.67 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[r t]` |  | 3.00 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rest of body]` |  | 8.00 | only_one_extracted |
| `gpt-oss-120b` | `parameters[skin]` |  | 5.00 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | tea catechin mixture | tea catechin mixture (TCM) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | tea catechin mixture | EGCg | mismatch |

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
| C5_dimension_Q23 | pass | [length] ** 3 / [time] |  | ['Law_2017_table_5:row6:col1', 'Law_2017_table_5:row6:col2', 'Law_2017_table_5:row6:col3'] |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Law_2017_table_3:row6:col1', 'Law_2017_table_3:row6:col2', 'Law_2017_table_3:row6:col3'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Law_2017_table_3:row7:col1', 'Law_2017_table_3:row7:col2', 'Law_2017_table_3:row7:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['Law_2017_table_3:row2:col1', 'Law_2017_table_3:row2:col2', 'Law_2017_table_3:row2:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 9.13 | ['Law_2017_table_3:row6:col1', 'Law_2017_table_3:row6:col2', 'Law_2017_table_3:row6:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q23 | pass | clearance within physiological range | 189 L/h | ['Law_2017_table_5:row6:col1', 'Law_2017_table_5:row6:col2', 'Law_2017_table_5:row6:col3'] |
| C9_phys_window_Q24 | pass | clearance within physiological range | 38.3 L/h | ['Law_2017_table_3:row6:col1', 'Law_2017_table_3:row6:col2', 'Law_2017_table_3:row6:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcianidanol%5D%20Cianidanol_Law2017_reference&amp;body=Drug%3A%20cianidanol%0ARecord%3A%20Cianidanol_Law2017_reference%0APaper%3A%20Law_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cianidanol%2FCianidanol_Law2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 21:33 UTC</sub>
