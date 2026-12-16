<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Beroctocog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_beroctocog_alfa/&quot;},{&quot;label&quot;:&quot;Bukkems_2022 \u00b7 final_final_model_typical_estimate_rse&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BeroctocogAlfa_Bukkems2022_final&quot;,&quot;label&quot;:&quot;Bukkems_2022_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat&quot;,&quot;label&quot;:&quot;Bukkems_2022_final_final_model_typical_estimate_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;BeroctocogAlfa_Hazendonk2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hazendonk_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_beroctocog_alfa/BeroctocogAlfa_Hazendonk2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BeroctocogAlfa_Valke2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Valke_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_beroctocog_alfa/BeroctocogAlfa_Valke2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Beroctocog alfa — `BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Beroctocog alfa" model-id="BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat" status="extracted" stale="false" population="patients with haemophilia A" measured-compound="factor VIII" parameterization="mechanistic" topology="2C"></div>

## Citation
Bukkems LH, Valke LLFG, Barteling W, Laros-van Gorkom BAP, Blijlevens NMA, Cnossen MH et al. Combining factor VIII levels and thrombin/plasmin generation: A population pharmacokinetic-pharmacodynamic model for patients with haemophilia A. British journal of clinical pharmacology 88(6):2757–2768 (2022).
  ·  DOI: [10.1111/bcp.15185](https://doi.org/10.1111/bcp.15185)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with haemophilia A · condition haemophilia A · age group mixed · n = 30.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat.svg" alt="BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="v1_factor_viii v2_factor_viii cl_factor_viii q_factor_viii vwf_exponent_on_cl_factor_viii e_factor_viii coefficient_bodyweight_on_e_max_factor_viii"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| V1 (dL) | V1 | 27.7 | dL | 5.8 |
| V2 (dL) | V2 | 5.63 | dL | 19.2 |
| CL (dL/h) | CL | 1.69 | dL/h | 11.1 |
| Q (dL/h) | Q | 2.27 | dL/h | 44.5 |
| vwf_exponent_on_cl | vwf_exponent_on_cl | -0.52 |  | 26.6 |
| Mild haemophilia on E max (% of severe) | E | 70.9 | % of severe | 15.9 |
| coefficient_bodyweight_on_e_max | coefficient_bodyweight_on_e_max | -0.28 |  | 21.0 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.632). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has factor VIII, the second reading beroctocog_alfa; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| V1 (dL) | `Q63` · V1 | 27.7 | dL | 0.00277 | m3 | dl | 5.8 | exact (1) | bcp15185-tbl-0002:row3:col1 |
| V2 (dL) | `Q64` · V2 | 5.63 | dL | 0.000563 | m3 | dl | 19.2 | exact (1) | bcp15185-tbl-0002:row4:col1 |
| CL (dL/h) | `Q22` · CL | 1.69 | dL/h | 4.694e-08 | m3/s | dl/h | 11.1 | exact (1) | bcp15185-tbl-0002:row5:col1 |
| Q (dL/h) | `Q30` · Q | 2.27 | dL/h | 6.306e-08 | m3/s | dl/h | 44.5 | exact (1) | bcp15185-tbl-0002:row6:col1 |
| vwf_exponent_on_cl | `Q900` · vwf_exponent_on_cl | -0.52 |  |  |  |  | 26.6 |  | bcp15185-tbl-0002:row12:col1 |
| Mild haemophilia on E max (% of severe) | `Q38` · E | 70.9 | % of severe | 0.709 |  | s·%·evere·of | 15.9 | llm (0.6) | bcp15185-tbl-0002:row31:col1 |
| coefficient_bodyweight_on_e_max | `Q900` · coefficient_bodyweight_on_e_max | -0.28 |  |  |  |  | 21.0 |  | bcp15185-tbl-0002:row32:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'Proportional error OSA (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error OSA (IU/dL)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error CSA (%)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive error CSA (IU/dL)' routed out of structural estimates ('Residual variability')
- table representations disagree for 'V1 (dL)'; source reconciliation required
- table representations disagree for 'V2 (dL)'; source reconciliation required
- table representations disagree for 'CL (dL/h)'; source reconciliation required
- table representations disagree for 'Q (dL/h)'; source reconciliation required
- table representations disagree for 'Correction factor CSA'; source reconciliation required
- table representations disagree for 'Positive NLTIA on V1 (%)'; source reconciliation required
- table representations disagree for 'Full‐length recombinant product on V1 (%)'; source reconciliation required
- table representations disagree for 'VWF exponent on CL'; source reconciliation required
- table representations disagree for 'Positive NLTIA on CL (%)'; source reconciliation required
- table representations disagree for 'Full‐length recombinant product on CL (%)'; source reconciliation required
- table representations disagree for 'Baseline effect (% of NPP)'; source reconciliation required
- table representations disagree for 'EC50 (IU/dL)'; source reconciliation required
- table representations disagree for 'Maximal effect (factor of baseline)'; source reconciliation required
- table representations disagree for 'Hill coefficient'; source reconciliation required
- table representations disagree for 'Additive error (% of NPP)'; source reconciliation required
- table representations disagree for 'Maximal effect (E max ) (% of NPP)'; source reconciliation required
- table representations disagree for 'Mild haemophilia on E max (% of severe)'; source reconciliation required
- table representations disagree for 'Coefficient bodyweight on E max'; source reconciliation required
- table representations disagree for 'Maximal effect (% of NPP)'; source reconciliation required
- table representations disagree for 'Proportional error (%)'; source reconciliation required
- dropped unlinked row (NIL): 'Correction factor CSA' — extend the ontology if this is a real PK parameter (source ['bcp15185-tbl-0002:row7:col1'])
- dropped unlinked row (NIL): 'Positive NLTIA on V1 (%)' — extend the ontology if this is a real PK parameter (source ['bcp15185-tbl-0002:row10:col1'])
- dropped unlinked row (NIL): 'Full‐length recombinant product on V1 (%)' — extend the ontology if this is a real PK parameter (source ['bcp15185-tbl-0002:row11:col1'])
- covariate level 'VWF exponent on CL' → Q900:vwf_exponent_on_cl = -0.52 (power on Q22)
- dropped unlinked row (NIL): 'Positive NLTIA on CL (%)' — extend the ontology if this is a real PK parameter (source ['bcp15185-tbl-0002:row13:col1'])
- dropped unlinked row (NIL): 'Full‐length recombinant product on CL (%)' — extend the ontology if this is a real PK parameter (source ['bcp15185-tbl-0002:row14:col1'])
- dropped PD-category row 'Baseline effect (% of NPP)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['bcp15185-tbl-0002:row22:col1', 'bcp15185-tbl-0002:row28:col1', 'bcp15185-tbl-0002:row36:col1'])
- dropped PD-category row 'EC50 (IU/dL)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['bcp15185-tbl-0002:row23:col1', 'bcp15185-tbl-0002:row29:col1', 'bcp15185-tbl-0002:row37:col1'])
- dropped PD-category row 'Maximal effect (factor of baseline)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['bcp15185-tbl-0002:row24:col1'])
- dropped PD-category row 'Hill coefficient' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['bcp15185-tbl-0002:row25:col1', 'bcp15185-tbl-0002:row33:col1', 'bcp15185-tbl-0002:row39:col1'])
- dropped PD-category row 'Maximal effect (E max ) (% of NPP)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['bcp15185-tbl-0002:row30:col1'])
- unit_dimension_unknown: '% of severe' (E)
- covariate level 'Coefficient bodyweight on E max' → Q900:coefficient_bodyweight_on_e_max = -0.28 (linear_fractional on Q22)
- dropped PD-category row 'Maximal effect (% of NPP)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['bcp15185-tbl-0002:row38:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=factor VIII
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- model-stage split: 'final model / typical estimate (rse %)' is the final model of Bukkems_2022 (paper reports 2 stages: final model / estimate iiv (rse%) [shr.], final model / typical estimate (rse %)); same population, different model-building step
- molar mass: none found for 'beroctocog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'factor VIII' — its concentrations stay mass-only

**Extraction notes:**
- table bcp15185-tbl-0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.632 (12/19 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['linear_fractional', 'power'] | ['power'] | mismatch |
| `gpt-oss-120b` | `parameters[coefficient_bodyweight_on_e_max]` | -0.28 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[full‐length recombinant product on cl]` |  | 127 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mild haemophilia on e max]` | 70.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q320_bodyweight]` |  | -0.28 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | factor VIII | beroctocog_alfa | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | factor VIII | beroctocog_alfa | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['bcp15185-tbl-0002:row5:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['bcp15185-tbl-0002:row6:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['bcp15185-tbl-0002:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['bcp15185-tbl-0002:row4:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.69 | ['bcp15185-tbl-0002:row5:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.169 L/h | ['bcp15185-tbl-0002:row5:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.77 L | ['bcp15185-tbl-0002:row3:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.563 L | ['bcp15185-tbl-0002:row4:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_modelica.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_fmi.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_matlab.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_matlab_simbio.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_sbml.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_cellml.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_nlmixr2.zip" download>BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-11).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 4.694e-08 | m3/s |
| input | model | `VdPerKg` | 3.957e-05 | m3/kg |
| input | model | `VdpPerKg` | 8.043e-06 | m3/kg |
| input | model | `k12` | 6.306e-08 | m3/s |
| input | model | `k21` | 6.306e-08 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Bukkems LH, Valke LLFG, Barteling W, Laros-van Gorkom BAP, Blijlevens NMA, Cnossen MH et al. Combining factor VIII levels and thrombin/plasmin generation: A population pharmacokinetic-pharmacodynamic model for patients with haemophilia A. British journal of clinical pharmacology 88(6):2757–2768 (2022). [doi:10.1111/bcp.15185](https://doi.org/10.1111/bcp.15185)

**This record:** Pharmacolibrary, model `BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat`. <https://pharmacolibrary.github.io/#/drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat>

```bibtex
@misc{pharmacolibrary_BeroctocogAlfaBukkems2022finalfinalmodeltypicalestimat,
  title  = {{Pharmacolibrary model BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat},
  note   = {Parameters from doi:10.1111/bcp.15185},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_beroctocog_alfa/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat/BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_params.json` · controls `BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bberoctocog_alfa%5D%20BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat&amp;body=Drug%3A%20beroctocog_alfa%0ARecord%3A%20BeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat%0APaper%3A%20Bukkems_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_beroctocog_alfa%2FBeroctocogAlfa_Bukkems2022_final_final_model_typical_estimat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 15:36 UTC</sub>
