<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Acamprosate&quot;,&quot;href&quot;:&quot;drugs/toxin_acamprosate/&quot;},{&quot;label&quot;:&quot;Luo_2015 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Acamprosate_Luo2015_reference&quot;,&quot;label&quot;:&quot;Luo_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_acamprosate/Acamprosate_Luo2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Acamprosate_Xu2009_reference&quot;,&quot;label&quot;:&quot;Xu_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_acamprosate/Acamprosate_Xu2009_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Acamprosate_Zornoza2003_reference&quot;,&quot;label&quot;:&quot;Zornoza_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_acamprosate/Acamprosate_Zornoza2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Acamprosate_Zornoza2006_reference&quot;,&quot;label&quot;:&quot;Zornoza_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_acamprosate/Acamprosate_Zornoza2006_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Acamprosate_Wright2006_reference&quot;,&quot;label&quot;:&quot;Wright_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_acamprosate/Acamprosate_Wright2006_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Acamprosate — `Acamprosate_Luo2015_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T6_deviations; x1_cross_check.

<div class="pk-model-meta" hidden drug="Acamprosate" model-id="Acamprosate_Luo2015_reference" status="needs_review" stale="false" population="healthy Chinese male volunteers" measured-compound="acamprosate" parameterization="mechanistic" topology="retention"></div>

## Citation
Luo Z, Shen Y, Liang M, Miao J, Mei Y, Wang Y et al. Pharmacokinetics and bioequivalence evaluation of acamprosate calcium tablets in healthy Chinese volunteers. European journal of pharmaceutical sciences : official journal of the European Federation for Pharmaceutical Sciences 79:67–72 (2015).
  ·  DOI: [10.1016/j.ejps.2015.09.003](https://doi.org/10.1016/j.ejps.2015.09.003)

## Population and dosing

**Population:** healthy Chinese male volunteers · condition healthy · age group adult · n = 36.

**Dosed compound ≠ measured compound:** dosed acamprosate calcium, measured acamprosate.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_acamprosate cmax_acamprosate auct_acamprosate auc_acamprosate t1_2z_acamprosate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Tmax | tmax | 9.94 | h |
| Cmax | Cmax | 435.74 | ng·mL(-1) |
| AUC0-t | AUCt | 8600.52 | ng·mL(-1)·h |
| AUC0-∞ | AUC∞ | 8845.38 | ng·mL(-1)·h |
| t1/2 | t1/2z | 10.06 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.214). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T6_deviations; x1_cross_check.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — acamprosate: tmax 9.94 h, Cmax 436 ng·mL(-1), AUCt 8.6e+03 ng·mL(-1)·h, AUC∞ 8.85e+03 ng·mL(-1)·h, t1/2z 10.1 h.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which molecule was measured: this record has acamprosate, the second reading acamprosate calcium; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Tmax | `Q56` · tmax | 9.94 | h | 3.578e+04 | s | h | exact (1) | Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract |
| Cmax | `Q32` · Cmax | 435.74 | ng·mL(-1) | 0.0004357 | kg/m3 | ng/ml | exact (1) | Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract |
| AUC0-t | `Q19` · AUCt | 8600.52 | ng·mL(-1)·h | 30.96 | kg*s/m3 | ng/(h·ml) | exact (1) | Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract |
| AUC0-∞ | `Q17` · AUC∞ | 8845.38 | ng·mL(-1)·h | 31.84 | kg*s/m3 | ng/(h·ml) | exact (1) | Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract |
| t1/2 | `Q57` · t1/2z | 10.06 | h | 3.622e+04 | s | h | half_life_rule (0.95) | Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract, Luo_2015:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (Q57)

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=acamprosate
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Luo_2015_metadata.yaml (30 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.214 (3/14 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[auc0-inf]` | 8845.38 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[auc0-inf]` |  | 8845.38 | only_one_extracted |
| `gpt-oss:120b` | `parameters[auc0-t]` | 8600.52 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[auc0-t]` |  | 8600.52 | only_one_extracted |
| `gpt-oss:120b` | `parameters[cmax]` | 435.74 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[cmax]` |  | 435.74 | only_one_extracted |
| `gpt-oss:120b` | `parameters[t1/2]` | 10.06 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[t1/2]` |  | 10.06 | only_one_extracted |
| `gpt-oss:120b` | `parameters[tmax]` | 9.94 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[tmax]` |  | 9.94 | only_one_extracted |
| `gpt-oss:120b` | `screen.primary_analyte` | acamprosate | acamprosate calcium | mismatch |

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
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract', 'Luo_2015:abstract'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | retainedFraction (measured=acamprosate) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.214 (3 of 14 compared fields agree, 10 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.214 | cross-check contradicted by a second reader: verdict disputed; agreement 0.214 (3 of 14 compared fields agree, 10 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_modelica.zip" download>Acamprosate_Luo2015_reference_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_fmi.zip" download>Acamprosate_Luo2015_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_matlab.zip" download>Acamprosate_Luo2015_reference_matlab.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_sbml.zip" download>Acamprosate_Luo2015_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_cellml.zip" download>Acamprosate_Luo2015_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1812 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 3.622e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Luo Z, Shen Y, Liang M, Miao J, Mei Y, Wang Y et al. Pharmacokinetics and bioequivalence evaluation of acamprosate calcium tablets in healthy Chinese volunteers. European journal of pharmaceutical sciences : official journal of the European Federation for Pharmaceutical Sciences 79:67–72 (2015). [doi:10.1016/j.ejps.2015.09.003](https://doi.org/10.1016/j.ejps.2015.09.003)

**This record:** Pharmacolibrary, model `Acamprosate_Luo2015_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_acamprosate/Acamprosate_Luo2015_reference>

```bibtex
@misc{pharmacolibrary_AcamprosateLuo2015reference,
  title  = {{Pharmacolibrary model Acamprosate_Luo2015_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_acamprosate/Acamprosate_Luo2015_reference},
  note   = {Parameters from doi:10.1016/j.ejps.2015.09.003},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_acamprosate/Acamprosate_Luo2015_reference/Acamprosate_Luo2015_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Acamprosate_Luo2015_reference_params.json` · controls `Acamprosate_Luo2015_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacamprosate%5D%20Acamprosate_Luo2015_reference&amp;body=Drug%3A%20acamprosate%0ARecord%3A%20Acamprosate_Luo2015_reference%0APaper%3A%20Luo_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_acamprosate%2FAcamprosate_Luo2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 09:36 UTC</sub>
