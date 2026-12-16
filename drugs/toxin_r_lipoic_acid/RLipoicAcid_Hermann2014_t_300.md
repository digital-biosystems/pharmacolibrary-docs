<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;(R)-lipoic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_r_lipoic_acid/&quot;},{&quot;label&quot;:&quot;Hermann_2014 \u00b7 t_300&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;RLipoicAcid_Field2021_reference&quot;,&quot;label&quot;:&quot;Field_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_r_lipoic_acid/RLipoicAcid_Field2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;RLipoicAcid_Ikuta2016_r_la&quot;,&quot;label&quot;:&quot;Ikuta_2016_r_la&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_r_lipoic_acid/RLipoicAcid_Ikuta2016_r_la.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;RLipoicAcid_Ikuta2016_r_la_cd&quot;,&quot;label&quot;:&quot;Ikuta_2016_r_la_cd&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_r_lipoic_acid/RLipoicAcid_Ikuta2016_r_la_cd.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;RLipoicAcid_Ikuta2016_reference&quot;,&quot;label&quot;:&quot;Ikuta_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_r_lipoic_acid/RLipoicAcid_Ikuta2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# (R)-lipoic acid — `RLipoicAcid_Hermann2014_t_300`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Λ1 has no unit; disposition incomplete — retention function missing λ1 or its half-life — TK_Retention cannot be filled.

<div class="pk-model-meta" hidden drug="(R)-lipoic acid" model-id="RLipoicAcid_Hermann2014_t_300" status="needs_review" stale="false" population="healthy adult subjects (12 males/12 females)" measured-compound="R-(" parameterization="mechanistic" topology="retention"></div>

## Citation
Hermann R, Mungo J, Cnota PJ, Ziegler D. Enantiomer-selective pharmacokinetics, oral bioavailability, and sex effects of various alpha-lipoic acid dosage forms. Clinical pharmacology : advances and applications 6:195–204 (2014).
  ·  DOI: [10.2147/CPAA.S71574](https://doi.org/10.2147/CPAA.S71574)

## Population and dosing

**Population:** healthy adult subjects (12 males/12 females) · condition healthy · age group adult · n = 24.

**Dosed compound ≠ measured compound:** dosed racemic alpha-lipoic acid (oral tablets/solution), measured R-(.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_ratio_r cmax_r equation_variable_r cmax_ratio_r auc_r 1_r"></div>

| label | parameter | value | unit |
|---|---|---|---|
| R-(+) AUC ratios LS and CI / Point estimate (%) | AUC ratio | 119.9 | % |
| R-(+) Cmax LS means and CI / Geometric mean (ng · mL−1) | Cmax | 3591.9 | ng · mL−1 |
| S-(−) Cmax LS means and CI / 95% CI / Upper | equation variable | 2451.0 |  |
| R/S Cmax ratio | Cmax_ratio | 1.95 |  |
| R-(+) AUC LS means and CI / Geometric mean (ng · h · mL−1) | AUC | 2990.3 | ng · h · mL−1 |
| alpha | λ1 | 0.1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_r_lipoic_acid/RLipoicAcid_Hermann2014_t_300/RLipoicAcid_Hermann2014_t_300_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Λ1 has no unit; disposition incomplete — retention function missing λ1 or its half-life — TK_Retention cannot be filled.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — r lipoic acid: AUC ratio 120 %, Cmax 3.59e+03 ng · mL−1, Cmax_ratio 1.95, AUC 2.99e+03 ng · h · mL−1; R-(: λ1 0.1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has racemic alpha-lipoic acid (oral tablets/solution), the second reading racemic alpha-lipoic acid; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| R-(+) AUC ratios LS and CI / Point estimate (%) | `Q21` · AUC ratio | 119.9 | % | 1.199 |  | % | llm_corrected (0.6) | t11-cpaa-6-195:row5:col1 |
| R-(+) Cmax LS means and CI / Geometric mean (ng · mL−1) | `Q32` · Cmax | 3591.9 | ng · mL−1 | 0.003592 | kg/m3 | ng/ml | llm_confirmed (0.6) | Hermann_2014_table_1:row4:col1 |
| S-(−) Cmax LS means and CI / 95% CI / Upper | `Q900` · equation variable | 2451.0 |  | 2451 |  |  | llm_corrected (0.6) | Hermann_2014_table_1:row4:col6 |
| R/S Cmax ratio | `Q33` · Cmax_ratio | 1.95 |  | 1.95 |  |  | llm_corrected (0.6) | Hermann_2014_table_1:row4:col7 |
| R-(+) AUC LS means and CI / Geometric mean (ng · h · mL−1) | `Q88` · AUC | 2990.3 | ng · h · mL−1 | 10.77 | kg*s/m3 | (h·ng)/ml | llm_confirmed (0.6) | Hermann_2014_table_2:row4:col1 |
| alpha | `Q67` · λ1 | 0.1 |  |  |  | 1/h | exact (1) | Hermann_2014:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'R-(+) AUC ratios LS and CI / Point estimate (%)'; source reconciliation required
- table representations disagree for 'R-(+) AUC ratios LS and CI / 90% CI'; source reconciliation required
- table representations disagree for 'S-(−) AUC ratios LS and CI / Point estimate (%)'; source reconciliation required
- table representations disagree for 'S-(−) AUC ratios LS and CI / 90% CI'; source reconciliation required
- dropped duplicate Q21 ('R-(+) AUC ratios LS and CI / 90% CI', value '96.3') — already have one for this compound
- dropped duplicate Q21 ('S-(−) AUC ratios LS and CI / Point estimate (%)', value '126.0') — already have one for this compound
- dropped duplicate Q21 ('S-(−) AUC ratios LS and CI / 90% CI', value '98.6') — already have one for this compound
- dropped duplicate Q32 ('R-(+) Cmax LS means and CI / 95% CI / Lower', value '2731.3') — already have one for this compound
- dropped duplicate Q32 ('R-(+) Cmax LS means and CI / 95% CI / Upper', value '4723.7') — already have one for this compound
- dropped duplicate Q32 ('S-(−) Cmax LS means and CI / Geometric mean (ng · mL−1)', value '1846.5') — already have one for this compound
- dropped duplicate Q32 ('S-(−) Cmax LS means and CI / 95% CI / Lower', value '1391.2') — already have one for this compound
- dropped duplicate Q32 ('R-(+) AUC LS means and CI / 95% CI / Lower', value '2601.5') — already have one for this compound
- dropped duplicate Q32 ('R-(+) AUC LS means and CI / 95% CI / Upper', value '3437.1') — already have one for this compound
- dropped duplicate Q88 ('S-(−) AUC LS means and CI / Geometric mean (ng · h · mL−1)', value '1468.1') — already have one for this compound
- dropped duplicate Q32 ('S-(−) AUC LS means and CI / 95% CI / Lower', value '1255.2') — already have one for this compound
- dropped duplicate Q88 ('S-(−) AUC LS means and CI / 95% CI / Upper', value '1717.1') — already have one for this compound
- dropped duplicate Q21 ('R/S AUC ratio', value '2.04') — already have one for this compound
- salvaged Q67 ('alpha'=0.1) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=R-(
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 't 300' subgroup of Hermann_2014 (paper reports 5 populations: os, os 600, t 200, t 300, t 600)
- molar mass: none found for 'R-(' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'R-(', not r_lipoic_acid — the review values are the parent's

**Extraction notes:**
- table t11-cpaa-6-195: ragged_grid
- transposed table t11-cpaa-6-195: logical view retains original source coordinates
- table t11-cpaa-6-195: representations disagree; selected evidence retained, not merged
- transposed table Hermann_2014_table_1: logical view retains original source coordinates
- companion parameter table 1 transcribed (28 record(s))
- transposed table Hermann_2014_table_2: logical view retains original source coordinates
- companion parameter table 2 transcribed (28 record(s))
- table Hermann_2014_table_5: conflicting_units
- table Hermann_2014_table_5: ragged_grid
- transposed table Hermann_2014_table_5: logical view retains original source coordinates
- companion parameter table 5 transcribed (24 record(s))
- table Hermann_2014_table_6: conflicting_units
- table Hermann_2014_table_6: ragged_grid
- transposed table Hermann_2014_table_6: logical view retains original source coordinates
- companion parameter table 6 transcribed (24 record(s))
- LLM selected parameter table(s) 1, 2, 5, 6
- toxin: the located table(s) gave no kinetic value — 13 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (5/10 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[r-(+) cmax ls means and ci / geometric mean]` | 3591.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[r/s cmax ratio]` | 1.95 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[s-(-) cmax ls means and ci / 95% ci / upper]` | 2451.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | racemic alpha-lipoic acid (oral tablets/solution) | racemic alpha-lipoic acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | R-( | R-(+)-alpha-lipoic acid | mismatch |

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
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Hermann_2014_table_1:row4:col1'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Hermann_2014_table_2:row4:col1'] |
| C5_unit_missing_Q67 | fail | 1 / [time] |  | ['Hermann_2014:other_prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_lipoic_acid%5D%20RLipoicAcid_Hermann2014_t_300&amp;body=Drug%3A%20r_lipoic_acid%0ARecord%3A%20RLipoicAcid_Hermann2014_t_300%0APaper%3A%20Hermann_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_r_lipoic_acid%2FRLipoicAcid_Hermann2014_t_300%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 06:42 UTC</sub>
