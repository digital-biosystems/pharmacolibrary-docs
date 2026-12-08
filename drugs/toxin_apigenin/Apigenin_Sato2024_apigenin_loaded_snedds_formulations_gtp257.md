<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Apigenin&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/&quot;},{&quot;label&quot;:&quot;Sato_2024 \u00b7 apigenin_loaded_snedds_formulations_gtp2575&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Apigenin_Dai2026_reference&quot;,&quot;label&quot;:&quot;Dai_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Dai2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Apigenin_Wu2024v2_apnps_lut_metabolite&quot;,&quot;label&quot;:&quot;Wu_2024_2_apnps_lut_metabolite&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Apigenin_Wu2024v2_lutps&quot;,&quot;label&quot;:&quot;Wu_2024_2_lutps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Wu2024v2_lutps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Apigenin — `Apigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Apigenin’s apparent clearance (97.34 L/hr/kg) and bioavailability-adjusted volume (1854.3 L/kg) were rejected as implausibly large, consistent with a unit/scale extraction error.

<div class="pk-model-meta" hidden drug="Apigenin" model-id="Apigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257" status="rejected" stale="false" population="rats" measured-compound="Apigenin" parameterization="apparent" topology="1C"></div>

## Citation
Sato VH, Sato H, Sangfuang M, Nontakham J, Junyaprasert VB, Teeranachaideekul V et al. Enhancement of in vitro transcellular absorption and in vivo oral bioavailability of apigenin by self-nanoemulsifying drug delivery systems. Scientific reports 14(1):32148 (2024).
  ·  DOI: [10.1038/s41598-024-84063-2](https://doi.org/10.1038/s41598-024-84063-2)

## Population and dosing

**Population:** rats.

**Dosing:** 3500 mg, oral, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLnorm/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_apigenin tmax_apigenin auct_apigenin auc_apigenin kel_apigenin t1_2z_apigenin clnorm_f_apigenin v_f_apigenin frel_apigenin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cpeak,1 (ng/mL) | Cmax | 27.1 | ng/mL |
| Tpeak,1 (hr) | tmax | 0.83 | hr |
| AUC0−24 (µg ⋅hr/L) | AUCt | 418.6 | µg ⋅hr/L |
| AUC0−∞ (µg ⋅hr/L) | AUC∞ | 618.3 | µg ⋅hr/L |
| Ke (hr−1) | kel | 0.0609 | hr−1 |
| T1/2 (hr) | t1/2z | 13.42 | hr |
| CLtot/F (L/hr/kg) | CLnorm/F | 97.34 | L/hr/kg |
| Vd/F (L/kg) | V/F | 1854.3 | L/kg |
| Relative bioavailability | Frel | 3.8 | mg/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_apigenin/Apigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257/Apigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Apigenin’s apparent clearance (97.34 L/hr/kg) and bioavailability-adjusted volume (1854.3 L/kg) were rejected as implausibly large, consistent with a unit/scale extraction error.**

The record reports apparent clearance normalized to body size of 97.34 L/hr/kg and bioavailability-adjusted volume of 1854.3 L/kg. A reported unit could not be converted to SI, leaving the parameter without an SI value; the finding attributes the implausible magnitude to a unit/scale extraction error. Extracted — apigenin: Cmax 27.1 ng/mL, tmax 0.83 hr, AUCt 419 µg ⋅hr/L, AUC∞ 618 µg ⋅hr/L, kel 0.0609 hr−1, t1/2z 13.4 hr, CLnorm/F 97.3 L/hr/kg, V/F 1.85e+03 L/kg, … (+1).

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cpeak,1 (ng/mL) | `Q32` · Cmax | 27.1 | ng/mL | 2.71e-05 | kg/m3 | ng/ml | llm_confirmed (0.6) | Tab2:row1:col1 |
| Tpeak,1 (hr) | `Q56` · tmax | 0.83 | hr | 2988 | s | h | llm_confirmed (0.6) | Tab2:row3:col1 |
| AUC0−24 (µg ⋅hr/L) | `Q19` · AUCt | 418.6 | µg ⋅hr/L | 1.507 | kg*s/m3 | (h·µg)/l | llm (0.6) | Tab2:row7:col1 |
| AUC0−∞ (µg ⋅hr/L) | `Q17` · AUC∞ | 618.3 | µg ⋅hr/L | 2.226 | kg*s/m3 | (h·µg)/l | exact (1) | Tab2:row8:col1 |
| Ke (hr−1) | `Q47` · kel | 0.0609 | hr−1 | 1.692e-05 | 1/s | 1/h | exact (1) | Tab2:row9:col1 |
| T1/2 (hr) | `Q57` · t1/2z | 13.42 | hr | 4.831e+04 | s | h | half_life_rule (0.95) | Tab2:row10:col1 |
| CLtot/F (L/hr/kg) | `Q355` · CLnorm/F | 97.34 | L/hr/kg | 0.001893 | m3/s | l/(h·kg) | llm (0.6) | Tab2:row11:col1 |
| Vd/F (L/kg) | `Q76` · V/F | 1854.3 | L/kg | 129.8 | m3 | l/kg | exact (1) | Tab2:row12:col1 |
| Relative bioavailability | `Q87` · Frel | 3.8 | mg/kg |  |  |  | exact (1) | Tab2:row13:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q32 ('Cpeak,2 (ng/mL)', value '29.8') — already have one for this compound
- dropped duplicate Q56 ('Tpeak,2 (hr)', value '7.5') — already have one for this compound
- dropped duplicate Q32 ('Cmax (ng/mL)', value '37.7') — already have one for this compound
- dropped duplicate Q56 ('Tmax (hr)', value '4.0') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Apigenin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'apigenin-loaded snedds formulations, gtp2575' subgroup of Sato_2024 (paper reports 3 populations: apigenin coarse powder in 0.5% cmc-na, apigenin-loaded snedds formulations, gtp2575, apigenin-loaded snedds formulations, gtp3070)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab2:row8:col1'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab2:row7:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Tab2:row1:col1'] |
| C5_dimension_Q355 | pass | [length] ** 3 / [time] |  | ['Tab2:row11:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Tab2:row9:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Tab2:row3:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tab2:row10:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tab2:row12:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q76 | fail | volume within physiological range | 1.3e+05 L | ['Tab2:row12:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bapigenin%5D%20Apigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257&amp;body=Drug%3A%20apigenin%0ARecord%3A%20Apigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257%0APaper%3A%20Sato_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_apigenin%2FApigenin_Sato2024_apigenin_loaded_snedds_formulations_gtp257%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 13:14 UTC</sub>
