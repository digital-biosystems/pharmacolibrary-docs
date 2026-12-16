<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nicotine&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/&quot;},{&quot;label&quot;:&quot;Kim_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nicotine_Kovar2020_reference&quot;,&quot;label&quot;:&quot;Kovar_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/Nicotine_Kovar2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kovar_2020_HR&quot;,&quot;label&quot;:&quot;Kovar_2020 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Kovar_2020_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rostami_2022_2_HR&quot;,&quot;label&quot;:&quot;Rostami_2022_2 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Rostami_2022_2_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nicotine — `Nicotine_Kim2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Nicotine clearance (12.13 mL/min) and distribution volume (250.0 mL) are implausibly small, indicating a unit or scale extraction error that triggered the rejection.

<div class="pk-model-meta" hidden drug="Nicotine" model-id="Nicotine_Kim2025_reference" status="rejected" stale="false" population="healthy American individuals" measured-compound="Nicotine" parameterization="mechanistic" topology="retention"></div>

## Citation
Kim B, Bae SH, Bashar M, Yi B, Rahman MA, Awuah P et al. Development of a Physiologically Based Pharmacokinetic (PBPK) Simulation Model for Nicotine. Biopharmaceutics & drug disposition 46(5-6):209–220 (2025).
  ·  DOI: [10.1002/bdd.70018](https://doi.org/10.1002/bdd.70018)

## Population and dosing

**Population:** healthy American individuals · condition healthy · age group adult.

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_nicotine auc_nicotine auct_nicotine allometric_exponent_nicotine t1_2z_nicotine cl_nicotine v_nicotine kabs_nicotine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| T max (h) | tmax | 0.926 | h |
| AUC0‐inf (ng·h/mL) | AUC∞ | 1.22 | ng·h/mL |
| AUC0‐t (ng·h/mL) | AUCt | 0.883 | ng·h/mL |
| 2.5 μg/kg | allometric_exponent | 64.2 | μg/kg |
| t1/2 | t1/2z | 2.5 | h |
| PS BM, diff | CL | 12.13 | mL/min |
| V mr | V | 250.0 | mL |
| Ka (h−1) | kabs | 1.55 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nicotine/Nicotine_Kim2025_reference/Nicotine_Kim2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.556). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Nicotine clearance (12.13 mL/min) and distribution volume (250.0 mL) are implausibly small, indicating a unit or scale extraction error that triggered the rejection.**

The record reports a nicotine clearance of 12.13 mL/min and a volume of distribution of 250.0 mL, values that fall far outside the physiological range for this drug. Additionally, the unit for the allometric exponent, reported as 64.2 μg/kg, could not be converted to standard SI units. A secondary review also flagged discrepancies in the extracted values for AUC and tmax, though the primary rejection rests on the non-physiological PK parameters. Extracted — nicotine: tmax 0.926 h, AUC∞ 1.22 ng·h/mL, AUCt 0.883 ng·h/mL, allometric_exponent 64.2 μg/kg, t1/2z 2.5 h, CL 12.1 mL/min, V 250 mL, kabs 1.55 h−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of 2.5: this record has 64.2, the second reading none; it also differs on 3 more fields. That field does not shape the model.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| T max (h) | `Q56` · tmax | 0.926 | h | 3334 | s | h | space_fold (0.95) | bdd70018-tbl-0004:row2:col1, bdd70018-tbl-0004:row2:col2, bdd70018-tbl-0004:row2:col3, bdd70018-tbl-0004:row6:col1, bdd70018-tbl-0004:row6:col2, bdd70018-tbl-0004:row6:col3, bdd70018-tbl-0004:row10:col1, bdd70018-tbl-0004:row10:col2, bdd70018-tbl-0004:row10:col3, bdd70018-tbl-0004:row14:col1, bdd70018-tbl-0004:row14:col2, bdd70018-tbl-0004:row14:col3, bdd70018-tbl-0004:row18:col1, bdd70018-tbl-0004:row18:col2, bdd70018-tbl-0004:row18:col3, Kim_2025_table_2:row1:col1, Kim_2025_table_2:row1:col2, Kim_2025_table_2:row1:col3, Kim_2025_table_2:row5:col1, Kim_2025_table_2:row5:col2, Kim_2025_table_2:row5:col3, Kim_2025_table_2:row9:col1, Kim_2025_table_2:row9:col2, Kim_2025_table_2:row9:col3, Kim_2025_table_2:row13:col1, Kim_2025_table_2:row13:col2, Kim_2025_table_2:row13:col3, Kim_2025_table_2:row17:col1, Kim_2025_table_2:row17:col2, Kim_2025_table_2:row17:col3, Kim_2025_table_3:row1:col1, Kim_2025_table_3:row1:col2, Kim_2025_table_3:row1:col3, Kim_2025_table_3:row5:col1, Kim_2025_table_3:row5:col2, Kim_2025_table_3:row5:col3, Kim_2025_table_3:row9:col1, Kim_2025_table_3:row9:col2, Kim_2025_table_3:row9:col3 |
| AUC0‐inf (ng·h/mL) | `Q17` · AUC∞ | 1.22 | ng·h/mL | 0.004392 | kg*s/m3 | (h·ng)/ml | llm (0.6) | bdd70018-tbl-0004:row3:col1, bdd70018-tbl-0004:row3:col2, bdd70018-tbl-0004:row3:col3, bdd70018-tbl-0004:row7:col1, bdd70018-tbl-0004:row7:col2, bdd70018-tbl-0004:row7:col3, bdd70018-tbl-0004:row11:col1, bdd70018-tbl-0004:row11:col2, bdd70018-tbl-0004:row11:col3, bdd70018-tbl-0004:row15:col1, bdd70018-tbl-0004:row15:col2, bdd70018-tbl-0004:row15:col3, bdd70018-tbl-0004:row19:col1, bdd70018-tbl-0004:row19:col2, bdd70018-tbl-0004:row19:col3, Kim_2025_table_2:row2:col1, Kim_2025_table_2:row2:col2, Kim_2025_table_2:row2:col3, Kim_2025_table_2:row6:col1, Kim_2025_table_2:row6:col2, Kim_2025_table_2:row6:col3, Kim_2025_table_2:row10:col1, Kim_2025_table_2:row10:col2, Kim_2025_table_2:row10:col3, Kim_2025_table_2:row14:col1, Kim_2025_table_2:row14:col2, Kim_2025_table_2:row14:col3, Kim_2025_table_2:row18:col1, Kim_2025_table_2:row18:col2, Kim_2025_table_2:row18:col3, Kim_2025_table_3:row2:col1, Kim_2025_table_3:row2:col2, Kim_2025_table_3:row2:col3, Kim_2025_table_3:row6:col1, Kim_2025_table_3:row6:col2, Kim_2025_table_3:row6:col3, Kim_2025_table_3:row10:col1, Kim_2025_table_3:row10:col2, Kim_2025_table_3:row10:col3 |
| AUC0‐t (ng·h/mL) | `Q19` · AUCt | 0.883 | ng·h/mL | 0.003179 | kg*s/m3 | (h·ng)/ml | llm (0.6) | bdd70018-tbl-0004:row4:col1, bdd70018-tbl-0004:row4:col2, bdd70018-tbl-0004:row4:col3, bdd70018-tbl-0004:row8:col1, bdd70018-tbl-0004:row8:col2, bdd70018-tbl-0004:row8:col3, bdd70018-tbl-0004:row12:col1, bdd70018-tbl-0004:row12:col2, bdd70018-tbl-0004:row12:col3, bdd70018-tbl-0004:row16:col1, bdd70018-tbl-0004:row16:col2, bdd70018-tbl-0004:row16:col3, bdd70018-tbl-0004:row20:col1, bdd70018-tbl-0004:row20:col2, bdd70018-tbl-0004:row20:col3, bdd70018-tbl-0004:row22:col1, bdd70018-tbl-0004:row22:col2, bdd70018-tbl-0004:row22:col3, Kim_2025_table_2:row3:col1, Kim_2025_table_2:row3:col2, Kim_2025_table_2:row3:col3, Kim_2025_table_2:row7:col1, Kim_2025_table_2:row7:col2, Kim_2025_table_2:row7:col3, Kim_2025_table_2:row11:col1, Kim_2025_table_2:row11:col2, Kim_2025_table_2:row11:col3, Kim_2025_table_2:row15:col1, Kim_2025_table_2:row15:col2, Kim_2025_table_2:row15:col3, Kim_2025_table_2:row19:col1, Kim_2025_table_2:row19:col2, Kim_2025_table_2:row19:col3, Kim_2025_table_2:row21:col1, Kim_2025_table_2:row21:col2, Kim_2025_table_2:row21:col3, Kim_2025_table_3:row3:col1, Kim_2025_table_3:row3:col2, Kim_2025_table_3:row3:col3, Kim_2025_table_3:row7:col1, Kim_2025_table_3:row7:col2, Kim_2025_table_3:row7:col3, Kim_2025_table_3:row11:col1, Kim_2025_table_3:row11:col2, Kim_2025_table_3:row11:col3 |
| 2.5 μg/kg | `Q319` · allometric_exponent | 64.2 | μg/kg |  |  | µg/kg | llm (0.6) | bdd70018-tbl-0004:row17:col3, bdd70018-tbl-0004:row17:col4, bdd70018-tbl-0004:row17:col5, Kim_2025_table_2:row16:col3, Kim_2025_table_2:row16:col4, Kim_2025_table_2:row16:col5 |
| t1/2 | `Q57` · t1/2z | 2.5 | h | 9000 | s | h | half_life_rule (0.95) | Kim_2025:prose |
| PS BM, diff | `Q22` · CL | 12.13 | mL/min | 2.022e-07 | m3/s | L/h | review_gapfill (0.7) | Ho_2024:review |
| V mr | `Q61` · V | 250.0 | mL | 0.00025 | m3 | L | review_gapfill (0.7) | Ho_2024:review |
| Ka (h−1) | `Q49` · kabs | 1.55 | h−1 | 0.0004306 | 1/s | 1/h | review_gapfill (0.7) | Olsson_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'afe' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for '0.5 μg/kg/min'; source reconciliation required
- column 'rmse' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mae' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'T max (h)'; source reconciliation required
- table representations disagree for 'AUC0‐inf (ng·h/mL)'; source reconciliation required
- table representations disagree for 'AUC0‐t (ng·h/mL)'; source reconciliation required
- table representations disagree for '2 μg/kg/min'; source reconciliation required
- table representations disagree for '0.87 mg/hr'; source reconciliation required
- table representations disagree for '5.1 mg'; source reconciliation required
- table representations disagree for '2.5 μg/kg'; source reconciliation required
- table representations disagree for '0.2 μg/kg/mL'; source reconciliation required
- column 'r ratio' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '0.5 μg/kg/min' — extend the ontology if this is a real PK parameter (source ['bdd70018-tbl-0004:row1:col3', 'bdd70018-tbl-0004:row1:col4', 'bdd70018-tbl-0004:row1:col5', 'Kim_2025_table_2:row0:col3', 'Kim_2025_table_2:row0:col4', 'Kim_2025_table_2:row0:col5'])
- dropped unlinked row (NIL): '2 μg/kg/min' — extend the ontology if this is a real PK parameter (source ['bdd70018-tbl-0004:row5:col3', 'bdd70018-tbl-0004:row5:col4', 'bdd70018-tbl-0004:row5:col5', 'Kim_2025_table_2:row4:col3', 'Kim_2025_table_2:row4:col4', 'Kim_2025_table_2:row4:col5'])
- dropped unlinked row (NIL): '0.87 mg/hr' — extend the ontology if this is a real PK parameter (source ['bdd70018-tbl-0004:row9:col3', 'bdd70018-tbl-0004:row9:col4', 'bdd70018-tbl-0004:row9:col5', 'Kim_2025_table_2:row8:col3', 'Kim_2025_table_2:row8:col4', 'Kim_2025_table_2:row8:col5'])
- dropped unlinked row (NIL): '5.1 mg' — extend the ontology if this is a real PK parameter (source ['bdd70018-tbl-0004:row13:col3', 'bdd70018-tbl-0004:row13:col4', 'bdd70018-tbl-0004:row13:col5', 'Kim_2025_table_2:row12:col3', 'Kim_2025_table_2:row12:col4', 'Kim_2025_table_2:row12:col5'])
- dropped unlinked row (NIL): '0.2 μg/kg/mL' — extend the ontology if this is a real PK parameter (source ['bdd70018-tbl-0004:row21:col2', 'bdd70018-tbl-0004:row21:col3', 'bdd70018-tbl-0004:row21:col4', 'bdd70018-tbl-0004:row21:col5', 'Kim_2025_table_2:row20:col2', 'Kim_2025_table_2:row20:col3', 'Kim_2025_table_2:row20:col4', 'Kim_2025_table_2:row20:col5'])
- dropped unlinked row (NIL): '2.4 mg' — extend the ontology if this is a real PK parameter (source ['Kim_2025_table_3:row0:col3', 'Kim_2025_table_3:row0:col4', 'Kim_2025_table_3:row0:col5'])
- dropped unlinked row (NIL): '0.8 mg' — extend the ontology if this is a real PK parameter (source ['Kim_2025_table_3:row4:col3', 'Kim_2025_table_3:row4:col4', 'Kim_2025_table_3:row4:col5'])
- dropped unlinked row (NIL): '18 mg/mL' — extend the ontology if this is a real PK parameter (source ['Kim_2025_table_3:row8:col3', 'Kim_2025_table_3:row8:col4', 'Kim_2025_table_3:row8:col5'])
- salvaged Q57 ('t1/2'=2.5) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nicotine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- toxin: t1/2 printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- gap-filled Q22 (CL) from Ho_2024's review values (primary lacked it)
- gap-filled Q61 (V) from Ho_2024's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Olsson_2021's review values (primary lacked it)

**Extraction notes:**
- table bdd70018-tbl-0004: ragged_grid
- table bdd70018-tbl-0004: representations disagree; selected evidence retained, not merged
- table Kim_2025_table_2: ragged_grid
- companion parameter table 2 transcribed (67 record(s))
- table Kim_2025_table_3: ragged_grid
- companion parameter table 3 transcribed (36 record(s))
- LLM selected parameter table(s) 2, 3
- toxin: the located table(s) gave no kinetic value — 16 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.556 (5/9 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[2.5]` | 64.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0‐inf].value` | 1.22 | 34.1 | mismatch |
| `gpt-oss-120b` | `parameters[auc0‐t].value` | 0.883 | 0.946 | mismatch |
| `gpt-oss-120b` | `parameters[t max].value` | 0.926 | 0.00 | mismatch |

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
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['bdd70018-tbl-0004:row3:col1', 'bdd70018-tbl-0004:row3:col2', 'bdd70018-tbl-0004:row3:col3', 'bdd70018-tbl-0004:row7:col1', 'bdd70018-tbl-0004:row7:col2', 'bdd70018-tbl-0004:row7:col3', 'bdd70018-tbl-0004:row11:col1', 'bdd70018-tbl-0004:row11:col2', 'bdd70018-tbl-0004:row11:col3', 'bdd70018-tbl-0004:row15:col1', 'bdd70018-tbl-0004:row15:col2', 'bdd70018-tbl-0004:row15:col3', 'bdd70018-tbl-0004:row19:col1', 'bdd70018-tbl-0004:row19:col2', 'bdd70018-tbl-0004:row19:col3', 'Kim_2025_table_2:row2:col1', 'Kim_2025_table_2:row2:col2', 'Kim_2025_table_2:row2:col3', 'Kim_2025_table_2:row6:col1', 'Kim_2025_table_2:row6:col2', 'Kim_2025_table_2:row6:col3', 'Kim_2025_table_2:row10:col1', 'Kim_2025_table_2:row10:col2', 'Kim_2025_table_2:row10:col3', 'Kim_2025_table_2:row14:col1', 'Kim_2025_table_2:row14:col2', 'Kim_2025_table_2:row14:col3', 'Kim_2025_table_2:row18:col1', 'Kim_2025_table_2:row18:col2', 'Kim_2025_table_2:row18:col3', 'Kim_2025_table_3:row2:col1', 'Kim_2025_table_3:row2:col2', 'Kim_2025_table_3:row2:col3', 'Kim_2025_table_3:row6:col1', 'Kim_2025_table_3:row6:col2', 'Kim_2025_table_3:row6:col3', 'Kim_2025_table_3:row10:col1', 'Kim_2025_table_3:row10:col2', 'Kim_2025_table_3:row10:col3'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['bdd70018-tbl-0004:row4:col1', 'bdd70018-tbl-0004:row4:col2', 'bdd70018-tbl-0004:row4:col3', 'bdd70018-tbl-0004:row8:col1', 'bdd70018-tbl-0004:row8:col2', 'bdd70018-tbl-0004:row8:col3', 'bdd70018-tbl-0004:row12:col1', 'bdd70018-tbl-0004:row12:col2', 'bdd70018-tbl-0004:row12:col3', 'bdd70018-tbl-0004:row16:col1', 'bdd70018-tbl-0004:row16:col2', 'bdd70018-tbl-0004:row16:col3', 'bdd70018-tbl-0004:row20:col1', 'bdd70018-tbl-0004:row20:col2', 'bdd70018-tbl-0004:row20:col3', 'bdd70018-tbl-0004:row22:col1', 'bdd70018-tbl-0004:row22:col2', 'bdd70018-tbl-0004:row22:col3', 'Kim_2025_table_2:row3:col1', 'Kim_2025_table_2:row3:col2', 'Kim_2025_table_2:row3:col3', 'Kim_2025_table_2:row7:col1', 'Kim_2025_table_2:row7:col2', 'Kim_2025_table_2:row7:col3', 'Kim_2025_table_2:row11:col1', 'Kim_2025_table_2:row11:col2', 'Kim_2025_table_2:row11:col3', 'Kim_2025_table_2:row15:col1', 'Kim_2025_table_2:row15:col2', 'Kim_2025_table_2:row15:col3', 'Kim_2025_table_2:row19:col1', 'Kim_2025_table_2:row19:col2', 'Kim_2025_table_2:row19:col3', 'Kim_2025_table_2:row21:col1', 'Kim_2025_table_2:row21:col2', 'Kim_2025_table_2:row21:col3', 'Kim_2025_table_3:row3:col1', 'Kim_2025_table_3:row3:col2', 'Kim_2025_table_3:row3:col3', 'Kim_2025_table_3:row7:col1', 'Kim_2025_table_3:row7:col2', 'Kim_2025_table_3:row7:col3', 'Kim_2025_table_3:row11:col1', 'Kim_2025_table_3:row11:col2', 'Kim_2025_table_3:row11:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Ho_2024:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Olsson_2021:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['bdd70018-tbl-0004:row2:col1', 'bdd70018-tbl-0004:row2:col2', 'bdd70018-tbl-0004:row2:col3', 'bdd70018-tbl-0004:row6:col1', 'bdd70018-tbl-0004:row6:col2', 'bdd70018-tbl-0004:row6:col3', 'bdd70018-tbl-0004:row10:col1', 'bdd70018-tbl-0004:row10:col2', 'bdd70018-tbl-0004:row10:col3', 'bdd70018-tbl-0004:row14:col1', 'bdd70018-tbl-0004:row14:col2', 'bdd70018-tbl-0004:row14:col3', 'bdd70018-tbl-0004:row18:col1', 'bdd70018-tbl-0004:row18:col2', 'bdd70018-tbl-0004:row18:col3', 'Kim_2025_table_2:row1:col1', 'Kim_2025_table_2:row1:col2', 'Kim_2025_table_2:row1:col3', 'Kim_2025_table_2:row5:col1', 'Kim_2025_table_2:row5:col2', 'Kim_2025_table_2:row5:col3', 'Kim_2025_table_2:row9:col1', 'Kim_2025_table_2:row9:col2', 'Kim_2025_table_2:row9:col3', 'Kim_2025_table_2:row13:col1', 'Kim_2025_table_2:row13:col2', 'Kim_2025_table_2:row13:col3', 'Kim_2025_table_2:row17:col1', 'Kim_2025_table_2:row17:col2', 'Kim_2025_table_2:row17:col3', 'Kim_2025_table_3:row1:col1', 'Kim_2025_table_3:row1:col2', 'Kim_2025_table_3:row1:col3', 'Kim_2025_table_3:row5:col1', 'Kim_2025_table_3:row5:col2', 'Kim_2025_table_3:row5:col3', 'Kim_2025_table_3:row9:col1', 'Kim_2025_table_3:row9:col2', 'Kim_2025_table_3:row9:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Ho_2024:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 12.13 | ['Ho_2024:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.728 L/h | ['Ho_2024:review'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnicotine%5D%20Nicotine_Kim2025_reference&amp;body=Drug%3A%20nicotine%0ARecord%3A%20Nicotine_Kim2025_reference%0APaper%3A%20Kim_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nicotine%2FNicotine_Kim2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 15:57 UTC</sub>
