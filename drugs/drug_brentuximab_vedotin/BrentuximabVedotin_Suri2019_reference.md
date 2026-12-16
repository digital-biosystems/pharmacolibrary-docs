<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;brentuximab vedotin&quot;,&quot;href&quot;:&quot;drugs/drug_brentuximab_vedotin/&quot;},{&quot;label&quot;:&quot;Suri_2019 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# brentuximab vedotin — `BrentuximabVedotin_Suri2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CL, V1, V, V2 and Q have no unit.

<div class="pk-model-meta" hidden drug="brentuximab vedotin" model-id="BrentuximabVedotin_Suri2019_reference" status="needs_review" stale="false" population="patients with advanced classical Hodgkin&#39;s lymphoma in the ECHELON-1 study" measured-compound="brentuximab vedotin (ADC) and MMAE" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Suri A, Mould DR, Song G, Collins GP, Endres CJ, Gomez-Navarro J et al. Population Pharmacokinetic Modeling and Exposure-Response Assessment for the Antibody-Drug Conjugate Brentuximab Vedotin in Hodgkin's Lymphoma in the Phase III ECHELON-1 Study. Clinical pharmacology and therapeutics 106(6):1268–1279 (2019).
  ·  DOI: [10.1002/cpt.1530](https://doi.org/10.1002/cpt.1530)

## Population and dosing

**Population:** patients with advanced classical Hodgkin's lymphoma in the ECHELON-1 study · condition advanced classical Hodgkin's lymphoma · age group adult.

**Dosing:** 84 mg, iv, multiple, every 336 h.

**Dosed compound ≠ measured compound:** dosed brentuximab vedotin, measured brentuximab vedotin (ADC) and MMAE.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fm_monomethyl_auristatin_e_mmae cl_brentuximab_vedotin_adc_and_mmae v1_brentuximab_vedotin_adc_and_mmae v_brentuximab_vedotin_adc_and_mmae v2_brentuximab_vedotin_adc_and_mmae q_brentuximab_vedotin_adc_and_mmae"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fraction metabolized | fm | 1 | KD 1/hour |
| clearance | CL | 7.7 | % |
| Vc | V1 | 8.7 | % |
| second compartmental volume | V | 14.5 | % |
| V2 | V2 | 41.2 | % |
| intercompartmental clearance 2 (Q3) | Q | 25.0 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_brentuximab_vedotin/BrentuximabVedotin_Suri2019_reference/BrentuximabVedotin_Suri2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.062), qwen3.8-27b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CL, V1, V, V2 and Q have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (fm, CL, V1 and V), so that value has no SI equivalent. None of the extracted parameters is brentuximab vedotin's own; they describe monomethyl auristatin E (MMAE) and brentuximab vedotin (ADC) and MMAE. Extracted — monomethyl auristatin E (MMAE): fm 1 KD 1/hour; brentuximab vedotin (ADC) and MMAE: CL 7.7 %, V1 8.7 %, V 14.5 %, V2 41.2 %, Q 25 %.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has brentuximab vedotin, the second reading unknown; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| Fraction metabolized | `Q45` · fm | 1 | KD 1/hour | kd1/h | exact (1) | cpt1530-tbl-0002:row14:col3 |
| clearance | `Q22` · CL | 7.7 | % | % | exact (1) | Suri_2019:other_prose |
| Vc | `Q63` · V1 | 8.7 | % | % | exact (1) | Suri_2019:other_prose |
| second compartmental volume | `Q61` · V | 14.5 | % | % | boundary (0.8) | Suri_2019:other_prose |
| V2 | `Q64` · V2 | 41.2 | % | % | exact (1) | Suri_2019:other_prose |
| intercompartmental clearance 2 (Q3) | `Q30` · Q | 25.0 | % | % | boundary (0.8) | Suri_2019:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'KD 1/hour' (fm)
- salvaged Q22 ('clearance'=7.7) from results prose — parameter table was unreadable
- salvaged Q63 ('Vc'=8.7) from results prose — parameter table was unreadable
- salvaged Q61 ('second compartmental volume'=14.5) from results prose — parameter table was unreadable
- salvaged Q64 ('V2'=41.2) from results prose — parameter table was unreadable
- salvaged Q30 ('intercompartmental clearance 2 (Q3)'=25.0) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=brentuximab vedotin (ADC) and MMAE
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [0]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 1/1 row label(s) assigned, 1 linked by role; re-tagged parent→monomethyl auristatin E (MMAE) ×1
- molar mass: no plausible PubChem entry for 'brentuximab vedotin (ADC)' ('brentuximab vedotin') — left in mass units
- molar mass: no plausible PubChem entry for 'brentuximab vedotin (ADC) and MMAE' ('brentuximab vedotin and monomethyl auristatin E') — left in mass units
- molar mass: none found for 'brentuximab vedotin (ADC)' — its concentrations stay mass-only
- molar mass: none found for 'brentuximab vedotin (ADC) and MMAE' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.062 (1/16 fields) | 15 |
| `qwen3.8-27b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>26 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['brentuximab vedotin (adc)', 'monomethyl auristatin e (mmae)', 'metabolism']] | [['brentuximab vedotin', 'mmae', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[clearance]` | 7.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[creatinine clearance]` |  | 134.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction metabolized]` |  | 1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction metabolized]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartmental clearance 2]` | 25.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartmental clearance 2]` |  | 25.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[second compartmental volume]` | 14.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[second compartmental volume]` |  | 14.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` | 41.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` |  | 41.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc]` | 8.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc]` |  | 8.7 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | brentuximab vedotin | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | brentuximab vedotin (ADC) and MMAE | unknown | mismatch |
| `qwen3.8-27b` | `model.links` | [['brentuximab vedotin (adc)', 'monomethyl auristatin e (mmae)', 'metabolism']] | [['brentuximab vedotin', 'monomethyl auristatin e', 'metabolism']] | mismatch |
| `qwen3.8-27b` | `parameters[clearance]` |  | 2.0 | only_one_extracted |
| `qwen3.8-27b` | `parameters[clearance]` | 7.7 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[fraction metabolized]` |  | 1 | only_one_extracted |
| `qwen3.8-27b` | `parameters[fraction metabolized]` | 1 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[intercompartmental clearance 2]` | 25.0 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[second compartmental volume]` | 14.5 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v2]` | 41.2 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[vc]` |  | 17.9 | only_one_extracted |
| `qwen3.8-27b` | `parameters[vc]` | 8.7 |  | only_one_extracted |
| `qwen3.8-27b` | `screen.primary_analyte` | brentuximab vedotin (ADC) and MMAE | brentuximab vedotin | mismatch |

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
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | % | ['Suri_2019:other_prose'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] | % | ['Suri_2019:other_prose'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 | % | ['Suri_2019:other_prose'] |
| C5_unit_missing_Q63 | fail | [length] ** 3 | % | ['Suri_2019:other_prose'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 | % | ['Suri_2019:other_prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 7.7 | ['Suri_2019:other_prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrentuximab_vedotin%5D%20BrentuximabVedotin_Suri2019_reference&amp;body=Drug%3A%20brentuximab_vedotin%0ARecord%3A%20BrentuximabVedotin_Suri2019_reference%0APaper%3A%20Suri_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brentuximab_vedotin%2FBrentuximabVedotin_Suri2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:34 UTC</sub>
