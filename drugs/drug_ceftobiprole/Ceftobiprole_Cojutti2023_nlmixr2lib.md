<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;ceftobiprole&quot;,&quot;href&quot;:&quot;drugs/drug_ceftobiprole/&quot;},{&quot;label&quot;:&quot;Cojutti_2023 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ceftobiprole — `Ceftobiprole_Cojutti2023_nlmixr2lib`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces the nlmixr2lib model (caveats)</span>

<div class="pk-model-meta" hidden drug="ceftobiprole" model-id="Ceftobiprole_Cojutti2023_nlmixr2lib" status="accepted_with_caveats" stale="false" population="" measured-compound="ceftobiprole" parameterization="mechanistic" topology="3C"></div>

## Citation
Cojutti PG, Giuliano S, Pascale R, Angelini J, Tascini C, Viale P et al. Population Pharmacokinetic and Pharmacodynamic Analysis for Maximizing the Effectiveness of Ceftobiprole in the Treatment of Severe Methicillin-Resistant Staphylococcal Infections. Microorganisms 11(12) (2023).
  ·  DOI: [10.3390/microorganisms11122964](https://doi.org/10.3390/microorganisms11122964)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Cojutti_2023_ceftobiprole`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Cojutti_2023_ceftobiprole.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CRCL = 100, SEXF = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Adults with suspected or documented severe Gram-positive infection receiving ceftobiprole with therapeutic drug monitoring. Infection sites (Table 1): hospital-acquired pneumonia 38 (28.8%), endocarditis 27 (20.5%), bloodstream infection 22 (16.6%), community-acquired pneumonia 20 (15.2%), bone and · condition Adults with suspected or documented severe Gram-positive infection receiving ceftobiprole with therapeutic drug monitoring. Infection sites (Table 1): hospital-acquired pneumonia 38 (28.8%), endocarditis 27 (20.5%), bloodstream infection 22 (16.6%), community-acquired pneumonia 20 (15.2%), bone and · n = 132.

**Dosing:** iv.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 mapped to a Modelica template; the nlmixr2lib model has 8 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_ceftobiprole v1_ceftobiprole q_ceftobiprole v2_ceftobiprole q2_ceftobiprole v3_ceftobiprole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 5.10708 | L/h |
| vc | V1 | 21.815 | L |
| q | Q | 6.11 | L/h |
| vp | V2 | 46.16 | L |
| q2 | Q2 | 42.41 | L/h |
| vp2 | V3 | 4.76 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ceftobiprole/Ceftobiprole_Cojutti2023_nlmixr2lib/Ceftobiprole_Cojutti2023_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Cojutti_2023_ceftobiprole` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `e_crcl_cl` | 0.011 |  | as estimated |
| `e_sex_vc` | 0.39 |  | as estimated |
| `lcl` | 1.7 | L/h | log (shown back-transformed) |
| `lq` | 6.11 | L/h | log (shown back-transformed) |
| `lq2` | 42.41 | L/h | log (shown back-transformed) |
| `lvc` | 14.77 | L | log (shown back-transformed) |
| `lvp` | 46.16 | L | log (shown back-transformed) |
| `lvp2` | 4.76 | L | log (shown back-transformed) |


## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 5.10708 | L/h | 1.419e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 21.815 | L | 0.02182 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 6.11 | L/h | 1.697e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 46.16 | L | 0.04616 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| q2 | `Q99` · Q2 | 42.41 | L/h | 1.178e-05 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q2 |
| vp2 | `Q77` · V3 | 4.76 | L | 0.00476 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Cojutti_2023_ceftobiprole (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp2'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.107 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.11 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 21.8 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 46.2 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=ceftobiprole) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 3C → PK_3C* | PK_3C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 1.555 | 1.555 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 10 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.3979 | 0.3979 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 10 mg and pulse), over the Modelica run |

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bceftobiprole%5D%20Ceftobiprole_Cojutti2023_nlmixr2lib&amp;body=Drug%3A%20ceftobiprole%0ARecord%3A%20Ceftobiprole_Cojutti2023_nlmixr2lib%0APaper%3A%20Cojutti_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ceftobiprole%2FCeftobiprole_Cojutti2023_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
