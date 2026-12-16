<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;mRNA-3927&quot;,&quot;href&quot;:&quot;drugs/drug_mrna_3927/&quot;},{&quot;label&quot;:&quot;Zhang_2025 \u00b7 mrna_lnp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Mrna3927_Zhang2025_small_molecules&quot;,&quot;label&quot;:&quot;Zhang_2025_small_molecules&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mrna_3927/Mrna3927_Zhang2025_small_molecules.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Attarwala_2023_2_MC&quot;,&quot;label&quot;:&quot;Attarwala_2023 \u00b7 2-MC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_mrna_3927/pd_Attarwala_2023_2_MC.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Attarwala_2023_3_HP&quot;,&quot;label&quot;:&quot;Attarwala_2023 \u00b7 3-HP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_mrna_3927/pd_Attarwala_2023_3_HP.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Attarwala_2023_C3_C2&quot;,&quot;label&quot;:&quot;Attarwala_2023 \u00b7 C3/C2&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_mrna_3927/pd_Attarwala_2023_C3_C2.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# mRNA-3927 — `Mrna3927_Zhang2025_mrna_lnp`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="mRNA-3927" model-id="Mrna3927_Zhang2025_mrna_lnp" status="extracted" stale="false" population="preclinical and first-in-human" measured-compound="mRNA-3927" parameterization="mechanistic" topology="1C"></div>

## Citation
Zhang M, Van L, Amiji MM. Pharmacometric modeling of lipid nanoparticle-encapsulated mRNA therapeutics and vaccines: A systematic review. Molecular therapy. Nucleic acids 36(3):102686 (2025).
  ·  DOI: [10.1016/j.omtn.2025.102686](https://doi.org/10.1016/j.omtn.2025.102686)

## Population and dosing

**Population:** preclinical and first-in-human · condition healthy and preclinical models.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_mrna_3927 v_mrna_3927 q_mrna_3927"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL | CL | 0.65 | L/h |
| V | V | 1 | L |
| Q | Q | 0.63 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_mrna_3927/Mrna3927_Zhang2025_mrna_lnp/Mrna3927_Zhang2025_mrna_lnp_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has mRNA-3927, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 0.65 | L/h | 1.806e-07 | m3/s | L/h | exact (1) | Zhang_2025_table_2:row0:col3, Zhang_2025_table_2:row0:col7, Zhang_2025_table_2:row1:col3, Zhang_2025_table_2:row1:col7, Zhang_2025_table_2:row2:col3, Zhang_2025_table_2:row3:col3, Zhang_2025_table_2:row4:col3, Zhang_2025_table_2:row4:col7, Zhang_2025_table_2:row5:col3, Zhang_2025_table_2:row6:col3, Zhang_2025_table_2:row7:col3, Zhang_2025_table_2:row8:col3, Zhang_2025_table_2:row9:col3 |
| V | `Q61` · V | 1 | L | 0.001 | m3 | L | exact (1) | Zhang_2025_table_2:row0:col5, Zhang_2025_table_2:row0:col8, Zhang_2025_table_2:row1:col5, Zhang_2025_table_2:row1:col8, Zhang_2025_table_2:row2:col5, Zhang_2025_table_2:row3:col5, Zhang_2025_table_2:row4:col5, Zhang_2025_table_2:row4:col8, Zhang_2025_table_2:row7:col5, Zhang_2025_table_2:row8:col5, Zhang_2025_table_2:row9:col5 |
| Q | `Q30` · Q | 0.63 | L/h | 1.75e-07 | m3/s | L/h | exact (1) | Zhang_2025_table_2:row2:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped 'kₐ' → Q49 = -0.25: a rate of -0.25 is not a parameter value (source ['Zhang_2025_table_2:row0:col2'])
- relinked 'Ktrans' Q338 → Q306 — same-named PK parameter preferred over the PD code in a popPK record
- dropped 'Ktrans' → Q306 = -0.25: a rate of -0.25 is not a parameter value (source ['Zhang_2025_table_2:row0:col6', 'Zhang_2025_table_2:row4:col6'])
- dropped unlinked row (NIL): 'Comments' — extend the ontology if this is a real PK parameter (source ['Zhang_2025_table_2:row3:col1'])
- implicit units: 'CL' → L/h (from the popPK convention: 'The paper defines CL as clearance but does not specify a unit in the provided text or table footnotes. In population PK ')
- implicit units: 'V' → L (from the popPK convention: 'The paper defines V as volume of distribution but does not specify a unit. In population PK modeling, volume of distribu')
- implicit units: 'Q' → L/h (from the popPK convention: 'The paper defines Q as intercompartmental rate (clearance) but does not specify a unit. In population PK modeling, inter')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=mRNA-3927
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'mrna-lnp' subgroup of Zhang_2025 (paper reports 3 populations: biologics, mrna-lnp, small molecules)
- molar mass: none found for 'mrna_3927' — its concentrations stay mass-only
- molar mass: none found for 'mRNA-3927' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Zhang_2025_table_2: units_need_context
- table Zhang_2025_table_2: unparsed_numeric_cell
- transposed table Zhang_2025_table_2: logical view retains original source coordinates
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (5/7 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | mRNA-3927 | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | mRNA-3927 | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Zhang_2025_table_2:row0:col3', 'Zhang_2025_table_2:row0:col7', 'Zhang_2025_table_2:row1:col3', 'Zhang_2025_table_2:row1:col7', 'Zhang_2025_table_2:row2:col3', 'Zhang_2025_table_2:row3:col3', 'Zhang_2025_table_2:row4:col3', 'Zhang_2025_table_2:row4:col7', 'Zhang_2025_table_2:row5:col3', 'Zhang_2025_table_2:row6:col3', 'Zhang_2025_table_2:row7:col3', 'Zhang_2025_table_2:row8:col3', 'Zhang_2025_table_2:row9:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Zhang_2025_table_2:row2:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Zhang_2025_table_2:row0:col5', 'Zhang_2025_table_2:row0:col8', 'Zhang_2025_table_2:row1:col5', 'Zhang_2025_table_2:row1:col8', 'Zhang_2025_table_2:row2:col5', 'Zhang_2025_table_2:row3:col5', 'Zhang_2025_table_2:row4:col5', 'Zhang_2025_table_2:row4:col8', 'Zhang_2025_table_2:row7:col5', 'Zhang_2025_table_2:row8:col5', 'Zhang_2025_table_2:row9:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.65 | ['Zhang_2025_table_2:row0:col3', 'Zhang_2025_table_2:row0:col7', 'Zhang_2025_table_2:row1:col3', 'Zhang_2025_table_2:row1:col7', 'Zhang_2025_table_2:row2:col3', 'Zhang_2025_table_2:row3:col3', 'Zhang_2025_table_2:row4:col3', 'Zhang_2025_table_2:row4:col7', 'Zhang_2025_table_2:row5:col3', 'Zhang_2025_table_2:row6:col3', 'Zhang_2025_table_2:row7:col3', 'Zhang_2025_table_2:row8:col3', 'Zhang_2025_table_2:row9:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.65 L/h | ['Zhang_2025_table_2:row0:col3', 'Zhang_2025_table_2:row0:col7', 'Zhang_2025_table_2:row1:col3', 'Zhang_2025_table_2:row1:col7', 'Zhang_2025_table_2:row2:col3', 'Zhang_2025_table_2:row3:col3', 'Zhang_2025_table_2:row4:col3', 'Zhang_2025_table_2:row4:col7', 'Zhang_2025_table_2:row5:col3', 'Zhang_2025_table_2:row6:col3', 'Zhang_2025_table_2:row7:col3', 'Zhang_2025_table_2:row8:col3', 'Zhang_2025_table_2:row9:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 1 L | ['Zhang_2025_table_2:row0:col5', 'Zhang_2025_table_2:row0:col8', 'Zhang_2025_table_2:row1:col5', 'Zhang_2025_table_2:row1:col8', 'Zhang_2025_table_2:row2:col5', 'Zhang_2025_table_2:row3:col5', 'Zhang_2025_table_2:row4:col5', 'Zhang_2025_table_2:row4:col8', 'Zhang_2025_table_2:row7:col5', 'Zhang_2025_table_2:row8:col5', 'Zhang_2025_table_2:row9:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmrna_3927%5D%20Mrna3927_Zhang2025_mrna_lnp&amp;body=Drug%3A%20mrna_3927%0ARecord%3A%20Mrna3927_Zhang2025_mrna_lnp%0APaper%3A%20Zhang_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mrna_3927%2FMrna3927_Zhang2025_mrna_lnp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 10:47 UTC</sub>
