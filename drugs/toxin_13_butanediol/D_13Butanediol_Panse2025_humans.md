<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;1,3-Butanediol&quot;,&quot;href&quot;:&quot;drugs/toxin_13_butanediol/&quot;},{&quot;label&quot;:&quot;Panse_2025 \u00b7 humans&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 1,3-Butanediol — `D_13Butanediol_Panse2025_humans`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span>

> The record was refused because the (R)-1 Km of 8070 μM has an amount-per-volume dimension where mass per volume was expected.

<div class="pk-model-meta" hidden drug="1,3-Butanediol" model-id="D_13Butanediol_Panse2025_humans" status="rejected" stale="false" population="pooled human and rat liver fractions" measured-compound="(R)-1" parameterization="mechanistic" topology="1C"></div>

## Citation
Panse N, Gerk PM. Characterizing the Hepatic Metabolic Pathway of Ketone Ester and Subsequent Metabolites Using Human and Rat Liver Fractions. The AAPS journal 27(2):65 (2025).
  ·  DOI: [10.1208/s12248-025-01044-7](https://doi.org/10.1208/s12248-025-01044-7)

## Population and dosing

**Population:** pooled human and rat liver fractions · condition in vitro hepatic metabolism.

**Dosed compound ≠ measured compound:** dosed (R)-1,3-butanediol, measured (R)-1.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="e_r_1 clint_r_1 clh_r_1 km_r_1 vmax_r_1 e_r_1_2 clint_r_1_2 clh_r_1_2 cl_r_1"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Extraction ratio | E | 0.967 | R |
| Clhep,int,unb (mL/min/kg BW) | CLint | 606 | mL/min/kg BW |
| Clhep,unb (well-stirred model) (mL/min/kg BW) | CLH | 20.8 | mL/min/kg BW |
| Km (μM) | Km | 8070 | μM |
| Vmax (μL/min/mg of protein) | Vmax | 27.1 | R |
| Extraction ratio | E | 0.15 | R |
| Clhep,int,unb (mL/min/kg BW) | CLint | 3.80 | R |
| Clhep,unb (well-stirred model) (mL/min/kg BW) | CLH | 3.17 | mL/min/kg BW |
| intrinsic clearance for male rats | CL | 5.86 | µL/min/mg of protein |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_13_butanediol/D_13Butanediol_Panse2025_humans/D_13Butanediol_Panse2025_humans_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was refused because the (R)-1 Km of 8070 μM has an amount-per-volume dimension where mass per volume was expected.**

The dimensional finding also treats mL/min/kg BW, reported for intrinsic clearance CLint 606, as volume per time rather than volume per time per mass. The reported units could not be converted to SI, leaving the affected parameter without an SI value. Extracted — 13 butanediol: E 0.967 R, CLint 606 mL/min/kg BW, CLH 20.8 mL/min/kg BW; (R)-1: Km 8.07e+03 μM, Vmax 27.1 R, E 0.15 R, CLint 3.8 R, CLH 3.17 mL/min/kg BW, CL 5.86 µL/min/mg of protein.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Extraction ratio | `Q38` · E | 0.967 | R | 0.967 |  | r | exact (1) | Panse_2025_table_1:row3:col1, Panse_2025_table_1:row17:col1 |
| Clhep,int,unb (mL/min/kg BW) | `Q3` · CLint | 606 | mL/min/kg BW |  |  | ml/(min·kg) | llm (0.6) | Panse_2025_table_1:row4:col1, Panse_2025_table_1:row18:col1 |
| Clhep,unb (well-stirred model) (mL/min/kg BW) | `Q25` · CLH | 20.8 | mL/min/kg BW | 2.427e-05 | m3/s | ml/(min·kg) | llm (0.6) | Panse_2025_table_1:row5:col1, Panse_2025_table_1:row19:col1 |
| Km (μM) | `Q1` · Km | 8070 | μM |  |  | (µM·ol)/l | exact (1) | Panse_2025_table_1:row8:col1 |
| Vmax (μL/min/mg of protein) | `Q66` · Vmax | 27.1 | R |  |  | r | special_case (0.95) | Panse_2025_table_1:row9:col1 |
| Extraction ratio | `Q38` · E | 0.15 | R |  |  | r | exact (1) | Panse_2025_table_1:row10:col1 |
| Clhep,int,unb (mL/min/kg BW) | `Q3` · CLint | 3.80 | R |  |  | r | llm (0.6) | Panse_2025_table_1:row11:col1 |
| Clhep,unb (well-stirred model) (mL/min/kg BW) | `Q25` · CLH | 3.17 | mL/min/kg BW | 3.698e-06 | m3/s | L/h | llm (0.6) | Panse_2025_table_1:row12:col1 |
| intrinsic clearance for male rats | `Q22` · CL | 5.86 | µL/min/mg of protein |  |  | µL/min/mg of protein | boundary (0.8) | Panse_2025:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Clhep,int,unb (mL/min/kg BW)' → Q3 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3 / [time] / [mass]') — route to review
- dropped duplicate Q25 ('Clhep,unb (parallel tube model) (mL/min/kg BW)', value '21.5') — already have one for this compound
- unit_dimension_mismatch: 'Km (μM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'R' (Vmax)
- unit_dimension_unknown: 'R' (E)
- unit_dimension_unknown: 'R' (CLint)
- unit_dimension_unknown: 'R' (CLH)
- dropped duplicate Q25 ('Clhep,unb (parallel tube model) (mL/min/kg BW)', value '2.87') — already have one for this compound
- unit inherited for E (Q38): 'R' from a same-Q-code sibling (this row's label had no unit)
- salvaged Q22 ('intrinsic clearance for male rats'=5.86) from results prose — parameter table was unreadable
- implicit units: 'Vmax (μL/min/mg of protein)' — the LLM proposed 'nmol/min/mg of protein', whose dimension does not fit Q66; left unset
- implicit units: 'Clhep,int,unb (mL/min/kg BW)' — the LLM proposed 'mL/min/kg BW', whose dimension does not fit Q3; left unset
- implicit units: 'Clhep,unb (well-stirred model) (mL/min/kg BW)' → mL/min/kg BW (from the paper text: 'The paper states: “The intrinsic hepatic clearance (mL/min/kg BW) for rats and humans were calculated using Eqs. (2) (3)')
- implicit units: 'intrinsic clearance for male rats' — the LLM proposed 'µL/min/mg of protein', whose dimension does not fit Q22; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=(R)-1
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 4 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — other model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'humans' subgroup of Panse_2025 (paper reports 3 populations: humans, rats female, rats male)
- row roles: 18 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=other; 6/6 row label(s) assigned, 21 linked by role; re-tagged parent→(R)-1 ×16
- molar mass: no plausible PubChem entry for 'Veech ketone mono-ester' ('Veech ketone mono-ester ((R)-3-hydroxybutyl(R)-3-hydroxybutyrate)') — left in mass units
- molar mass: none of 1 PubChem candidate(s) is '(R)-1' (LLM) — left in mass units
- molar mass: none found for 'Veech ketone mono-ester' — its concentrations stay mass-only
- molar mass: none found for '(R)-1' — its concentrations stay mass-only

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1
- table Panse_2025_table_1: ambiguous_numeric_format

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([substance] / [length] ** 3) | ['Panse_2025_table_1:row8:col1'] |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['Panse_2025_table_1:row5:col1', 'Panse_2025_table_1:row19:col1'] |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['Panse_2025_table_1:row12:col1'] |
| C5_dimension_Q3 | fail | [length] ** 3 / [time] / [mass] | mL/min/kg BW ([length] ** 3 / [time]) | ['Panse_2025_table_1:row4:col1', 'Panse_2025_table_1:row18:col1'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | µL/min/mg of protein | ['Panse_2025:other_prose'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [time] / [mass] | R | ['Panse_2025_table_1:row11:col1'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | R | ['Panse_2025_table_1:row9:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.86 | ['Panse_2025:other_prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B13_butanediol%5D%20D_13Butanediol_Panse2025_humans&amp;body=Drug%3A%2013_butanediol%0ARecord%3A%20D_13Butanediol_Panse2025_humans%0APaper%3A%20Panse_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_13_butanediol%2FD_13Butanediol_Panse2025_humans%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 08:15 UTC</sub>
