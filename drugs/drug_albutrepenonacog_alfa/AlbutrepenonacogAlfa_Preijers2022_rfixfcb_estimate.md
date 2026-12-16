<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Albutrepenonacog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_albutrepenonacog_alfa/&quot;},{&quot;label&quot;:&quot;Preijers_2022 \u00b7 rfixfcb_estimate&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Albutrepenonacog alfa — `AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Albutrepenonacog alfa" model-id="AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate" status="needs_review" stale="false" population="hemophilia B patients" measured-compound="factor IX" parameterization="mechanistic" topology="2C"></div>

## Citation
Preijers T, van Spengler MWF, Meijer K, Fijnvandraat K, Fischer K, Leebeek FWG et al. In silico evaluation of limited sampling strategies for individualized dosing of extended half-life factor IX concentrates in hemophilia B patients. European journal of clinical pharmacology 78(2):237–249 (2022).
  ·  DOI: [10.1007/s00228-021-03173-2](https://doi.org/10.1007/s00228-021-03173-2)

## Population and dosing

**Population:** hemophilia B patients · age group mixed.

**Dosing:** 50 IU kg−1, iv, single.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_factor_ix v1_factor_ix q_factor_ix v2_factor_ix q3_factor_ix v3_factor_ix body_weight_exponent_on_cl_factor_ix body_weight_exponent_on_v1_factor_ix t1_2z_factor_ix"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Clearance (CL; mLh−1) | CL | 239 | CL; mLh−1 |
| Volume of central compartment (V1; mL) | V1 | 7140 | V1; mL |
| Distribution CL to compartment 2 (Q(2); mLh−1) | Q | 167 |  |
| Volume of compartment 2 (V2; mL) | V2 | 8700 | V2; mL |
| Distribution CL to compartment 3 (Q3; mLh−1) | Q3 | 3930 | Q3; mLh−1 |
| Volume of compartment 3 (V3; mL) | V3 | 3990 | V3; mL |
| body_weight_exponent_on_cl | body_weight_exponent_on_cl | 0.436 |  |
| body_weight_exponent_on_v1 | body_weight_exponent_on_v1 | 0.396 |  |
| t1/2 (h) | t1/2z | 79 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_albutrepenonacog_alfa/AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate/AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.8). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has factor IX, the second reading unknown; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Clearance (CL; mLh−1) | `Q22` · CL | 239 | CL; mLh−1 |  |  | cl | exact (1) | Tab1:row3:col3 |
| Volume of central compartment (V1; mL) | `Q63` · V1 | 7140 | V1; mL |  |  | v1 | boundary_compartment (0.9) | Tab1:row4:col3 |
| Distribution CL to compartment 2 (Q(2); mLh−1) | `Q30` · Q | 167 |  |  |  |  | llm_corrected (0.6) | Tab1:row5:col3 |
| Volume of compartment 2 (V2; mL) | `Q64` · V2 | 8700 | V2; mL |  |  | v2 | llm_corrected (0.6) | Tab1:row6:col3 |
| Distribution CL to compartment 3 (Q3; mLh−1) | `Q308` · Q3 | 3930 | Q3; mLh−1 |  |  | q3 | llm_corrected (0.6) | Tab1:row7:col3 |
| Volume of compartment 3 (V3; mL) | `Q77` · V3 | 3990 | V3; mL |  |  | v3 | llm_corrected (0.6) | Tab1:row8:col3 |
| body_weight_exponent_on_cl | `Q900` · body_weight_exponent_on_cl | 0.436 |  |  |  |  |  | Tab1:row10:col3 |
| body_weight_exponent_on_v1 | `Q900` · body_weight_exponent_on_v1 | 0.396 |  |  |  |  |  | Tab1:row11:col3 |
| t1/2 (h) | `Q57` · t1/2z | 79 | h | 2.844e+05 | s | h | half_life_rule (0.95) | Tab1:row29:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'IIV on CL' routed out of structural estimates ('Inter-individual variability (%CVd)')
- table section iiv: 'IIV on V1' routed out of structural estimates ('Inter-individual variability (%CVd)')
- table section iiv: 'IIV on V2' routed out of structural estimates ('Inter-individual variability (%CVd)')
- table section iiv: 'IIV on V3' routed out of structural estimates ('Inter-individual variability (%CVd)')
- table section iiv: 'IIV on Q(2)' routed out of structural estimates ('Inter-individual variability (%CVd)')
- table section iiv: 'Correlation between CL and V1 (%)' routed out of structural estimates ('Inter-individual variability (%CVd)')
- table section iov: 'IOV CL' routed out of structural estimates ('Inter-occasion variability (%CV)')
- table section iov: 'IOV V1' routed out of structural estimates ('Inter-occasion variability (%CV)')
- table section residual_error: 'Additive residual variability (SD; IUmL−1)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional residual variability (%CV)' routed out of structural estimates ('Residual variability')
- unit_dimension_unknown: 'CL; mLh−1' (CL)
- unit_dimension_unknown: 'V1; mL' (V1)
- unit_dimension_unknown: 'V2; mL' (V2)
- unit_dimension_unknown: 'Q3; mLh−1' (Q3)
- unit_dimension_unknown: 'V3; mL' (V3)
- covariate level 'Body weight exponent on CL' → Q900:body_weight_exponent_on_cl = 0.436 (power on Q22)
- covariate level 'Body weight exponent on V1' → Q900:body_weight_exponent_on_v1 = 0.396 (power on Q22)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=factor IX
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'rfixfcb / estimate' subgroup of Preijers_2022 (paper reports 3 populations: n9-gpa / estimate, rfixfcb / estimate, rix-fpc / estimate)
- molar mass: no plausible PubChem entry for 'factor IX' ('factor IX') — left in mass units
- molar mass: none found for 'albutrepenonacog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'factor IX' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.8 (12/15 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[distribution cl to compartment 2 (q(2); mlh-1)].parameter_id` | Q30 | Q99 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | factor IX | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | factor IX | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['Tab1:row29:col3'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | CL; mLh−1 | ['Tab1:row3:col3'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['Tab1:row5:col3'] |
| C5_unit_missing_Q308 | fail | [length] ** 3 / [time] | Q3; mLh−1 | ['Tab1:row7:col3'] |
| C5_unit_missing_Q63 | fail | [length] ** 3 | V1; mL | ['Tab1:row4:col3'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 | V2; mL | ['Tab1:row6:col3'] |
| C5_unit_missing_Q77 | fail | [length] ** 3 | V3; mL | ['Tab1:row8:col3'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 239 | ['Tab1:row3:col3'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balbutrepenonacog_alfa%5D%20AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate&amp;body=Drug%3A%20albutrepenonacog_alfa%0ARecord%3A%20AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate%0APaper%3A%20Preijers_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_albutrepenonacog_alfa%2FAlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 16:04 UTC</sub>
