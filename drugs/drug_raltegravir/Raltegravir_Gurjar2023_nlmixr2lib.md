<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;raltegravir&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/&quot;},{&quot;label&quot;:&quot;Gurjar_2023 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Raltegravir_ArabAlameddine2012_nlmixr2lib&quot;,&quot;label&quot;:&quot;ArabAlameddine_2012_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_ArabAlameddine2012_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Gurjar2023_reference&quot;,&quot;label&quot;:&quot;Gurjar_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Gurjar2023_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Gurjar2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Gurjar_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Raltegravir_Lommerse2019_reference&quot;,&quot;label&quot;:&quot;Lommerse_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Narongchartsopon2024_reference&quot;,&quot;label&quot;:&quot;Narongchartsopon_2024_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# raltegravir — `Raltegravir_Gurjar2023_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.00144, model 0.00243).

<div class="pk-model-meta" hidden drug="raltegravir" model-id="Raltegravir_Gurjar2023_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="raltegravir" parameterization="apparent" topology="2C"></div>

## Citation
Gurjar R, Dickinson L, Carr D, Stöhr W, Bonora S, Owen A et al. Influence of UGT1A1 and SLC22A6 polymorphisms on the population pharmacokinetics and pharmacodynamics of raltegravir in HIV-infected adults: a NEAT001/ANRS143 sub-study. The pharmacogenomics journal 23(1):14–20 (2023).
  ·  DOI: [10.1038/s41397-022-00293-5](https://doi.org/10.1038/s41397-022-00293-5)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Gurjar_2023_raltegravir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Gurjar_2023_raltegravir.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Treatment-naive HIV-1-infected adults (plasma HIV RNA &gt; 1000 copies/mL, CD4 &lt; 500 cells/mm^3 unless symptomatic) randomised to the raltegravir + darunavir/ritonavir NRTI-sparing arm of NEAT001/ANRS143. Median baseline CD4 340 (5-780) cells/mm^3; median HIV RNA 4.82 (3.11-6.31) log10 copies/mL. · condition Treatment-naive HIV-1-infected adults (plasma HIV RNA &gt; 1000 copies/mL, CD4 &lt; 500 cells/mm^3 unless symptomatic) randomised to the raltegravir + darunavir/ritonavir NRTI-sparing arm of NEAT001/ANRS143. Median baseline CD4 340 (5-780) cells/mm^3; median HIV RNA 4.82 (3.11-6.31) log10 copies/mL. · n = 349.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 mapped to a Modelica template; the nlmixr2lib model has 5 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib.svg" alt="Raltegravir_Gurjar2023_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_raltegravir v1_f_raltegravir q_f_raltegravir v2_f_raltegravir kabs_raltegravir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 55.8 | L/h |
| vc | V1/F | 194 | L |
| q | Q/F | 13 | L/h |
| vp | V2/F | 117 | L |
| ka | kabs | 1.12 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Gurjar_2023_raltegravir` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `lcl` | 55.8 | L/h | log (shown back-transformed) |
| `lka` | 1.12 | 1/h | log (shown back-transformed) |
| `lq` | 13 | L/h | log (shown back-transformed) |
| `lvc` | 194 | L | log (shown back-transformed) |
| `lvp` | 117 | L | log (shown back-transformed) |


## Compared with the nlmixr2lib model

This pipeline also extracted this paper: record [`Raltegravir_Gurjar2023_reference`](drugs/drug_raltegravir/Raltegravir_Gurjar2023_reference.md). Its Modelica model is compared with this nlmixr2lib model's rxode2 solve.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 5 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 1.215 | 1.214 | 1 |
| AUC (mg·h/L) | 6.835 | 6.837 | 0.9998 |

<sub>Dose 400 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 55.8 L/h | 55.8 L/h | 1 | ✓ |
| V1 | 194 L | 194 L | 1 | ✓ |
| Q | 13.0 L/h | 13 L/h | 1 | ✓ |
| V2 | 117 L | 117 L | 1 | ✓ |
| ka | 1.12 h−1 | 1.12 1/h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.00144, model 0.00243).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Extracted — raltegravir: CL/F 55.8 L/h, V1/F 194 L, Q/F 13 L/h, V2/F 117 L, kabs 1.12 1/h.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 55.8 | L/h | 1.55e-05 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 194 | L | 0.194 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 13 | L/h | 3.611e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 117 | L | 0.117 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 1.12 | 1/h | 0.0003111 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Gurjar_2023_raltegravir (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 55.8 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 194 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 117 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=raltegravir) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.00144 | 0.002429 | 1.687 | reported 1.44 mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped |  | 0.002429 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.002429 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_auc | reference | pass | 13.67 | 13.67 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 800 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 2.429 | 2.429 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 800 mg and pulse), over the Modelica run |
| T1_t_half_terminal | reference | pass | 9.13 | 7.319 | 0.8017 | reported 9.13 h→SI vs simulated h |
| T1_tmax | reference | pass | 1.5 | 1.621 | 1.08 | reported 1.5 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_modelica.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_fmi.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_matlab.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_matlab_simbio.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_sbml.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_cellml.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_nlmixr2.zip" download>Raltegravir_Gurjar2023_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4444 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0008 | kg |
| input | model | `Cl` | 1.55e-05 | m3/s |
| input | model | `VdPerKg` | 0.002771 | m3/kg |
| input | model | `VdpPerKg` | 0.001671 | m3/kg |
| input | model | `k12` | 3.611e-06 | m3/s |
| input | model | `k21` | 3.611e-06 | m3/s |
| input | model | `ka` | 0.0003111 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Gurjar R, Dickinson L, Carr D, Stöhr W, Bonora S, Owen A et al. Influence of UGT1A1 and SLC22A6 polymorphisms on the population pharmacokinetics and pharmacodynamics of raltegravir in HIV-infected adults: a NEAT001/ANRS143 sub-study. The pharmacogenomics journal 23(1):14–20 (2023). [doi:10.1038/s41397-022-00293-5](https://doi.org/10.1038/s41397-022-00293-5)

**This record:** Pharmacolibrary, model `Raltegravir_Gurjar2023_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_RaltegravirGurjar2023nlmixr2lib,
  title  = {{Pharmacolibrary model Raltegravir_Gurjar2023_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib},
  note   = {Parameters from doi:10.1038/s41397-022-00293-5},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 800 mg, single dose, first-order absorption (ka 1.12 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 800 mg oral (J05AJ01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib/Raltegravir_Gurjar2023_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Raltegravir_Gurjar2023_nlmixr2lib_params.json` · controls `Raltegravir_Gurjar2023_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Braltegravir%5D%20Raltegravir_Gurjar2023_nlmixr2lib&amp;body=Drug%3A%20raltegravir%0ARecord%3A%20Raltegravir_Gurjar2023_nlmixr2lib%0APaper%3A%20Gurjar_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_raltegravir%2FRaltegravir_Gurjar2023_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
