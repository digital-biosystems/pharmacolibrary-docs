<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Kynurenic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/&quot;},{&quot;label&quot;:&quot;Etinger_2018 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_kna_suspension&quot;,&quot;label&quot;:&quot;Chettupalli_2025_kna_suspension&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_reference&quot;,&quot;label&quot;:&quot;Chettupalli_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Ma2023_reference&quot;,&quot;label&quot;:&quot;Ma_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Ma2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Kynurenic acid — `KynurenicAcid_Etinger2018_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume; parameter(s) whose unit cannot belong to their code left out: 'Total Solute Concentration2 (µmol/L) 90 Min' 1.08 µmol/L ≠ Q75; 'Total Solute Concentration2 (µmol/L) 90 Min' 0.50 µmol/L ≠ Q75.

<div class="pk-model-meta" hidden drug="Kynurenic acid" model-id="KynurenicAcid_Etinger2018_reference" status="needs_review" stale="false" population="stable hemodialysis patients" measured-compound="Kynurenic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Etinger A, Kumar SR, Ackley W, Soiefer L, Chun J, Singh P et al. The effect of isohydric hemodialysis on the binding and removal of uremic retention solutes. PloS one 13(2):e0192770 (2018).
  ·  DOI: [10.1371/journal.pone.0192770](https://doi.org/10.1371/journal.pone.0192770)

## Population and dosing

**Population:** stable hemodialysis patients · condition chronic hemodialysis · age group adult · n = 8.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fu_kynurenic_acid cl_kynurenic_acid fu_kynurenic_acid_2 cl_kynurenic_acid_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Free Fraction 0 Min | fu | 0.05 |  |
| Plasma Clearance (mL/Min) | CL | 41.30 | mL/Min |
| Free Fraction 0 Min | fu | 0.99 |  |
| Plasma Clearance (mL/Min) | CL | 138.09 | mL/Min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_kynurenic_acid/KynurenicAcid_Etinger2018_reference/KynurenicAcid_Etinger2018_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.875). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; parameter(s) whose unit cannot belong to their code left out: 'Total Solute Concentration2 (µmol/L) 90 Min' 1.08 µmol/L ≠ Q75; 'Total Solute Concentration2 (µmol/L) 90 Min' 0.50 µmol/L ≠ Q75.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Extracted — kynurenic acid: fu 0.05, CL 41.3 mL/Min, fu 0.99, CL 138 mL/Min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Kynurenic acid, the second reading unknown. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Free Fraction 0 Min | `Q46` · fu | 0.05 |  | 0.05 |  |  | llm_confirmed (0.6) | Etinger_2018_table_3:row0:col2, Etinger_2018_table_3:row1:col2 |
| Plasma Clearance (mL/Min) | `Q22` · CL | 41.30 | mL/Min | 6.883e-07 | m3/s | ml/min | llm_confirmed (0.6) | Etinger_2018_table_3:row0:col6, Etinger_2018_table_3:row1:col6 |
| Free Fraction 0 Min | `Q46` · fu | 0.99 |  | 0.99 |  |  | llm_confirmed (0.6) | Etinger_2018_table_3:row2:col2, Etinger_2018_table_3:row3:col2, Etinger_2018_table_3:row4:col2, Etinger_2018_table_3:row5:col2, Etinger_2018_table_3:row6:col2, Etinger_2018_table_3:row7:col2, Etinger_2018_table_3:row8:col2, Etinger_2018_table_3:row9:col2, Etinger_2018_table_3:row10:col2, Etinger_2018_table_3:row11:col2, Etinger_2018_table_3:row12:col2, Etinger_2018_table_3:row13:col2, Etinger_2018_table_3:row14:col2, Etinger_2018_table_3:row15:col2, Etinger_2018_table_3:row16:col2, Etinger_2018_table_3:row17:col2, Etinger_2018_table_3:row18:col2, Etinger_2018_table_3:row19:col2 |
| Plasma Clearance (mL/Min) | `Q22` · CL | 138.09 | mL/Min | 2.301e-06 | m3/s | ml/min | llm_confirmed (0.6) | Etinger_2018_table_3:row2:col6, Etinger_2018_table_3:row3:col6, Etinger_2018_table_3:row4:col6, Etinger_2018_table_3:row5:col6, Etinger_2018_table_3:row6:col6, Etinger_2018_table_3:row7:col6, Etinger_2018_table_3:row8:col6, Etinger_2018_table_3:row9:col6, Etinger_2018_table_3:row10:col6, Etinger_2018_table_3:row11:col6, Etinger_2018_table_3:row12:col6, Etinger_2018_table_3:row13:col6, Etinger_2018_table_3:row14:col6, Etinger_2018_table_3:row15:col6, Etinger_2018_table_3:row16:col6, Etinger_2018_table_3:row17:col6, Etinger_2018_table_3:row18:col6, Etinger_2018_table_3:row19:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q46 ('Free Fraction 90 Min', value '0.02') — already have one for this compound
- dropped unlinked row (NIL): 'Total Solute Concentration2 (µmol/L) 0 Min' — extend the ontology if this is a real PK parameter (source ['Etinger_2018_table_3:row0:col4', 'Etinger_2018_table_3:row1:col4'])
- unit_dimension_mismatch: 'Total Solute Concentration2 (µmol/L) 90 Min' → Q75 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Total Solute Concentration2 (µmol/L) 90 Min' left out of the parameters: its unit 'µmol/L' cannot be Q75 (Ct) — see dimension_conflicts
- dropped duplicate Q46 ('Free Fraction 90 Min', value '1.00') — already have one for this compound
- dropped unlinked row (NIL): 'Total Solute Concentration2 (µmol/L) 0 Min' — extend the ontology if this is a real PK parameter (source ['Etinger_2018_table_3:row2:col4', 'Etinger_2018_table_3:row3:col4', 'Etinger_2018_table_3:row4:col4', 'Etinger_2018_table_3:row5:col4', 'Etinger_2018_table_3:row6:col4', 'Etinger_2018_table_3:row7:col4', 'Etinger_2018_table_3:row8:col4', 'Etinger_2018_table_3:row9:col4', 'Etinger_2018_table_3:row10:col4', 'Etinger_2018_table_3:row11:col4', 'Etinger_2018_table_3:row12:col4', 'Etinger_2018_table_3:row13:col4', 'Etinger_2018_table_3:row14:col4', 'Etinger_2018_table_3:row15:col4', 'Etinger_2018_table_3:row16:col4', 'Etinger_2018_table_3:row17:col4', 'Etinger_2018_table_3:row18:col4', 'Etinger_2018_table_3:row19:col4'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Kynurenic acid
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Etinger_2018_table_3: logical view retains original source coordinates
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.875 (7/8 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Kynurenic acid | unknown | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Etinger_2018_table_3:row0:col6', 'Etinger_2018_table_3:row1:col6'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Etinger_2018_table_3:row2:col6', 'Etinger_2018_table_3:row3:col6', 'Etinger_2018_table_3:row4:col6', 'Etinger_2018_table_3:row5:col6', 'Etinger_2018_table_3:row6:col6', 'Etinger_2018_table_3:row7:col6', 'Etinger_2018_table_3:row8:col6', 'Etinger_2018_table_3:row9:col6', 'Etinger_2018_table_3:row10:col6', 'Etinger_2018_table_3:row11:col6', 'Etinger_2018_table_3:row12:col6', 'Etinger_2018_table_3:row13:col6', 'Etinger_2018_table_3:row14:col6', 'Etinger_2018_table_3:row15:col6', 'Etinger_2018_table_3:row16:col6', 'Etinger_2018_table_3:row17:col6', 'Etinger_2018_table_3:row18:col6', 'Etinger_2018_table_3:row19:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 41.3 | ['Etinger_2018_table_3:row0:col6', 'Etinger_2018_table_3:row1:col6'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 2.48 L/h | ['Etinger_2018_table_3:row0:col6', 'Etinger_2018_table_3:row1:col6'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 8.29 L/h | ['Etinger_2018_table_3:row2:col6', 'Etinger_2018_table_3:row3:col6', 'Etinger_2018_table_3:row4:col6', 'Etinger_2018_table_3:row5:col6', 'Etinger_2018_table_3:row6:col6', 'Etinger_2018_table_3:row7:col6', 'Etinger_2018_table_3:row8:col6', 'Etinger_2018_table_3:row9:col6', 'Etinger_2018_table_3:row10:col6', 'Etinger_2018_table_3:row11:col6', 'Etinger_2018_table_3:row12:col6', 'Etinger_2018_table_3:row13:col6', 'Etinger_2018_table_3:row14:col6', 'Etinger_2018_table_3:row15:col6', 'Etinger_2018_table_3:row16:col6', 'Etinger_2018_table_3:row17:col6', 'Etinger_2018_table_3:row18:col6', 'Etinger_2018_table_3:row19:col6'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkynurenic_acid%5D%20KynurenicAcid_Etinger2018_reference&amp;body=Drug%3A%20kynurenic_acid%0ARecord%3A%20KynurenicAcid_Etinger2018_reference%0APaper%3A%20Etinger_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_kynurenic_acid%2FKynurenicAcid_Etinger2018_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 09:34 UTC</sub>
