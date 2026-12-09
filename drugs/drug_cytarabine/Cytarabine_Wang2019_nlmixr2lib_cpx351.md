<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01B&quot;,&quot;href&quot;:&quot;atc/L01B.md&quot;},{&quot;label&quot;:&quot;cytarabine&quot;,&quot;href&quot;:&quot;drugs/drug_cytarabine/&quot;},{&quot;label&quot;:&quot;Wang_2019 \u00b7 nlmixr2lib_cpx351&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cytarabine — `Cytarabine_Wang2019_nlmixr2lib_cpx351`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="cytarabine" model-id="Cytarabine_Wang2019_nlmixr2lib_cpx351" status="rejected" stale="false" population="patients with hematologic malignancies (AML, ALL, MDS)" measured-compound="cytarabine" parameterization="mechanistic" topology="2C"></div>

## Citation
Wang Q, Banerjee K, Vasilinin G, Marier JF, Gibbons JA. Population Pharmacokinetics and Exposure-Response Analyses for CPX-351 in Patients With Hematologic Malignancies. Journal of clinical pharmacology 59(5):748–762 (2019).
  ·  DOI: [10.1002/jcph.1366](https://doi.org/10.1002/jcph.1366)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Wang_2019_cytarabine_cpx351`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Wang_2019_cytarabine_cpx351.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at BSA = 1.95, TBILI = 17.1, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Adults with hematologic malignancies. Study 101 (NCT00389428, phase 1 dose escalation, n = 38) enrolled relapsed or refractory acute myeloid leukemia, acute lymphocytic leukemia or myelodysplastic syndrome; study 206 (NCT02238925, phase 2 QTc study, n = 26) enrolled acute myeloid leukemia, relapsed · condition Adults with hematologic malignancies. Study 101 (NCT00389428, phase 1 dose escalation, n = 38) enrolled relapsed or refractory acute myeloid leukemia, acute lymphocytic leukemia or myelodysplastic syndrome; study 206 (NCT02238925, phase 2 QTc study, n = 26) enrolled acute myeloid leukemia, relapsed · n = 195.

**Dosing:** iv.

**Dosed compound ≠ measured compound:** dosed CPX-351, measured cytarabine.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_cytarabine v1_cytarabine q_cytarabine v2_cytarabine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 0.118328 | L/h |
| vc | V1 | 4.92 | L |
| q | Q | 0.00165 | L/h |
| vp | V2 | 0.129 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cytarabine/Cytarabine_Wang2019_nlmixr2lib_cpx351/Cytarabine_Wang2019_nlmixr2lib_cpx351_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — cytarabine: CL 0.118 L/h, V1 4.92 L, Q 0.00165 L/h, V2 0.129 L.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 0.118328 | L/h | 3.287e-08 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 4.92 | L | 0.00492 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 0.00165 | L/h | 4.583e-10 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 0.129 | L | 0.000129 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Wang_2019_cytarabine_cpx351 (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell jcph1366-tbl-0004:row2:col2 = '64/262 (24.4)'
- unparsed cell jcph1366-tbl-0004:row2:col3 = '0.429 (0.249–0.738)'
- unparsed cell jcph1366-tbl-0004:row7:col2 = '162/262 (61.8)'
- unparsed cell jcph1366-tbl-0004:row7:col3 = '1.460 (1.039–2.052)'
- unparsed cell jcph1366-tbl-0004:row17:col2 = '227/263 (86.3)'
- unparsed cell jcph1366-tbl-0004:row17:col3 = '0.459 (0.298–0.706)'
- unparsed cell Wang_2019_table_2:row1:col2 = '61.0%'
- unparsed cell Wang_2019_table_2:row1:col4 = '49.3%'
- unparsed cell Wang_2019_table_2:row2:col2 = '24.7%'
- unparsed cell Wang_2019_table_2:row2:col4 = '23.7%'
- unparsed cell Wang_2019_table_2:row3:col4 = '69.3%'
- unparsed cell Wang_2019_table_2:row4:col4 = '86.9%'
- companion parameter table 2 transcribed (8 record(s))
- LLM selected parameter table(s) 2
- captured model equation θi = θ× exp (ηi)where θ

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.1183 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.118 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.92 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.129 L | ['nlmixr2lib:model:vp'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcytarabine%5D%20Cytarabine_Wang2019_nlmixr2lib_cpx351&amp;body=Drug%3A%20cytarabine%0ARecord%3A%20Cytarabine_Wang2019_nlmixr2lib_cpx351%0APaper%3A%20Wang_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cytarabine%2FCytarabine_Wang2019_nlmixr2lib_cpx351%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 16:40 UTC</sub>
