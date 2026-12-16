<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efanesoctocog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/&quot;},{&quot;label&quot;:&quot;den_2026 \u00b7 lss7&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EfanesoctocogAlfa_Lissitchkov2023_reference&quot;,&quot;label&quot;:&quot;Lissitchkov_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_Lissitchkov2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EfanesoctocogAlfa_Sattler2026_reference&quot;,&quot;label&quot;:&quot;Sattler_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_Sattler2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EfanesoctocogAlfa_von2023_reference&quot;,&quot;label&quot;:&quot;von_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_von2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Efanesoctocog alfa — `EfanesoctocogAlfa_den2026_lss7`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Efanesoctocog alfa" model-id="EfanesoctocogAlfa_den2026_lss7" status="needs_review" stale="false" population="haemophilia A patients" measured-compound="FVIII activity" parameterization="mechanistic" topology="1C"></div>

## Citation
den Hollander J, Cnossen MH, Mathôt RAA. In Silico Assessment of Limited Blood Sampling Strategies for Individualised Pharmacokinetic-guided Dosing of Efanesoctocog Alfa in Haemophilia A Patients. Haemophilia : the official journal of the World Federation of Hemophilia 32(1):87–97 (2026).
  ·  DOI: [10.1111/hae.70169](https://doi.org/10.1111/hae.70169)

## Population and dosing

**Population:** haemophilia A patients · condition haemophilia A · age group mixed.

**Dosing:** 50 IU/kg, iv, multiple, every 168 h.

**Dosed compound ≠ measured compound:** dosed efanesoctocog_alfa, measured FVIII activity.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_efanesoctocog_alfa t1_2z_efanesoctocog_alfa ctrough_efanesoctocog_alfa"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Volume of distribution (V) | V | 11.3 | L |
| Terminal half-life (t1/2) | t1/2z | -1.3 | h |
| Predicted FVIII activity trough level at 168 h (C0,68) | Ctrough | 10.0 | C0,68 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_efanesoctocog_alfa/EfanesoctocogAlfa_den2026_lss7/EfanesoctocogAlfa_den2026_lss7_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has efanesoctocog_alfa, the second reading efanesoctocog alfa; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Volume of distribution (V) | `Q61` · V | 11.3 | L | 0.0113 | m3 | L | exact (1) | den_2026_table_2:row11:col4 |
| Terminal half-life (t1/2) | `Q57` · t1/2z | -1.3 | h | -4680 | s | h | half_life_rule (0.95) | den_2026_table_2:row11:col7 |
| Predicted FVIII activity trough level at 168 h (C0,68) | `Q37` · Ctrough | 10.0 | C0,68 |  |  | c0 | llm_confirmed (0.6) | den_2026_table_2:row11:col10 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Clearance (CL)'; source reconciliation required
- table representations disagree for 'rMPE (%) (95% CI)'; source reconciliation required
- table representations disagree for 'rRMSE (%)'; source reconciliation required
- table representations disagree for 'Volume of distribution (V)'; source reconciliation required
- table representations disagree for 'Terminal half-life (t1/2)'; source reconciliation required
- table representations disagree for 'Predicted FVIII activity trough level at 168 h (C0,68)'; source reconciliation required
- unit_dimension_mismatch: 'Clearance (CL)' → Q22 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'Clearance (CL)' left out of the parameters: its unit 'CL' cannot be Q22 (CL) — see dimension_conflicts
- dropped unlinked row (NIL): 'rMPE (%) (95% CI)' — extend the ontology if this is a real PK parameter (source ['den_2026_table_2:row11:col2', 'den_2026_table_2:row11:col5', 'den_2026_table_2:row11:col8'])
- dropped unlinked row (NIL): 'rRMSE (%)' — extend the ontology if this is a real PK parameter (source ['den_2026_table_2:row11:col3', 'den_2026_table_2:row11:col6', 'den_2026_table_2:row11:col9'])
- 'Volume of distribution (V)': unit 'V' is a parameter symbol — dropped
- unit_dimension_unknown: 'C0,68' (Ctrough)
- implicit units: 'Volume of distribution (V)' → L (from the popPK convention: "The paper describes the parameter as 'V is the volume of distribution (dL)' in the context of a dosing equation, but the")
- implicit units: 'Terminal half-life (t1/2)' → h (from the popPK convention: 'The parameter is the terminal half-life (t1/2). In population pharmacokinetics, half-life is universally reported in hou')
- implicit units: 'Predicted FVIII activity trough level at 168 h (C0,68)' — the LLM proposed 'IU/dL', whose dimension does not fit Q37; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=FVIII activity
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'lss7' subgroup of den_2026 (paper reports 11 populations: lss1, lss10, lss2, lss3, lss4, lss5, lss6, lss7, lss8, lss9, rss)
- molar mass: no plausible PubChem entry for 'FVIII activity' ('factor VIII activity') — left in mass units
- molar mass: none found for 'efanesoctocog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'FVIII activity' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'FVIII activity', not efanesoctocog_alfa — the review values are the parent's

**Extraction notes:**
- table den_2026_table_2: ragged_grid
- transposed table den_2026_table_2: logical view retains original source coordinates
- table hae70169-tbl-0002: representations disagree; selected evidence retained, not merged

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (5/7 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | efanesoctocog_alfa | efanesoctocog alfa | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | FVIII activity | efanesoctocog alfa | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['den_2026_table_2:row11:col7'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['den_2026_table_2:row11:col4'] |
| C5_unit_missing_Q37 | fail | [mass] / [length] ** 3 | C0,68 | ['den_2026_table_2:row11:col10'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 11.3 L | ['den_2026_table_2:row11:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befanesoctocog_alfa%5D%20EfanesoctocogAlfa_den2026_lss7&amp;body=Drug%3A%20efanesoctocog_alfa%0ARecord%3A%20EfanesoctocogAlfa_den2026_lss7%0APaper%3A%20den_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efanesoctocog_alfa%2FEfanesoctocogAlfa_den2026_lss7%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 02:51 UTC</sub>
