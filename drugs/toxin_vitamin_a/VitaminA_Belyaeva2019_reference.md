<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Vitamin A&quot;,&quot;href&quot;:&quot;drugs/toxin_vitamin_a/&quot;},{&quot;label&quot;:&quot;Belyaeva_2019 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Vitamin A — `VitaminA_Belyaeva2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.50).">in vitro</span>

> Only clearance was extracted — no volume; km, Vmax and CLint have no unit.

<div class="pk-model-meta" hidden drug="Vitamin A" model-id="VitaminA_Belyaeva2019_reference" status="needs_review" stale="false" population="human and mouse SDR16C/SDR7C enzymes expressed in microsomes" measured-compound="all-trans-retinaldehyde / all-trans-retinoic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Belyaeva OV, Adams MK, Popov KM, Kedishvili NY. Generation of Retinaldehyde for Retinoic Acid Biosynthesis. Biomolecules 10(1) (2019).
  ·  DOI: [10.3390/biom10010005](https://doi.org/10.3390/biom10010005)

## Population and dosing

**Population:** human and mouse SDR16C/SDR7C enzymes expressed in microsomes.

**Dosed compound ≠ measured compound:** dosed retinol (vitamin A), measured all-trans-retinaldehyde / all-trans-retinoic acid.

> **Species: in vitro.** This record comes from an in-vitro study (cells, tissue or microsomes), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_all_trans_retinaldehyde_all_trans_retinoic_acid vmax_all_trans_retinaldehyde_all_trans_retinoic_acid clint_all_trans_retinaldehyde_all_trans_retinoic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Apparent Km μM | Km | 0.6 |  |
| Apparent Vmax nmol⋅min−1⋅mg−1 | Vmax | 19.5 |  |
| Vmax/Km | CLint | 32.5 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_vitamin_a/VitaminA_Belyaeva2019_reference/VitaminA_Belyaeva2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="a second model re-read this paper; the two readings agree on 0.0 of the compared fields. Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.50).">in vitro</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; km, Vmax and CLint have no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. None of the extracted parameters is vitamin a's own; they describe all-trans-retinaldehyde / all-trans-retinoic acid. Extracted — all-trans-retinaldehyde / all-trans-retinoic acid: Km 0.6, Vmax 19.5, CLint 32.5.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|
| Apparent Km μM | `Q1` · Km | 0.6 |  | llm_confirmed (0.6) | biomolecules-10-00005-t001:row1:col2, biomolecules-10-00005-t001:row2:col2, biomolecules-10-00005-t001:row3:col2, biomolecules-10-00005-t001:row4:col2, biomolecules-10-00005-t001:row5:col2, biomolecules-10-00005-t001:row8:col2, biomolecules-10-00005-t001:row9:col2, biomolecules-10-00005-t001:row10:col2, biomolecules-10-00005-t001:row11:col2, biomolecules-10-00005-t001:row12:col2, biomolecules-10-00005-t001:row16:col2, biomolecules-10-00005-t001:row17:col2, biomolecules-10-00005-t001:row18:col2, biomolecules-10-00005-t001:row19:col2 |
| Apparent Vmax nmol⋅min−1⋅mg−1 | `Q66` · Vmax | 19.5 |  | llm_confirmed (0.6) | biomolecules-10-00005-t001:row1:col3, biomolecules-10-00005-t001:row2:col3, biomolecules-10-00005-t001:row3:col3, biomolecules-10-00005-t001:row4:col3, biomolecules-10-00005-t001:row5:col3, biomolecules-10-00005-t001:row8:col3, biomolecules-10-00005-t001:row9:col3, biomolecules-10-00005-t001:row10:col3, biomolecules-10-00005-t001:row11:col3, biomolecules-10-00005-t001:row12:col3, biomolecules-10-00005-t001:row16:col3, biomolecules-10-00005-t001:row17:col3, biomolecules-10-00005-t001:row18:col3, biomolecules-10-00005-t001:row19:col3 |
| Vmax/Km | `Q3` · CLint | 32.5 |  | llm (0.6) | biomolecules-10-00005-t001:row1:col4, biomolecules-10-00005-t001:row3:col4, biomolecules-10-00005-t001:row5:col4, biomolecules-10-00005-t001:row8:col4, biomolecules-10-00005-t001:row10:col4, biomolecules-10-00005-t001:row12:col4, biomolecules-10-00005-t001:row16:col4, biomolecules-10-00005-t001:row18:col4, biomolecules-10-00005-t001:row19:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 219)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=all-trans-retinaldehyde / all-trans-retinoic acid
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'all-trans-retinaldehyde / all-trans-retinoic acid' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'all-trans-retinaldehyde / all-trans-retinoic acid', not vitamin_a — the review values are the parent's

**Extraction notes:**
- table biomolecules-10-00005-t001: units_need_context
- table biomolecules-10-00005-t001: unparsed_numeric_cell
- transposed table biomolecules-10-00005-t001: logical view retains original source coordinates

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['biomolecules-10-00005-t001:row1:col2', 'biomolecules-10-00005-t001:row2:col2', 'biomolecules-10-00005-t001:row3:col2', 'biomolecules-10-00005-t001:row4:col2', 'biomolecules-10-00005-t001:row5:col2', 'biomolecules-10-00005-t001:row8:col2', 'biomolecules-10-00005-t001:row9:col2', 'biomolecules-10-00005-t001:row10:col2', 'biomolecules-10-00005-t001:row11:col2', 'biomolecules-10-00005-t001:row12:col2', 'biomolecules-10-00005-t001:row16:col2', 'biomolecules-10-00005-t001:row17:col2', 'biomolecules-10-00005-t001:row18:col2', 'biomolecules-10-00005-t001:row19:col2'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [mass] / [time] |  | ['biomolecules-10-00005-t001:row1:col4', 'biomolecules-10-00005-t001:row3:col4', 'biomolecules-10-00005-t001:row5:col4', 'biomolecules-10-00005-t001:row8:col4', 'biomolecules-10-00005-t001:row10:col4', 'biomolecules-10-00005-t001:row12:col4', 'biomolecules-10-00005-t001:row16:col4', 'biomolecules-10-00005-t001:row18:col4', 'biomolecules-10-00005-t001:row19:col4'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] |  | ['biomolecules-10-00005-t001:row1:col3', 'biomolecules-10-00005-t001:row2:col3', 'biomolecules-10-00005-t001:row3:col3', 'biomolecules-10-00005-t001:row4:col3', 'biomolecules-10-00005-t001:row5:col3', 'biomolecules-10-00005-t001:row8:col3', 'biomolecules-10-00005-t001:row9:col3', 'biomolecules-10-00005-t001:row10:col3', 'biomolecules-10-00005-t001:row11:col3', 'biomolecules-10-00005-t001:row12:col3', 'biomolecules-10-00005-t001:row16:col3', 'biomolecules-10-00005-t001:row17:col3', 'biomolecules-10-00005-t001:row18:col3', 'biomolecules-10-00005-t001:row19:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvitamin_a%5D%20VitaminA_Belyaeva2019_reference&amp;body=Drug%3A%20vitamin_a%0ARecord%3A%20VitaminA_Belyaeva2019_reference%0APaper%3A%20Belyaeva_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_vitamin_a%2FVitaminA_Belyaeva2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 22:26 UTC</sub>
