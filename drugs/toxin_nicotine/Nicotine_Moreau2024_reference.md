<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nicotine&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/&quot;},{&quot;label&quot;:&quot;Moreau_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nicotine_Kovar2020_reference&quot;,&quot;label&quot;:&quot;Kovar_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/Nicotine_Kovar2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kovar_2020_HR&quot;,&quot;label&quot;:&quot;Kovar_2020 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Kovar_2020_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rostami_2022_2_HR&quot;,&quot;label&quot;:&quot;Rostami_2022_2 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Rostami_2022_2_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nicotine — `Nicotine_Moreau2024_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Nicotine intrinsic clearance of 128.5 and distribution volume of 250.0 mL were rejected as physiologically implausible magnitudes.

<div class="pk-model-meta" hidden drug="Nicotine" model-id="Nicotine_Moreau2024_reference" status="rejected" stale="false" population="adult male" measured-compound="Nicotine" parameterization="mechanistic" topology="retention"></div>

## Citation
Moreau M, Simms L, Andersen ME, Trelles Sticken E, Wieczorek R, Pour SJ et al. Use of quantitative in vitro to in vivo extrapolation (QIVIVE) for the assessment of non-combustible next-generation product aerosols. Frontiers in toxicology 6:1373325 (2024).
  ·  DOI: [10.3389/ftox.2024.1373325](https://doi.org/10.3389/ftox.2024.1373325)

## Population and dosing

**Population:** adult male · condition healthy · age group adult · n = 96.

**Dosing:** 1.2, 12 mg, inhaled, single.

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_nicotine vnorm_nicotine fu_nicotine clr_nicotine clint_nicotine fab_nicotine t1_2z_nicotine v_nicotine kabs_nicotine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| QALVC | equation variable | 0.0067 |  |
| VVC | Vnorm | 0.0427 | L |
| Fu | fu | 0.95 |  |
| CLr | CLR | 4.25 | L/h |
| CLint | CLint | 128.5 |  |
| FURT | Fab | 0.014 |  |
| half-life | t1/2z | 2 | h |
| V mr | V | 250.0 | mL |
| Ka (h−1) | kabs | 1.55 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nicotine/Nicotine_Moreau2024_reference/Nicotine_Moreau2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.412). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Nicotine intrinsic clearance of 128.5 and distribution volume of 250.0 mL were rejected as physiologically implausible magnitudes.**

The clearance-to-volume ratio failed physiological plausibility checks due to the extreme magnitude of these specific parameter values. A second reader disputed the intrinsic clearance value, citing 63 instead of 128.5, and questioned the extraction of the 2 h half-life. The record also omitted pulmonary absorption and mucosal epithelial parameters that the second reader identified in the source. Extracted — nicotine: Vnorm 0.0427 L, fu 0.95, CLR 4.25 L/h, CLint 128, Fab 0.014, t1/2z 2 h, V 250 mL, kabs 1.55 h−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[clint].value`: this record has 128.5, the second reading 63; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| QALVC | `Q900` · equation variable | 0.0067 |  | 0.0067 |  |  | llm (0.6) | Moreau_2024_table_2:row5:col2 |
| VVC | `Q352` · Vnorm | 0.0427 | L | 4.27e-05 | m3 | L | llm (0.6) | Moreau_2024_table_2:row8:col2 |
| Fu | `Q46` · fu | 0.95 |  | 0.95 |  |  | exact (1) | Moreau_2024_table_2:row29:col2 |
| CLr | `Q26` · CLR | 4.25 | L/h | 1.181e-06 | m3/s | L/h | exact (1) | Moreau_2024_table_2:row30:col2 |
| CLint | `Q3` · CLint | 128.5 |  |  |  |  | exact (1) | Moreau_2024_table_2:row31:col2, Moreau_2024_table_2:row31:col3 |
| FURT | `Q40` · Fab | 0.014 |  | 0.014 |  |  | llm (0.6) | Moreau_2024_table_2:row32:col2 |
| half-life | `Q57` · t1/2z | 2 | h | 7200 | s | h | half_life_rule (0.95) | Moreau_2024:prose |
| V mr | `Q61` · V | 250.0 | mL | 0.00025 | m3 | L | review_gapfill (0.7) | Ho_2024:review |
| Ka (h−1) | `Q49` · kabs | 1.55 | h−1 | 0.0004306 | 1/s | 1/h | review_gapfill (0.7) | Olsson_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'puff interval/volume/profile' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'dilution factor 1/x' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'number of sticks/devices per run' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'runs' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'puffs per run' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'final puff number applied ( a )' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '1R6F' — extend the ontology if this is a real PK parameter (source ['T1:row1:col1', 'T1:row1:col2', 'T1:row1:col3', 'T1:row1:col4'])
- dropped unlinked row (NIL): 'HTP' — extend the ontology if this is a real PK parameter (source ['T1:row2:col1', 'T1:row2:col2', 'T1:row2:col3', 'T1:row2:col4', 'T1:row2:col5', 'T1:row2:col6'])
- dropped unlinked row (NIL): 'BW' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row0:col2'])
- dropped unlinked row (NIL): 'QC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row1:col2'])
- dropped unlinked row (NIL): 'QLC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row2:col2'])
- dropped unlinked row (NIL): 'QURTC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row3:col2'])
- dropped unlinked row (NIL): 'QTBC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row4:col2'])
- dropped unlinked row (NIL): 'VLC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row6:col2'])
- dropped unlinked row (NIL): 'VARTC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row7:col2'])
- dropped unlinked row (NIL): 'SAURT' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row9:col2'])
- dropped unlinked row (NIL): 'SATB' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row10:col2'])
- dropped unlinked row (NIL): 'SATA' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row11:col2'])
- dropped unlinked row (NIL): 'SAPULM' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row12:col2'])
- dropped unlinked row (NIL): 'TMUCepithURT' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row13:col2'])
- dropped unlinked row (NIL): 'TMUCepithTB' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row14:col2'])
- dropped unlinked row (NIL): 'TMUCepithTA' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row15:col2'])
- dropped duplicate Q900 ('TMUCepithPULM', value '0.0005') — already have one for this compound
- dropped unlinked row (NIL): 'TURT' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row17:col2'])
- dropped unlinked row (NIL): 'TTB' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row18:col2'])
- dropped unlinked row (NIL): 'TTA' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row19:col2'])
- dropped unlinked row (NIL): 'TV' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row20:col2'])
- dropped unlinked row (NIL): 'DS' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row21:col2'])
- dropped unlinked row (NIL): 'BR' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row22:col2'])
- dropped unlinked row (NIL): 'DLC' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row23:col2'])
- dropped PD-category row 'PL' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Moreau_2024_table_2:row24:col2', 'Moreau_2024_table_2:row24:col3'])
- dropped unlinked row (NIL): 'PURt' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row25:col2', 'Moreau_2024_table_2:row25:col3'])
- dropped unlinked row (NIL): 'PTB' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row26:col2', 'Moreau_2024_table_2:row26:col3'])
- dropped unlinked row (NIL): 'PALV' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row27:col2', 'Moreau_2024_table_2:row27:col3'])
- dropped duplicate Q900 ('PRB', value '1.48') — already have one for this compound
- dropped unlinked row (NIL): 'FTB' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row33:col2'])
- dropped unlinked row (NIL): 'FPULM' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row34:col2'])
- dropped unlinked row (NIL): 'FVapor' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row35:col2', 'Moreau_2024_table_2:row35:col3'])
- dropped unlinked row (NIL): 'BPR' — extend the ontology if this is a real PK parameter (source ['Moreau_2024_table_2:row36:col2'])
- salvaged Q57 ('half-life'=2) from results prose — parameter table was unreadable
- implicit units: 'VVC' → L (from the popPK convention: "The paper does not state a unit for VVC. The parameter description 'Volume of distribution NORMALIZED to a standard body")
- implicit units: 'CLr' → L/h (from the popPK convention: 'The paper does not state a unit for CLr. It is defined as the renal portion of total clearance. In population PK, cleara')
- implicit units: 'CLint' — the LLM proposed 'L/h', whose dimension does not fit Q3; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nicotine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- toxin: half-life printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- gap-filled Q61 (V) from Ho_2024's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Olsson_2021's review values (primary lacked it)

**Extraction notes:**
- table T1: unparsed_numeric_cell
- table Moreau_2024_table_2: units_need_context
- companion parameter table 2 transcribed (44 record(s))
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 1 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.412 (7/17 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[clint].value` | 128.5 | 63 | mismatch |
| `gpt-oss-120b` | `parameters[fpulm]` |  | 0.1629 | only_one_extracted |
| `gpt-oss-120b` | `parameters[furt].parameter_id` | Q40 | Q43 | mismatch |
| `gpt-oss-120b` | `parameters[fvapor]` |  | 0.0247 | only_one_extracted |
| `gpt-oss-120b` | `parameters[half-life]` | 2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qalvc]` | 0.0067 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qc]` |  | 423.37 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmucepithurt]` |  | 0.006 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vlc]` |  | 0.0197 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vvc]` | 0.0427 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Moreau_2024_table_2:row30:col2'] |
| C5_dimension_Q352 | pass | [length] ** 3 |  | ['Moreau_2024_table_2:row8:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Olsson_2021:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Ho_2024:review'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [mass] / [time] |  | ['Moreau_2024_table_2:row31:col2', 'Moreau_2024_table_2:row31:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.25 L | ['Ho_2024:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnicotine%5D%20Nicotine_Moreau2024_reference&amp;body=Drug%3A%20nicotine%0ARecord%3A%20Nicotine_Moreau2024_reference%0APaper%3A%20Moreau_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nicotine%2FNicotine_Moreau2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 15:57 UTC</sub>
