<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;pembrolizumab&quot;,&quot;href&quot;:&quot;drugs/drug_pembrolizumab/&quot;},{&quot;label&quot;:&quot;Freshwater_2017 \u00b7 median&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pembrolizumab_Ahamadi2015_reference&quot;,&quot;label&quot;:&quot;Ahamadi_2015_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pembrolizumab/Pembrolizumab_Ahamadi2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pembrolizumab_Ahamadi2015_reference&quot;,&quot;label&quot;:&quot;Ahamadi_2015_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pembrolizumab/Pembrolizumab_Ahamadi2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pembrolizumab_Ahamadi2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ahamadi_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pembrolizumab/Pembrolizumab_Ahamadi2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated \u00b7 stale&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pembrolizumab_Oma2026_reference&quot;,&quot;label&quot;:&quot;Oma_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pembrolizumab/Pembrolizumab_Oma2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# pembrolizumab — `Pembrolizumab_Freshwater2017_median`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> This paper's disposition core is incomplete; the clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="pembrolizumab" model-id="Pembrolizumab_Freshwater2017_median" status="needs_review" stale="false" population="patients with advanced melanoma, NSCLC, and other advanced malignancies" measured-compound="pembrolizumab" parameterization="mechanistic" topology="1C"></div>

## Citation
Freshwater T, Kondic A, Ahamadi M, Li CH, de Greef R, de Alwis D et al. Evaluation of dosing strategy for pembrolizumab for oncology indications. Journal for immunotherapy of cancer 5:43 (2017).
  ·  DOI: [10.1186/s40425-017-0242-5](https://doi.org/10.1186/s40425-017-0242-5)

## Population and dosing

**Population:** patients with advanced melanoma, NSCLC, and other advanced malignancies · age group adult.

**Dosing:** 70, 140, 700, 14000 mg, iv, multiple, every 21 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_pembrolizumab ctrough_pembrolizumab aucss_pembrolizumab cl_pembrolizumab v_pembrolizumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (mcg/mL) | Cmax | 66.3 | mcg/mL |
| Ctrough (mcg/mL) | Ctrough | 21.1 | mcg/mL |
| AUCss, 0-6-weeks (mcg*day/mL) | AUCSS | 1316.5 | mcg*day/mL |
| estimated median clearance of pembrolizumab in the patients receiving | CL | 200 | L/day |
| volume of distribution | V | 6.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_pembrolizumab/Pembrolizumab_Freshwater2017_median/Pembrolizumab_Freshwater2017_median_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.143). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete; the clearance plausibility check could not be computed.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Leven_2019) cannot stand in for this paper's evidence. The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — pembrolizumab: Cmax 66.3 mcg/mL, Ctrough 21.1 mcg/mL, AUCSS 1.32e+03 mcg*day/mL, CL 200 L/day, V 6 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has pembrolizumab, the second reading unknown; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (mcg/mL) | `Q32` · Cmax | 66.3 | mcg/mL |  |  | µg/ml | exact (1) | Tab2:row1:col4 |
| Ctrough (mcg/mL) | `Q37` · Ctrough | 21.1 | mcg/mL |  |  | µg/ml | exact (1) | Tab2:row5:col4 |
| AUCss, 0-6-weeks (mcg*day/mL) | `Q18` · AUCSS | 1316.5 | mcg*day/mL |  |  | (d·µg)/ml | llm_confirmed (0.6) | Tab2:row9:col4 |
| estimated median clearance of pembrolizumab in the patients receiving | `Q22` · CL | 200 | L/day | 2.315e-06 | m3/s | L/h | boundary (0.8) | Freshwater_2017:discussion_prose |
| volume of distribution | `Q61` · V | 6.0 | L | 0.006 | m3 | L | review_gapfill (0.7) | Leven_2019:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): '200 mg Q3W' — extend the ontology if this is a real PK parameter (source ['Tab2:row2:col4', 'Tab2:row6:col4', 'Tab2:row10:col4'])
- dropped unlinked row (NIL): '10 mg/kg Q3W' — extend the ontology if this is a real PK parameter (source ['Tab2:row3:col4', 'Tab2:row7:col4', 'Tab2:row11:col4'])
- dropped unlinked row (NIL): '10 mg/kg Q2W' — extend the ontology if this is a real PK parameter (source ['Tab2:row4:col4', 'Tab2:row8:col4', 'Tab2:row12:col4'])
- salvaged Q22 ('estimated median clearance of pembrolizumab in the patients receiving'=200) from results prose — parameter table was unreadable
- implicit units: 'estimated median clearance of pembrolizumab in the patients receiving' → L/day (from the paper text: "The text explicitly states: 'The estimated median clearance of pembrolizumab in the patients receiving 200 mg Q3W was 0.")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=pembrolizumab
- population split: 'median' subgroup of Freshwater_2017 (paper reports 3 populations: dose regimen, mean (%cv), median)
- molar mass: none found for 'pembrolizumab' — its concentrations stay mass-only
- gap-filled Q61 (V) from Leven_2019's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell Tab2:row1:col3 = '68.0 (24%)'
- unparsed cell Tab2:row2:col2 = '93.4 (26%)'
- unparsed cell Tab2:row3:col2 = '360.3 (23%)'
- unparsed cell Tab2:row4:col2 = '459.3 (25%)'
- unparsed cell Tab2:row5:col3 = '22.2 (48%)'
- unparsed cell Tab2:row6:col2 = '29.7 (47%)'
- unparsed cell Tab2:row7:col2 = '126.4 (44%)'
- unparsed cell Tab2:row8:col2 = '220.9 (39%)'
- unparsed cell Tab2:row9:col3 = '1376.5 (38%)'
- unparsed cell Tab2:row10:col2 = '1871.1 (37%)'
- unparsed cell Tab2:row11:col2 = '7625.4 (35%)'
- unparsed cell Tab2:row12:col2 = '12002.7 (34%)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.143 (2/14 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[10 mg/kg q2w]` |  | 6834.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[200 mg q3w]` |  | 1120.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[aucss, 0-6-weeks]` | 1316.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[aucss, 0-6-weeks]` |  | 1316.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 66.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 66.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ctrough]` | 21.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ctrough]` |  | 21.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[estimated median clearance of pembrolizumab in the patients receiving]` | 200 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution]` | 6.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | pembrolizumab | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | pembrolizumab | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q18 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab2:row9:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Freshwater_2017:discussion_prose'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Tab2:row1:col4'] |
| C5_dimension_Q37 | pass | [mass] / [length] ** 3 |  | ['Tab2:row5:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Leven_2019:review'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 200 | ['Freshwater_2017:discussion_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 8.33 L/h | ['Freshwater_2017:discussion_prose'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 6 L | ['Leven_2019:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpembrolizumab%5D%20Pembrolizumab_Freshwater2017_median&amp;body=Drug%3A%20pembrolizumab%0ARecord%3A%20Pembrolizumab_Freshwater2017_median%0APaper%3A%20Freshwater_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pembrolizumab%2FPembrolizumab_Freshwater2017_median%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 18:20 UTC</sub>
