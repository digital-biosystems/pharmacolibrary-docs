<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Daidzein&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/&quot;},{&quot;label&quot;:&quot;Najjar_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Daidzein_Gautam2025_dz_solution&quot;,&quot;label&quot;:&quot;Gautam_2025_dz_solution&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Gautam2025_dz_solution.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Gautam2025_dzhapnps&quot;,&quot;label&quot;:&quot;Gautam_2025_dzhapnps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Gautam2025_dzhapnps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Janning2000_reference&quot;,&quot;label&quot;:&quot;Janning_2000_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Janning2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Kwiecie2020_dai_in_suspension_i_p_50_mg_kg&quot;,&quot;label&quot;:&quot;Kwiecie\u0144_2020_dai_in_suspension_i_p_50_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Kwiecie2020_dai_in_suspension_i_p_50_mg_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Kwiecie2020_gcd_eda_dai_i_p_1_35_mg_kg&quot;,&quot;label&quot;:&quot;Kwiecie\u0144_2020_gcd_eda_dai_i_p_1_35_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Kwiecie2020_gcd_eda_dai_i_p_1_35_mg_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Daidzein — `Daidzein_Najjar2024_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> Daidzein's dermal permeability unit could not be standardized, and the model lacks any kinetic parameters.

<div class="pk-model-meta" hidden drug="Daidzein" model-id="Daidzein_Najjar2024_reference" status="rejected" stale="false" population="European adults (virtual population of 100); rats" measured-compound="daidzein" parameterization="mechanistic" topology="1C"></div>

## Citation
Najjar A, Lange D, Géniès C, Kuehnl J, Zifle A, Jacques C et al. Development and validation of PBPK models for genistein and daidzein for use in a next-generation risk assessment. Frontiers in pharmacology 15:1421650 (2024).
  ·  DOI: [10.3389/fphar.2024.1421650](https://doi.org/10.3389/fphar.2024.1421650)

## Population and dosing

**Population:** European adults (virtual population of 100); rats · condition simulated cosmetic topical exposure and oral exposure · age group adult · n = 100.

**Dosing:** 0.3 mg/kg/day, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed daidzein (also genistein in a separate model), measured daidzein.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kp_derm_daidzein fu_daidzein clint_daidzein fm_daidzein"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Dermal delivery of parent chemical (% of applied dose): ex vivo : Human fresh skin, in formulation at 3 nmol/cm 2 | Kp_derm | 13.5 | cm/s |
| Fu, rat (%)(measured using rapid equilibrium dialysis) | fu | 3.15 | measured using rapid equilibrium dialysis |
| Hepatic clearance, human (µl/min/106 cells) | CLint | 15.4 | µl/min/106 cells |
| Skin first-pass (% of dose metabolized) in ex-vivo human fresh skin, in formulation at 3 nmol/cm2 | fm | 36 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_daidzein/Daidzein_Najjar2024_reference/Daidzein_Najjar2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Daidzein's dermal permeability unit could not be standardized, and the model lacks any kinetic parameters.**

The dermal permeability coefficient is reported in centimeters per second, a unit that could not be converted to standard SI units, leaving the parameter without a usable value. Additionally, the record contains no half-life, rate constants, volumes, or clearances to define the drug's kinetics. The available parameters describe absorption fractions and intrinsic metabolic capacity rather than time-dependent disposition. Extracted — daidzein: Kp_derm 13.5 cm/s, fu 3.15 measured using rapid equilibrium dialysis, CLint 15.4 µl/min/106 cells, fm 36.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Dermal delivery of parent chemical (% of applied dose): ex vivo : Human fresh skin, in formulation at 3 nmol/cm 2 | `Q412` · Kp_derm | 13.5 | cm/s | 0.135 | s | cm/s | llm (0.6) | T2:row7:col3 |
| Fu, rat (%)(measured using rapid equilibrium dialysis) | `Q46` · fu | 3.15 | measured using rapid equilibrium dialysis |  |  | d·m·easured·equilibrium·ialysis·rapid·using | llm_confirmed (0.6) | T2:row12:col3 |
| Hepatic clearance, human (µl/min/106 cells) | `Q3` · CLint | 15.4 | µl/min/106 cells |  |  | µl/(min·106cells) | llm_corrected (0.6) | T2:row21:col3 |
| Skin first-pass (% of dose metabolized) in ex-vivo human fresh skin, in formulation at 3 nmol/cm2 | `Q45` · fm | 36 |  | 0.36 |  |  | llm (0.6) | T2:row24:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'daidzein' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'measured using rapid equilibrium dialysis' (fu)
- dropped unlinked row (NIL): 'Blood:plasma ratio' — extend the ontology if this is a real PK parameter (source ['T2:row13:col3'])
- dropped 'Renal clearance (L/h)' → Q26 = 0: a clearance of 0 is not a parameter value (source ['T2:row19:col3'])
- unit_dimension_unknown: 'µl/min/106 cells' (CLint)
- dropped duplicate Q3 ('Hepatic clearance, rats (µl/min/106 cells)', value '31.8') — already have one for this compound
- 'Skin first-pass (% of dose metabolized) in ex-vivo human fresh skin, in formulation at 3 nmol/cm2' → Q45: printed without a unit and above 1 — read as a percentage
- implicit units: 'Hepatic clearance, human (µl/min/106 cells)' — the LLM proposed 'µL/min/10^6 cells', whose dimension does not fit Q3; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=daidzein
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table T2: unbound_uncertainty
- table T2: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q412 | pass | [length] / [time] |  | ['T2:row7:col3'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [mass] / [time] | µl/min/106 cells | ['T2:row21:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdaidzein%5D%20Daidzein_Najjar2024_reference&amp;body=Drug%3A%20daidzein%0ARecord%3A%20Daidzein_Najjar2024_reference%0APaper%3A%20Najjar_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_daidzein%2FDaidzein_Najjar2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 23:49 UTC</sub>
