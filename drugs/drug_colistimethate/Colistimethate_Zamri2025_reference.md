<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Colistimethate&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/&quot;},{&quot;label&quot;:&quot;Zamri_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Colistimethate_De2024_reference&quot;,&quot;label&quot;:&quot;De_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_De2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Lee2024_reference&quot;,&quot;label&quot;:&quot;Lee_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Lee2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Zamri2025_reference&quot;,&quot;label&quot;:&quot;Zamri_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Zamri2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Colistimethate — `Colistimethate_Zamri2025_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Colistimethate" model-id="Colistimethate_Zamri2025_reference" status="extracted" stale="false" population="adults" measured-compound="colistin" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Zamri PJ, Lim SMS, Sime FB, Roberts JA, Abdul-Aziz MH. A Systematic Review of Pharmacokinetic Studies of Colistin and Polymyxin B in Adult Populations. Clinical pharmacokinetics 64(5):655–689 (2025).
  ·  DOI: [10.1007/s40262-025-01488-2](https://doi.org/10.1007/s40262-025-01488-2)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults · condition infections · age group adult.

**Dosed compound ≠ measured compound:** dosed colistimethate, measured colistin.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CLm/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference.svg" alt="Colistimethate_Zamri2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="clm_f_colistin vm_f_colistin v1_colistin v2_colistin q_colistin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL dial a | CLm/F | 69.3 | L/h |
| V d | Vm/F | 12.1 | L |
| V1 | V1 | 1.4 | L |
| V2 | V2 | 12.3 | L |
| Q | Q | 7.98 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.455). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has colistimethate, the second reading unknown; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL dial a | `Q351` · CLm/F | 69.3 | L/h | 1.925e-05 | m3/s | L/h | boundary (0.8) | Zamri_2025:other_prose |
| V d | `Q367` · Vm/F | 12.1 | L | 0.0121 | m3 | L | space_fold (0.95) | Zamri_2025:other_prose |
| V1 | `Q63` · V1 | 1.4 | L | 0.0014 | m3 | L | exact (1) | Zamri_2025:other_prose |
| V2 | `Q64` · V2 | 12.3 | L | 0.0123 | m3 | L | exact (1) | Zamri_2025:other_prose |
| Q | `Q30` · Q | 7.98 | L/h | 2.217e-06 | m3/s | L/h | exact (1) | Zamri_2025:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section residual_error: 'Leuppi-Taegtmeier (2019) [23]' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Karaiskos (2016) [25]' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Karikos (2015) [33]' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Mohamed (2012) [34]' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Garonzik (2011) [15]' routed out of structural estimates ('Residual variability')
- column 'dosing' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'study period' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'variables studied' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Li (2003) [45]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_3:row0:col1', 'Zamri_2025_table_3:row0:col4'])
- dropped unlinked row (NIL): 'Reed (2001) [46]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_3:row1:col1', 'Zamri_2025_table_3:row1:col4', 'Zamri_2025_table_3:row1:col8'])
- dropped unlinked row (NIL): 'Jitmuang (2015) [57]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_3:row2:col1', 'Zamri_2025_table_3:row2:col4', 'Zamri_2025_table_3:row2:col8'])
- dropped unlinked row (NIL): 'Koonanachai (2014) [58]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_3:row3:col1', 'Zamri_2025_table_3:row3:col2', 'Zamri_2025_table_3:row3:col4', 'Zamri_2025_table_3:row3:col8'])
- dropped unlinked row (NIL): 'Xie (2022) [22]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row0:col3'])
- dropped unlinked row (NIL): 'Moni (2020) [32]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row1:col1', 'Zamri_2025_table_10:row1:col3'])
- dropped unlinked row (NIL): 'Moni (2020) [32]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row1:col2', 'Zamri_2025_table_10:row1:col5', 'Zamri_2025_table_10:row1:col6', 'Zamri_2025_table_10:row1:col8'])
- dropped unlinked row (NIL): 'Schmidt (2019) [41]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row2:col1', 'Zamri_2025_table_10:row2:col3'])
- dropped unlinked row (NIL): 'Schmidt (2019) [41]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row2:col5', 'Zamri_2025_table_10:row2:col6', 'Zamri_2025_table_10:row2:col8'])
- dropped unlinked row (NIL): 'Leuppi-Taegtmeier (2019) [23]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row3:col3'])
- dropped unlinked row (NIL): 'Leuppi-Taegtmeier (2019) [23]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_10:row3:col5', 'Zamri_2025_table_10:row3:col6', 'Zamri_2025_table_10:row3:col8'])
- dropped unlinked row (NIL): 'Nation (2017) [24]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_11:row1:col3', 'Zamri_2025_table_11:row1:col4'])
- dropped unlinked row (NIL): 'Nation (2017) [24]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_11:row1:col5'])
- dropped unlinked row (NIL): 'Karaiskos (2016) [25]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_11:row2:col3', 'Zamri_2025_table_11:row2:col4'])
- dropped unlinked row (NIL): 'Karaiskos (2016) [25]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_11:row2:col5', 'Zamri_2025_table_11:row2:col6', 'Zamri_2025_table_11:row2:col7', 'Zamri_2025_table_11:row2:col9'])
- dropped unlinked row (NIL): 'Karikos (2015) [33]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row0:col3'])
- dropped unlinked row (NIL): 'Karikos (2015) [33]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row0:col6', 'Zamri_2025_table_12:row0:col8'])
- dropped unlinked row (NIL): 'Karvonen (2013) [26]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row1:col3'])
- dropped unlinked row (NIL): 'Karvonen (2013) [26]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row1:col5', 'Zamri_2025_table_12:row1:col6', 'Zamri_2025_table_12:row1:col8'])
- dropped unlinked row (NIL): 'Karnik (2013) [43]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row2:col3'])
- dropped unlinked row (NIL): 'Karnik (2013) [43]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row2:col5'])
- dropped unlinked row (NIL): 'Mohamed (2012) [34]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row3:col3'])
- dropped unlinked row (NIL): 'Mohamed (2012) [34]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_12:row3:col6'])
- dropped unlinked row (NIL): 'Garonzik (2011) [15]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_13:row0:col4', 'Zamri_2025_table_13:row0:col5'])
- dropped unlinked row (NIL): 'Imberti (2010) [44]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_13:row1:col5'])
- dropped unlinked row (NIL): 'Plachouras (2009) [35]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_13:row2:col5', 'Zamri_2025_table_13:row2:col9'])
- dropped unlinked row (NIL): 'Markou (2008) [36]' — extend the ontology if this is a real PK parameter (source ['Zamri_2025_table_13:row3:col5'])
- table mostly unlinked (27/27 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q22 ('CL dial a'=69.3) from results prose — parameter table was unreadable
- salvaged Q61 ('V d'=12.1) from results prose — parameter table was unreadable
- salvaged Q63 ('V1'=1.4) from results prose — parameter table was unreadable
- salvaged Q64 ('V2'=12.3) from results prose — parameter table was unreadable
- salvaged Q30 ('Q'=7.98) from results prose — parameter table was unreadable
- metabolite colistin: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite colistin: Q61→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=colistin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 18/18 row label(s) assigned, 0 linked by role
- review gap-fill skipped: this record measures 'colistin', not colistimethate — the review values are the parent's
- engineer: parent_metabolite composite downgraded to a 1C model of the measured compound — the paper reports the metabolite's own CL and V but neither the parent's disposition nor a formation rate, so the parent sub-component could not be populated; the parent's concentration-time course is NOT produced by this model

**Extraction notes:**
- table Zamri_2025_table_10: unparsed_numeric_cell
- companion parameter table 10 transcribed (17 record(s))
- table Zamri_2025_table_11: ragged_grid
- table Zamri_2025_table_11: unparsed_numeric_cell
- companion parameter table 11 transcribed (10 record(s))
- table Zamri_2025_table_12: ragged_grid
- table Zamri_2025_table_12: unparsed_numeric_cell
- companion parameter table 12 transcribed (13 record(s))
- table Zamri_2025_table_13: unbound_uncertainty
- table Zamri_2025_table_13: ragged_grid
- table Zamri_2025_table_13: unparsed_numeric_cell
- companion parameter table 13 transcribed (13 record(s))
- LLM selected parameter table(s) 10, 11, 12, 13

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.455 (5/11 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['colistimethate', 'colistin', 'metabolism']] | [['colistimethate sodium', 'colistin', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[cl dial a].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[v d].parameter_id` | Q367 | Q61 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | colistimethate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | colistin | unknown | mismatch |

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
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 1.4 L | ['Zamri_2025:other_prose'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 12.3 L | ['Zamri_2025:other_prose'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_modelica.zip" download>Colistimethate_Zamri2025_reference_modelica.zip</a> <span class="pk-size">(5.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_fmi.zip" download>Colistimethate_Zamri2025_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_matlab.zip" download>Colistimethate_Zamri2025_reference_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_matlab_simbio.zip" download>Colistimethate_Zamri2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_sbml.zip" download>Colistimethate_Zamri2025_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_cellml.zip" download>Colistimethate_Zamri2025_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_nlmixr2.zip" download>Colistimethate_Zamri2025_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 1.155 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.925e-05 | m3/s |
| input | model | `VdPerKg` | 0.0001729 | m3/kg |
| input | model | `VdpPerKg` | 0.0001757 | m3/kg |
| input | model | `k12` | 2.217e-06 | m3/s |
| input | model | `k21` | 2.217e-06 | m3/s |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Zamri PJ, Lim SMS, Sime FB, Roberts JA, Abdul-Aziz MH. A Systematic Review of Pharmacokinetic Studies of Colistin and Polymyxin B in Adult Populations. Clinical pharmacokinetics 64(5):655–689 (2025). [doi:10.1007/s40262-025-01488-2](https://doi.org/10.1007/s40262-025-01488-2)

**This record:** Pharmacolibrary, model `Colistimethate_Zamri2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_colistimethate/Colistimethate_Zamri2025_reference>

```bibtex
@misc{pharmacolibrary_ColistimethateZamri2025reference,
  title  = {{Pharmacolibrary model Colistimethate_Zamri2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_colistimethate/Colistimethate_Zamri2025_reference},
  note   = {Parameters from doi:10.1007/s40262-025-01488-2},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.5 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_colistimethate/Colistimethate_Zamri2025_reference/Colistimethate_Zamri2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Colistimethate_Zamri2025_reference_params.json` · controls `Colistimethate_Zamri2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcolistimethate%5D%20Colistimethate_Zamri2025_reference&amp;body=Drug%3A%20colistimethate%0ARecord%3A%20Colistimethate_Zamri2025_reference%0APaper%3A%20Zamri_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_colistimethate%2FColistimethate_Zamri2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 05:37 UTC</sub>
