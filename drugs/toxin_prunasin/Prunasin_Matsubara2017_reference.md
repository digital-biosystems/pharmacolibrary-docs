<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Prunasin&quot;,&quot;href&quot;:&quot;drugs/toxin_prunasin/&quot;},{&quot;label&quot;:&quot;Matsubara_2017 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Prunasin_Qin2021_reference&quot;,&quot;label&quot;:&quot;Qin_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_prunasin/Prunasin_Qin2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Prunasin_Zhang2022_reference&quot;,&quot;label&quot;:&quot;Zhang_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_prunasin/Prunasin_Zhang2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Prunasin — `Prunasin_Matsubara2017_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q32 unit μmol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Prunasin" model-id="Prunasin_Matsubara2017_reference" status="rejected" stale="false" population="rats (fasted, single oral KBGY administration)" measured-compound="Prunasin" parameterization="mechanistic" topology="retention"></div>

## Citation
Matsubara Y, Matsumoto T, Sekiguchi K, Koseki J, Kaneko A, Yamaguchi T et al. Oral Administration of the Japanese Traditional Medicine Keishibukuryogan-ka-yokuinin Decreases Reactive Oxygen Metabolites in Rat Plasma: Identification of Chemical Constituents Contributing to Antioxidant Activity. Molecules (Basel, Switzerland) 22(2) (2017).
  ·  DOI: [10.3390/molecules22020256](https://doi.org/10.3390/molecules22020256)

## Population and dosing

**Population:** rats (fasted, single oral KBGY administration) · condition healthy · age group adult · n = 3.

**Dosing:** 140000 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Keishibukuryogan-ka-yokuinin (KBGY) extract containing prunasin, measured Prunasin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_prunasin auclast_prunasin tmax_prunasin t1_2z_prunasin cl_prunasin v_prunasin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng/mL) (μmol/L) | Cmax | 15.5 | μmol/L |
| AUC0–last (ng·h/mL) | AUClast | 39.5 | ng·h/mL |
| tmax (h) | tmax | 0.5 | h |
| t1/2 (h) | t1/2z | 3.81 | h |
| D-amygdalin Xingren CL | CL | 89.24 | L·h−1·kg−1 |
| D-amygdalin Xingren Vd | V | 109.59 | L·kg−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_prunasin/Prunasin_Matsubara2017_reference/Prunasin_Matsubara2017_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.375). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q32 unit μmol/L ([substance] / [length] ** 3) vs [mass] / [length] ** 3.**

A reported unit could not be converted (Cmax), so that value has no SI equivalent. Extracted — prunasin: Cmax 15.5 μmol/L, AUClast 39.5 ng·h/mL, tmax 0.5 h, t1/2z 3.81 h, CL 89.2 L·h−1·kg−1, V 110 L·kg−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Keishibukuryogan-ka-yokuinin (KBGY) extract containing prunasin, the second reading Keishibukuryogan-ka-yokuinin (KBGY); it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng/mL) (μmol/L) | `Q32` · Cmax | 15.5 | μmol/L |  |  | (µM·ol)/l | space_fold (0.95) | molecules-22-00256-t002:row2:col1, molecules-22-00256-t002:row3:col1, molecules-22-00256-t002:row4:col1, molecules-22-00256-t002:row6:col1, molecules-22-00256-t002:row7:col1, molecules-22-00256-t002:row8:col1, molecules-22-00256-t002:row9:col1, molecules-22-00256-t002:row10:col1, molecules-22-00256-t002:row11:col1, molecules-22-00256-t002:row12:col1, molecules-22-00256-t002:row14:col1, molecules-22-00256-t002:row15:col1, molecules-22-00256-t002:row16:col1, molecules-22-00256-t002:row18:col1, molecules-22-00256-t002:row19:col1, molecules-22-00256-t002:row20:col1, molecules-22-00256-t002:row21:col1, molecules-22-00256-t002:row22:col1, molecules-22-00256-t002:row23:col1, molecules-22-00256-t002:row24:col1, molecules-22-00256-t002:row26:col1, molecules-22-00256-t002:row27:col1 |
| AUC0–last (ng·h/mL) | `Q74` · AUClast | 39.5 | ng·h/mL | 0.1422 | kg*s/m3 | (h·ng)/ml | exact (1) | molecules-22-00256-t002:row2:col2, molecules-22-00256-t002:row3:col2, molecules-22-00256-t002:row4:col2, molecules-22-00256-t002:row6:col2, molecules-22-00256-t002:row7:col2, molecules-22-00256-t002:row8:col2, molecules-22-00256-t002:row9:col2, molecules-22-00256-t002:row10:col2, molecules-22-00256-t002:row11:col2, molecules-22-00256-t002:row12:col2, molecules-22-00256-t002:row14:col2, molecules-22-00256-t002:row15:col2, molecules-22-00256-t002:row16:col2, molecules-22-00256-t002:row18:col2, molecules-22-00256-t002:row19:col2, molecules-22-00256-t002:row20:col2, molecules-22-00256-t002:row21:col2, molecules-22-00256-t002:row22:col2, molecules-22-00256-t002:row23:col2, molecules-22-00256-t002:row24:col2, molecules-22-00256-t002:row26:col2, molecules-22-00256-t002:row27:col2 |
| tmax (h) | `Q56` · tmax | 0.5 | h | 1800 | s | h | exact (1) | molecules-22-00256-t002:row2:col3, molecules-22-00256-t002:row3:col3, molecules-22-00256-t002:row4:col3, molecules-22-00256-t002:row6:col3, molecules-22-00256-t002:row7:col3, molecules-22-00256-t002:row8:col3, molecules-22-00256-t002:row9:col3, molecules-22-00256-t002:row10:col3, molecules-22-00256-t002:row11:col3, molecules-22-00256-t002:row12:col3, molecules-22-00256-t002:row14:col3, molecules-22-00256-t002:row15:col3, molecules-22-00256-t002:row16:col3, molecules-22-00256-t002:row18:col3, molecules-22-00256-t002:row19:col3, molecules-22-00256-t002:row20:col3, molecules-22-00256-t002:row21:col3, molecules-22-00256-t002:row22:col3, molecules-22-00256-t002:row23:col3, molecules-22-00256-t002:row24:col3, molecules-22-00256-t002:row26:col3, molecules-22-00256-t002:row27:col3 |
| t1/2 (h) | `Q57` · t1/2z | 3.81 | h | 1.372e+04 | s | h | half_life_rule (0.95) | molecules-22-00256-t002:row2:col4, molecules-22-00256-t002:row4:col4, molecules-22-00256-t002:row7:col4, molecules-22-00256-t002:row8:col4, molecules-22-00256-t002:row9:col4, molecules-22-00256-t002:row10:col4, molecules-22-00256-t002:row11:col4, molecules-22-00256-t002:row14:col4, molecules-22-00256-t002:row16:col4, molecules-22-00256-t002:row19:col4, molecules-22-00256-t002:row20:col4, molecules-22-00256-t002:row21:col4, molecules-22-00256-t002:row23:col4 |
| D-amygdalin Xingren CL | `Q22` · CL | 89.24 | L·h−1·kg−1 | 0.001735 | m3/s | L/h | review_gapfill (0.7) | Qin_2021:review |
| D-amygdalin Xingren Vd | `Q61` · V | 109.59 | L·kg−1 | 7.671 | m3 | L | review_gapfill (0.7) | Qin_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'dehydrotumulosic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'pachymic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'tumulosic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '(+)-catechin' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '3-o-methylgallic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '4-o-methylgallic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'albiflorin' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'gallic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'paeoniflorin' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'oleanolic acid and/or ursolic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'amygdalin' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'manderonitrile' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'prunasin' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '(±)-syringaresinol' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column '(e)-cinnamic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'cinnamaldehyde' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'lyoniresinol' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'lariciresinol' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'enterodiol' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'enterolactone' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'adipic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'azelaic acid' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Cmax (ng/mL) (μmol/L)' → Q32 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Prunasin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- gap-filled Q22 (CL) from Qin_2021's review values (primary lacked it)
- gap-filled Q61 (V) from Qin_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table molecules-22-00256-t002: logical view retains original source coordinates
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.375 (3/8 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc0-last].value` | 39.5 | 39.9 | mismatch |
| `gpt-oss-120b` | `parameters[cmax (ng/ml)].value` | 15.5 | 54.7 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2].value` | 3.81 | 27.3 | mismatch |
| `gpt-oss-120b` | `parameters[tmax].value` | 0.5 | 0.25 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | Keishibukuryogan-ka-yokuinin (KBGY) extract containing prunasin | Keishibukuryogan-ka-yokuinin (KBGY) | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Qin_2021:review'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | μmol/L ([substance] / [length] ** 3) | ['molecules-22-00256-t002:row2:col1', 'molecules-22-00256-t002:row3:col1', 'molecules-22-00256-t002:row4:col1', 'molecules-22-00256-t002:row6:col1', 'molecules-22-00256-t002:row7:col1', 'molecules-22-00256-t002:row8:col1', 'molecules-22-00256-t002:row9:col1', 'molecules-22-00256-t002:row10:col1', 'molecules-22-00256-t002:row11:col1', 'molecules-22-00256-t002:row12:col1', 'molecules-22-00256-t002:row14:col1', 'molecules-22-00256-t002:row15:col1', 'molecules-22-00256-t002:row16:col1', 'molecules-22-00256-t002:row18:col1', 'molecules-22-00256-t002:row19:col1', 'molecules-22-00256-t002:row20:col1', 'molecules-22-00256-t002:row21:col1', 'molecules-22-00256-t002:row22:col1', 'molecules-22-00256-t002:row23:col1', 'molecules-22-00256-t002:row24:col1', 'molecules-22-00256-t002:row26:col1', 'molecules-22-00256-t002:row27:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['molecules-22-00256-t002:row2:col3', 'molecules-22-00256-t002:row3:col3', 'molecules-22-00256-t002:row4:col3', 'molecules-22-00256-t002:row6:col3', 'molecules-22-00256-t002:row7:col3', 'molecules-22-00256-t002:row8:col3', 'molecules-22-00256-t002:row9:col3', 'molecules-22-00256-t002:row10:col3', 'molecules-22-00256-t002:row11:col3', 'molecules-22-00256-t002:row12:col3', 'molecules-22-00256-t002:row14:col3', 'molecules-22-00256-t002:row15:col3', 'molecules-22-00256-t002:row16:col3', 'molecules-22-00256-t002:row18:col3', 'molecules-22-00256-t002:row19:col3', 'molecules-22-00256-t002:row20:col3', 'molecules-22-00256-t002:row21:col3', 'molecules-22-00256-t002:row22:col3', 'molecules-22-00256-t002:row23:col3', 'molecules-22-00256-t002:row24:col3', 'molecules-22-00256-t002:row26:col3', 'molecules-22-00256-t002:row27:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['molecules-22-00256-t002:row2:col4', 'molecules-22-00256-t002:row4:col4', 'molecules-22-00256-t002:row7:col4', 'molecules-22-00256-t002:row8:col4', 'molecules-22-00256-t002:row9:col4', 'molecules-22-00256-t002:row10:col4', 'molecules-22-00256-t002:row11:col4', 'molecules-22-00256-t002:row14:col4', 'molecules-22-00256-t002:row16:col4', 'molecules-22-00256-t002:row19:col4', 'molecules-22-00256-t002:row20:col4', 'molecules-22-00256-t002:row21:col4', 'molecules-22-00256-t002:row23:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Qin_2021:review'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  | ['molecules-22-00256-t002:row2:col2', 'molecules-22-00256-t002:row3:col2', 'molecules-22-00256-t002:row4:col2', 'molecules-22-00256-t002:row6:col2', 'molecules-22-00256-t002:row7:col2', 'molecules-22-00256-t002:row8:col2', 'molecules-22-00256-t002:row9:col2', 'molecules-22-00256-t002:row10:col2', 'molecules-22-00256-t002:row11:col2', 'molecules-22-00256-t002:row12:col2', 'molecules-22-00256-t002:row14:col2', 'molecules-22-00256-t002:row15:col2', 'molecules-22-00256-t002:row16:col2', 'molecules-22-00256-t002:row18:col2', 'molecules-22-00256-t002:row19:col2', 'molecules-22-00256-t002:row20:col2', 'molecules-22-00256-t002:row21:col2', 'molecules-22-00256-t002:row22:col2', 'molecules-22-00256-t002:row23:col2', 'molecules-22-00256-t002:row24:col2', 'molecules-22-00256-t002:row26:col2', 'molecules-22-00256-t002:row27:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 89.24 | ['Qin_2021:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 6.25e+03 L/h | ['Qin_2021:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 7.67e+03 L | ['Qin_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprunasin%5D%20Prunasin_Matsubara2017_reference&amp;body=Drug%3A%20prunasin%0ARecord%3A%20Prunasin_Matsubara2017_reference%0APaper%3A%20Matsubara_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_prunasin%2FPrunasin_Matsubara2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 02:06 UTC</sub>
