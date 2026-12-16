<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Polychlorinated biphenyls&quot;,&quot;href&quot;:&quot;toxins/PCB.md&quot;},{&quot;label&quot;:&quot;2,4,4&#x27;-Trichlorobiphenyl&quot;,&quot;href&quot;:&quot;drugs/toxin_244_trichlorobiphenyl/&quot;},{&quot;label&quot;:&quot;Adamu_2025 \u00b7 high_dose_hd&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 2,4,4'-Trichlorobiphenyl — `D_244Trichlorobiphenyl_Adamu2025_high_dose_hd`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> QH and V/F have no unit.

<div class="pk-model-meta" hidden drug="2,4,4&#39;-Trichlorobiphenyl" model-id="D_244Trichlorobiphenyl_Adamu2025_high_dose_hd" status="needs_review" stale="false" population="male rats" measured-compound="2" parameterization="apparent" topology="1C"></div>

## Citation
Adamu Y, Brandon NM, Adamcakova-Dodd A, Wang H, Thorne PS. Whole-Body Disposition and Metabolism of [14C]-2,4,4'-Trichlorobiphenyl (PCB28) Following Lung Administration in Rats. Environmental science & technology 59(43):23106–23124 (2025).
  ·  DOI: [10.1021/acs.est.5c07982](https://doi.org/10.1021/acs.est.5c07982)

## Population and dosing

**Population:** male rats · condition healthy.

**Dosing:** 0.0042, 0.042 mg, intratracheal, single.

**Dosed compound ≠ measured compound:** dosed 2,4,4'-Trichlorobiphenyl (PCB28), measured 2.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="qh_2 t1_2z_2 cl_2 v_f_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| lung | QH | 8.99 | 14C |
| The serum apparent terminal T 1/2 was | t1/2z | 11.7 | h |
| The apparent total serum clearance (Cl/F) of [14C]-PCB28 after i.t. administration was | CL | 0.35 | L/h |
| the apparent volume of distribution during the terminal phase (Vz/F) after single-dose extravascular administration was | V/F | 5.83 | mg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_244_trichlorobiphenyl/D_244Trichlorobiphenyl_Adamu2025_high_dose_hd/D_244Trichlorobiphenyl_Adamu2025_high_dose_hd_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.231). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**QH and V/F have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (QH and V/F), so that value has no SI equivalent. Extracted — 244 trichlorobiphenyl: QH 8.99 14C; 2: t1/2z 11.7 h, CL 0.35 L/h, V/F 5.83 mg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has 2,4,4'-Trichlorobiphenyl (PCB28), the second reading 2,4,4'-Trichlorobiphenyl ([14C]-PCB28); it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| lung | `Q369` · QH | 8.99 | 14C |  |  | 14c | exact (1) | tbl2:row3:col1 |
| The serum apparent terminal T 1/2 was | `Q57` · t1/2z | 11.7 | h | 4.212e+04 | s | h | toxin_unit_relink (0.85) | Adamu_2025:other_prose |
| The apparent total serum clearance (Cl/F) of [14C]-PCB28 after i.t. administration was | `Q22` · CL | 0.35 | L/h | 9.722e-08 | m3/s | L/h | boundary (0.8) | Adamu_2025:other_prose |
| the apparent volume of distribution during the terminal phase (Vz/F) after single-dose extravascular administration was | `Q76` · V/F | 5.83 | mg |  |  | mg | boundary (0.8) | Adamu_2025:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'tissues' — extend the ontology if this is a real PK parameter (source ['tbl2:row1:col1'])
- dropped unlinked row (NIL): 'blood/plasma ratio' — extend the ontology if this is a real PK parameter (source ['tbl2:row2:col1'])
- linked 'lung' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- unit_dimension_unknown: '14C' (QH)
- linked 'liver' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('liver', value '5.47') — already have one for this compound
- linked 'kidney' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('kidney', value '5.01') — already have one for this compound
- linked 'adipose' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('adipose', value '35.5') — already have one for this compound
- linked 'skin' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('skin', value '53.4') — already have one for this compound
- linked 'muscle' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('muscle', value '2.39') — already have one for this compound
- dropped duplicate Q369 ('heart', value '3.44') — already have one for this compound
- linked 'brain' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('brain', value '2.56') — already have one for this compound
- linked 'testis' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('testis', value '1.53') — already have one for this compound
- linked 'spleen' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('spleen', value '3.41') — already have one for this compound
- linked 'bladder' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('bladder', value '2.85') — already have one for this compound
- linked 'prostate' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('prostate', value '25.9') — already have one for this compound
- linked 'bronchi' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('bronchi', value '45.8') — already have one for this compound
- linked 'trachea' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('trachea', value '26.0') — already have one for this compound
- linked 'esophagus' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('esophagus', value '20.7') — already have one for this compound
- linked 'thyroid' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('thyroid', value '13.0') — already have one for this compound
- linked 'pancreas' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('pancreas', value '20.9') — already have one for this compound
- linked 'thymus' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- dropped duplicate Q369 ('thymus', value '3.56') — already have one for this compound
- salvaged Q57 ('The serum apparent terminal T 1/2 was'=11.7) from results prose — parameter table was unreadable
- salvaged Q22 ('The apparent total serum clearance (Cl/F) of [14C]-PCB28 after i.t. administration was'=0.35) from results prose — parameter table was unreadable
- salvaged Q76 ('the apparent volume of distribution during the terminal phase (Vz/F) after single-dose extravascular administration was'=5.83) from results prose — parameter table was unreadable
- implicit units: 'The serum apparent terminal T 1/2 was' → h (from the paper text: "The text states: 'The serum apparent terminal T 1/2 was 11.7 h (702 min) (Table ).'")
- implicit units: 'The apparent total serum clearance (Cl/F) of [14C]-PCB28 after i.t. administration was' → L/h (from the paper text: "The text states: 'The apparent total serum clearance (Cl/F) of [14C]-PCB28 after i.t. administration was 0.35 mg/h (0.00")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=2
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q369)')
- status held at "Needs review" — not promoted
- population split: 'high dose (hd)' subgroup of Adamu_2025 (paper reports 2 populations: high dose (hd), low dose (ld))
- row roles: 18 per-group rows of 2,4,4'-Trichlorobiphenyl (PCB28) hepatic_blood_flow but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=pbpk; 20/20 row label(s) assigned, 36 linked by role
- molar mass: no plausible PubChem entry for "2,4,4'-Trichlorobiphenyl (PCB28)" ("2,4,4'-Trichlorobiphenyl (PCB28)") — left in mass units
- molar mass: no plausible PubChem entry for 'Metabolites of PCB28' ('2′-OH-PCB28; 3′-, 5-, and 6-glucuronide-PCB28; 3-sulfate-PCB28; methyl sulfone, and quinone PCB metabolites') — left in mass units
- molar mass: no plausible PubChem entry for '2' ('2,2′,3,4,4′,5,6,6′-octachlorobiphenyl (PCB204)') — left in mass units
- molar mass: none found for "2,4,4'-Trichlorobiphenyl (PCB28)" — its concentrations stay mass-only
- molar mass: none found for 'Metabolites of PCB28' — its concentrations stay mass-only
- molar mass: none found for '2' — its concentrations stay mass-only
- review gap-fill skipped: this record measures '2', not 244_trichlorobiphenyl — the review values are the parent's

**Extraction notes:**
- companion parameter table 1 transcribed (8 record(s))
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.231 (3/13 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[blood/plasma ratio]` |  | 0.89 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bronchi]` |  | 45.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver]` |  | 5.47 | only_one_extracted |
| `gpt-oss-120b` | `parameters[lung].parameter_id` | Q369 | Q414 | mismatch |
| `gpt-oss-120b` | `parameters[skin]` |  | 53.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[the apparent total serum clearance (cl/f) of [14c]-pcb28 after i.t. administration was]` | 0.35 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the apparent volume of distribution during the terminal phase (vz/f) after single-dose extravascular administration was]` | 5.83 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the serum apparent terminal t 1/2 was]` | 11.7 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | 2,4,4'-Trichlorobiphenyl (PCB28) | 2,4,4'-Trichlorobiphenyl ([14C]-PCB28) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 11.7 | 11.55 | 0.9868 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Adamu_2025:other_prose'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Adamu_2025:other_prose'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | 14C |  |  | ['tbl2:row3:col1'] |
| C5_unit_missing_Q76 | fail | [length] ** 3 | mg |  |  | ['Adamu_2025:other_prose'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.35 L/h |  |  | ['Adamu_2025:other_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B244_trichlorobiphenyl%5D%20D_244Trichlorobiphenyl_Adamu2025_high_dose_hd&amp;body=Drug%3A%20244_trichlorobiphenyl%0ARecord%3A%20D_244Trichlorobiphenyl_Adamu2025_high_dose_hd%0APaper%3A%20Adamu_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_244_trichlorobiphenyl%2FD_244Trichlorobiphenyl_Adamu2025_high_dose_hd%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 00:18 UTC</sub>
