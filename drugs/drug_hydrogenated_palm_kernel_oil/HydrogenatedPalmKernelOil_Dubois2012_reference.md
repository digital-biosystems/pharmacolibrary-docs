<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hydrogenated palm kernel oil&quot;,&quot;href&quot;:&quot;drugs/drug_hydrogenated_palm_kernel_oil/&quot;},{&quot;label&quot;:&quot;Dubois_2012 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Hydrogenated palm kernel oil — `HydrogenatedPalmKernelOil_Dubois2012_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Hydrogenated palm kernel oil" model-id="HydrogenatedPalmKernelOil_Dubois2012_reference" status="rejected" stale="false" population="unknown" measured-compound="hydrogenated palm kernel oil" parameterization="apparent" topology="3C"></div>

## Citation
Dubois A, Gsteiger S, Balser S, Pigeolet E, Steimer JL, Pillai G et al. Pharmacokinetic similarity of biologics: analysis using nonlinear mixed-effects modeling. Clinical pharmacology and therapeutics 91(2):234-242 (2012).
  ·  DOI: [10.1038/clpt.2011.216](https://doi.org/10.1038/clpt.2011.216)

## Population and dosing

**Population:** unknown · condition healthy.

**Dosing:** 5, 100 mg/IU, sc/iv, single.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_hydrogenated_palm_kernel_oil v2_hydrogenated_palm_kernel_oil q_hydrogenated_palm_kernel_oil vmax_hydrogenated_palm_kernel_oil km_hydrogenated_palm_kernel_oil c0_hydrogenated_palm_kernel_oil v_f_hydrogenated_palm_kernel_oil cl_f_hydrogenated_palm_kernel_oil tlag_hydrogenated_palm_kernel_oil kabs_hydrogenated_palm_kernel_oil"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| Vc (L) | V1 | 0.15 | L | 0.21 (None% RSE) |
| Vp (L) | V2 | 0.17 | L | 0.16 (None% RSE) |
| Q (L/h) | Q | 0.20 | L/h | 0.13 (None% RSE) |
| Vmax (IU/h) | Vmax | -0.07 | IU/h | 0.13 (None% RSE) |
| Km (IU/L) | Km | -0.16 | IU/L | 0.39 (None% RSE) |
| C0 (IU/L) | C0 | 0.06 | IU/L | 0.25 (None% RSE) |
| V/F (L) | V/F | 0.24 | L | 0.44 (None% RSE) |
| CL/F (L/h) | CL/F | 0.05 | L/h | 0.23 (None% RSE) |
| t$_{lag}$ (h) | tlag | 0.18 | h |  |
| k$_a$ (h$^{-1}$) | kabs | 0.16 | 1/h | 0.18 (None% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_hydrogenated_palm_kernel_oil/HydrogenatedPalmKernelOil_Dubois2012_reference/HydrogenatedPalmKernelOil_Dubois2012_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.6). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has hydrogenated palm kernel oil, the second reading somatropin; epoetin alpha; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| Vc (L) | `Q63` · V1 | 0.15 | L | 0.00015 | m3 | l | exact (1) | Dubois_2012_table_3:row0:col1, Dubois_2012_table_3:row1:col1, Dubois_2012_table_3:row3:col1 | 0.21 (None% RSE) |
| Vp (L) | `Q64` · V2 | 0.17 | L | 0.00017 | m3 | l | exact (1) | Dubois_2012_table_3:row0:col2, Dubois_2012_table_3:row1:col2 | 0.16 (None% RSE) |
| Q (L/h) | `Q30` · Q | 0.20 | L/h | 5.556e-08 | m3/s | l/h | exact (1) | Dubois_2012_table_3:row0:col4, Dubois_2012_table_3:row1:col4 | 0.13 (None% RSE) |
| Vmax (IU/h) | `Q66` · Vmax | -0.07 | IU/h |  |  | IU/h | special_case (0.95) | Dubois_2012_table_3:row0:col5, Dubois_2012_table_3:row1:col5 | 0.13 (None% RSE) |
| Km (IU/L) | `Q1` · Km | -0.16 | IU/L |  |  | IU/l | exact (1) | Dubois_2012_table_3:row0:col6, Dubois_2012_table_3:row1:col6 | 0.39 (None% RSE) |
| C0 (IU/L) | `Q86` · C0 | 0.06 | IU/L |  |  | IU/l | exact (1) | Dubois_2012_table_3:row0:col7, Dubois_2012_table_3:row1:col7 | 0.25 (None% RSE) |
| V/F (L) | `Q76` · V/F | 0.24 | L | 0.00024 | m3 | l | exact (1) | Dubois_2012_table_1:row0:col3, Dubois_2012_table_1:row1:col3, Dubois_2012_table_1:row2:col3, Dubois_2012_table_5:row0:col4, Dubois_2012_table_5:row1:col4, Dubois_2012_table_5:row2:col4, Dubois_2012_table_5:row3:col4, Dubois_2012_table_5:row4:col4, Dubois_2012_table_5:row7:col4, Dubois_2012_table_5:row8:col4, Dubois_2012_table_5:row9:col4, Dubois_2012_table_5:row10:col4, Dubois_2012_table_5:row11:col4 | 0.44 (None% RSE) |
| CL/F (L/h) | `Q27` · CL/F | 0.05 | L/h | 1.389e-08 | m3/s | l/h | exact (1) | Dubois_2012_table_1:row0:col4, Dubois_2012_table_1:row1:col4, Dubois_2012_table_1:row2:col4 | 0.23 (None% RSE) |
| t$_{lag}$ (h) | `Q83` · tlag | 0.18 | h | 648 | s | h | llm (0.6) | Dubois_2012_table_5:row0:col2, Dubois_2012_table_5:row1:col2, Dubois_2012_table_5:row2:col2, Dubois_2012_table_5:row3:col2, Dubois_2012_table_5:row4:col2, Dubois_2012_table_5:row6:col2, Dubois_2012_table_5:row7:col2, Dubois_2012_table_5:row8:col2, Dubois_2012_table_5:row9:col2, Dubois_2012_table_5:row10:col2, Dubois_2012_table_5:row11:col2, Dubois_2012_table_5:row13:col2 |  |
| k$_a$ (h$^{-1}$) | `Q49` · kabs | 0.16 | 1/h | 4.444e-05 | 1/s | 1/h | llm (0.6) | Dubois_2012_table_5:row0:col3, Dubois_2012_table_5:row1:col3, Dubois_2012_table_5:row2:col3, Dubois_2012_table_5:row3:col3, Dubois_2012_table_5:row4:col3, Dubois_2012_table_5:row7:col3, Dubois_2012_table_5:row8:col3, Dubois_2012_table_5:row9:col3, Dubois_2012_table_5:row10:col3, Dubois_2012_table_5:row11:col3 | 0.18 (None% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Vc (L)' routed out of structural estimates ('BSV')
- table section iiv: 'Vp (L)' routed out of structural estimates ('BSV')
- table section iiv: 'CLtin (L/h)' routed out of structural estimates ('BSV')
- table section iiv: 'Q (L/h)' routed out of structural estimates ('BSV')
- table section iiv: 'Vmax (IU/h)' routed out of structural estimates ('BSV')
- table section iiv: 'Km (IU/L)' routed out of structural estimates ('BSV')
- table section iiv: 'C0 (IU/L)' routed out of structural estimates ('BSV')
- table section iiv: 'tag (h)' routed out of structural estimates ('BSV')
- table section iiv: 'ka (h⁻¹)' routed out of structural estimates ('BSV')
- table section iiv: 'V/F (L)' routed out of structural estimates ('BSV')
- table section iiv: 'CL/F (L/h)' routed out of structural estimates ('BSV')
- table section iiv: 'corrCL-V' routed out of structural estimates ('BSV')
- table section iiv: 'tag (h)' routed out of structural estimates ('WSV')
- table section iiv: 'ka (h⁻¹)' routed out of structural estimates ('WSV')
- table section iiv: 'V/F (L)' routed out of structural estimates ('WSV')
- table section iiv: 'CL/F (L/h)' routed out of structural estimates ('WSV')
- table section iiv: 'corrCL-V' routed out of structural estimates ('WSV')
- unit_dimension_mismatch: 'CLtin (L/h)' → Q3 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3 / [time] / [mass]') — route to review
- 'CLtin (L/h)' left out of the parameters: its unit 'L/h' cannot be Q3 (CLint) — see dimension_conflicts
- unit_dimension_unknown: 'IU/h' (Vmax)
- unit_dimension_unknown: 'IU/L' (Km)
- unit_dimension_unknown: 'IU/L' (C0)
- routed 'tag (h)' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- dropped 'ka (h⁻¹)' → Q49 = -0.06: a rate of -0.06 is not a parameter value (source ['Dubois_2012_table_1:row0:col2', 'Dubois_2012_table_1:row1:col2', 'Dubois_2012_table_1:row2:col2'])
- unit_dimension_unknown: 'h$^{-1}$' (kabs)
- unit_dimension_mismatch: 'CL/F (h/L)' → Q27 (unit '[time] / [length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'CL/F (h/L)' left out of the parameters: its unit 'h/L' cannot be Q27 (CL/F) — see dimension_conflicts
- implicit units: 'Vmax (IU/h)' — the LLM proposed 'IU/h', whose dimension does not fit Q66; left unset
- implicit units: 'Km (IU/L)' — the LLM proposed 'IU/L', whose dimension does not fit Q1; left unset
- implicit units: 'C0 (IU/L)' — the LLM proposed 'IU/L', whose dimension does not fit Q86; left unset
- implicit units: 'k$_a$ (h$^{-1}$)' → 1/h (from the popPK convention: 'First-order absorption rate constants (ka) are conventionally expressed in reciprocal time units (1/h or h^-1). The inpu')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=hydrogenated palm kernel oil
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'hydrogenated_palm_kernel_oil' — its concentrations stay mass-only
- molar mass: none found for 'hydrogenated palm kernel oil' — its concentrations stay mass-only

**Extraction notes:**
- table Dubois_2012_table_3: unparsed_numeric_cell
- transposed table Dubois_2012_table_3: logical view retains original source coordinates
- transposed table Dubois_2012_table_1: logical view retains original source coordinates
- companion parameter table 1 transcribed (24 record(s))
- table Dubois_2012_table_5: unparsed_numeric_cell
- transposed table Dubois_2012_table_5: logical view retains original source coordinates
- companion parameter table 5 transcribed (46 record(s))
- no LLM table selection; kept 3 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.6 (9/15 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[k$_a$]` | 0.16 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t$_{lag}$]` | 0.18 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tag]` |  | 0.14 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f].value` | 0.24 | 0.07 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | hydrogenated palm kernel oil | somatropin; epoetin alpha | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | hydrogenated palm kernel oil | somatropin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_base_sign_Q66 | fail |  | -0.07 |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Dubois_2012_table_1:row0:col4', 'Dubois_2012_table_1:row1:col4', 'Dubois_2012_table_1:row2:col4'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Dubois_2012_table_3:row0:col4', 'Dubois_2012_table_3:row1:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Dubois_2012_table_5:row0:col3', 'Dubois_2012_table_5:row1:col3', 'Dubois_2012_table_5:row2:col3', 'Dubois_2012_table_5:row3:col3', 'Dubois_2012_table_5:row4:col3', 'Dubois_2012_table_5:row7:col3', 'Dubois_2012_table_5:row8:col3', 'Dubois_2012_table_5:row9:col3', 'Dubois_2012_table_5:row10:col3', 'Dubois_2012_table_5:row11:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Dubois_2012_table_3:row0:col1', 'Dubois_2012_table_3:row1:col1', 'Dubois_2012_table_3:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Dubois_2012_table_3:row0:col2', 'Dubois_2012_table_3:row1:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Dubois_2012_table_1:row0:col3', 'Dubois_2012_table_1:row1:col3', 'Dubois_2012_table_1:row2:col3', 'Dubois_2012_table_5:row0:col4', 'Dubois_2012_table_5:row1:col4', 'Dubois_2012_table_5:row2:col4', 'Dubois_2012_table_5:row3:col4', 'Dubois_2012_table_5:row4:col4', 'Dubois_2012_table_5:row7:col4', 'Dubois_2012_table_5:row8:col4', 'Dubois_2012_table_5:row9:col4', 'Dubois_2012_table_5:row10:col4', 'Dubois_2012_table_5:row11:col4'] |
| C5_dimension_Q83 | pass | [time] |  | ['Dubois_2012_table_5:row0:col2', 'Dubois_2012_table_5:row1:col2', 'Dubois_2012_table_5:row2:col2', 'Dubois_2012_table_5:row3:col2', 'Dubois_2012_table_5:row4:col2', 'Dubois_2012_table_5:row6:col2', 'Dubois_2012_table_5:row7:col2', 'Dubois_2012_table_5:row8:col2', 'Dubois_2012_table_5:row9:col2', 'Dubois_2012_table_5:row10:col2', 'Dubois_2012_table_5:row11:col2', 'Dubois_2012_table_5:row13:col2'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 | IU/L | ['Dubois_2012_table_3:row0:col6', 'Dubois_2012_table_3:row1:col6'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | IU/h | ['Dubois_2012_table_3:row0:col5', 'Dubois_2012_table_3:row1:col5'] |
| C5_unit_missing_Q86 | fail | [mass] * [time] / [length] ** 3 | IU/L | ['Dubois_2012_table_3:row0:col7', 'Dubois_2012_table_3:row1:col7'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.05 L/h | ['Dubois_2012_table_1:row0:col4', 'Dubois_2012_table_1:row1:col4', 'Dubois_2012_table_1:row2:col4'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.15 L | ['Dubois_2012_table_3:row0:col1', 'Dubois_2012_table_3:row1:col1', 'Dubois_2012_table_3:row3:col1'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.17 L | ['Dubois_2012_table_3:row0:col2', 'Dubois_2012_table_3:row1:col2'] |
| C9_phys_window_Q76 | fail | volume within physiological range | 0.24 L | ['Dubois_2012_table_1:row0:col3', 'Dubois_2012_table_1:row1:col3', 'Dubois_2012_table_1:row2:col3', 'Dubois_2012_table_5:row0:col4', 'Dubois_2012_table_5:row1:col4', 'Dubois_2012_table_5:row2:col4', 'Dubois_2012_table_5:row3:col4', 'Dubois_2012_table_5:row4:col4', 'Dubois_2012_table_5:row7:col4', 'Dubois_2012_table_5:row8:col4', 'Dubois_2012_table_5:row9:col4', 'Dubois_2012_table_5:row10:col4', 'Dubois_2012_table_5:row11:col4'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydrogenated_palm_kernel_oil%5D%20HydrogenatedPalmKernelOil_Dubois2012_reference&amp;body=Drug%3A%20hydrogenated_palm_kernel_oil%0ARecord%3A%20HydrogenatedPalmKernelOil_Dubois2012_reference%0APaper%3A%20Dubois_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hydrogenated_palm_kernel_oil%2FHydrogenatedPalmKernelOil_Dubois2012_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 03:44 UTC</sub>
