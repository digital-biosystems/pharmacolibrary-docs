<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Daidzein&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/&quot;},{&quot;label&quot;:&quot;Wang_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Daidzein_Gautam2025_dz_solution&quot;,&quot;label&quot;:&quot;Gautam_2025_dz_solution&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Gautam2025_dz_solution.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Gautam2025_dzhapnps&quot;,&quot;label&quot;:&quot;Gautam_2025_dzhapnps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Gautam2025_dzhapnps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Janning2000_reference&quot;,&quot;label&quot;:&quot;Janning_2000_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Janning2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Kwiecie2020_dai_in_suspension_i_p_50_mg_kg&quot;,&quot;label&quot;:&quot;Kwiecie\u0144_2020_dai_in_suspension_i_p_50_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Kwiecie2020_dai_in_suspension_i_p_50_mg_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daidzein_Kwiecie2020_gcd_eda_dai_i_p_1_35_mg_kg&quot;,&quot;label&quot;:&quot;Kwiecie\u0144_2020_gcd_eda_dai_i_p_1_35_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_daidzein/Daidzein_Kwiecie2020_gcd_eda_dai_i_p_1_35_mg_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Daidzein — `Daidzein_Wang2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q305 unit h g ([time] * [mass]) vs 1 / [time]; Q1 unit μM ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q370 unit h g ([time] * [mass]) vs [length] ** 3 / [time].

<div class="pk-model-meta" hidden drug="Daidzein" model-id="Daidzein_Wang2022_reference" status="rejected" stale="false" population="Human S-equol producers and nonproducers" measured-compound="Daidzein" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Wang Q, Spenkelink B, Boonpawa R, Rietjens IMCM. Use of Physiologically Based Pharmacokinetic Modeling to Predict Human Gut Microbial Conversion of Daidzein to S-Equol. Journal of agricultural and food chemistry 70(1):343–352 (2022).
  ·  DOI: [10.1021/acs.jafc.1c03950](https://doi.org/10.1021/acs.jafc.1c03950)

## Population and dosing

**Population:** Human S-equol producers and nonproducers · condition Modeled oral daidzein exposure; S-equol producer or nonproducer status.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kfm_dhd_dihydrodaidzein km_dhd_dihydrodaidzein clfm_dhd_dihydrodaidzein kfm_s_equol_glucuronides km_s_equol_glucuronides clfm_s_equol_glucuronides kfm_o_dma km_o_dma"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vmax^a (μmol/(h g) feces) | kfm | 0.35 | h g |
| Km^a (μM) | Km | 1.69 | μM |
| catalytic efficiency^b (mL/(h g) feces) | CLfm | 207.10 | h g |
| Vmaxᵃ (nmol/(min mg) S9 protein) | kfm | 4.62 | min mg |
| Kmᵃ (μM) | Km | 20.28 | μM |
| catalytic efficiencyᵇ (mL/(min mg) S9 protein) | CLfm | 0.23 | min mg |
| V_max^a (μmol/(h g) feces) | kfm | 0.024 | h g |
| K_m^a (μM) | Km | 6.24 | μM |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_daidzein/Daidzein_Wang2022_reference/Daidzein_Wang2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q305 unit h g ([time] * [mass]) vs 1 / [time]; Q1 unit μM ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q370 unit h g ([time] * [mass]) vs [length] ** 3 / [time].**

No model template covers this structure. None of the extracted parameters is daidzein's own; they describe DHD (dihydrodaidzein), S-equol glucuronides and O-DMA. Extracted — DHD (dihydrodaidzein): kfm 0.35 h g, Km 1.69 μM, CLfm 207 h g; S-equol glucuronides: kfm 4.62 min mg, Km 20.3 μM, CLfm 0.23 min mg; O-DMA: kfm 0.024 h g, Km 6.24 μM.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| Vmax^a (μmol/(h g) feces) | `Q305` · kfm | 0.35 | h g | h·g | exact (1) | Wang_2022_table_5:row0:col1, Wang_2022_table_5:row0:col2, Wang_2022_table_5:row0:col3, Wang_2022_table_5:row0:col4, Wang_2022_table_5:row0:col5, Wang_2022_table_5:row0:col6, Wang_2022_table_5:row0:col7, Wang_2022_table_5:row0:col8 |
| Km^a (μM) | `Q1` · Km | 1.69 | μM | (µM·ol)/l | llm_confirmed (0.6) | Wang_2022_table_5:row1:col1, Wang_2022_table_5:row1:col2, Wang_2022_table_5:row1:col3, Wang_2022_table_5:row1:col4, Wang_2022_table_5:row1:col5, Wang_2022_table_5:row1:col6, Wang_2022_table_5:row1:col7, Wang_2022_table_5:row1:col8 |
| catalytic efficiency^b (mL/(h g) feces) | `Q370` · CLfm | 207.10 | h g | h·g | exact (1) | Wang_2022_table_5:row2:col1, Wang_2022_table_5:row2:col2, Wang_2022_table_5:row2:col3, Wang_2022_table_5:row2:col4, Wang_2022_table_5:row2:col5, Wang_2022_table_5:row2:col6, Wang_2022_table_5:row2:col7, Wang_2022_table_5:row2:col8, Wang_2022_table_2:row2:col1, Wang_2022_table_2:row2:col2, Wang_2022_table_2:row2:col3, Wang_2022_table_2:row2:col4, Wang_2022_table_2:row2:col5 |
| Vmaxᵃ (nmol/(min mg) S9 protein) | `Q305` · kfm | 4.62 | min mg | min·mg | exact (1) | Wang_2022_table_4:row0:col1, Wang_2022_table_4:row0:col2, Wang_2022_table_4:row0:col3 |
| Kmᵃ (μM) | `Q1` · Km | 20.28 | μM | (µM·ol)/l | llm (0.6) | Wang_2022_table_4:row1:col1, Wang_2022_table_4:row1:col2, Wang_2022_table_4:row1:col3 |
| catalytic efficiencyᵇ (mL/(min mg) S9 protein) | `Q370` · CLfm | 0.23 | min mg | min·mg | exact (1) | Wang_2022_table_4:row2:col1, Wang_2022_table_4:row2:col2, Wang_2022_table_4:row2:col3 |
| V_max^a (μmol/(h g) feces) | `Q305` · kfm | 0.024 | h g | h·g | exact (1) | Wang_2022_table_2:row0:col1, Wang_2022_table_2:row0:col2, Wang_2022_table_2:row0:col3, Wang_2022_table_2:row0:col4, Wang_2022_table_2:row0:col5 |
| K_m^a (μM) | `Q1` · Km | 6.24 | μM | (µM·ol)/l | llm_confirmed (0.6) | Wang_2022_table_2:row1:col1, Wang_2022_table_2:row1:col2, Wang_2022_table_2:row1:col3, Wang_2022_table_2:row1:col4, Wang_2022_table_2:row1:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 's-equol glucuronide-1' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 's-equol glucuronide-2' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 's-equol sulfate' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Vmax^a (μmol/(h g) feces)' → Q305 (unit '[time] * [mass]' vs ontology '1 / [time]') — route to review
- unit_dimension_mismatch: 'Km^a (μM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'catalytic efficiency^b (mL/(h g) feces)' → Q370 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'Vmaxᵃ (nmol/(min mg) S9 protein)' → Q305 (unit '[time] * [mass]' vs ontology '1 / [time]') — route to review
- unit_dimension_mismatch: 'Kmᵃ (μM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'catalytic efficiencyᵇ (mL/(min mg) S9 protein)' → Q370 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- unit_dimension_mismatch: 'scaled Vmaxᶜ (μmol/(h kg) bw)' → Q305 (unit '[time] * [mass]' vs ontology '1 / [time]') — route to review
- dropped duplicate Q305 ('scaled Vmaxᶜ (μmol/(h kg) bw)', value '1018.74') — already have one for this compound
- conflicting Q305 for S-equol glucuronides: 'scaled Vmaxᶜ (μmol/(h kg) bw)' = '1018.74' vs 'Vmaxᵃ (nmol/(min mg) S9 protein)' = '4.62' — route to review
- unit_dimension_mismatch: 'scaled catalytic efficiencyᵈ (L/(h kg) bw)' → Q370 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q370 ('scaled catalytic efficiencyᵈ (L/(h kg) bw)', value '50.23') — already have one for this compound
- conflicting Q370 for S-equol glucuronides: 'scaled catalytic efficiencyᵈ (L/(h kg) bw)' = '50.23' vs 'catalytic efficiencyᵇ (mL/(min mg) S9 protein)' = '0.23' — route to review
- unit_dimension_mismatch: 'V_max^a (μmol/(h g) feces)' → Q305 (unit '[time] * [mass]' vs ontology '1 / [time]') — route to review
- unit_dimension_mismatch: 'K_m^a (μM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Daidzein
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 10/10 row label(s) assigned, 38 linked by role; re-tagged parent→DHD (dihydrodaidzein) ×3, S-equol→DHD (dihydrodaidzein) ×15, O-DMA→DHD (dihydrodaidzein) ×11, S-equol→S-equol glucuronides ×15, S-equol→O-DMA ×6
- molar mass: no plausible PubChem entry for 'S-equol glucuronides' ('S-equol glucuronides') — left in mass units
- molar mass: no plausible PubChem entry for 'S-equol sulfate' ('S-equol sulfate') — left in mass units
- molar mass: none found for 'S-equol glucuronides' — its concentrations stay mass-only
- molar mass: none found for 'S-equol sulfate' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- companion parameter table 4 transcribed (15 record(s))
- companion parameter table 2 transcribed (15 record(s))
- no LLM table selection; kept 3 deterministically-scored parameter table(s)

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([substance] / [length] ** 3) | ['Wang_2022_table_5:row1:col1', 'Wang_2022_table_5:row1:col2', 'Wang_2022_table_5:row1:col3', 'Wang_2022_table_5:row1:col4', 'Wang_2022_table_5:row1:col5', 'Wang_2022_table_5:row1:col6', 'Wang_2022_table_5:row1:col7', 'Wang_2022_table_5:row1:col8'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([substance] / [length] ** 3) | ['Wang_2022_table_4:row1:col1', 'Wang_2022_table_4:row1:col2', 'Wang_2022_table_4:row1:col3'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([substance] / [length] ** 3) | ['Wang_2022_table_2:row1:col1', 'Wang_2022_table_2:row1:col2', 'Wang_2022_table_2:row1:col3', 'Wang_2022_table_2:row1:col4', 'Wang_2022_table_2:row1:col5'] |
| C5_dimension_Q305 | fail | 1 / [time] | h g ([time] * [mass]) | ['Wang_2022_table_5:row0:col1', 'Wang_2022_table_5:row0:col2', 'Wang_2022_table_5:row0:col3', 'Wang_2022_table_5:row0:col4', 'Wang_2022_table_5:row0:col5', 'Wang_2022_table_5:row0:col6', 'Wang_2022_table_5:row0:col7', 'Wang_2022_table_5:row0:col8'] |
| C5_dimension_Q305 | fail | 1 / [time] | min mg ([time] * [mass]) | ['Wang_2022_table_4:row0:col1', 'Wang_2022_table_4:row0:col2', 'Wang_2022_table_4:row0:col3'] |
| C5_dimension_Q305 | fail | 1 / [time] | h g ([time] * [mass]) | ['Wang_2022_table_2:row0:col1', 'Wang_2022_table_2:row0:col2', 'Wang_2022_table_2:row0:col3', 'Wang_2022_table_2:row0:col4', 'Wang_2022_table_2:row0:col5'] |
| C5_dimension_Q370 | fail | [length] ** 3 / [time] | h g ([time] * [mass]) | ['Wang_2022_table_5:row2:col1', 'Wang_2022_table_5:row2:col2', 'Wang_2022_table_5:row2:col3', 'Wang_2022_table_5:row2:col4', 'Wang_2022_table_5:row2:col5', 'Wang_2022_table_5:row2:col6', 'Wang_2022_table_5:row2:col7', 'Wang_2022_table_5:row2:col8', 'Wang_2022_table_2:row2:col1', 'Wang_2022_table_2:row2:col2', 'Wang_2022_table_2:row2:col3', 'Wang_2022_table_2:row2:col4', 'Wang_2022_table_2:row2:col5'] |
| C5_dimension_Q370 | fail | [length] ** 3 / [time] | min mg ([time] * [mass]) | ['Wang_2022_table_4:row2:col1', 'Wang_2022_table_4:row2:col2', 'Wang_2022_table_4:row2:col3'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdaidzein%5D%20Daidzein_Wang2022_reference&amp;body=Drug%3A%20daidzein%0ARecord%3A%20Daidzein_Wang2022_reference%0APaper%3A%20Wang_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_daidzein%2FDaidzein_Wang2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 23:50 UTC</sub>
