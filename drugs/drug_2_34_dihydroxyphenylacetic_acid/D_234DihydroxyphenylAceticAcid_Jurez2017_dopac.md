<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;2-(3,4-Dihydroxyphenyl)Acetic Acid&quot;,&quot;href&quot;:&quot;drugs/drug_2_34_dihydroxyphenylacetic_acid/&quot;},{&quot;label&quot;:&quot;Ju\u00e1rez_2017 \u00b7 dopac&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 2-(3,4-Dihydroxyphenyl)Acetic Acid — `D_234DihydroxyphenylAceticAcid_Jurez2017_dopac`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="2-(3,4-Dihydroxyphenyl)Acetic Acid" model-id="D_234DihydroxyphenylAceticAcid_Jurez2017_dopac" status="rejected" stale="false" population="ICR mice" measured-compound="3" parameterization="apparent" topology="general_linear"></div>

## Citation
Juárez Ramírez VA, Jiménez-Beltrán MI, Zamilpa A, Herrera-Ruiz M, Abarca-Vargas R, Lombardo-Earl G et al. Pharmacokinetic Study of Biotransformation Products from an Anxiolytic Fraction of Tilia americana. Molecules (Basel, Switzerland) 22(8) (2017).
  ·  DOI: [10.3390/molecules22081260](https://doi.org/10.3390/molecules22081260)

## Population and dosing

**Population:** ICR mice · condition healthy.

**Dosed compound ≠ measured compound:** dosed anxiolytic fraction of Tilia americana, measured 3.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 13 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_3_4_dihydroxyphenylacetic_acid_dopac q_3_4_dihydroxyphenylacetic_acid_dopac t1_2_3_4_dihydroxyphenylacetic_acid_dopac t1_2_3_4_dihydroxyphenylacetic_acid_dopac_2 t1_2ka_3_4_dihydroxyphenylacetic_acid_dopac 1_3_4_dihydroxyphenylacetic_acid_dopac v_f_3_4_dihydroxyphenylacetic_acid_dopac cl_f_3_4_dihydroxyphenylacetic_acid_dopac tmax_3_4_dihydroxyphenylacetic_acid_dopac cmax_3_4_dihydroxyphenylacetic_acid_dopac auc_3_4_dihydroxyphenylacetic_acid_dopac auct_3_4_dihydroxyphenylacetic_acid_dopac mrt_3_4_dihydroxyphenylacetic_acid_dopac"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ka | kabs | 0.43 | min−1 |
| k12 | Q | 0.002 |  |
| t1/2α | t1/2α | 59.95 | h |
| t1/2β | t1/2β | 26012.93 | h |
| t1/2ka | t1/2ka | 1.61 | h |
| α | λ1 | 0.01 | 1/h |
| V/F | V/F | 27.21 | L |
| CL/F | CL/F | 0.0008 | L/h |
| Tmax | tmax | 12.90 | h |
| Cmax | Cmax | 7.18 | ng/mL |
| AUC0→∞ | AUC∞ | 231124.48 | ng·h/mL |
| AUC0→1440 | AUCt | 8786.10 | ng·h/mL |
| MRT | MRT | 37514.31 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_2_34_dihydroxyphenylacetic_acid/D_234DihydroxyphenylAceticAcid_Jurez2017_dopac/D_234DihydroxyphenylAceticAcid_Jurez2017_dopac_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.75). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has anxiolytic fraction of Tilia americana, the second reading standardized active fraction (Tilia americana); it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ka | `Q49` · kabs | 0.43 | min−1 | 0.007167 | 1/s | 1/min | exact (1) | molecules-22-01260-t003:row3:col3 |
| k12 | `Q30` · Q | 0.002 |  |  |  |  | exact (1) | molecules-22-01260-t003:row5:col3 |
| t1/2α | `Q59` · t1/2α | 59.95 | h | 2.158e+05 | s | h | half_life_rule (0.95) | molecules-22-01260-t003:row7:col3 |
| t1/2β | `Q60` · t1/2β | 26012.93 | h | 9.365e+07 | s | h | half_life_rule (0.95) | molecules-22-01260-t003:row8:col3 |
| t1/2ka | `Q95` · t1/2ka | 1.61 | h | 5796 | s | h | exact (1) | molecules-22-01260-t003:row9:col3 |
| α | `Q67` · λ1 | 0.01 | 1/h | 2.778e-06 | 1/s | 1/h | exact (1) | molecules-22-01260-t003:row10:col3 |
| V/F | `Q76` · V/F | 27.21 | L | 0.02721 | m3 | L | exact (1) | molecules-22-01260-t003:row12:col3 |
| CL/F | `Q27` · CL/F | 0.0008 | L/h | 2.222e-10 | m3/s | L/h | exact (1) | molecules-22-01260-t003:row13:col3 |
| Tmax | `Q56` · tmax | 12.90 | h | 4.644e+04 | s | h | exact (1) | molecules-22-01260-t003:row14:col3 |
| Cmax | `Q32` · Cmax | 7.18 | ng/mL |  |  | ng/mL | exact (1) | molecules-22-01260-t003:row15:col3 |
| AUC0→∞ | `Q17` · AUC∞ | 231124.48 | ng·h/mL |  |  | ng·h/mL | exact (1) | molecules-22-01260-t003:row16:col3 |
| AUC0→1440 | `Q19` · AUCt | 8786.10 | ng·h/mL |  |  | ng·h/mL | llm (0.6) | molecules-22-01260-t003:row17:col3 |
| MRT | `Q53` · MRT | 37514.31 | h | 1.351e+08 | s | h | exact (1) | molecules-22-01260-t003:row18:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- compound tags: 1 row(s) → 3,4-dihydroxyphenylacetic acid (DOPAC) (name 1)
- column 'dopac' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'A' → Q63 (unit '[mass] / [length] ** 3' vs ontology '[length] ** 3') — route to review
- 'A' left out of the parameters: its unit 'μg/mL' cannot be Q63 (V1) — see dimension_conflicts
- unit_dimension_mismatch: 'B' → Q64 (unit '[mass] / [length] ** 3' vs ontology '[length] ** 3') — route to review
- 'B' left out of the parameters: its unit 'μg/mL' cannot be Q64 (V2) — see dimension_conflicts
- dropped duplicate Q30 ('k21', value '0.0096') — already have one for this compound
- dropped unlinked row (NIL): 'SS' — extend the ontology if this is a real PK parameter (source ['molecules-22-01260-t003:row20:col3'])
- dropped unlinked row (NIL): 'R2' — extend the ontology if this is a real PK parameter (source ['molecules-22-01260-t003:row21:col3'])
- dropped unlinked row (NIL): 'SC' — extend the ontology if this is a real PK parameter (source ['molecules-22-01260-t003:row23:col3'])
- implicit units: 'k12' — the LLM proposed '1/h', whose dimension does not fit Q30; left unset
- implicit units: 't1/2α' → h (from the popPK convention: 'Half-life of the distribution phase; half-lives are universally expressed in hours in PK. The paper discusses t1/2 alpha')
- implicit units: 't1/2β' → h (from the popPK convention: 'Terminal half-life; half-lives are expressed in hours. The very large value (26012.93) is consistent with hours given th')
- implicit units: 't1/2ka' → h (from the popPK convention: 'Half-life of the absorption phase; half-lives are expressed in hours. Value ~1.61 h is consistent with hours for an abso')
- implicit units: 'α' → 1/h (from the popPK convention: 'Macro-rate constant (alpha) for the fast disposition phase; first-order rate constants are expressed in 1/h. The small v')
- implicit units: 'V/F' → L (from the popPK convention: 'Apparent volume of distribution (V/F) in a two-compartment model; volumes are expressed in liters. The paper uses a 200 ')
- implicit units: 'CL/F' → L/h (from the popPK convention: 'Apparent clearance (CL/F); clearances are expressed in L/h. The very small value (0.0008) is consistent with the extreme')
- implicit units: 'Tmax' → h (from the popPK convention: 'Time to maximum concentration; time parameters are expressed in hours. Value 12.90 h is consistent with hours for Tmax i')
- implicit units: 'Cmax' → ng/mL (from the popPK convention: 'Maximum plasma concentration; concentrations measured by HPLC with UV detection at 220 nm in mouse plasma. The paper rep')
- implicit units: 'AUC0→∞' → ng·h/mL (from the popPK convention: 'Area under the concentration-time curve from 0 to infinity; AUC units are concentration × time. Given Cmax in ng/mL and ')
- implicit units: 'AUC0→1440' → ng·h/mL (from the popPK convention: 'Partial AUC from 0 to 1440 min (24 h); same units as AUC0→∞, i.e., ng·h/mL. The smaller value (8786.10) relative to AUC0')
- implicit units: 'MRT' → h (from the popPK convention: 'Mean residence time; time parameters are expressed in hours. The very large value (37514.31 h) is consistent with the ex')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=3
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- population split: 'dopac' subgroup of Juárez_2017 (paper reports 3 populations: dopac, m-hpaa, p-hpaa)
- row roles (LLM): model_class=compartmental; 21/21 row label(s) assigned, 20 linked by role; re-tagged parent→3,4-dihydroxyphenylacetic acid (DOPAC) ×66
- molar mass: no plausible PubChem entry for 'anxiolytic fraction of Tilia americana' ('anxiolytic fraction of Tilia americana') — left in mass units
- molar mass: no plausible PubChem entry for '3,4-dihydroxyphenylacetic acid (DOPAC)' ('3,4-dihydroxyphenylacetic acid (DOPAC)') — left in mass units
- molar mass: no plausible PubChem entry for 'meta-hydroxyphenylacetic acid (m-HPAA)' ('meta-hydroxyphenylacetic acid (m-HPAA)') — left in mass units
- molar mass: no plausible PubChem entry for 'para-hydroxyphenylacetic acid (p-HPAA)' ('para-hydroxyphenylacetic acid (p-HPAA)') — left in mass units
- molar mass: no plausible PubChem entry for '3' ('no full name in the paper') — left in mass units
- molar mass: none found for 'anxiolytic fraction of Tilia americana' — its concentrations stay mass-only
- molar mass: none found for '3,4-dihydroxyphenylacetic acid (DOPAC)' — its concentrations stay mass-only
- molar mass: none found for 'meta-hydroxyphenylacetic acid (m-HPAA)' — its concentrations stay mass-only
- molar mass: none found for 'para-hydroxyphenylacetic acid (p-HPAA)' — its concentrations stay mass-only
- molar mass: none found for '3' — its concentrations stay mass-only

**Extraction notes:**
- table molecules-22-01260-t003: unparsed_numeric_cell
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.75 (15/20 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['anxiolytic fraction of tilia americana', '3,4-dihydroxyphenylacetic acid (dopac)', 'metabolism'], ['anxiolytic fraction of tilia americana', 'meta-hydroxyphenylacetic acid (m-hpaa)', 'metabolism'], ['anxiolytic fraction of tilia americana', 'para-hydroxyphenylacetic acid (p-hpaa)', 'metabolism']] | [['kaempferol', '3,4-dihydroxyphenylacetic acid (dopac)', 'metabolism'], ['kaempferol', 'meta-hydroxyphenylacetic acid (m-hpaa)', 'metabolism'], ['quercetin glucoside', 'para-hydroxyphenylacetic acid (p-hpaa)', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[k21]` |  | 0.0096 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ss]` |  | 0.89 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f].parameter_id` | Q76 | Q290 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | anxiolytic fraction of Tilia americana | standardized active fraction (Tilia americana) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 13 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['molecules-22-01260-t003:row16:col3'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['molecules-22-01260-t003:row17:col3'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['molecules-22-01260-t003:row13:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['molecules-22-01260-t003:row15:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['molecules-22-01260-t003:row3:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['molecules-22-01260-t003:row18:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['molecules-22-01260-t003:row14:col3'] |
| C5_dimension_Q59 | pass | [time] |  | ['molecules-22-01260-t003:row7:col3'] |
| C5_dimension_Q60 | pass | [time] |  | ['molecules-22-01260-t003:row8:col3'] |
| C5_dimension_Q67 | pass | 1 / [time] |  | ['molecules-22-01260-t003:row10:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['molecules-22-01260-t003:row12:col3'] |
| C5_dimension_Q95 | pass | [time] |  | ['molecules-22-01260-t003:row9:col3'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['molecules-22-01260-t003:row5:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none', 'none'] |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0008 L/h | ['molecules-22-01260-t003:row13:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 27.2 L | ['molecules-22-01260-t003:row12:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B2_34_dihydroxyphenylacetic_acid%5D%20D_234DihydroxyphenylAceticAcid_Jurez2017_dopac&amp;body=Drug%3A%202_34_dihydroxyphenylacetic_acid%0ARecord%3A%20D_234DihydroxyphenylAceticAcid_Jurez2017_dopac%0APaper%3A%20Ju%C3%A1rez_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_2_34_dihydroxyphenylacetic_acid%2FD_234DihydroxyphenylAceticAcid_Jurez2017_dopac%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-16 14:21 UTC</sub>
