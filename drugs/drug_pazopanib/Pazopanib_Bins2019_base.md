<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;pazopanib&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/&quot;},{&quot;label&quot;:&quot;Bins_2019 \u00b7 base&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pazopanib_Baneyx2017_reference&quot;,&quot;label&quot;:&quot;Baneyx_2017_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/Pazopanib_Baneyx2017_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pazopanib_Ozbey2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ozbey_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/Pazopanib_Ozbey2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pazopanib_Ozbey2021_reference&quot;,&quot;label&quot;:&quot;Ozbey_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/Pazopanib_Ozbey2021_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pazopanib_Bins2019_base&quot;,&quot;label&quot;:&quot;Bins_2019_base&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/Pazopanib_Bins2019_base.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Pazopanib_Bins2019_final&quot;,&quot;label&quot;:&quot;Bins_2019_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/Pazopanib_Bins2019_final.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ouerdani_2015_SLD&quot;,&quot;label&quot;:&quot;Ouerdani_2015 \u00b7 SLD&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_pazopanib/pd_Ouerdani_2015_SLD.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# pazopanib — `Pazopanib_Bins2019_base`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="pazopanib" model-id="Pazopanib_Bins2019_base" status="needs_review" stale="false" population="cancer patients" measured-compound="pazopanib" parameterization="mechanistic" topology="2C"></div>

## Citation
Bins S, Huitema ADR, Laven P, Bouazzaoui SE, Yu H, van Erp N et al. Impact of CYP3A4*22 on Pazopanib Pharmacokinetics in Cancer Patients. Clinical pharmacokinetics 58(5):651–658 (2019).
  ·  DOI: [10.1007/s40262-018-0719-5](https://doi.org/10.1007/s40262-018-0719-5)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** cancer patients · condition cancer · age group adult · n = 94.

**Dosing:** 200, 1000 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base.svg" alt="Pazopanib_Bins2019_base diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_pazopanib fab_pazopanib tlag_pazopanib cl_pazopanib v1_pazopanib q_pazopanib v2_pazopanib frel_pazopanib kel_pazopanib"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Fast absorption rate constant | kabs | 0.38 | 1/h | 32 | 142 (20% RSE) |
| Fraction of fast absorption | Fab | 35 |  | 34 |  |
| Lag time between fast and slow absorption | tlag | 0.98 | h | 6 |  |
| Clearance | CL | 0.27 | L/h | 23 | 31 (20% RSE) |
| Volume of distribution of central compartment | V1 | 2.39 | L | 35 |  |
| Inter-compartment clearance | Q | 0.99 | L/h | 29 |  |
| Volume of distribution of peripheral compartment | V2 | 25.3 | L | 27 | 98 (17% RSE) |
| Magnitude of decrease in relative bioavailability in time | Frel | 49.7 |  | 27 | 36 (16% RSE) |
| First-order decay constant | kel | 0.15 | 1/h | 44 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Bins_2019_pazopanib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Bins_2019_pazopanib.R) (commit `2a61de6bd8`), imported as [`Pazopanib_Bins2019_nlmixr2lib`](drugs/drug_pazopanib/Pazopanib_Bins2019_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.27 L/h | — | — | pipeline only |
| V1 | 2.39 L | — | — | pipeline only |
| Q | 0.99 L/h | — | — | pipeline only |
| V2 | 25.3 L | — | — | pipeline only |
| ka | 0.38 1/h | — | — | pipeline only |
| tlag | 0.98 h | — | — | pipeline only |
| kel | 0.15 1/h | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.808). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — pazopanib: kabs 0.38 1/h, Fab 35, tlag 0.98 h, CL 0.27 L/h, V1 2.39 L, Q 0.99 L/h, V2 25.3 L, Frel 49.7, … (+1).

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of dose level with half of bioavailability at dose 200 mg: this record has none, the second reading 478; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Fast absorption rate constant | `Q49` · kabs | 0.38 | 1/h | 0.0001056 | 1/s | 1/h | 32 | llm_confirmed (0.6) | Tab4:row1:col2 | 142 (20% RSE) |
| Fraction of fast absorption | `Q40` · Fab | 35 |  |  |  |  | 34 | llm_confirmed (0.6) | Tab4:row3:col2 |  |
| Lag time between fast and slow absorption | `Q83` · tlag | 0.98 | h | 3528 | s | h | 6 | llm_corrected (0.6) | Tab4:row5:col2 |  |
| Clearance | `Q22` · CL | 0.27 | L/h | 7.5e-08 | m3/s | L/h | 23 | exact (1) | Tab4:row6:col2 | 31 (20% RSE) |
| Volume of distribution of central compartment | `Q63` · V1 | 2.39 | L | 0.00239 | m3 | L | 35 | boundary_compartment (0.9) | Tab4:row8:col2 |  |
| Inter-compartment clearance | `Q30` · Q | 0.99 | L/h | 2.75e-07 | m3/s | L/h | 29 | llm_corrected (0.6) | Tab4:row9:col2 |  |
| Volume of distribution of peripheral compartment | `Q64` · V2 | 25.3 | L | 0.0253 | m3 | L | 27 | boundary_compartment (0.9) | Tab4:row10:col2 | 98 (17% RSE) |
| Magnitude of decrease in relative bioavailability in time | `Q87` · Frel | 49.7 |  |  |  |  | 27 | llm_confirmed (0.6) | Tab4:row12:col2 | 36 (16% RSE) |
| First-order decay constant | `Q47` · kel | 0.15 | 1/h | 4.167e-05 | 1/s | 1/h | 44 | llm (0.6) | Tab4:row13:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Fast absorption rate constant' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'Clearance' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'Volume of distribution of peripheral compartment' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'Relative bioavailability' routed out of structural estimates ('Between-subject variability')
- dropped duplicate Q49 ('Slow absorption rate constant', value '0.12') — already have one for this compound
- dropped duplicate Q40 ('Fraction of slow absorption', value '65') — already have one for this compound
- implicit units: 'Fast absorption rate constant' → 1/h (from the popPK convention: 'A first-order absorption rate constant is conventionally expressed in 1/h; 0.38 is consistent with that unit.')
- implicit units: 'Lag time between fast and slow absorption' → h (from the popPK convention: 'A lag time is conventionally expressed in h; 0.98 is consistent with that unit.')
- implicit units: 'Clearance' → L/h (from the paper text: 'The text states clearance values as “0.18 vs. 0.27 L/h.”')
- implicit units: 'Volume of distribution of central compartment' → L (from the popPK convention: 'A compartment volume is conventionally expressed in L; 2.39 is consistent with that unit.')
- implicit units: 'Inter-compartment clearance' → L/h (from the popPK convention: 'Intercompartmental clearance is conventionally expressed in L/h; 0.99 is consistent with that unit.')
- implicit units: 'Volume of distribution of peripheral compartment' → L (from the popPK convention: 'A compartment volume is conventionally expressed in L; 25.3 is consistent with that unit.')
- implicit units: 'First-order decay constant' → 1/h (from the popPK convention: 'A first-order elimination rate constant is conventionally expressed in 1/h; 0.15 is consistent with that unit.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=pazopanib
- model-stage split: 'base model estimate [rse (%)] [16]' is the base model of Bins_2019 (paper reports 3 stages: base model estimate [rse (%)] [16], final model estimates [rse (%)], parameter estimate (rse %)); same population, different model-building step

**Extraction notes:**
- unparsed cell Tab4:row1:col1 = 'h−1'
- unparsed cell Tab4:row2:col1 = 'h−1'
- unparsed cell Tab4:row13:col1 = 'Day−1'
- unparsed cell Bins_2019_table_3:row4:col4 = '0.21a (1.58)'
- companion parameter table 3 transcribed (9 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.808 (21/26 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[dose level with half of bioavailability at dose 200 mg]` |  | 478 | only_one_extracted |
| `qwen3.8-27b` | `parameters[first-order decay constant].parameter_id` | Q47 | Q68 | mismatch |
| `qwen3.8-27b` | `parameters[fraction of fast absorption].parameter_id` | Q40 | Q87 | mismatch |
| `qwen3.8-27b` | `parameters[magnitude of decrease in relative bioavailability in time]` | 49.7 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[slow absorption rate constant]` |  | 0.12 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab4:row6:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab4:row9:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Tab4:row13:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab4:row1:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab4:row8:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab4:row10:col2'] |
| C5_dimension_Q83 | pass | [time] |  | ['Tab4:row5:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.27 | ['Tab4:row6:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.27 L/h | ['Tab4:row6:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.39 L | ['Tab4:row8:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 25.3 L | ['Tab4:row10:col2'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=pazopanib) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 7 scholar param(s) emitted or defaulted | 7 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.808 (21 of 26 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) | 0.808 | cross-check contradicted by a second reader: verdict disputed; agreement 0.808 (21 of 26 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_modelica.zip" download>Pazopanib_Bins2019_base_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_fmi.zip" download>Pazopanib_Bins2019_base_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_matlab.zip" download>Pazopanib_Bins2019_base_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_matlab_simbio.zip" download>Pazopanib_Bins2019_base_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_sbml.zip" download>Pazopanib_Bins2019_base_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_cellml.zip" download>Pazopanib_Bins2019_base_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_nlmixr2.zip" download>Pazopanib_Bins2019_base_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4375 | kg/mol |
| input | dosing | `F` | 478 | 1 |
| input | dosing | `Tlag` | 3528 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0002 | kg |
| input | model | `Cl` | 7.5e-08 | m3/s |
| input | model | `VdPerKg` | 3.414e-05 | m3/kg |
| input | model | `VdpPerKg` | 0.0003614 | m3/kg |
| input | model | `k12` | 2.75e-07 | m3/s |
| input | model | `k21` | 2.75e-07 | m3/s |
| input | model | `ka` | 0.0001056 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Bins S, Huitema ADR, Laven P, Bouazzaoui SE, Yu H, van Erp N et al. Impact of CYP3A4*22 on Pazopanib Pharmacokinetics in Cancer Patients. Clinical pharmacokinetics 58(5):651–658 (2019). [doi:10.1007/s40262-018-0719-5](https://doi.org/10.1007/s40262-018-0719-5)

**This record:** Pharmacolibrary, model `Pazopanib_Bins2019_base`. <https://pharmacolibrary.github.io/#/drugs/drug_pazopanib/Pazopanib_Bins2019_base>

```bibtex
@misc{pharmacolibrary_PazopanibBins2019base,
  title  = {{Pharmacolibrary model Pazopanib_Bins2019_base}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_pazopanib/Pazopanib_Bins2019_base},
  note   = {Parameters from doi:10.1007/s40262-018-0719-5},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 200 mg, single dose, first-order absorption (ka 0.38 /h, lag 58.8 min, F 478). Doses in the paper: 200–1000 mg.

<dbs-fmusim paramsurl="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_pazopanib/Pazopanib_Bins2019_base/Pazopanib_Bins2019_base_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Pazopanib_Bins2019_base_params.json` · controls `Pazopanib_Bins2019_base_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpazopanib%5D%20Pazopanib_Bins2019_base&amp;body=Drug%3A%20pazopanib%0ARecord%3A%20Pazopanib_Bins2019_base%0APaper%3A%20Bins_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pazopanib%2FPazopanib_Bins2019_base%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 04:37 UTC</sub>
