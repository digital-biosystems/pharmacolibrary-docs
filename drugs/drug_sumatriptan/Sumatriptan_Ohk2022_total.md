<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02C&quot;,&quot;href&quot;:&quot;atc/N02C.md&quot;},{&quot;label&quot;:&quot;sumatriptan&quot;,&quot;href&quot;:&quot;drugs/drug_sumatriptan/&quot;},{&quot;label&quot;:&quot;Ohk_2022 \u00b7 total&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sumatriptan — `Sumatriptan_Ohk2022_total`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="sumatriptan" model-id="Sumatriptan_Ohk2022_total" status="needs_review" stale="false" population="healthy Korean adults" measured-compound="sumatriptan" parameterization="apparent" topology="1C"></div>

## Citation
Ohk B, Seong S, Lee J, Gwon M, Kang W, Lee H et al. Evaluation of sex differences in the pharmacokinetics of oral sumatriptan in healthy Korean subjects using population pharmacokinetic modeling. Biopharmaceutics & drug disposition 43(1):23–32 (2022).
  ·  DOI: [10.1002/bdd.2307](https://doi.org/10.1002/bdd.2307)

## Population and dosing

**Population:** healthy Korean adults · condition healthy · age group adult.

**Dosing:** 50 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_sumatriptan auc_sumatriptan cmax_sumatriptan t1_2z_sumatriptan cl_f_sumatriptan"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0–2, ng∙h/mL a | AUCt | 38.4 | ng*h/mL |
| AUCinf, ng∙h/mL a | AUC∞ | 131.2 | ng*h/mL |
| Cmax, ng/mL a | Cmax | 31.6 | ng/mL |
| t1/2, h c | t1/2z | 2.8 | h |
| CL/F, L/h c | CL/F | 390.7 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sumatriptan/Sumatriptan_Ohk2022_total/Sumatriptan_Ohk2022_total_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. A reported unit could not be converted (AUCt, AUC∞ and Cmax), so that value has no SI equivalent. Extracted — sumatriptan: AUCt 38.4 ng*h/mL, AUC∞ 131 ng*h/mL, Cmax 31.6 ng/mL, t1/2z 2.8 h, CL/F 391 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has sumatriptan, the second reading unknown; it also differs on 2 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0–2, ng∙h/mL a | `Q19` · AUCt | 38.4 | ng*h/mL |  |  | ng*h/mL | llm (0.6) | Ohk_2022_table_2:row0:col1 |
| AUCinf, ng∙h/mL a | `Q17` · AUC∞ | 131.2 | ng*h/mL |  |  | ng*h/mL | llm_confirmed (0.6) | Ohk_2022_table_2:row2:col1 |
| Cmax, ng/mL a | `Q32` · Cmax | 31.6 | ng/mL |  |  | ng/mL | llm_confirmed (0.6) | Ohk_2022_table_2:row3:col1 |
| t1/2, h c | `Q57` · t1/2z | 2.8 | h | 1.008e+04 | s | h | llm_confirmed (0.6) | Ohk_2022_table_2:row5:col1 |
| CL/F, L/h c | `Q27` · CL/F | 390.7 | L/h | 0.0001085 | m3/s | L/h | llm_confirmed (0.6) | Ohk_2022_table_2:row6:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'n = 38' (AUCt)
- dropped duplicate Q19 ('AUC0–12, ng∙h/mL a', value '125.0') — already have one for this compound
- unit_dimension_unknown: 'n = 38' (AUC∞)
- unit_dimension_unknown: 'n = 38' (Cmax)
- unit_dimension_unknown: 'n = 38' (t1/2z)
- unit_dimension_unknown: 'n = 38' (CL/F)
- dropped duplicate Q27 ('CL/F, L/h∙kg c', value '6.1') — already have one for this compound
- implicit units: 'AUC0–2, ng∙h/mL a' → ng*h/mL (from the paper text: "The parameter label in the table row provided as 'AUC0–2, ng∙h/mL a' explicitly states the unit 'ng∙h/mL'.")
- implicit units: 'AUCinf, ng∙h/mL a' → ng*h/mL (from the paper text: "The parameter label in the table row provided as 'AUCinf, ng∙h/mL a' explicitly states the unit 'ng∙h/mL'.")
- implicit units: 'Cmax, ng/mL a' → ng/mL (from the paper text: "The parameter label in the table row provided as 'Cmax, ng/mL a' explicitly states the unit 'ng/mL'.")
- implicit units: 't1/2, h c' → h (from the paper text: "The parameter label in the table row provided as 't1/2, h c' explicitly states the unit 'h'. Additionally, the paper tex")
- implicit units: 'CL/F, L/h c' → L/h (from the paper text: "The parameter label in the table row provided as 'CL/F, L/h c' explicitly states the unit 'L/h'. The paper text also sta")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=sumatriptan
- population split: 'total (n = 38)' subgroup of Ohk_2022 (paper reports 5 populations: estimate (%rse), females (n = 9), males (n = 29), p value d, total (n = 38))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell bdd2307-tbl-0004:row8:col1 = 'Lag time for ka1'
- unparsed cell Ohk_2022_table_2:row1:col5 = '&lt;0.001'
- unparsed cell Ohk_2022_table_2:row4:col1 = '1.5 (0.5–4.0)'
- unparsed cell Ohk_2022_table_2:row4:col2 = '1.5 (0.5–3.0)'
- unparsed cell Ohk_2022_table_2:row4:col3 = '1.5 (1.0–4.0)'
- unparsed cell Ohk_2022_table_2:row6:col5 = '&lt;0.001'
- companion parameter table 2 transcribed (35 record(s))
- LLM selected parameter table(s) 2, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--neutral">unchecked</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` |  |  | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.param` |  |  |  |
| `gpt-oss-120b` | `screen.dose_compound` | sumatriptan | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | sumatriptan | unknown | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Ohk_2022_table_2:row2:col1'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Ohk_2022_table_2:row0:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Ohk_2022_table_2:row6:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Ohk_2022_table_2:row3:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Ohk_2022_table_2:row5:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 391 L/h | ['Ohk_2022_table_2:row6:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsumatriptan%5D%20Sumatriptan_Ohk2022_total&amp;body=Drug%3A%20sumatriptan%0ARecord%3A%20Sumatriptan_Ohk2022_total%0APaper%3A%20Ohk_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sumatriptan%2FSumatriptan_Ohk2022_total%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:44 UTC</sub>
