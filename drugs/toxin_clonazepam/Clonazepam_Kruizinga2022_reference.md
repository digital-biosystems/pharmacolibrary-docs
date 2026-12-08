<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Clonazepam&quot;,&quot;href&quot;:&quot;drugs/toxin_clonazepam/&quot;},{&quot;label&quot;:&quot;Kruizinga_2022 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Clonazepam — `Clonazepam_Kruizinga2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CL, Q and V2 have no unit.

<div class="pk-model-meta" hidden drug="Clonazepam" model-id="Clonazepam_Kruizinga2022_reference" status="needs_review" stale="false" population="healthy subjects aged 18-30" measured-compound="Clonazepam" parameterization="mechanistic" topology="1C"></div>

## Citation
Kruizinga MD, Zuiker RGJA, Bergmann KR, Egas AC, Cohen AF, Santen GWE et al. Population pharmacokinetics of clonazepam in saliva and plasma: Steps towards noninvasive pharmacokinetic studies in vulnerable populations. British journal of clinical pharmacology 88(5):2236-2245 (2022).
  ·  DOI: [10.1111/bcp.15152](https://doi.org/10.1111/bcp.15152)

## Population and dosing

**Population:** healthy subjects aged 18-30 · condition healthy · age group adult · n = 20.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_clonazepam allometric_exponent_clonazepam cl_clonazepam q_clonazepam fab_clonazepam v2_clonazepam v_clonazepam"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| θ k a ‐ slow group (h−1) | kabs | 1.106 | h−1 | 12.8 |
| 0.75 | allometric_exponent | 0.10 |  |  |
| 2.98 | CL | 0.16 |  |  |
| 130.6 | Q | 12.9 |  |  |
| θ F saliva (% 1000−1) | Fab | 0.033 | % 1000−1 | 14.5 |
| 1.95 | V2 | 0.12 |  |  |
| volume of distribution | V | 300.0 | L |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_clonazepam/Clonazepam_Kruizinga2022_reference/Clonazepam_Kruizinga2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.6). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CL, Q and V2 have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — clonazepam: kabs 1.11 h−1, allometric_exponent 0.1, CL 0.16, Q 12.9, Fab 0.033 % 1000−1, V2 0.12, V 300 L.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of 0.195: this record has none, the second reading 0.031; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| θ k a ‐ slow group (h−1) | `Q49` · kabs | 1.106 | h−1 | 0.0003072 | 1/s | 1/h | 12.8 | llm (0.6) | bcp15152-tbl-0002:row1:col2 |
| 0.75 | `Q319` · allometric_exponent | 0.10 |  | 0.1 |  |  |  | llm (0.6) | bcp15152-tbl-0002:row2:col2 |
| 2.98 | `Q22` · CL | 0.16 |  |  |  |  |  | llm (0.6) | bcp15152-tbl-0002:row4:col2 |
| 130.6 | `Q30` · Q | 12.9 |  |  |  |  |  | llm (0.6) | bcp15152-tbl-0002:row5:col2 |
| θ F saliva (% 1000−1) | `Q40` · Fab | 0.033 | % 1000−1 | 0.00033 |  | 1/%1000 | 14.5 | llm (0.6) | bcp15152-tbl-0002:row7:col2 |
| 1.95 | `Q64` · V2 | 0.12 |  |  |  |  |  | llm (0.6) | bcp15152-tbl-0002:row8:col2 |
| volume of distribution | `Q61` · V | 300.0 | L | 0.3 | m3 | L |  | review_gapfill (0.7) | Vikingsson_2017:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- routed '109.5' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- dropped duplicate Q30 ('61.37', value '11.2') — already have one for this compound
- unit_dimension_unknown: '% 1000−1' (Fab)
- routed '0.195' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- dropped duplicate Q22 ('2.581', value '0.74') — already have one for this compound
- routed '0.25 [0.33%]' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed '0.026 [3.98%]' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed '0.28 [5.30%]' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- routed '0.056 [17.2%]' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed '0.057 [16.5%]' → Q316 (prop_error) to residual_error — variability estimate, not a structural parameter
- NIL: refused to back-fill base 'CL' from footnote/prose loose number None (source ['bcp15152-tbl-0002:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V1' from footnote/prose loose number None (source ['bcp15152-tbl-0002:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'Q3' from footnote/prose loose number None (source ['bcp15152-tbl-0002:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'Q' from footnote/prose loose number None (source ['bcp15152-tbl-0002:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'equation variable' from footnote/prose loose number None (source ['bcp15152-tbl-0002:footnote']); the table cell was unparseable — needs review
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 231 (char 230)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Clonazepam
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- gap-filled Q61 (V) from Vikingsson_2017's review values (primary lacked it)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table bcp15152-tbl-0002: ragged_grid
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.6 (9/15 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[0.195]` |  | 0.031 | only_one_extracted |
| `gpt-oss:120b` | `parameters[1.95]` | 0.12 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[109.5]` |  | 11.5 | only_one_extracted |
| `gpt-oss:120b` | `parameters[130.6]` | 12.9 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[2.98]` | 0.16 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[θ f saliva].parameter_id` | Q40 | Q87 | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['bcp15152-tbl-0002:row1:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Vikingsson_2017:review'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] |  | ['bcp15152-tbl-0002:row4:col2'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['bcp15152-tbl-0002:row5:col2'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 |  | ['bcp15152-tbl-0002:row8:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.16 | ['bcp15152-tbl-0002:row4:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 300 L | ['Vikingsson_2017:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclonazepam%5D%20Clonazepam_Kruizinga2022_reference&amp;body=Drug%3A%20clonazepam%0ARecord%3A%20Clonazepam_Kruizinga2022_reference%0APaper%3A%20Kruizinga_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_clonazepam%2FClonazepam_Kruizinga2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 15:37 UTC</sub>
