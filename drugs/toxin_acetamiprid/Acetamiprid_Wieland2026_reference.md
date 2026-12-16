<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Acetamiprid&quot;,&quot;href&quot;:&quot;drugs/toxin_acetamiprid/&quot;},{&quot;label&quot;:&quot;Wieland_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Acetamiprid_Wrobel2023_reference&quot;,&quot;label&quot;:&quot;Wrobel_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_acetamiprid/Acetamiprid_Wrobel2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Acetamiprid — `Acetamiprid_Wieland2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The acetamiprid-N-desmethyl metabolite compartment is orphaned because the metabolic formation link from the parent drug was not extracted.

<div class="pk-model-meta" hidden drug="Acetamiprid" model-id="Acetamiprid_Wieland2026_reference" status="rejected" stale="false" population="volunteers" measured-compound="Acetamiprid" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Wieland NC, Noorlander A, Zwartsen A, Greupink R, Graumans MHF, Mol H et al. Integrated human toxicokinetics of acetamiprid using urine, blood, and feces data in physiologically-based kinetic modelling for reverse dosimetry. Archives of toxicology 100(9):3961–3976 (2026).
  ·  DOI: [10.1007/s00204-026-04459-z](https://doi.org/10.1007/s00204-026-04459-z)

## Population and dosing

**Population:** volunteers · condition controlled volunteer setting · age group adult · n = 4.

**Dosing:** 0.025, 0.1 mg/kg and mg, oral and transdermal, single.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_acetamiprid v2_acetamiprid v3_acetamiprid kabs_acetamiprid tmax_acetamiprid cmax_acetamiprid t1_2z_acetamiprid t1_2z_acetamiprid_n_desmethyl tmax_acetamiprid_n_desmethyl cmax_acetamiprid_n_desmethyl"></div>

| label | parameter | value | unit |
|---|---|---|---|
| V1 | V1 | 4.95 | L |
| V2 | V2 | 2.82 | L |
| V3 | V3 | 6.44 | L |
| Ka | kabs | 25 | 1/h |
| ACE / Tmaxplasma(h) | tmax | 0.8 | h |
| ACE / Cmaxplasma(µg/L) | Cmax | 16 | µg/L |
| ACE / T1/2plasma (h) | t1/2z | 2.2 | h |
| ACE-DEM / T1/2 urine(h) | t1/2z | 8.7 | h |
| ACE-DEM / Tmaxplasma(h) | tmax | 8.0 | h |
| ACE-DEM / Cmaxplasma(µg/L) | Cmax | 32 | µg/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_acetamiprid/Acetamiprid_Wieland2026_reference/Acetamiprid_Wieland2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.429). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The acetamiprid-N-desmethyl metabolite compartment is orphaned because the metabolic formation link from the parent drug was not extracted.**

The structure defines a parent-metabolite relationship, but the record lacks a link connecting the acetamiprid compartment to the acetamiprid-N-desmethyl compartment. Consequently, the metabolite is considered unreachable from the dose. The second reader disagreed with the presence of the metabolic link, supporting the orphaned status. Extracted — acetamiprid: V1 4.95 L, V2 2.82 L, V3 6.44 L, kabs 25 1/h, tmax 0.8 h, Cmax 16 µg/L, t1/2z 2.2 h; Acetamiprid-N-desmethyl: t1/2z 8.7 h, tmax 8 h, Cmax 32 µg/L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has acetamiprid → acetamiprid-n-desmethyl (metabolism), the second reading none; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| V1 | `Q63` · V1 | 4.95 | L | 0.00495 | m3 | L | exact (1) | Tab3:row2:col1, Tab3:row2:col2, Tab3:row2:col3, Tab3:row2:col4 |
| V2 | `Q64` · V2 | 2.82 | L | 0.00282 | m3 | L | exact (1) | Tab3:row3:col1, Tab3:row3:col2, Tab3:row3:col3, Tab3:row3:col4 |
| V3 | `Q77` · V3 | 6.44 | L | 0.00644 | m3 | L | exact (1) | Tab3:row4:col1, Tab3:row4:col2, Tab3:row4:col3, Tab3:row4:col4 |
| Ka | `Q49` · kabs | 25 | 1/h | 0.006944 | 1/s | 1/h | exact (1) | Wieland_2026_table_2:row1:col1, Wieland_2026_table_2:row2:col1, Wieland_2026_table_2:row3:col1, Wieland_2026_table_2:row4:col1, Wieland_2026_table_2:row5:col1 |
| ACE / Tmaxplasma(h) | `Q56` · tmax | 0.8 | h | 2880 | s | h | llm (0.6) | Wieland_2026_table_2:row1:col2, Wieland_2026_table_2:row2:col2, Wieland_2026_table_2:row3:col2, Wieland_2026_table_2:row4:col2, Wieland_2026_table_2:row5:col2 |
| ACE / Cmaxplasma(µg/L) | `Q32` · Cmax | 16 | µg/L | 1.6e-05 | kg/m3 | µg/l | llm (0.6) | Wieland_2026_table_2:row1:col3, Wieland_2026_table_2:row2:col3, Wieland_2026_table_2:row3:col3, Wieland_2026_table_2:row4:col3, Wieland_2026_table_2:row5:col3 |
| ACE / T1/2plasma (h) | `Q57` · t1/2z | 2.2 | h | 7920 | s | h | llm (0.6) | Wieland_2026_table_2:row1:col4, Wieland_2026_table_2:row2:col4, Wieland_2026_table_2:row3:col4, Wieland_2026_table_2:row4:col4, Wieland_2026_table_2:row5:col4 |
| ACE-DEM / T1/2 urine(h) | `Q57` · t1/2z | 8.7 | h | 3.132e+04 | s | h | llm_confirmed (0.6) | Wieland_2026_table_2:row1:col6, Wieland_2026_table_2:row3:col6, Wieland_2026_table_2:row4:col6, Wieland_2026_table_2:row5:col6 |
| ACE-DEM / Tmaxplasma(h) | `Q56` · tmax | 8.0 | h | 2.88e+04 | s | h | llm (0.6) | Wieland_2026_table_2:row1:col7, Wieland_2026_table_2:row2:col7, Wieland_2026_table_2:row3:col7, Wieland_2026_table_2:row4:col7, Wieland_2026_table_2:row5:col7 |
| ACE-DEM / Cmaxplasma(µg/L) | `Q32` · Cmax | 32 | µg/L | 3.2e-05 | kg/m3 | µg/l | llm (0.6) | Wieland_2026_table_2:row1:col8, Wieland_2026_table_2:row2:col8, Wieland_2026_table_2:row3:col8, Wieland_2026_table_2:row4:col8, Wieland_2026_table_2:row5:col8 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Average deviation' — extend the ontology if this is a real PK parameter (source ['Tab3:row5:col2', 'Tab3:row5:col3', 'Tab3:row5:col4'])
- dropped duplicate Q57 ('ACE / T1/2 urine(h)', value '8.7') — already have one for this compound
- dropped duplicate Q57 ('ACE-DEM / T1/2 plasma (h)', value '51') — already have one for this compound
- dropped duplicate Q57 ('ACE-DEM / T1/2urine(h)', value '28') — already have one for this compound
- implicit units: 'V1' → L (from the popPK convention: 'The parameter is a volume of distribution (V1). In population pharmacokinetic models, volumes of distribution are conven')
- implicit units: 'V2' → L (from the popPK convention: 'The parameter is a volume of distribution (V2). In population pharmacokinetic models, volumes of distribution are conven')
- implicit units: 'V3' → L (from the popPK convention: 'The parameter is a volume of distribution (V3). In population pharmacokinetic models, volumes of distribution are conven')
- implicit units: 'Ka' → 1/h (from the paper text: "The table caption for Table 2 explicitly states: 'Ka, absorption coefficient (h−1)'. Additionally, the paper text mentio")
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q63 (V1); Q64 (V2)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Acetamiprid
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 14/14 row label(s) assigned, 5 linked by role; re-tagged parent→Acetamiprid-N-desmethyl ×23
- molar mass: none found for 'Acetamiprid' — its concentrations stay mass-only
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- transposed table Wieland_2026_table_2: logical view retains original source coordinates
- companion parameter table 2 transcribed (47 record(s))
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.429 (6/14 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['acetamiprid', 'acetamiprid-n-desmethyl', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[ace / cmaxplasma]` | 16 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ace / t1/2plasma]` | 2.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ace / tmaxplasma]` | 0.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ace-dem / cmaxplasma]` | 32 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ace-dem / t1/2 urine]` | 8.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ace-dem / tmaxplasma]` | 8.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 25 |  | only_one_extracted |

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
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Wieland_2026_table_2:row1:col3', 'Wieland_2026_table_2:row2:col3', 'Wieland_2026_table_2:row3:col3', 'Wieland_2026_table_2:row4:col3', 'Wieland_2026_table_2:row5:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Wieland_2026_table_2:row1:col8', 'Wieland_2026_table_2:row2:col8', 'Wieland_2026_table_2:row3:col8', 'Wieland_2026_table_2:row4:col8', 'Wieland_2026_table_2:row5:col8'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Wieland_2026_table_2:row1:col1', 'Wieland_2026_table_2:row2:col1', 'Wieland_2026_table_2:row3:col1', 'Wieland_2026_table_2:row4:col1', 'Wieland_2026_table_2:row5:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Wieland_2026_table_2:row1:col2', 'Wieland_2026_table_2:row2:col2', 'Wieland_2026_table_2:row3:col2', 'Wieland_2026_table_2:row4:col2', 'Wieland_2026_table_2:row5:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Wieland_2026_table_2:row1:col7', 'Wieland_2026_table_2:row2:col7', 'Wieland_2026_table_2:row3:col7', 'Wieland_2026_table_2:row4:col7', 'Wieland_2026_table_2:row5:col7'] |
| C5_dimension_Q57 | pass | [time] |  | ['Wieland_2026_table_2:row1:col4', 'Wieland_2026_table_2:row2:col4', 'Wieland_2026_table_2:row3:col4', 'Wieland_2026_table_2:row4:col4', 'Wieland_2026_table_2:row5:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Wieland_2026_table_2:row1:col6', 'Wieland_2026_table_2:row3:col6', 'Wieland_2026_table_2:row4:col6', 'Wieland_2026_table_2:row5:col6'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab3:row2:col1', 'Tab3:row2:col2', 'Tab3:row2:col3', 'Tab3:row2:col4'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab3:row3:col1', 'Tab3:row3:col2', 'Tab3:row3:col3', 'Tab3:row3:col4'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Tab3:row4:col1', 'Tab3:row4:col2', 'Tab3:row4:col3', 'Tab3:row4:col4'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.95 L | ['Tab3:row2:col1', 'Tab3:row2:col2', 'Tab3:row2:col3', 'Tab3:row2:col4'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.82 L | ['Tab3:row3:col1', 'Tab3:row3:col2', 'Tab3:row3:col3', 'Tab3:row3:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacetamiprid%5D%20Acetamiprid_Wieland2026_reference&amp;body=Drug%3A%20acetamiprid%0ARecord%3A%20Acetamiprid_Wieland2026_reference%0APaper%3A%20Wieland_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_acetamiprid%2FAcetamiprid_Wieland2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 02:47 UTC</sub>
