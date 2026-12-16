<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TAK-611&quot;,&quot;href&quot;:&quot;drugs/drug_tak_611/&quot;},{&quot;label&quot;:&quot;Troy_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# TAK-611 — `Tak611_Troy2020_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="TAK-611" model-id="Tak611_Troy2020_reference" status="extracted" stale="false" population="children with metachromatic leukodystrophy" measured-compound="TAK-611" parameterization="mechanistic" topology="1C"></div>

## Citation
Troy S, Wasilewski M, Beusmans J, Godfrey CJ. Pharmacokinetic Modeling of Intrathecally Administered Recombinant Human Arylsulfatase A (TAK-611) in Children With Metachromatic Leukodystrophy. Clinical pharmacology and therapeutics 107(6):1394–1404 (2020).
  ·  DOI: [10.1002/cpt.1752](https://doi.org/10.1002/cpt.1752)

## Population and dosing

**Population:** children with metachromatic leukodystrophy · condition metachromatic leukodystrophy · age group child · n = 24.

**Dosing:** 10, 30, 100 mg, intrathecal, multiple, every 14 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="q_tak_611 ktr_tak_611 cl_tak_611 v_tak_611"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Intercompartmental clearance CNS (Q CNS ), L/hour | Q | 0.00280 | L/hour | 22.3 | 0.0607 (1440% RSE) |
| Transit rate constant (K trans ), hour -1 | ktr | 0.581 | hour -1 | 40.2 | 0.176 (103% RSE) |
| Clearance systemic , L/hour | CL | 3.01 | L/hour | 19.3 | 1.05e-08 (6.30e+08% RSE) |
| V central , L | V | 69.1 | L | 5.55 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tak_611/Tak611_Troy2020_reference/Tak611_Troy2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.375). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of clearance systemic: this record has 3.01, the second reading none; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Intercompartmental clearance CNS (Q CNS ), L/hour | `Q30` · Q | 0.00280 | L/hour | 7.778e-10 | m3/s | l/h | 22.3 | llm_confirmed (0.6) | tab_0:row4:col2 | 0.0607 (1440% RSE) |
| Transit rate constant (K trans ), hour -1 | `Q306` · ktr | 0.581 | hour -1 | 0.0001614 | 1/s | 1/h | 40.2 | llm_confirmed (0.6) | tab_0:row5:col2 | 0.176 (103% RSE) |
| Clearance systemic , L/hour | `Q22` · CL | 3.01 | L/hour | 8.361e-07 | m3/s | l/h | 19.3 | llm_confirmed (0.6) | tab_0:row6:col2 | 1.05e-08 (6.30e+08% RSE) |
| V central , L | `Q61` · V | 69.1 | L | 0.0691 | m3 | l | 5.55 | llm (0.6) | tab_0:row7:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Intercompartmental clearance CNS (Q CNS )' routed out of structural estimates ('Interindividual variability random effects')
- table section iiv: 'Transit rate constant (K trans )' routed out of structural estimates ('Interindividual variability random effects')
- table section iiv: 'Clearance systemic' routed out of structural estimates ('Interindividual variability random effects')
- table section iiv: 'V central' routed out of structural estimates ('Interindividual variability random effects')
- table section iiv: 'Distribution volume CSF (V CSF )' routed out of structural estimates ('Interindividual variability random effects')
- table section iiv: 'Distribution volume CNS (V CNS )' routed out of structural estimates ('Interindividual variability random effects')
- table section residual_error: 'CSF residual error (log scale)' routed out of structural estimates ('Residual variability random effects')
- table section residual_error: 'Serum residual error (log scale)' routed out of structural estimates ('Residual variability random effects')
- dropped unlinked row (NIL): 'Proportionality of V CSF to CSF volume' — extend the ontology if this is a real PK parameter (source ['tab_0:row2:col2'])
- dropped unlinked row (NIL): 'Proportionality of V CNS to white mat-ter + gray matter volume' — extend the ontology if this is a real PK parameter (source ['tab_0:row3:col2'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=TAK-611
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'V central , L' is the general volume)
- molar mass: none found for 'tak_611' — its concentrations stay mass-only
- molar mass: none found for 'TAK-611' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_0: unbound_uncertainty
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.375 (6/16 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[clearance systemic]` | 3.01 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearancesystemic]` |  | 3.01 | only_one_extracted |
| `gpt-oss-120b` | `parameters[distributive half‐lifecns]` |  | 1.06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half‐lifecsf-serum]` |  | 1.28 | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartmental clearance cns (q cns )]` | 0.00280 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartmental clearancecns (q cns)]` |  | 0.00280 | only_one_extracted |
| `gpt-oss-120b` | `parameters[proportionality of v csf to csf volume]` |  | 0.183 | only_one_extracted |
| `gpt-oss-120b` | `parameters[transit rate constant (k trans )]` | 0.581 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[transit rate constant (k trans)]` |  | 0.581 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v central].parameter_id` | Q61 | Q63 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab_0:row6:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_0:row4:col2'] |
| C5_dimension_Q306 | pass | 1 / [time] |  | ['tab_0:row5:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['tab_0:row7:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 3.01 | ['tab_0:row6:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 3.01 L/h | ['tab_0:row6:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 69.1 L | ['tab_0:row7:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btak_611%5D%20Tak611_Troy2020_reference&amp;body=Drug%3A%20tak_611%0ARecord%3A%20Tak611_Troy2020_reference%0APaper%3A%20Troy_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tak_611%2FTak611_Troy2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 22:56 UTC</sub>
