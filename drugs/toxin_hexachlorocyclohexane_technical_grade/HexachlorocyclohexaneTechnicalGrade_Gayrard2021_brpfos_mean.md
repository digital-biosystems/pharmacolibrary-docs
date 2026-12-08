<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Hexachlorocyclohexane, technical Grade&quot;,&quot;href&quot;:&quot;drugs/toxin_hexachlorocyclohexane_technical_grade/&quot;},{&quot;label&quot;:&quot;Gayrard_2021 \u00b7 brpfos_mean&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Hexachlorocyclohexane, technical Grade — `HexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

> The model for hexachlorocyclohexane contains parameters for BDE-47 and an unrelated DEHP-to-MEHP metabolite link, rendering it invalid.

<div class="pk-model-meta" hidden drug="Hexachlorocyclohexane, technical Grade" model-id="HexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean" status="rejected" stale="false" population="rabbits" measured-compound="β-Hexachlorocyclohexane" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Gayrard V, Moreau J, Picard-Hagen N, Helies V, Marchand P, Antignac JP et al. Use of Mixture Dosing and Nonlinear Mixed Effect Modeling of Eight Environmental Contaminants in Rabbits to Improve Extrapolation Value of Toxicokinetic Data. Environmental health perspectives 129(11):117006 (2021).
  ·  DOI: [10.1289/EHP8957](https://doi.org/10.1289/EHP8957)

## Population and dosing

**Population:** rabbits · condition healthy · age group adult · n = 12.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_2_2_4_4_tetrabromodiphenyl_ether_bde_47 cl_2_2_4_4_tetrabromodiphenyl_ether_bde_47 clnorm_2_2_4_4_tetrabromodiphenyl_ether_bde_47 v2_2_2_4_4_tetrabromodiphenyl_ether_bde_47 auc_2_2_4_4_tetrabromodiphenyl_ether_bde_47 vss_2_2_4_4_tetrabromodiphenyl_ether_bde_47 t1_2z_2_2_4_4_tetrabromodiphenyl_ether_bde_47 mrt_2_2_4_4_tetrabromodiphenyl_ether_bde_47"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Bioavailability | Fab | 1 |  |
| Clearance (L/kg/h) | CL | 0.00019 | L/kg/h |
| Clearance(s) of distribution (L/kg/h) | CLnorm | 0.027 | L/kg/h |
| Volume(s) of the peripheral compartment (L/kg) | V2 | 0.049 | L/kg |
| AUCIV (μmol×h/L) | AUC | 385 | μmol×h/L |
| VSS (L/kg) | Vss | 0.19 | L/kg |
| Half-life (h) | t1/2z | 685 | h |
| MRT (h) | MRT | 988 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_hexachlorocyclohexane_technical_grade/HexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean/HexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.692). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model for hexachlorocyclohexane contains parameters for BDE-47 and an unrelated DEHP-to-MEHP metabolite link, rendering it invalid.**

All extracted parameters, such as the clearance of 0.00019 L/kg/h, are assigned to 2,2′,4,4′-tetrabromodiphenyl ether (BDE-47) rather than the measured compound β-hexachlorocyclohexane. Additionally, the record specifies a metabolite link from Di(2-ethylhexyl)phthalate (DEHP) to Mono-2-ethylhexyl phthalate (MEHP), which has no pharmacokinetic path from the administered dose. The second reader disagreed with the presence of the DEHP metabolite link and the extraction of a peripheral distribution clearance value of 0.027 L/kg/h. Extracted — 2,2′,4,4′-tetrabromodiphenyl ether (BDE-47): Fab 1, CL 0.00019 L/kg/h, CLnorm 0.027 L/kg/h, V2 0.049 L/kg, AUC 385 μmol×h/L, Vss 0.19 L/kg, t1/2z 685 h, MRT 988 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has β-Hexachlorocyclohexane, the second reading β-HCH; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Bioavailability | `Q40` · Fab | 1 |  |  |  |  | exact (1) | t4:row2:col17 |
| Clearance (L/kg/h) | `Q22` · CL | 0.00019 | L/kg/h | 3.694e-09 | m3/s | l/(h·kg) | exact (1) | t4:row3:col17 |
| Clearance(s) of distribution (L/kg/h) | `Q354` · CLnorm | 0.027 | L/kg/h | 5.25e-07 | m3/s | l/(h·kg) | llm_corrected (0.6) | t4:row4:col17 |
| Volume(s) of the peripheral compartment (L/kg) | `Q64` · V2 | 0.049 | L/kg | 0.00343 | m3 | l/kg | boundary_compartment (0.9) | t4:row5:col17 |
| AUCIV (μmol×h/L) | `Q88` · AUC | 385 | μmol×h/L |  |  | (h·µM·ol)/l | route_fold (0.9) | t4:row6:col17 |
| VSS (L/kg) | `Q65` · Vss | 0.19 | L/kg | 0.0133 | m3 | l/kg | exact (1) | t4:row9:col17 |
| Half-life (h) | `Q57` · t1/2z | 685 | h | 2.466e+06 | s | h | half_life_rule (0.95) | t4:row10:col17 |
| MRT (h) | `Q53` · MRT | 988 | h | 3.557e+06 | s | h | exact (1) | t4:row11:col17 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'μmol×h/L' (AUC)
- implicit units: 'AUCIV (μmol×h/L)' — the LLM proposed 'μmol×h/L', whose dimension does not fit Q88; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=β-Hexachlorocyclohexane
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'brpfos / mean' subgroup of Gayrard_2021 (paper reports 9 populations: bde-47 / mean, bps / mean, brpfos / mean, hcb / mean, mehp* / mean, npfos / mean, pfoa** / mean, pp′dde / mean, β-hch / mean)
- row roles (LLM): model_class=noncompartmental; 10/10 row label(s) assigned, 25 linked by role; re-tagged parent→2,2′,4,4′-tetrabromodiphenyl ether (BDE-47) ×82
- molar mass: no plausible PubChem entry for 'Di(2-ethylhexyl)phthalate (DEHP)' ('Di(2-ethylhexyl)phthalate (DEHP)') — left in mass units
- molar mass: no plausible PubChem entry for 'Mono-2-ethylhexyl phthalate (MEHP)' ('Mono-2-ethylhexyl phthalate (MEHP)') — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'β-Hexachlorocyclohexane' (LLM) — left in mass units
- molar mass: none found for 'Di(2-ethylhexyl)phthalate (DEHP)' — its concentrations stay mass-only
- molar mass: none found for 'Mono-2-ethylhexyl phthalate (MEHP)' — its concentrations stay mass-only
- molar mass: none found for 'β-Hexachlorocyclohexane' — its concentrations stay mass-only

**Extraction notes:**
- table t4: ambiguous_numeric_format
- table t4: unbound_uncertainty
- table t4: unparsed_numeric_cell
- table Gayrard_2021_table_2: ragged_grid
- companion parameter table 2 transcribed (75 record(s))
- table Gayrard_2021_table_3: ambiguous_numeric_format
- table Gayrard_2021_table_3: ragged_grid
- table Gayrard_2021_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (85 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.692 (9/13 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['di(2-ethylhexyl)phthalate (dehp)', 'mono-2-ethylhexyl phthalate (mehp)', 'metabolite']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[clearance(s) of distribution]` | 0.027 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | β-Hexachlorocyclohexane | β-HCH | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | β-Hexachlorocyclohexane | β-HCH | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['t4:row3:col17'] |
| C5_dimension_Q354 | pass | [length] ** 3 / [time] |  | ['t4:row4:col17'] |
| C5_dimension_Q53 | pass | [time] |  | ['t4:row11:col17'] |
| C5_dimension_Q57 | pass | [time] |  | ['t4:row10:col17'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['t4:row5:col17'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['t4:row9:col17'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | μmol×h/L | ['t4:row6:col17'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.00019 | ['t4:row3:col17'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['unknown'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0133 L/h | ['t4:row3:col17'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 3.43 L | ['t4:row5:col17'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 13.3 L | ['t4:row9:col17'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhexachlorocyclohexane_technical_grade%5D%20HexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean&amp;body=Drug%3A%20hexachlorocyclohexane_technical_grade%0ARecord%3A%20HexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean%0APaper%3A%20Gayrard_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hexachlorocyclohexane_technical_grade%2FHexachlorocyclohexaneTechnicalGrade_Gayrard2021_brpfos_mean%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 17:25 UTC</sub>
