<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Coumarin&quot;,&quot;href&quot;:&quot;drugs/toxin_coumarin/&quot;},{&quot;label&quot;:&quot;Mielke_2012 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Coumarin — `Coumarin_Mielke2012_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record was rejected because Cmax and AUC units are mass per kilogram rather than concentration, and the paper lacks kinetic parameters.

<div class="pk-model-meta" hidden drug="Coumarin" model-id="Coumarin_Mielke2012_reference" status="rejected" stale="false" population="adults exposed to coumarin via cosmetic products" measured-compound="Coumarin" parameterization="mechanistic" topology="1C"></div>

## Citation
Mielke H, Gundert-Remy U. Physiologically based toxicokinetic modelling as a tool to support risk assessment: three case studies. Journal of toxicology 2012:359471 (2012).
  ·  DOI: [10.1155/2012/359471](https://doi.org/10.1155/2012/359471)

## Population and dosing

**Population:** adults exposed to coumarin via cosmetic products · condition cosmetic product exposure · age group adult.

**Dosing:** 0.1 mg/kg bw, dermal.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_coumarin t1_2ka_coumarin cmax_coumarin auc_coumarin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Dose fraction which is absorbed | Fab | 1.0 |  |
| Absorption half-life (min) | t1/2ka | 20 | min |
| C max⁡ liver (μg/kg) | Cmax | 3.6 | μg/kg |
| AUC liver (μg/kg × h) | AUC | 1.8 | μg/kg × h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_coumarin/Coumarin_Mielke2012_reference/Coumarin_Mielke2012_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because Cmax and AUC units are mass per kilogram rather than concentration, and the paper lacks kinetic parameters.**

The Cmax and AUC values for coumarin are reported in μg/kg and μg/kg × h, which are mass per kilogram units rather than volumetric concentration units required for the model. Additionally, the source paper is an exposure study that does not provide half-life, clearance, or volume parameters necessary for pharmacokinetic modeling. Extracted — coumarin: Fab 1, t1/2ka 20 min, Cmax 3.6 μg/kg, AUC 1.8 μg/kg × h.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Dose fraction which is absorbed | `Q40` · Fab | 1.0 |  | 1 |  |  | llm (0.6) | Mielke_2012_table_5:row0:col2, Mielke_2012_table_5:row1:col2, Mielke_2012_table_5:row2:col2 |
| Absorption half-life (min) | `Q95` · t1/2ka | 20 | min | 1200 | s | min | half_life_rule (0.95) | Mielke_2012_table_5:row0:col3, Mielke_2012_table_5:row1:col3, Mielke_2012_table_5:row2:col3 |
| C max⁡ liver (μg/kg) | `Q32` · Cmax | 3.6 | μg/kg |  |  | µg/kg | llm (0.6) | Mielke_2012_table_5:row0:col4, Mielke_2012_table_5:row1:col4, Mielke_2012_table_5:row2:col4 |
| AUC liver (μg/kg × h) | `Q88` · AUC | 1.8 | μg/kg × h |  |  | µg/(h·kg) | llm_confirmed (0.6) | Mielke_2012_table_5:row0:col5, Mielke_2012_table_5:row1:col5, Mielke_2012_table_5:row2:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'C max\u2061 liver (μg/kg)' → Q32 (unit '[mass]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC liver (μg/kg × h)' → Q88 (unit '[mass] * [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'C max\u2061 blood (μg/kg)' → Q32 (unit '[mass]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q32 ('C max\u2061 blood (μg/kg)', value '3.1') — already have one for this compound
- unit_dimension_mismatch: 'AUC blood (μg/kg × h)' → Q88 (unit '[mass] * [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q88 ('AUC blood (μg/kg × h)', value '32') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Coumarin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- base model from table(s) without population columns (Mielke_2012:other_prose, Mielke_2012_table_5); populations 0.97**, 4.2**, 50 (tdi)**, dermal oral kept as separate records
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 3, 5
- table Mielke_2012_table_3: missing_label
- table Mielke_2012_table_3: ragged_grid
- transposed table Mielke_2012_table_3: logical view retains original source coordinates
- transposed table Mielke_2012_table_5: logical view retains original source coordinates

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | μg/kg ([mass]) | ['Mielke_2012_table_5:row0:col4', 'Mielke_2012_table_5:row1:col4', 'Mielke_2012_table_5:row2:col4'] |
| C5_dimension_Q88 | fail | [mass] * [time] / [length] ** 3 | μg/kg × h ([mass] * [time]) | ['Mielke_2012_table_5:row0:col5', 'Mielke_2012_table_5:row1:col5', 'Mielke_2012_table_5:row2:col5'] |
| C5_dimension_Q95 | pass | [time] |  | ['Mielke_2012_table_5:row0:col3', 'Mielke_2012_table_5:row1:col3', 'Mielke_2012_table_5:row2:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoumarin%5D%20Coumarin_Mielke2012_reference&amp;body=Drug%3A%20coumarin%0ARecord%3A%20Coumarin_Mielke2012_reference%0APaper%3A%20Mielke_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_coumarin%2FCoumarin_Mielke2012_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 21:57 UTC</sub>
