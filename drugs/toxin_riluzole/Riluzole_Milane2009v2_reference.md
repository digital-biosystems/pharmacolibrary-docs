<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Riluzole&quot;,&quot;href&quot;:&quot;drugs/toxin_riluzole/&quot;},{&quot;label&quot;:&quot;Milane_2009_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Riluzole_Perdigo2019_reference&quot;,&quot;label&quot;:&quot;Perdig\u00e3o_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_riluzole/Riluzole_Perdigo2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Riluzole_Nguyen2021_reference&quot;,&quot;label&quot;:&quot;Nguyen_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_riluzole/Riluzole_Nguyen2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Riluzole — `Riluzole_Milane2009v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The record was rejected because it lacks essential pharmacokinetic parameters such as half-life, volume, or clearance, providing only exposure metrics like Cmax, Tmax, and AUC.

<div class="pk-model-meta" hidden drug="Riluzole" model-id="Riluzole_Milane2009v2_reference" status="rejected" stale="false" population="CF1 mice" measured-compound="Riluzole" parameterization="mechanistic" topology="1C"></div>

## Citation
Milane A, Tortolano L, Fernandez C, Bensimon G, Meininger V, Farinotti R. Brain and plasma riluzole pharmacokinetics: effect of minocycline combination. Journal of pharmacy & pharmaceutical sciences : a publication of the Canadian Society for Pharmaceutical Sciences, Societe canadienne des sciences pharmaceutiques 12(2):209–217 (2009).
  ·  DOI: [10.18433/j36c78](https://doi.org/10.18433/j36c78)

## Population and dosing

**Population:** CF1 mice · condition healthy · age group adult.

**Dosing:** 350, 700, 1400 mg, other, single.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_riluzole tmax_riluzole auct_riluzole kabs_riluzole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (µg/ml) | Cmax | 2.5 | µg/ml |
| Tmax (min) | tmax | 5 | min |
| AUC0-t (µg/ml*min) | AUCt | 591 | µg/ml*min |
| ka | kabs | 5.0 | /h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_riluzole/Riluzole_Milane2009v2_reference/Riluzole_Milane2009v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because it lacks essential pharmacokinetic parameters such as half-life, volume, or clearance, providing only exposure metrics like Cmax, Tmax, and AUC.**

The model contains only descriptive exposure metrics for Riluzole: a Cmax of 2.5 µg/ml, a Tmax of 5 min, and an AUC of 591 µg/ml*min. Although an absorption rate constant (kabs) of 5.0 /h is present, the record is missing the disposition parameters required for a mechanistic model, specifically any elimination half-life, volume of distribution, or clearance values. Consequently, the dataset is classified as an exposure or outcome paper rather than a source for kinetic model construction. Extracted — riluzole: Cmax 2.5 µg/ml, tmax 5 min, AUCt 591 µg/ml*min, kabs 5 /h.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (µg/ml) | `Q32` · Cmax | 2.5 | µg/ml | 0.0025 | kg/m3 | µg/ml | exact (1) | Milane_2009_2_table_2:row0:col2, Milane_2009_2_table_2:row0:col3, Milane_2009_2_table_2:row0:col4, Milane_2009_2_table_2:row0:col5 |
| Tmax (min) | `Q56` · tmax | 5 | min | 300 | s | min | exact (1) | Milane_2009_2_table_2:row1:col2, Milane_2009_2_table_2:row1:col3, Milane_2009_2_table_2:row1:col4, Milane_2009_2_table_2:row1:col5, Milane_2009_2_table_2:row4:col2, Milane_2009_2_table_2:row4:col3, Milane_2009_2_table_2:row4:col4, Milane_2009_2_table_2:row4:col5 |
| AUC0-t (µg/ml*min) | `Q19` · AUCt | 591 | µg/ml*min | 35.46 | kg*s/m3 | µg/(min·ml) | exact (1) | Milane_2009_2_table_2:row2:col2, Milane_2009_2_table_2:row2:col3, Milane_2009_2_table_2:row2:col4, Milane_2009_2_table_2:row2:col5 |
| ka | `Q49` · kabs | 5.0 | /h | 0.001389 | 1/s | 1/h | review_gapfill (0.7) | Nguyen_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Cmax (µg/g)' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q32 ('Cmax (µg/g)', value '12.5') — already have one for this compound
- unit_dimension_mismatch: 'AUC0-t (µg/g*min)' → Q19 (unit '[time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q19 ('AUC0-t (µg/g*min)', value '1749') — already have one for this compound
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 27 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Riluzole
- base model from table(s) without population columns (Milane_2009_2:other_prose, Milane_2009_2_table_2, tab_0:footnote); populations cf1 mdr1a (+/+) mice, cf1 mdr1a (-/-) mice kept as separate records
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Nguyen_2021's review values (primary lacked it)

**Extraction notes:**
- table Milane_2009_2_table_1: missing_label
- companion parameter table 2 transcribed (24 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Milane_2009_2_table_2:row2:col2', 'Milane_2009_2_table_2:row2:col3', 'Milane_2009_2_table_2:row2:col4', 'Milane_2009_2_table_2:row2:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Milane_2009_2_table_2:row0:col2', 'Milane_2009_2_table_2:row0:col3', 'Milane_2009_2_table_2:row0:col4', 'Milane_2009_2_table_2:row0:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Nguyen_2021:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['Milane_2009_2_table_2:row1:col2', 'Milane_2009_2_table_2:row1:col3', 'Milane_2009_2_table_2:row1:col4', 'Milane_2009_2_table_2:row1:col5', 'Milane_2009_2_table_2:row4:col2', 'Milane_2009_2_table_2:row4:col3', 'Milane_2009_2_table_2:row4:col4', 'Milane_2009_2_table_2:row4:col5'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Briluzole%5D%20Riluzole_Milane2009v2_reference&amp;body=Drug%3A%20riluzole%0ARecord%3A%20Riluzole_Milane2009v2_reference%0APaper%3A%20Milane_2009_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_riluzole%2FRiluzole_Milane2009v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 13:52 UTC</sub>
