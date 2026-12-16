<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;sapropterin&quot;,&quot;href&quot;:&quot;drugs/drug_sapropterin/&quot;},{&quot;label&quot;:&quot;Muntau_2017 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sapropterin_Feillet2008_reference&quot;,&quot;label&quot;:&quot;Feillet_2008_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sapropterin/Sapropterin_Feillet2008_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sapropterin — `Sapropterin_Muntau2017_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q86 unit μg/L ([mass] / [length] ** 3) vs [mass] * [time] / [length] ** 3.

<div class="pk-model-meta" hidden drug="sapropterin" model-id="Sapropterin_Muntau2017_reference" status="rejected" stale="false" population="children &lt;4 years with BH4-responsive phenylketonuria or mild hyperphenylalaninemia" measured-compound="sapropterin" parameterization="apparent" topology="1C"></div>

## Citation
Muntau AC, Burlina A, Eyskens F, Freisinger P, De Laet C, Leuzzi V et al. Efficacy, safety and population pharmacokinetics of sapropterin in PKU patients &lt;4 years: results from the SPARK open-label, multicentre, randomized phase IIIb trial. Orphanet journal of rare diseases 12(1):47 (2017).
  ·  DOI: [10.1186/s13023-017-0600-x](https://doi.org/10.1186/s13023-017-0600-x)

## Population and dosing

**Population:** children &lt;4 years with BH4-responsive phenylketonuria or mild hyperphenylalaninemia · condition phenylketonuria · age group child · n = 52.

**Dosing:** 700, 1400 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_sapropterin v_f_sapropterin kabs_sapropterin tlag_sapropterin c0_sapropterin theta_q319_weight_sapropterin theta_q319_weight_sapropterin_2"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L/h) | CL/F | 2789 | L/h | 2.0 |
| V/F (L) | V/F | 3870 | L | 5.9 |
| Ka (1/h) | kabs | 0.234 | 1/h | 6.6 |
| LAG (h) | tlag | 0.342 | h | 2.8 |
| C0 (μg/L) | C0 | 12.6 | μg/L | 7.8 |
| theta_q319_weight | theta_q319_weight | 0.839 |  | 1.8 |
| theta_q319_weight | theta_q319_weight | 0.573 |  | 3.3 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sapropterin/Sapropterin_Muntau2017_reference/Sapropterin_Muntau2017_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Muntau_2017_sapropterin`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Muntau_2017_sapropterin.R) (commit `2a61de6bd8`), imported as [`Sapropterin_Muntau2017_nlmixr2lib`](drugs/drug_sapropterin/Sapropterin_Muntau2017_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 2789 L/h | 10.76 L/h | 259.2 | ✗ |
| V1 | 3870 L | 14.9789 L | 258.4 | ✗ |
| ka | 0.234 1/h | 0.234 1/h | 1 | ✓ |
| tlag | 0.342 h | 0.342 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.7). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q86 unit μg/L ([mass] / [length] ** 3) vs [mass] * [time] / [length] ** 3.**

A reported unit could not be converted (C0), so that value has no SI equivalent. Extracted — sapropterin: CL/F 2.79e+03 L/h, V/F 3.87e+03 L, kabs 0.234 1/h, tlag 0.342 h, C0 12.6 μg/L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of % of reference: this record has none, the second reading 10.9; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 2789 | L/h | 0.0007747 | m3/s | l/h | 2.0 | exact (1) | Tab3:row1:col1, Tab3:row1:col2, Muntau_2017_table_4:row0:col1, Muntau_2017_table_4:row0:col2, Muntau_2017_table_4:row0:col3, Muntau_2017_table_4:row0:col4 |
| V/F (L) | `Q76` · V/F | 3870 | L | 3.87 | m3 | l | 5.9 | exact (1) | Tab3:row2:col1, Tab3:row2:col2, Muntau_2017_table_4:row2:col1, Muntau_2017_table_4:row2:col2, Muntau_2017_table_4:row2:col3, Muntau_2017_table_4:row2:col4 |
| Ka (1/h) | `Q49` · kabs | 0.234 | 1/h | 6.5e-05 | 1/s | 1/h | 6.6 | exact (1) | Tab3:row3:col1, Tab3:row3:col2 |
| LAG (h) | `Q83` · tlag | 0.342 | h | 1231 | s | h | 2.8 | llm (0.6) | Tab3:row4:col1, Tab3:row4:col2 |
| C0 (μg/L) | `Q86` · C0 | 12.6 | μg/L |  |  | µg/l | 7.8 | exact (1) | Tab3:row5:col1, Tab3:row5:col2 |
| theta_q319_weight | `Q900` · theta_q319_weight | 0.839 |  |  |  |  | 1.8 |  | Tab3:row6:col1, Tab3:row6:col2 |
| theta_q319_weight | `Q900` · theta_q319_weight | 0.573 |  |  |  |  | 3.3 |  | Tab3:row7:col1, Tab3:row7:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'C0 (μg/L)' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped unlinked row (NIL): '% of reference' — extend the ontology if this is a real PK parameter (source ['Muntau_2017_table_4:row1:col1', 'Muntau_2017_table_4:row1:col2', 'Muntau_2017_table_4:row1:col3', 'Muntau_2017_table_4:row1:col4', 'Muntau_2017_table_4:row3:col1', 'Muntau_2017_table_4:row3:col2', 'Muntau_2017_table_4:row3:col3', 'Muntau_2017_table_4:row3:col4'])
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Ka (1/h)' → 1/h (from the paper text: "Table 3 lists 'Ka (1/h)' and the text states '0.234 h−1 for Ka'.")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=sapropterin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted

**Extraction notes:**
- transposed table Muntau_2017_table_4: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- companion parameter table 4 transcribed (16 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.7 (14/20 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[% of reference]` |  | 10.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_f_weight]` |  | 0.839 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_weight]` | 0.839 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v_f_weight]` |  | 0.573 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Tab3:row1:col1', 'Tab3:row1:col2', 'Muntau_2017_table_4:row0:col1', 'Muntau_2017_table_4:row0:col2', 'Muntau_2017_table_4:row0:col3', 'Muntau_2017_table_4:row0:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab3:row3:col1', 'Tab3:row3:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tab3:row2:col1', 'Tab3:row2:col2', 'Muntau_2017_table_4:row2:col1', 'Muntau_2017_table_4:row2:col2', 'Muntau_2017_table_4:row2:col3', 'Muntau_2017_table_4:row2:col4'] |
| C5_dimension_Q83 | pass | [time] |  | ['Tab3:row4:col1', 'Tab3:row4:col2'] |
| C5_dimension_Q86 | fail | [mass] * [time] / [length] ** 3 | μg/L ([mass] / [length] ** 3) | ['Tab3:row5:col1', 'Tab3:row5:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 2.79e+03 L/h | ['Tab3:row1:col1', 'Tab3:row1:col2', 'Muntau_2017_table_4:row0:col1', 'Muntau_2017_table_4:row0:col2', 'Muntau_2017_table_4:row0:col3', 'Muntau_2017_table_4:row0:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 3.87e+03 L | ['Tab3:row2:col1', 'Tab3:row2:col2', 'Muntau_2017_table_4:row2:col1', 'Muntau_2017_table_4:row2:col2', 'Muntau_2017_table_4:row2:col3', 'Muntau_2017_table_4:row2:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsapropterin%5D%20Sapropterin_Muntau2017_reference&amp;body=Drug%3A%20sapropterin%0ARecord%3A%20Sapropterin_Muntau2017_reference%0APaper%3A%20Muntau_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sapropterin%2FSapropterin_Muntau2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-05 11:23 UTC</sub>
