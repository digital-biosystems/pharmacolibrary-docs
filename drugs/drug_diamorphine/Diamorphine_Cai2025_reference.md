<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07B&quot;,&quot;href&quot;:&quot;atc/N07B.md&quot;},{&quot;label&quot;:&quot;diamorphine&quot;,&quot;href&quot;:&quot;drugs/drug_diamorphine/&quot;},{&quot;label&quot;:&quot;Cai_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# diamorphine — `Diamorphine_Cai2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="diamorphine" model-id="Diamorphine_Cai2025_reference" status="needs_review" stale="false" population="adults with pain" measured-compound="morphine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Cai L, Zhai J, Ji B, Han F, Niu T, Wang L et al. Intranasal diamorphine population pharmacokinetics modeling and simulation in pediatric breakthrough pain. CPT: pharmacometrics & systems pharmacology 14(3):435–447 (2025).
  ·  DOI: [10.1002/psp4.13186](https://doi.org/10.1002/psp4.13186)

## Population and dosing

**Population:** adults with pain · condition breakthrough pain · age group adult.

**Dosing:** 6, 12 mg, intranasal, single.

**Dosed compound ≠ measured compound:** dosed diamorphine, measured morphine.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_morphine v1_morphine v2_morphine q_morphine clfm_morphine kel_morphine kp_morphine cl_morphine"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| Ka [h⁻¹ per 70 kg] | kabs | 3.70 | 1/h | 0.609 (16.1% RSE) |
| V1 [L/per 70 kg] (=V2) | V1 | 9.43 | L | 0.478 (21.8% RSE) |
| V3 [L/per 70 kg] | V2 | 34.3 | L | 0.279 (33.5% RSE) |
| K12 [h⁻¹/per 70 kg] | Q | 102 | L/h | 0.400 (30.9% RSE) |
| K23 [h⁻¹/per 70 kg] | CLfm | 100 | L/h | 0.295 (30.1% RSE) |
| K3p [h⁻¹/per 70 kg] | kel | 23.9 | 1/h | 0.125 (80.0% RSE) |
| Kp3 [h⁻¹/per 70 kg] | Kp | 3.07 |  | 0.385 (29.6% RSE) |
| CL [L/h/per 70 kg] | CL | 139 | L/h | 0.297 (36.7% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_diamorphine/Diamorphine_Cai2025_reference/Diamorphine_Cai2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.273). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — diamorphine: kabs 3.7 1/h, V1 9.43 L, V2 34.3 L, Q 102 L/h, CL 139 L/h; morphine: CLfm 100 L/h, kel 23.9 1/h, Kp 3.07.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has morphine, the second reading diamorphine; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| Ka [h⁻¹ per 70 kg] | `Q49` · kabs | 3.70 | 1/h | 0.001028 | 1/s | 1/h | exact (1) | Cai_2025_table_2:row0:col3 | 0.609 (16.1% RSE) |
| V1 [L/per 70 kg] (=V2) | `Q63` · V1 | 9.43 | L | 0.00943 | m3 | L | exact (1) | Cai_2025_table_2:row2:col3 | 0.478 (21.8% RSE) |
| V3 [L/per 70 kg] | `Q64` · V2 | 34.3 | L | 0.0343 | m3 | L | exact (1) | Cai_2025_table_2:row3:col3 | 0.279 (33.5% RSE) |
| K12 [h⁻¹/per 70 kg] | `Q30` · Q | 102 | L/h | 2.833e-05 | m3/s | L/h | exact (1) | Cai_2025_table_2:row4:col3 | 0.400 (30.9% RSE) |
| K23 [h⁻¹/per 70 kg] | `Q370` · CLfm | 100 | L/h | 2.778e-05 | m3/s | L/h | exact (1) | Cai_2025_table_2:row5:col3 | 0.295 (30.1% RSE) |
| K3p [h⁻¹/per 70 kg] | `Q47` · kel | 23.9 | 1/h | 0.006639 | 1/s | 1/h | exact (1) | Cai_2025_table_2:row6:col3 | 0.125 (80.0% RSE) |
| Kp3 [h⁻¹/per 70 kg] | `Q410` · Kp | 3.07 |  |  |  |  | llm (0.6) | Cai_2025_table_2:row7:col3 | 0.385 (29.6% RSE) |
| CL [L/h/per 70 kg] | `Q22` · CL | 139 | L/h | 3.861e-05 | m3/s | L/h | exact (1) | Cai_2025_table_2:row8:col3 | 0.297 (36.7% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Ka [h⁻¹ per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'F_8t [per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'V1 [L/per 70 kg] (=V2)' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'V3 [L/per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'K12 [h⁻¹/per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'K23 [h⁻¹/per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'K3p [h⁻¹/per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'Kp3 [h⁻¹/per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- table section iiv: 'CL [L/h/per 70 kg]' routed out of structural estimates ('BSV (RSE%)')
- unit_dimension_unknown: 'h⁻¹ per 70 kg' (kabs)
- dropped unlinked row (NIL): 'F_8t [per 70 kg]' — extend the ontology if this is a real PK parameter (source ['Cai_2025_table_2:row1:col3'])
- unit_dimension_unknown: '=V2' (V1)
- implicit units: 'Ka [h⁻¹ per 70 kg]' → 1/h (from the popPK convention: 'The parameter is Ka (absorption rate constant). Standard units for first-order rate constants in population PK are inver')
- implicit units: 'V1 [L/per 70 kg] (=V2)' → L (from the popPK convention: 'The parameter is V1 (central volume of distribution). Standard units for volume of distribution are volume (L). The text')
- implicit units: 'V3 [L/per 70 kg]' → L (from the popPK convention: 'The parameter is V3 (peripheral volume of distribution). Standard units for volume of distribution are volume (L). Consi')
- implicit units: 'K12 [h⁻¹/per 70 kg]' → L/h (from the popPK convention: 'The parameter is K12 (intercompartmental clearance). Standard units for intercompartmental clearance (Q) are volume/time')
- implicit units: 'K23 [h⁻¹/per 70 kg]' → L/h (from the popPK convention: 'The parameter is K23 (formation clearance). Standard units for clearance parameters are volume/time (L/h). The magnitude')
- implicit units: 'K3p [h⁻¹/per 70 kg]' → 1/h (from the popPK convention: 'The parameter is K3p (elimination rate constant). Standard units for first-order elimination rate constants are inverse ')
- implicit units: 'CL [L/h/per 70 kg]' → L/h (from the paper text: "The paper text states: 'The high estimated values of CL and its large variability (132 L/h, 95% CI: 97–189 L/h) agreed w")
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q63 (V1 [L/per 70 kg] (=V2)); Q64 (V3 [L/per 70 kg]); Q30 (K12 [h⁻¹/per 70 kg]); Q22 (CL [L/h/per 70 kg])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=morphine
- topology: 2 first-order transfer(s) across 3 compounds → general_linear
- template fit: none — a metabolite is formed from another metabolite (a chain)
- row roles (LLM): model_class=compartmental; 9/9 row label(s) assigned, 21 linked by role; re-tagged parent→morphine ×9
- review gap-fill skipped: this record measures 'morphine', not diamorphine — the review values are the parent's

**Extraction notes:**
- table Cai_2025_table_2: unbound_uncertainty
- table Cai_2025_table_2: multiple_interval_summaries
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.273 (6/22 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` |  | 0.5564729359758813 | only_one_extracted |
| `gpt-oss-120b` | `model.links` | [['diamorphine', '6-monoacetylmorphine', 'metabolism'], ['6-monoacetylmorphine', 'morphine', 'metabolism']] | [['diamorphine', '6-monoacetylmorphine', 'hydrolysis'], ['6-monoacetylmorphine', 'morphine', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[auc]` |  | 26.0086 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 57.3906 | only_one_extracted |
| `gpt-oss-120b` | `parameters[f]` |  | 0.5564729359758813 | only_one_extracted |
| `gpt-oss-120b` | `parameters[f_8t [per 70 kg]]` |  | 0.532 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k23 [h-/per 70 kg]]` |  | 100 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k23 [h-/per 70 kg]]` | 100 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k34]` |  | 49.8731671036749 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k3p [h-/per 70 kg]]` |  | 23.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k3p [h-/per 70 kg]]` | 23.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k43]` |  | 5.59181439173388 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kp3 [h-/per 70 kg]]` | 3.07 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3 [l/per 70 kg]]` | 34.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3 [l/per 70 kg]]` |  | 34.3 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | morphine | diamorphine | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Cai_2025_table_2:row8:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Cai_2025_table_2:row4:col3'] |
| C5_dimension_Q370 | pass | [length] ** 3 / [time] |  | ['Cai_2025_table_2:row5:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Cai_2025_table_2:row6:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Cai_2025_table_2:row0:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Cai_2025_table_2:row2:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Cai_2025_table_2:row3:col3'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 139 | ['Cai_2025_table_2:row8:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 139 L/h | ['Cai_2025_table_2:row8:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 9.43 L | ['Cai_2025_table_2:row2:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 34.3 L | ['Cai_2025_table_2:row3:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiamorphine%5D%20Diamorphine_Cai2025_reference&amp;body=Drug%3A%20diamorphine%0ARecord%3A%20Diamorphine_Cai2025_reference%0APaper%3A%20Cai_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_diamorphine%2FDiamorphine_Cai2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-24 08:43 UTC</sub>
