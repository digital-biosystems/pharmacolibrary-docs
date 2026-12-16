<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Vinblastine&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/&quot;},{&quot;label&quot;:&quot;Witta_2023 \u00b7 dog_human&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vinblastine_van1996_reference&quot;,&quot;label&quot;:&quot;van_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_van1996_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Malik2016_reference&quot;,&quot;label&quot;:&quot;Malik_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Malik2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Malik2016_vinblastine&quot;,&quot;label&quot;:&quot;Malik_2016_vinblastine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Owellen1975_reference&quot;,&quot;label&quot;:&quot;Owellen_1975_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Owellen1975_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Sethi1984_reference&quot;,&quot;label&quot;:&quot;Sethi_1984_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Sethi1984_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Vinblastine — `Vinblastine_Witta2023_dog_human`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q367 unit umol/L/h ([substance] / [length] ** 3 / [time]) vs [length] ** 3; Q1 unit umol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q66 unit nmol/L/h ([substance] / [length] ** 3 / [time]) vs [mass] / [time].

<div class="pk-model-meta" hidden drug="Vinblastine" model-id="Vinblastine_Witta2023_dog_human" status="rejected" stale="false" population="Mdr1a/b(−/−) knockout and wild‐type mice; pet dogs; humans (virtual and clinical data)" measured-compound="Vinblastine" parameterization="apparent" topology="1C"></div>

## Citation
Witta S, Collins KP, Ramirez DA, Mannheimer JD, Wittenburg LA, Gustafson DL. Vinblastine pharmacokinetics in mouse, dog, and human in the context of a physiologically based model incorporating tissue-specific drug binding, transport, and metabolism. Pharmacology research & perspectives 11(1):e01052 (2023).
  ·  DOI: [10.1002/prp2.1052](https://doi.org/10.1002/prp2.1052)

## Population and dosing

**Population:** Mdr1a/b(−/−) knockout and wild‐type mice; pet dogs; humans (virtual and clinical data) · condition healthy · age group adult.

**Dosing:** 5.81, 14, 16.1, 70, 420 mg, iv, single.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.70).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vm_f_vinblastine km_vinblastine vmax_vinblastine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vmmet [umol/L/h] | Vm/F | 189.6 | umol/L/h |
| Kmmet [umol/L] | Km | 9.53 | umol/L |
| VmABCB1 [nmol/L/h] | Vmax | 64.54 | nmol/L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_vinblastine/Vinblastine_Witta2023_dog_human/Vinblastine_Witta2023_dog_human_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q367 unit umol/L/h ([substance] / [length] ** 3 / [time]) vs [length] ** 3; Q1 unit umol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q66 unit nmol/L/h ([substance] / [length] ** 3 / [time]) vs [mass] / [time].**

A reported unit could not be converted (Vm/F, Km and Vmax), so that value has no SI equivalent. Extracted — vinblastine: Vm/F 190 umol/L/h, Km 9.53 umol/L, Vmax 64.5 nmol/L/h.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| Vmmet [umol/L/h] | `Q367` · Vm/F | 189.6 | umol/L/h | (µM·ol)/(h·l) | llm (0.6) | Witta_2023_table_3:row1:col3 |
| Kmmet [umol/L] | `Q1` · Km | 9.53 | umol/L | (µM·ol)/l | llm (0.6) | Witta_2023_table_3:row2:col3 |
| VmABCB1 [nmol/L/h] | `Q66` · Vmax | 64.54 | nmol/L/h | nM/(h·l) | llm (0.6) | Witta_2023_table_3:row4:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Vmmet [umol/L/h]' → Q367 (unit '[substance] / [length] ** 3 / [time]' vs ontology '[length] ** 3') — route to review
- unit_dimension_mismatch: 'Kmmet [umol/L]' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'VmABCB1 [nmol/L/h]' → Q66 (unit '[substance] / [length] ** 3 / [time]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_mismatch: 'KmABCB1 [nmol/L] d' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('KmABCB1 [nmol/L] d', value '5760') — already have one for this compound
- dropped unlinked row (NIL): 'Vmbil [nmol/L/h]' — extend the ontology if this is a real PK parameter (source ['Witta_2023_table_3:row7:col3'])
- unit_dimension_mismatch: 'Kmbil [pmol/L]' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('Kmbil [pmol/L]', value '5760') — already have one for this compound
- dropped unlinked row (NIL): 'GFR' — extend the ontology if this is a real PK parameter (source ['Witta_2023_table_3:row9:col3'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Vinblastine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'dog, human' subgroup of Witta_2023 (paper reports 9 populations: bone marrow, brain, dog, human, gut, kidney, liver, mdr1a/b (−/−) mice, mouse, serum)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table prp21052-tbl-0005: logical view retains original source coordinates
- companion parameter table 3 transcribed (22 record(s))
- table Witta_2023_table_4: unparsed_numeric_cell
- transposed table Witta_2023_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (69 record(s))
- LLM selected parameter table(s) 3, 4, 5

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | umol/L ([substance] / [length] ** 3) | ['Witta_2023_table_3:row2:col3'] |
| C5_dimension_Q367 | fail | [length] ** 3 | umol/L/h ([substance] / [length] ** 3 / [time]) | ['Witta_2023_table_3:row1:col3'] |
| C5_dimension_Q66 | fail | [mass] / [time] | nmol/L/h ([substance] / [length] ** 3 / [time]) | ['Witta_2023_table_3:row4:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvinblastine%5D%20Vinblastine_Witta2023_dog_human&amp;body=Drug%3A%20vinblastine%0ARecord%3A%20Vinblastine_Witta2023_dog_human%0APaper%3A%20Witta_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_vinblastine%2FVinblastine_Witta2023_dog_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 14:03 UTC</sub>
