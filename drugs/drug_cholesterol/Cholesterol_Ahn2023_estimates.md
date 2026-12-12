<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cholesterol&quot;,&quot;href&quot;:&quot;drugs/drug_cholesterol/&quot;},{&quot;label&quot;:&quot;Ahn_2023 \u00b7 estimates&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cholesterol — `Cholesterol_Ahn2023_estimates`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Cholesterol" model-id="Cholesterol_Ahn2023_estimates" status="extracted" stale="false" population="subjects with dyslipidemia" measured-compound="vupanorsen" parameterization="apparent" topology="1C"></div>

## Citation
Ahn JE, Terra SG, Liu J. A population pharmacokinetic and pharmacokinetic-pharmacodynamic analysis of vupanorsen from phase I and phase II studies. CPT: pharmacometrics & systems pharmacology 12(7):988–1000 (2023).
  ·  DOI: [10.1002/psp4.12969](https://doi.org/10.1002/psp4.12969)

## Population and dosing

**Population:** subjects with dyslipidemia · condition dyslipidemia · age group adult · n = 451.

**Dosing:** 10, 20, 60, 120, 160 mg, subcutaneous, multiple, every 14 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="kabs_vupanorsen cl_f_vupanorsen v_f_vupanorsen q_f_vupanorsen"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| K a (/h) | kabs | 0.737 | /h | 14.0 | 0.318 (26.8% RSE) |
| CL/F (L/h) | CL/F | 34.5 | L/h | 6.20 | 0.445 (25.0% RSE) |
| Vc/F (L) | V/F | 318 | L | 7.81 | 0.410 (17.6% RSE) |
| Q/F (L/h) | Q/F | 8.49 | L/h | 10.0 | 0.0883 (39.9% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cholesterol/Cholesterol_Ahn2023_estimates/Cholesterol_Ahn2023_estimates_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

Independently confirmed by `gpt-oss-120b`.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| K a (/h) | `Q49` · kabs | 0.737 | /h | 0.0002047 | 1/s | 1/h | 14.0 | space_fold (0.95) | psp412969-tbl-0002:row1:col1 | 0.318 (26.8% RSE) |
| CL/F (L/h) | `Q27` · CL/F | 34.5 | L/h | 9.583e-06 | m3/s | l/h | 6.20 | exact (1) | psp412969-tbl-0002:row2:col1 | 0.445 (25.0% RSE) |
| Vc/F (L) | `Q76` · V/F | 318 | L | 0.318 | m3 | l | 7.81 | exact (1) | psp412969-tbl-0002:row3:col1 | 0.410 (17.6% RSE) |
| Q/F (L/h) | `Q69` · Q/F | 8.49 | L/h | 2.358e-06 | m3/s | l/h | 10.0 | exact (1) | psp412969-tbl-0002:row4:col1 | 0.0883 (39.9% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'K a (/h)'; source reconciliation required
- table representations disagree for 'CL/F (L/h)'; source reconciliation required
- table representations disagree for 'Vc/F (L)'; source reconciliation required
- table representations disagree for 'Q/F (L/h)'; source reconciliation required
- table representations disagree for 'Asian on CL/F'; source reconciliation required
- table representations disagree for 'Female on CL/F'; source reconciliation required
- table representations disagree for 'ADAP on CL/F'; source reconciliation required
- table representations disagree for 'Dose 160 mg on Q/F'; source reconciliation required
- table representations disagree for 'Asian on Vc/F'; source reconciliation required
- table representations disagree for 'IIV K a'; source reconciliation required
- table representations disagree for 'IIV CL/F'; source reconciliation required
- table representations disagree for 'IIV Vc/F'; source reconciliation required
- table representations disagree for 'IIV Q/F'; source reconciliation required
- table representations disagree for 'IIV Vp/F'; source reconciliation required
- table representations disagree for 'RUV prop phase I'; source reconciliation required
- table representations disagree for 'RUV add phase I'; source reconciliation required
- table representations disagree for 'RUV prop phase II'; source reconciliation required
- table representations disagree for 'RUV add phase II'; source reconciliation required
- dropped unlinked row (NIL): 'Asian on CL/F' — extend the ontology if this is a real PK parameter (source ['psp412969-tbl-0002:row6:col1'])
- dropped unlinked row (NIL): 'Female on CL/F' — extend the ontology if this is a real PK parameter (source ['psp412969-tbl-0002:row7:col1'])
- dropped unlinked row (NIL): 'ADAP on CL/F' — extend the ontology if this is a real PK parameter (source ['psp412969-tbl-0002:row8:col1'])
- dropped unlinked row (NIL): 'Dose 160 mg on Q/F' — extend the ontology if this is a real PK parameter (source ['psp412969-tbl-0002:row9:col1'])
- dropped unlinked row (NIL): 'Asian on Vc/F' — extend the ontology if this is a real PK parameter (source ['psp412969-tbl-0002:row10:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=vupanorsen
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q290→Q76 (single-compartment model has no central/peripheral split; 'Vc/F (L)' is the general volume)
- status held at "Needs review" — not promoted
- population split: 'estimates' subgroup of Ahn_2023 (paper reports 2 populations: bootstrapped median, estimates)
- molar mass: no plausible PubChem entry for 'vupanorsen' ('vupanorsen') — left in mass units
- molar mass: none found for 'vupanorsen' — its concentrations stay mass-only

**Extraction notes:**
- table psp412969-tbl-0002: ambiguous_numeric_format
- table psp412969-tbl-0002: unbound_uncertainty
- table psp412969-tbl-0002: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (12/12 fields) | none |

_All readers agree on the compared fields of this record._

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['psp412969-tbl-0002:row2:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['psp412969-tbl-0002:row1:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['psp412969-tbl-0002:row4:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['psp412969-tbl-0002:row3:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 34.5 L/h | ['psp412969-tbl-0002:row2:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 318 L | ['psp412969-tbl-0002:row3:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcholesterol%5D%20Cholesterol_Ahn2023_estimates&amp;body=Drug%3A%20cholesterol%0ARecord%3A%20Cholesterol_Ahn2023_estimates%0APaper%3A%20Ahn_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cholesterol%2FCholesterol_Ahn2023_estimates%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 20:44 UTC</sub>
