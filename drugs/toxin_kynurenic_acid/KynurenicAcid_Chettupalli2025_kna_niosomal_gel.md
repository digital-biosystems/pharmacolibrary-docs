<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Kynurenic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/&quot;},{&quot;label&quot;:&quot;Chettupalli_2025 \u00b7 kna_niosomal_gel&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_kna_suspension&quot;,&quot;label&quot;:&quot;Chettupalli_2025_kna_suspension&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_reference&quot;,&quot;label&quot;:&quot;Chettupalli_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Ma2023_reference&quot;,&quot;label&quot;:&quot;Ma_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Ma2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Kynurenic acid — `KynurenicAcid_Chettupalli2025_kna_niosomal_gel`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Kynurenic acid clearance of 29.107681 L/h is implausibly high, and maximum concentration units are inconsistent with time units.

<div class="pk-model-meta" hidden drug="Kynurenic acid" model-id="KynurenicAcid_Chettupalli2025_kna_niosomal_gel" status="rejected" stale="false" population="male Wistar rats" measured-compound="Kynurenic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Chettupalli AK, Bukke SPN, Abdul Rahaman S, Bodige M, Kanakaraju VK, Kavitha M et al. Design, optimization of Niosomal gel capability for solubility and bioavailability enhancement of Kynurenic acid after intranasal administration: In Vitro and In Vivo Evaluation. BMC biotechnology 25(1):134 (2025).
  ·  DOI: [10.1186/s12896-025-01069-y](https://doi.org/10.1186/s12896-025-01069-y)

## Population and dosing

**Population:** male Wistar rats · condition healthy · age group adult.

**Dosing:** 175 mg, oral, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_kynurenic_acid v_kynurenic_acid t1_2z_kynurenic_acid cl_kynurenic_acid auct_kynurenic_acid auc_kynurenic_acid auc_kynurenic_acid_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| K (h-1) | kel | 0.08810069 | h-1 |
| Vd (mL) | V | 330.391066 | mL |
| t1/2 (h) | t1/2z | 7.86599966 | h |
| Cl (L/h) | CL | 29.107681 | L/h |
| AUC− o−t (µg.h/mL) | AUCt | 0.7575 | µg.h/mL |
| AUC 1−inf(µg.h/mL) | AUC∞ | 231.893756 | µg.h/mL |
| AUC total (µg.h/mL) | AUC | 872.563756 | µg.h/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_niosomal_gel/KynurenicAcid_Chettupalli2025_kna_niosomal_gel_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Kynurenic acid clearance of 29.107681 L/h is implausibly high, and maximum concentration units are inconsistent with time units.**

The estimated total clearance for Kynurenic acid is 29.107681 L/h, far exceeding physiological limits for male Wistar rats. Additionally, the record lists Cmax in µg.h/mL and Tmax in mL/min, which are unit mismatches for concentration and time parameters. Extracted — kynurenic acid: kel 0.0881 h-1, V 330 mL, t1/2z 7.87 h, CL 29.1 L/h, AUCt 0.757 µg.h/mL, AUC∞ 232 µg.h/mL, AUC 873 µg.h/mL.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| K (h-1) | `Q47` · kel | 0.08810069 | h-1 | 2.447e-05 | 1/s | 1/h | exact (1) | Chettupalli_2025_table_7:row3:col3 |
| Vd (mL) | `Q61` · V | 330.391066 | mL | 0.0003304 | m3 | ml | exact (1) | Chettupalli_2025_table_7:row6:col3 |
| t1/2 (h) | `Q57` · t1/2z | 7.86599966 | h | 2.832e+04 | s | h | half_life_rule (0.95) | Chettupalli_2025_table_7:row8:col3 |
| Cl (L/h) | `Q22` · CL | 29.107681 | L/h | 8.085e-06 | m3/s | l/h | exact (1) | Chettupalli_2025_table_7:row9:col3 |
| AUC− o−t (µg.h/mL) | `Q19` · AUCt | 0.7575 | µg.h/mL | 2.727 | kg*s/m3 | (h·µg)/ml | llm_corrected (0.6) | Chettupalli_2025_table_7:row10:col3 |
| AUC 1−inf(µg.h/mL) | `Q17` · AUC∞ | 231.893756 | µg.h/mL | 834.8 | kg*s/m3 | (h·µg)/ml | llm_corrected (0.6) | Chettupalli_2025_table_7:row12:col3 |
| AUC total (µg.h/mL) | `Q88` · AUC | 872.563756 | µg.h/mL | 3141 | kg*s/m3 | (h·µg)/ml | llm_confirmed (0.6) | Chettupalli_2025_table_7:row13:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'kna niosomal gel' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Intercept' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row0:col3'])
- dropped PD-category row 'Slope' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Chettupalli_2025_table_7:row1:col3'])
- dropped unlinked row (NIL): 'Co (µg/mL)' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row2:col3'])
- dropped unlinked row (NIL): 'Dose (mg)' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row4:col3'])
- dropped unlinked row (NIL): 'Dose (µg)' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row5:col3'])
- dropped duplicate Q61 ('Vd (L)', value '0.33039107') — already have one for this compound
- dropped duplicate Q19 ('AUC 1−t (µg.h/mL)', value '639.9125') — already have one for this compound
- unit_dimension_mismatch: 'Cmax (µg.h/mL)' → Q32 (unit '[mass] * [time] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Cmax (µg.h/mL)' left out of the parameters: its unit 'µg.h/mL' cannot be Q32 (Cmax) — see dimension_conflicts
- unit_dimension_mismatch: 'Tmax (mL/min)' → Q56 (unit '[length] ** 3 / [time]' vs ontology '[time]') — route to review
- 'Tmax (mL/min)' left out of the parameters: its unit 'mL/min' cannot be Q56 (tmax) — see dimension_conflicts
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Kynurenic acid
- population split: 'kna niosomal gel' subgroup of Chettupalli_2025 (paper reports 3 populations: kna niosomal gel, kna niosomes, kna- suspension)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Chettupalli_2025_table_7: ambiguous_numeric_format
- companion parameter table 7 transcribed (48 record(s))
- LLM selected parameter table(s) 7

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (11/11 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Chettupalli_2025_table_7:row12:col3'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Chettupalli_2025_table_7:row10:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Chettupalli_2025_table_7:row9:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Chettupalli_2025_table_7:row3:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Chettupalli_2025_table_7:row8:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Chettupalli_2025_table_7:row6:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Chettupalli_2025_table_7:row13:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 29.11 | ['Chettupalli_2025_table_7:row9:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 29.1 L/h | ['Chettupalli_2025_table_7:row9:col3'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.33 L | ['Chettupalli_2025_table_7:row6:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkynurenic_acid%5D%20KynurenicAcid_Chettupalli2025_kna_niosomal_gel&amp;body=Drug%3A%20kynurenic_acid%0ARecord%3A%20KynurenicAcid_Chettupalli2025_kna_niosomal_gel%0APaper%3A%20Chettupalli_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_kynurenic_acid%2FKynurenicAcid_Chettupalli2025_kna_niosomal_gel%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 09:34 UTC</sub>
