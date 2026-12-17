<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dichloroacetic acid&quot;,&quot;href&quot;:&quot;drugs/drug_dichloroacetic_acid/&quot;},{&quot;label&quot;:&quot;Kim_2009 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dichloroacetic acid — `DichloroaceticAcid_Kim2009_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Dichloroacetic acid" model-id="DichloroaceticAcid_Kim2009_reference" status="needs_review" stale="false" population="male B6C3F1 mice" measured-compound="dichloroacetic acid" parameterization="apparent" topology="general_linear"></div>

## Citation
Kim S, Kim D, Pollack GM, Collins LB, Rusyn I. Pharmacokinetic analysis of trichloroethylene metabolism in male B6C3F1 mice: Formation and disposition of trichloroacetic acid, dichloroacetic acid, S-(1,2-dichlorovinyl)glutathione and S-(1,2-dichlorovinyl)-L-cysteine. Toxicology and applied pharmacology 238(1):90–99 (2009).
  ·  DOI: [10.1016/j.taap.2009.04.019](https://doi.org/10.1016/j.taap.2009.04.019)

## Population and dosing

**Population:** male B6C3F1 mice · condition healthy.

**Dosing:** 147000 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed trichloroethylene, measured dichloroacetic acid.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 13 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_dichloroacetic_acid kel_dichloroacetic_acid q_dichloroacetic_acid vm_f_dichloroacetic_acid kfm_trichloroacetic_acid kel_trichloroacetic_acid v_trichloroacetic_acid q_dichloroacetic_acid_2 kel_dichloroacetic_acid_2 kfm_s_1_2_dichlorovinyl_glutathione v_s_1_2_dichlorovinyl_glutathione kel_s_1_2_dichlorovinyl_l_cysteine v_s_1_2_dichlorovinyl_l_cysteine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k01 | kabs | 104 | 1/h |
| k1e | kel | 0.393 | 1/h |
| k12 | Q | 0.384 | L/h |
| V1 | Vm/F | 0.189 | L |
| k1fT | kfm | 0.0303 | 1/h |
| kTe | kel | 0.0578 | 1/h |
| VmT | V | 0.0660 | L |
| kD12 | Q | 10.9 |  |
| kDe | kel | 1.16 | 1/h |
| kGfC | kfm | 0.490 | 1/h |
| VmG | V | 0.0342 | L |
| kCe | kel | 0.600 | 1/h |
| VmC | V | 0.293 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dichloroacetic_acid/DichloroaceticAcid_Kim2009_reference/DichloroaceticAcid_Kim2009_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.882). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has dichloroacetic acid, the second reading dichloroacetic_acid; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k01 | `Q49` · kabs | 104 | 1/h | 0.02889 | 1/s | 1/h | exact (1) | T4:row1:col2 |
| k1e | `Q47` · kel | 0.393 | 1/h | 0.0001092 | 1/s | 1/h | exact (1) | T4:row2:col2, T4:row2:col3, T4:row2:col4 |
| k12 | `Q30` · Q | 0.384 | L/h | 1.067e-07 | m3/s | L/h | exact (1) | T4:row3:col2 |
| V1 | `Q367` · Vm/F | 0.189 | L | 0.000189 | m3 | L | exact (1) | T4:row5:col2 |
| k1fT | `Q305` · kfm | 0.0303 | 1/h | 8.417e-06 | 1/s | 1/h | exact (1) | T4:row7:col2 |
| kTe | `Q47` · kel | 0.0578 | 1/h | 1.606e-05 | 1/s | 1/h | exact (1) | T4:row8:col2, T4:row8:col3, T4:row8:col4 |
| VmT | `Q61` · V | 0.0660 | L | 6.6e-05 | m3 | L | exact (1) | T4:row9:col2 |
| kD12 | `Q30` · Q | 10.9 |  |  |  |  | exact (1) | T4:row11:col2 |
| kDe | `Q47` · kel | 1.16 | 1/h | 0.0003222 | 1/s | 1/h | exact (1) | T4:row13:col2, T4:row13:col4 |
| kGfC | `Q305` · kfm | 0.490 | 1/h | 0.0001361 | 1/s | 1/h | exact (1) | T4:row16:col2, T4:row16:col3, T4:row16:col4 |
| VmG | `Q61` · V | 0.0342 | L | 3.42e-05 | m3 | L | exact (1) | T4:row17:col2 |
| kCe | `Q47` · kel | 0.600 | 1/h | 0.0001667 | 1/s | 1/h | exact (1) | T4:row18:col2, T4:row18:col3, T4:row18:col4 |
| VmC | `Q61` · V | 0.293 | L | 0.000293 | m3 | L | exact (1) | T4:row19:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q30 ('k21', value '0.33') — already have one for this compound
- dropped duplicate Q30 ('kD21', value '0.500') — already have one for this compound
- implicit units: 'k01' → 1/h (from the popPK convention: 'k01 is an absorption rate constant (first-order). The paper reports half-lives in hours (e.g., T1/2 = 1.77 hr), implying')
- implicit units: 'k1e' → 1/h (from the popPK convention: 'k1e is an elimination rate constant (first-order). The paper reports half-lives in hours (e.g., T1/2 = 1.77 hr), implyin')
- implicit units: 'k12' → L/h (from the popPK convention: 'k12 is described as an intercompartmental clearance (Q). In population PK, clearances are typically in L/h. The value 0.')
- implicit units: 'V1' → L (from the popPK convention: 'V1 is a volume of distribution. The paper reports clearance in L/hr (0.074 L/hr). Volumes are typically in L. The value ')
- implicit units: 'k1fT' → 1/h (from the popPK convention: 'k1fT is a first-order rate constant governing formation. The paper reports half-lives in hours, implying rate constants ')
- implicit units: 'kTe' → 1/h (from the popPK convention: 'kTe is an elimination rate constant (first-order). The paper reports half-lives in hours, implying rate constants are in')
- implicit units: 'VmT' → L (from the popPK convention: 'VmT is a volume of distribution. The paper reports clearance in L/hr. Volumes are typically in L. The value 0.0660 is co')
- implicit units: 'kD12' — the LLM proposed '1/h', whose dimension does not fit Q30; left unset
- implicit units: 'kDe' → 1/h (from the popPK convention: 'kDe is an elimination rate constant (first-order). The paper reports DCA half-life as 0.598 hr, which corresponds to k =')
- implicit units: 'kGfC' → 1/h (from the popPK convention: 'kGfC is a first-order rate constant governing formation. The paper reports half-lives in hours, implying rate constants ')
- implicit units: 'VmG' → L (from the popPK convention: 'VmG is a volume of distribution. The paper reports clearance in L/hr. Volumes are typically in L. The value 0.0342 is co')
- implicit units: 'kCe' → 1/h (from the popPK convention: 'kCe is an elimination rate constant (first-order). The paper reports half-lives in hours, implying rate constants are in')
- implicit units: 'VmC' → L (from the popPK convention: 'VmC is a volume of distribution. The paper reports clearance in L/hr. Volumes are typically in L. The value 0.293 is con')
- metabolite dichloroacetic acid: Q63→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- metabolite volume: 'VmT' Q63→Q61 for trichloroacetic acid — it is 1-compartment, so its central volume is its only volume
- metabolite volume: 'VmG' Q63→Q61 for S-(1,2-dichlorovinyl)glutathione — it is 1-compartment, so its central volume is its only volume
- metabolite volume: 'VmC' Q63→Q61 for S-(1,2-dichlorovinyl)-L-cysteine — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=dichloroacetic acid
- topology: 4 first-order transfer(s) across 5 compounds → general_linear
- template fit: none — 4 metabolites — the templates hold two
- row roles (LLM): model_class=compartmental; 15/15 row label(s) assigned, 24 linked by role; re-tagged parent→trichloroacetic acid ×5, parent→dichloroacetic acid ×4, parent→S-(1,2-dichlorovinyl)glutathione ×4, parent→S-(1,2-dichlorovinyl)-L-cysteine ×4
- molar mass: no plausible PubChem entry for 'S-(1,2-dichlorovinyl)-L-cysteine' ('S-(1,2-dichlorovinyl)-L-cysteine') — left in mass units
- molar mass: none found for 'S-(1,2-dichlorovinyl)-L-cysteine' — its concentrations stay mass-only

**Extraction notes:**
- table T4: unparsed_numeric_cell
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.882 (15/17 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['trichloroethylene', 'dichloroacetic acid', 'metabolism'], ['trichloroethylene', 'trichloroacetic acid', 'metabolism'], ['trichloroethylene', 's-(1,2-dichlorovinyl)glutathione', 'metabolism'], ['s-(1,2-dichlorovinyl)glutathione', 's-(1,2-dichlorovinyl)-l-cysteine', 'metabolism']] | [['trichloroethylene', 'trichloroacetic_acid', 'metabolism'], ['trichloroethylene', 'dichloroacetic_acid', 'metabolism'], ['trichloroacetic_acid', 'dichloroacetic_acid', 'metabolism'], ['trichloroethylene', 's-(1,2-dichlorovinyl)glutathione', 'metabolism'], ['s-(1,2-dichlorovinyl)glutathione', 's-(1,2-dichlorovinyl)-l-cysteine', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | dichloroacetic acid | dichloroacetic_acid | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 13 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['T4:row3:col2'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['T4:row7:col2'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['T4:row16:col2', 'T4:row16:col3', 'T4:row16:col4'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['T4:row5:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['T4:row2:col2', 'T4:row2:col3', 'T4:row2:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['T4:row8:col2', 'T4:row8:col3', 'T4:row8:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['T4:row13:col2', 'T4:row13:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['T4:row18:col2', 'T4:row18:col3', 'T4:row18:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['T4:row1:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['T4:row9:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['T4:row17:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['T4:row19:col2'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['T4:row11:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 0.066 L | ['T4:row9:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 0.0342 L | ['T4:row17:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 0.293 L | ['T4:row19:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdichloroacetic_acid%5D%20DichloroaceticAcid_Kim2009_reference&amp;body=Drug%3A%20dichloroacetic_acid%0ARecord%3A%20DichloroaceticAcid_Kim2009_reference%0APaper%3A%20Kim_2009%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dichloroacetic_acid%2FDichloroaceticAcid_Kim2009_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 12:11 UTC</sub>
