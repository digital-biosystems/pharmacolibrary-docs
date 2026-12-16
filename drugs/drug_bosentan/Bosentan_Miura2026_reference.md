<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C02K&quot;,&quot;href&quot;:&quot;atc/C02K.md&quot;},{&quot;label&quot;:&quot;bosentan&quot;,&quot;href&quot;:&quot;drugs/drug_bosentan/&quot;},{&quot;label&quot;:&quot;Miura_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Bosentan_Miura2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Miura_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bosentan/Bosentan_Miura2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Bosentan_Miura2026_reference&quot;,&quot;label&quot;:&quot;Miura_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bosentan/Bosentan_Miura2026_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Bosentan_Nahar2023_reference&quot;,&quot;label&quot;:&quot;Nahar_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bosentan/Bosentan_Nahar2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# bosentan — `Bosentan_Miura2026_reference`

> ## <span class="pk-badge pk-badge--green" title="nlmixr2lib_parameter_note: model values that differ from the nlmixr2lib model's: Tlag · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve (some parameters differ)">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="bosentan" model-id="Bosentan_Miura2026_reference" status="accepted_with_caveats" stale="false" population="Japanese paediatric and adult patients with pulmonary arterial hypertension" measured-compound="bosentan" parameterization="apparent" topology="1C"></div>

## Citation
Miura M, Tanaka S, Aihara R, Yamamoto S, Nakashima Y, Kashiwagura Y et al. Development of a population pharmacokinetic model using combined paediatric and adult data for four pulmonary arterial hypertension drugs. British journal of clinical pharmacology (2026).
  ·  DOI: [10.1002/bcp.70676](https://doi.org/10.1002/bcp.70676)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Japanese paediatric and adult patients with pulmonary arterial hypertension · condition pulmonary arterial hypertension · age group mixed.

**Dosing:** 0.2, 1, 3, 4, 5, 10, 30, 40, 60, 250 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference.svg" alt="Bosentan_Miura2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="kabs_bosentan v_f_bosentan cl_f_bosentan tlag_bosentan"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| Ka (h−1) | kabs | 2.47 | h−1 | 0 (None% RSE) |
| Vd/F (L) | V/F | 41.0 | L | 29.7 (None% RSE) |
| CL/F (L/h) | CL/F | 8.85 | L/h | 32.9 (None% RSE) |
| Absorption lag time (h) | tlag | 0.379 | h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- model values that differ from the nlmixr2lib model's: Tlag
- see the reviewer checks below

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Miura_2026_bosentan`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Miura_2026_bosentan.R) (commit `2a61de6bd8`), imported as [`Bosentan_Miura2026_nlmixr2lib`](drugs/drug_bosentan/Bosentan_Miura2026_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees, with caveats** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); parameters model values that differ: Tlag.  
_Cmax and AUC within 2 %, but a parameter differs, is in one model only, or the templates differ. The record can be "Reproduces with caveats"; the caveat names the parameters._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.00386 | 0.003859 | 1 |
| AUC (mg·h/L) | 0.02246 | 0.02245 | 1 |

<sub>Dose 0.2 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 8.85 L/h | 8.85 L/h | 1 | ✓ |
| V1 | 41.0 L | 41 L | 1 | ✓ |
| ka | 2.47 h−1 | 2.47 1/h | 1 | ✓ |
| tlag | 0.379 h | 0.379 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Tlag | 0 | 1364 | 0 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="nlmixr2lib_parameter_note: model values that differ from the nlmixr2lib model's: Tlag · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.778). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the model does not reproduce the paper's nlmixr2lib agreement note; x1_cross_check (advisory).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. Extracted — bosentan: kabs 2.47 h−1, V/F 41 L, CL/F 8.85 L/h, tlag 0.379 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has none, the second reading none → not captured (not captured); it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| Ka (h−1) | `Q49` · kabs | 2.47 | h−1 | 0.0006861 | 1/s | 1/h | exact (1) | Miura_2026_table_3:row3:col1, Miura_2026_table_3:row3:col2, Miura_2026_table_3:row3:col3, Miura_2026_table_3:row3:col4 | 0 (None% RSE) |
| Vd/F (L) | `Q76` · V/F | 41.0 | L | 0.041 | m3 | l | exact (1) | Miura_2026_table_3:row4:col1, Miura_2026_table_3:row4:col2, Miura_2026_table_3:row4:col3, Miura_2026_table_3:row4:col4 | 29.7 (None% RSE) |
| CL/F (L/h) | `Q27` · CL/F | 8.85 | L/h | 2.458e-06 | m3/s | l/h | exact (1) | Miura_2026_table_3:row5:col1, Miura_2026_table_3:row5:col2, Miura_2026_table_3:row5:col3, Miura_2026_table_3:row5:col4 | 32.9 (None% RSE) |
| Absorption lag time (h) | `Q83` · tlag | 0.379 | h | 1364 | s | h | exact (1) | Miura_2026_table_3:row8:col1, Miura_2026_table_3:row8:col2, Miura_2026_table_3:row8:col3, Miura_2026_table_3:row8:col4 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'Ka' routed out of structural estimates ('Interindividual variability (%)')
- table section iiv: 'Vd/F' routed out of structural estimates ('Interindividual variability (%)')
- table section iiv: 'CL/F' routed out of structural estimates ('Interindividual variability (%)')
- table section residual_error: 'ε 1 (%)' routed out of structural estimates ('Residual error')
- dropped unlinked row (NIL): 'Effect of BW' — extend the ontology if this is a real PK parameter (source ['Miura_2026_table_3:row6:col1', 'Miura_2026_table_3:row6:col2', 'Miura_2026_table_3:row6:col3', 'Miura_2026_table_3:row6:col4'])
- dropped unlinked row (NIL): 'Effect of ALT' — extend the ontology if this is a real PK parameter (source ['Miura_2026_table_3:row7:col1', 'Miura_2026_table_3:row7:col3'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=bosentan
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell bcp70676-tbl-0002:row9:col6 = '−0.542–−0.258'
- unparsed cell bcp70676-tbl-0002:row9:col8 = '−0.544–−0.146'
- unparsed cell bcp70676-tbl-0002:row12:col2 = 'NA–38.0'
- unparsed cell Miura_2026_table_3:row7:col2 = '−0.341–−0.065'
- unparsed cell Miura_2026_table_3:row7:col4 = '−0.572–−0.015'
- unparsed cell Miura_2026_table_3:row11:col2 = 'NA–47.7'
- companion parameter table 3 transcribed (65 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.778 (7/9 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['none', '', '']] | mismatch |
| `gpt-oss-120b` | `parameters[effect of bw]` |  | 0.472 | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Miura_2026_table_3:row5:col1', 'Miura_2026_table_3:row5:col2', 'Miura_2026_table_3:row5:col3', 'Miura_2026_table_3:row5:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Miura_2026_table_3:row3:col1', 'Miura_2026_table_3:row3:col2', 'Miura_2026_table_3:row3:col3', 'Miura_2026_table_3:row3:col4'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Miura_2026_table_3:row4:col1', 'Miura_2026_table_3:row4:col2', 'Miura_2026_table_3:row4:col3', 'Miura_2026_table_3:row4:col4'] |
| C5_dimension_Q83 | pass | [time] |  | ['Miura_2026_table_3:row8:col1', 'Miura_2026_table_3:row8:col2', 'Miura_2026_table_3:row8:col3', 'Miura_2026_table_3:row8:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 8.85 L/h | ['Miura_2026_table_3:row5:col1', 'Miura_2026_table_3:row5:col2', 'Miura_2026_table_3:row5:col3', 'Miura_2026_table_3:row5:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 41 L | ['Miura_2026_table_3:row4:col1', 'Miura_2026_table_3:row4:col2', 'Miura_2026_table_3:row4:col3', 'Miura_2026_table_3:row4:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | model values that differ from the nlmixr2lib model's: Tlag |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=bosentan) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.778 (7 of 9 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.778 | cross-check contradicted by a second reader: verdict disputed; agreement 0.778 (7 of 9 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 0.02245 | 0.02246 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Miura_2026_bosentan) solved in rxode2, same dose 0.2 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 0.003859 | 0.00386 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Miura_2026_bosentan) solved in rxode2, same dose 0.2 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_modelica.zip" download>Bosentan_Miura2026_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_fmi.zip" download>Bosentan_Miura2026_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_matlab.zip" download>Bosentan_Miura2026_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_matlab_simbio.zip" download>Bosentan_Miura2026_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_sbml.zip" download>Bosentan_Miura2026_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_cellml.zip" download>Bosentan_Miura2026_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_nlmixr2.zip" download>Bosentan_Miura2026_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5516 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2e-07 | kg |
| input | model | `Cl` | 2.458e-06 | m3/s |
| input | model | `VdPerKg` | 0.0005857 | m3/kg |
| input | model | `ka` | 0.0006861 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Miura M, Tanaka S, Aihara R, Yamamoto S, Nakashima Y, Kashiwagura Y et al. Development of a population pharmacokinetic model using combined paediatric and adult data for four pulmonary arterial hypertension drugs. British journal of clinical pharmacology (2026). [doi:10.1002/bcp.70676](https://doi.org/10.1002/bcp.70676)

**This record:** Pharmacolibrary, model `Bosentan_Miura2026_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_bosentan/Bosentan_Miura2026_reference>

```bibtex
@misc{pharmacolibrary_BosentanMiura2026reference,
  title  = {{Pharmacolibrary model Bosentan_Miura2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_bosentan/Bosentan_Miura2026_reference},
  note   = {Parameters from doi:10.1002/bcp.70676},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 0.2 mg, single dose, first-order absorption (ka 2.47 /h, F 1). Doses in the paper: 0.2, 1, 3, 4, 5, 10, 30, 40, 60, 250 mg.

<dbs-fmusim paramsurl="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_bosentan/Bosentan_Miura2026_reference/Bosentan_Miura2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Bosentan_Miura2026_reference_params.json` · controls `Bosentan_Miura2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbosentan%5D%20Bosentan_Miura2026_reference&amp;body=Drug%3A%20bosentan%0ARecord%3A%20Bosentan_Miura2026_reference%0APaper%3A%20Miura_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bosentan%2FBosentan_Miura2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 15:10 UTC</sub>
