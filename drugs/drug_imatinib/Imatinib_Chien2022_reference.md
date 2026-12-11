<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;imatinib&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/&quot;},{&quot;label&quot;:&quot;Chien_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Imatinib_He2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;He_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/Imatinib_He2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imatinib_Jiang2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jiang_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/Imatinib_Jiang2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imatinib_Wang2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wang_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/Imatinib_Wang2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imatinib_Widmer2006_nlmixr2lib&quot;,&quot;label&quot;:&quot;Widmer_2006_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/Imatinib_Widmer2006_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imatinib_Yang2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Yang_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/Imatinib_Yang2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imatinib_Chien2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chien_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_imatinib/Imatinib_Chien2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# imatinib — `Imatinib_Chien2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> MTT has no unit; c2_base_Q311 failed (ratio 3.6464).

<div class="pk-model-meta" hidden drug="imatinib" model-id="Imatinib_Chien2022_reference" status="needs_review" stale="false" population="healthy volunteers" measured-compound="imatinib" parameterization="apparent" topology="2C"></div>

## Citation
Chien YH, Würthwein G, Zubiaur P, Posocco B, Pena MÁ, Borobia AM et al. Population pharmacokinetic modelling of imatinib in healthy subjects receiving a single dose of 400 mg. Cancer chemotherapy and pharmacology 90(2):125–136 (2022).
  ·  DOI: [10.1007/s00280-022-04454-y](https://doi.org/10.1007/s00280-022-04454-y)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult · n = 26.

**Dosing:** 400 mg, oral, single.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_imatinib q_f_imatinib v1_f_imatinib v2_f_imatinib kabs_imatinib mtt_imatinib n_transit_imatinib"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F (L/h) | CL/F | 13.2 | L/h | 5.0 |  |
| Q/F (L/h) | Q/F | 3.75 | L/h | 20.5 |  |
| V1/F (L) | V1/F | 172 | L | 4.7 |  |
| V2/F (L) | V2/F | 43.6 | L | 10.4 |  |
| Ka (h−1) | kabs | 1.22 | h−1 | 18.2 | 88.3 (15.7% RSE) |
| MTT (h) | MTT | 0.537 | h | 14.9 | 80.5 (17.3% RSE) |
| N | n_transit | 3.62 |  | 12.1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_imatinib/Imatinib_Chien2022_reference/Imatinib_Chien2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Chien_2022_imatinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Chien_2022_imatinib.R) (commit `2a61de6bd8`), imported as [`Imatinib_Chien2022_nlmixr2lib`](drugs/drug_imatinib/Imatinib_Chien2022_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 13.2 L/h | 13.2 L/h | 1 | ✓ |
| V1 | 172 L | 172 L | 1 | ✓ |
| Q | 3.75 L/h | 3.75 L/h | 1 | ✓ |
| V2 | 43.6 L | 43.6 L | 1 | ✓ |
| ka | 1.22 h−1 | 1.22 1/h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.947). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**MTT has no unit; c2_base_Q311 failed (ratio 3.6464).**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (MTT), so that value has no SI equivalent. Extracted — imatinib: CL/F 13.2 L/h, Q/F 3.75 L/h, V1/F 172 L, V2/F 43.6 L, kabs 1.22 h−1, MTT 0.537 h, n_transit 3.62.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on `parameters[n].parameter_id`: this record has Q311, the second reading Q900. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 13.2 | L/h | 3.667e-06 | m3/s | l/h | 5.0 | exact (1) | Tab2:row1:col2, Tab2:row1:col3 |  |
| Q/F (L/h) | `Q69` · Q/F | 3.75 | L/h | 1.042e-06 | m3/s | l/h | 20.5 | exact (1) | Tab2:row2:col2, Tab2:row2:col3 |  |
| V1/F (L) | `Q290` · V1/F | 172 | L | 0.172 | m3 | l | 4.7 | exact (1) | Tab2:row3:col2, Tab2:row3:col3 |  |
| V2/F (L) | `Q82` · V2/F | 43.6 | L | 0.0436 | m3 | l | 10.4 | exact (1) | Tab2:row4:col2, Tab2:row4:col3 |  |
| Ka (h−1) | `Q49` · kabs | 1.22 | h−1 | 0.0003389 | 1/s | 1/h | 18.2 | exact (1) | Tab2:row5:col2, Tab2:row5:col3 | 88.3 (15.7% RSE) |
| MTT (h) | `Q81` · MTT | 0.537 | h |  |  | h | 14.9 | exact (1) | Tab2:row6:col2, Tab2:row6:col3 | 80.5 (17.3% RSE) |
| N | `Q311` · n_transit | 3.62 |  |  |  |  | 12.1 | llm (0.6) | Tab2:row7:col2, Tab2:row7:col3 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'p value (paired t test)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- routed 'Prop error (%)' → Q316 (prop_error) to residual_error — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'x̅G (RSDG)' — extend the ontology if this is a real PK parameter (source ['Chien_2022_table_3:row0:col5'])
- dropped unlinked row (NIL): 'x̃(IQR)' — extend the ontology if this is a real PK parameter (source ['Chien_2022_table_3:row4:col5'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=imatinib
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row1:col4 = '13.1 (11.9–14.5)'
- unparsed cell Tab2:row2:col4 = '3.81 (2.78–5.62)'
- unparsed cell Tab2:row3:col4 = '170 (154–189)'
- unparsed cell Tab2:row4:col4 = '44.0 (37.4–54.1)'
- unparsed cell Tab2:row5:col4 = '1.20 (0.829–1.84)'
- unparsed cell Tab2:row6:col4 = '0.530 (0.376–0.735)'
- unparsed cell Tab2:row7:col4 = '3.60 (2.51–18.3)'
- unparsed cell Tab2:row8:col4 = '24.2 (18.3–30.3)'
- unparsed cell Tab2:row9:col1 = 'Interindividual variability of V1'
- unparsed cell Tab2:row9:col4 = '27.3 (19.9–33.7)'
- unparsed cell Tab2:row10:col4 = '85.1 (52.6–128.6)'
- unparsed cell Tab2:row11:col4 = '77.4 (40.2–122.2)'
- unparsed cell Tab2:row12:col4 = '13.2 (10.6–15.8)'
- unparsed cell Chien_2022_table_3:row0:col1 = 'AUC0-72'
- unparsed cell Chien_2022_table_3:row0:col2 = 'AUC0-72'
- unparsed cell Chien_2022_table_3:row0:col3 = '31.2 (29.0%)'
- unparsed cell Chien_2022_table_3:row0:col4 = '30.2 (24.5%)'
- unparsed cell Chien_2022_table_3:row4:col3 = '3.04 (2.54–4.38)'
- unparsed cell Chien_2022_table_3:row4:col4 = '2.97 (2.50–4.13)'
- companion parameter table 3 transcribed (2 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.947 (18/19 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[n].parameter_id` | Q311 | Q900 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C2_base_Q311 | fail | 3.62 | 13.2 | 3.646 | 0.05 | footnote reference category |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row1:col2', 'Tab2:row1:col3'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  |  |  | ['Tab2:row3:col2', 'Tab2:row3:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['Tab2:row5:col2', 'Tab2:row5:col3'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row2:col2', 'Tab2:row2:col3'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  |  |  | ['Tab2:row4:col2', 'Tab2:row4:col3'] |
| C5_unit_missing_Q81 | fail | [time] | h |  |  | ['Tab2:row6:col2', 'Tab2:row6:col3'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 13.2 L/h |  |  | ['Tab2:row1:col2', 'Tab2:row1:col3'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 172 L |  |  | ['Tab2:row3:col2', 'Tab2:row3:col3'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 43.6 L |  |  | ['Tab2:row4:col2', 'Tab2:row4:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bimatinib%5D%20Imatinib_Chien2022_reference&amp;body=Drug%3A%20imatinib%0ARecord%3A%20Imatinib_Chien2022_reference%0APaper%3A%20Chien_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_imatinib%2FImatinib_Chien2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 01:33 UTC</sub>
