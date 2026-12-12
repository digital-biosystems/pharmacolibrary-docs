<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cianidanol&quot;,&quot;href&quot;:&quot;drugs/drug_cianidanol/&quot;},{&quot;label&quot;:&quot;Ellinger_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cianidanol — `Cianidanol_Ellinger2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Cianidanol" model-id="Cianidanol_Ellinger2020_reference" status="needs_review" stale="false" population="healthy nonsmokers" measured-compound="epicatechin" parameterization="apparent" topology="1C"></div>

## Citation
Ellinger S, Reusch A, Henckes L, Ritter C, Zimmermann BF, Ellinger J et al. Low Plasma Appearance of (+)-Catechin and (-)-Catechin Compared with Epicatechin after Consumption of Beverages Prepared from Nonalkalized or Alkalized Cocoa-A Randomized, Double-Blind Trial. Nutrients 12(1) (2020).
  ·  DOI: [10.3390/nu12010231](https://doi.org/10.3390/nu12010231)

## Population and dosing

**Population:** healthy nonsmokers · condition healthy · age group adult.

**Dosing:** 16.8 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed cocoa beverages, measured epicatechin.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kout_peripheral_epicatechin tmax_epicatechin t1_2_epicatechin v_f_epicatechin cl_epicatechin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k2 (h−1) | kout_peripheral | 0.40 | h−1 |
| tmax (h) | tmax | 1.07 | h |
| t1/2a (h) | t1/2α | 0.37 | h |
| Vhyp/Fabs (l) | V/F | 154 | l |
| Cl (l/h) | CL | 61 | l/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cianidanol/Cianidanol_Ellinger2020_reference/Cianidanol_Ellinger2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.3). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has cocoa beverages, the second reading epicatechin; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k2 (h−1) | `Q346` · kout_peripheral | 0.40 | h−1 | 0.0001111 | 1/s | 1/h | llm (0.6) | Ellinger_2020_table_3:row0:col2, Ellinger_2020_table_3:row1:col2, Ellinger_2020_table_3:row2:col2, Ellinger_2020_table_3:row3:col2, Ellinger_2020_table_3:row4:col2, Ellinger_2020_table_3:row5:col2, Ellinger_2020_table_3:row6:col2, Ellinger_2020_table_3:row7:col2, Ellinger_2020_table_3:row8:col2, Ellinger_2020_table_3:row9:col2, Ellinger_2020_table_3:row10:col2, Ellinger_2020_table_3:row11:col2, Ellinger_2020_table_3:row12:col2, Ellinger_2020_table_3:row13:col2, Ellinger_2020_table_3:row14:col2, Ellinger_2020_table_3:row15:col2, Ellinger_2020_table_3:row16:col2, Ellinger_2020_table_3:row17:col2, Ellinger_2020_table_3:row18:col2, Ellinger_2020_table_3:row19:col2, Ellinger_2020_table_3:row20:col2, Ellinger_2020_table_3:row21:col2, Ellinger_2020_table_3:row22:col2, Ellinger_2020_table_3:row23:col2 |
| tmax (h) | `Q56` · tmax | 1.07 | h | 3852 | s | h | exact (1) | Ellinger_2020_table_3:row0:col4, Ellinger_2020_table_3:row1:col4, Ellinger_2020_table_3:row2:col4, Ellinger_2020_table_3:row3:col4, Ellinger_2020_table_3:row4:col4, Ellinger_2020_table_3:row5:col4, Ellinger_2020_table_3:row6:col4, Ellinger_2020_table_3:row7:col4, Ellinger_2020_table_3:row8:col4, Ellinger_2020_table_3:row9:col4, Ellinger_2020_table_3:row10:col4, Ellinger_2020_table_3:row11:col4, Ellinger_2020_table_3:row12:col4, Ellinger_2020_table_3:row13:col4, Ellinger_2020_table_3:row14:col4, Ellinger_2020_table_3:row15:col4, Ellinger_2020_table_3:row16:col4, Ellinger_2020_table_3:row17:col4, Ellinger_2020_table_3:row18:col4, Ellinger_2020_table_3:row19:col4, Ellinger_2020_table_3:row20:col4, Ellinger_2020_table_3:row21:col4, Ellinger_2020_table_3:row22:col4, Ellinger_2020_table_3:row23:col4 |
| t1/2a (h) | `Q59` · t1/2α | 0.37 | h | 1332 | s | h | llm_corrected (0.6) | Ellinger_2020_table_3:row0:col5, Ellinger_2020_table_3:row1:col5, Ellinger_2020_table_3:row2:col5, Ellinger_2020_table_3:row3:col5, Ellinger_2020_table_3:row4:col5, Ellinger_2020_table_3:row5:col5, Ellinger_2020_table_3:row6:col5, Ellinger_2020_table_3:row7:col5, Ellinger_2020_table_3:row8:col5, Ellinger_2020_table_3:row9:col5, Ellinger_2020_table_3:row10:col5, Ellinger_2020_table_3:row11:col5, Ellinger_2020_table_3:row12:col5, Ellinger_2020_table_3:row13:col5, Ellinger_2020_table_3:row14:col5, Ellinger_2020_table_3:row15:col5, Ellinger_2020_table_3:row16:col5, Ellinger_2020_table_3:row17:col5, Ellinger_2020_table_3:row18:col5, Ellinger_2020_table_3:row19:col5, Ellinger_2020_table_3:row20:col5, Ellinger_2020_table_3:row21:col5, Ellinger_2020_table_3:row22:col5, Ellinger_2020_table_3:row23:col5 |
| Vhyp/Fabs (l) | `Q76` · V/F | 154 | l | 0.154 | m3 | l | llm (0.6) | Ellinger_2020_table_3:row0:col8, Ellinger_2020_table_3:row1:col8, Ellinger_2020_table_3:row2:col8, Ellinger_2020_table_3:row3:col8, Ellinger_2020_table_3:row4:col8, Ellinger_2020_table_3:row5:col8, Ellinger_2020_table_3:row6:col8, Ellinger_2020_table_3:row7:col8, Ellinger_2020_table_3:row8:col8, Ellinger_2020_table_3:row9:col8, Ellinger_2020_table_3:row10:col8, Ellinger_2020_table_3:row11:col8, Ellinger_2020_table_3:row12:col8, Ellinger_2020_table_3:row13:col8, Ellinger_2020_table_3:row14:col8, Ellinger_2020_table_3:row15:col8, Ellinger_2020_table_3:row16:col8, Ellinger_2020_table_3:row17:col8, Ellinger_2020_table_3:row18:col8, Ellinger_2020_table_3:row19:col8, Ellinger_2020_table_3:row20:col8, Ellinger_2020_table_3:row21:col8, Ellinger_2020_table_3:row22:col8, Ellinger_2020_table_3:row23:col8 |
| Cl (l/h) | `Q22` · CL | 61 | l/h | 1.694e-05 | m3/s | l/h | exact (1) | Ellinger_2020_table_3:row0:col9, Ellinger_2020_table_3:row1:col9, Ellinger_2020_table_3:row2:col9, Ellinger_2020_table_3:row3:col9, Ellinger_2020_table_3:row4:col9, Ellinger_2020_table_3:row5:col9, Ellinger_2020_table_3:row6:col9, Ellinger_2020_table_3:row7:col9, Ellinger_2020_table_3:row8:col9, Ellinger_2020_table_3:row9:col9, Ellinger_2020_table_3:row10:col9, Ellinger_2020_table_3:row11:col9, Ellinger_2020_table_3:row12:col9, Ellinger_2020_table_3:row13:col9, Ellinger_2020_table_3:row14:col9, Ellinger_2020_table_3:row15:col9, Ellinger_2020_table_3:row16:col9, Ellinger_2020_table_3:row17:col9, Ellinger_2020_table_3:row18:col9, Ellinger_2020_table_3:row19:col9, Ellinger_2020_table_3:row20:col9, Ellinger_2020_table_3:row21:col9, Ellinger_2020_table_3:row22:col9, Ellinger_2020_table_3:row23:col9 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'k1 (h−1)' — extend the ontology if this is a real PK parameter (source ['Ellinger_2020_table_3:row0:col1', 'Ellinger_2020_table_3:row1:col1', 'Ellinger_2020_table_3:row2:col1', 'Ellinger_2020_table_3:row3:col1', 'Ellinger_2020_table_3:row4:col1', 'Ellinger_2020_table_3:row5:col1', 'Ellinger_2020_table_3:row6:col1', 'Ellinger_2020_table_3:row7:col1', 'Ellinger_2020_table_3:row8:col1', 'Ellinger_2020_table_3:row9:col1', 'Ellinger_2020_table_3:row10:col1', 'Ellinger_2020_table_3:row11:col1', 'Ellinger_2020_table_3:row12:col1', 'Ellinger_2020_table_3:row13:col1', 'Ellinger_2020_table_3:row14:col1', 'Ellinger_2020_table_3:row15:col1', 'Ellinger_2020_table_3:row16:col1', 'Ellinger_2020_table_3:row17:col1', 'Ellinger_2020_table_3:row18:col1', 'Ellinger_2020_table_3:row19:col1', 'Ellinger_2020_table_3:row20:col1', 'Ellinger_2020_table_3:row21:col1', 'Ellinger_2020_table_3:row22:col1', 'Ellinger_2020_table_3:row23:col1'])
- unit_dimension_mismatch: 'Cmax (µmol/L)' → Q32 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Cmax (µmol/L)' left out of the parameters: its unit 'µmol/L' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped duplicate Q56 ('t1/2e (h)', value '1.74') — already have one for this compound
- unit_dimension_mismatch: 'tAUC (µmol/L × h)' → Q19 (unit '[substance] * [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'tAUC (µmol/L × h)' left out of the parameters: its unit 'µmol/L × h' cannot be Q19 (AUCt) — see dimension_conflicts
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=epicatechin
- amount-only peripheral compartment: a peripheral output rate (kout_peripheral) is present with no reported volume — model its AMOUNT; concentration is not identifiable without an assumed volume
- base model from table(s) without population columns (Ellinger_2020:results_prose, Ellinger_2020_table_3); populations alc (n = 11), nalc (n = 12) kept as separate records
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 3 PubChem candidate(s) is 'epicatechin' (LLM) — left in mass units
- molar mass: none found for 'epicatechin' — its concentrations stay mass-only

**Extraction notes:**
- transposed table Ellinger_2020_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (216 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.3 (3/10 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].value` | 61 | 78 | mismatch |
| `gpt-oss-120b` | `parameters[k2]` | 0.40 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2a].value` | 0.37 | 0.73 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2e]` |  | 2.04 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmax].value` | 1.07 | 0.95 | mismatch |
| `gpt-oss-120b` | `parameters[vhyp/fabs].value` | 154 | 211 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | cocoa beverages | epicatechin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Ellinger_2020_table_3:row0:col9', 'Ellinger_2020_table_3:row1:col9', 'Ellinger_2020_table_3:row2:col9', 'Ellinger_2020_table_3:row3:col9', 'Ellinger_2020_table_3:row4:col9', 'Ellinger_2020_table_3:row5:col9', 'Ellinger_2020_table_3:row6:col9', 'Ellinger_2020_table_3:row7:col9', 'Ellinger_2020_table_3:row8:col9', 'Ellinger_2020_table_3:row9:col9', 'Ellinger_2020_table_3:row10:col9', 'Ellinger_2020_table_3:row11:col9', 'Ellinger_2020_table_3:row12:col9', 'Ellinger_2020_table_3:row13:col9', 'Ellinger_2020_table_3:row14:col9', 'Ellinger_2020_table_3:row15:col9', 'Ellinger_2020_table_3:row16:col9', 'Ellinger_2020_table_3:row17:col9', 'Ellinger_2020_table_3:row18:col9', 'Ellinger_2020_table_3:row19:col9', 'Ellinger_2020_table_3:row20:col9', 'Ellinger_2020_table_3:row21:col9', 'Ellinger_2020_table_3:row22:col9', 'Ellinger_2020_table_3:row23:col9'] |
| C5_dimension_Q346 | pass | 1 / [time] |  | ['Ellinger_2020_table_3:row0:col2', 'Ellinger_2020_table_3:row1:col2', 'Ellinger_2020_table_3:row2:col2', 'Ellinger_2020_table_3:row3:col2', 'Ellinger_2020_table_3:row4:col2', 'Ellinger_2020_table_3:row5:col2', 'Ellinger_2020_table_3:row6:col2', 'Ellinger_2020_table_3:row7:col2', 'Ellinger_2020_table_3:row8:col2', 'Ellinger_2020_table_3:row9:col2', 'Ellinger_2020_table_3:row10:col2', 'Ellinger_2020_table_3:row11:col2', 'Ellinger_2020_table_3:row12:col2', 'Ellinger_2020_table_3:row13:col2', 'Ellinger_2020_table_3:row14:col2', 'Ellinger_2020_table_3:row15:col2', 'Ellinger_2020_table_3:row16:col2', 'Ellinger_2020_table_3:row17:col2', 'Ellinger_2020_table_3:row18:col2', 'Ellinger_2020_table_3:row19:col2', 'Ellinger_2020_table_3:row20:col2', 'Ellinger_2020_table_3:row21:col2', 'Ellinger_2020_table_3:row22:col2', 'Ellinger_2020_table_3:row23:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Ellinger_2020_table_3:row0:col4', 'Ellinger_2020_table_3:row1:col4', 'Ellinger_2020_table_3:row2:col4', 'Ellinger_2020_table_3:row3:col4', 'Ellinger_2020_table_3:row4:col4', 'Ellinger_2020_table_3:row5:col4', 'Ellinger_2020_table_3:row6:col4', 'Ellinger_2020_table_3:row7:col4', 'Ellinger_2020_table_3:row8:col4', 'Ellinger_2020_table_3:row9:col4', 'Ellinger_2020_table_3:row10:col4', 'Ellinger_2020_table_3:row11:col4', 'Ellinger_2020_table_3:row12:col4', 'Ellinger_2020_table_3:row13:col4', 'Ellinger_2020_table_3:row14:col4', 'Ellinger_2020_table_3:row15:col4', 'Ellinger_2020_table_3:row16:col4', 'Ellinger_2020_table_3:row17:col4', 'Ellinger_2020_table_3:row18:col4', 'Ellinger_2020_table_3:row19:col4', 'Ellinger_2020_table_3:row20:col4', 'Ellinger_2020_table_3:row21:col4', 'Ellinger_2020_table_3:row22:col4', 'Ellinger_2020_table_3:row23:col4'] |
| C5_dimension_Q59 | pass | [time] |  | ['Ellinger_2020_table_3:row0:col5', 'Ellinger_2020_table_3:row1:col5', 'Ellinger_2020_table_3:row2:col5', 'Ellinger_2020_table_3:row3:col5', 'Ellinger_2020_table_3:row4:col5', 'Ellinger_2020_table_3:row5:col5', 'Ellinger_2020_table_3:row6:col5', 'Ellinger_2020_table_3:row7:col5', 'Ellinger_2020_table_3:row8:col5', 'Ellinger_2020_table_3:row9:col5', 'Ellinger_2020_table_3:row10:col5', 'Ellinger_2020_table_3:row11:col5', 'Ellinger_2020_table_3:row12:col5', 'Ellinger_2020_table_3:row13:col5', 'Ellinger_2020_table_3:row14:col5', 'Ellinger_2020_table_3:row15:col5', 'Ellinger_2020_table_3:row16:col5', 'Ellinger_2020_table_3:row17:col5', 'Ellinger_2020_table_3:row18:col5', 'Ellinger_2020_table_3:row19:col5', 'Ellinger_2020_table_3:row20:col5', 'Ellinger_2020_table_3:row21:col5', 'Ellinger_2020_table_3:row22:col5', 'Ellinger_2020_table_3:row23:col5'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Ellinger_2020_table_3:row0:col8', 'Ellinger_2020_table_3:row1:col8', 'Ellinger_2020_table_3:row2:col8', 'Ellinger_2020_table_3:row3:col8', 'Ellinger_2020_table_3:row4:col8', 'Ellinger_2020_table_3:row5:col8', 'Ellinger_2020_table_3:row6:col8', 'Ellinger_2020_table_3:row7:col8', 'Ellinger_2020_table_3:row8:col8', 'Ellinger_2020_table_3:row9:col8', 'Ellinger_2020_table_3:row10:col8', 'Ellinger_2020_table_3:row11:col8', 'Ellinger_2020_table_3:row12:col8', 'Ellinger_2020_table_3:row13:col8', 'Ellinger_2020_table_3:row14:col8', 'Ellinger_2020_table_3:row15:col8', 'Ellinger_2020_table_3:row16:col8', 'Ellinger_2020_table_3:row17:col8', 'Ellinger_2020_table_3:row18:col8', 'Ellinger_2020_table_3:row19:col8', 'Ellinger_2020_table_3:row20:col8', 'Ellinger_2020_table_3:row21:col8', 'Ellinger_2020_table_3:row22:col8', 'Ellinger_2020_table_3:row23:col8'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 61 L/h | ['Ellinger_2020_table_3:row0:col9', 'Ellinger_2020_table_3:row1:col9', 'Ellinger_2020_table_3:row2:col9', 'Ellinger_2020_table_3:row3:col9', 'Ellinger_2020_table_3:row4:col9', 'Ellinger_2020_table_3:row5:col9', 'Ellinger_2020_table_3:row6:col9', 'Ellinger_2020_table_3:row7:col9', 'Ellinger_2020_table_3:row8:col9', 'Ellinger_2020_table_3:row9:col9', 'Ellinger_2020_table_3:row10:col9', 'Ellinger_2020_table_3:row11:col9', 'Ellinger_2020_table_3:row12:col9', 'Ellinger_2020_table_3:row13:col9', 'Ellinger_2020_table_3:row14:col9', 'Ellinger_2020_table_3:row15:col9', 'Ellinger_2020_table_3:row16:col9', 'Ellinger_2020_table_3:row17:col9', 'Ellinger_2020_table_3:row18:col9', 'Ellinger_2020_table_3:row19:col9', 'Ellinger_2020_table_3:row20:col9', 'Ellinger_2020_table_3:row21:col9', 'Ellinger_2020_table_3:row22:col9', 'Ellinger_2020_table_3:row23:col9'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 154 L | ['Ellinger_2020_table_3:row0:col8', 'Ellinger_2020_table_3:row1:col8', 'Ellinger_2020_table_3:row2:col8', 'Ellinger_2020_table_3:row3:col8', 'Ellinger_2020_table_3:row4:col8', 'Ellinger_2020_table_3:row5:col8', 'Ellinger_2020_table_3:row6:col8', 'Ellinger_2020_table_3:row7:col8', 'Ellinger_2020_table_3:row8:col8', 'Ellinger_2020_table_3:row9:col8', 'Ellinger_2020_table_3:row10:col8', 'Ellinger_2020_table_3:row11:col8', 'Ellinger_2020_table_3:row12:col8', 'Ellinger_2020_table_3:row13:col8', 'Ellinger_2020_table_3:row14:col8', 'Ellinger_2020_table_3:row15:col8', 'Ellinger_2020_table_3:row16:col8', 'Ellinger_2020_table_3:row17:col8', 'Ellinger_2020_table_3:row18:col8', 'Ellinger_2020_table_3:row19:col8', 'Ellinger_2020_table_3:row20:col8', 'Ellinger_2020_table_3:row21:col8', 'Ellinger_2020_table_3:row22:col8', 'Ellinger_2020_table_3:row23:col8'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcianidanol%5D%20Cianidanol_Ellinger2020_reference&amp;body=Drug%3A%20cianidanol%0ARecord%3A%20Cianidanol_Ellinger2020_reference%0APaper%3A%20Ellinger_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cianidanol%2FCianidanol_Ellinger2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 21:50 UTC</sub>
