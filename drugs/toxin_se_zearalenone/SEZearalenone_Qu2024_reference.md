<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;(S,E)-Zearalenone&quot;,&quot;href&quot;:&quot;drugs/toxin_se_zearalenone/&quot;},{&quot;label&quot;:&quot;Qu_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SeZearalenone_Buranatragool2015_reference&quot;,&quot;label&quot;:&quot;Buranatragool_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_se_zearalenone/SeZearalenone_Buranatragool2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SeZearalenone_Escriv2017_reference&quot;,&quot;label&quot;:&quot;Escriv\u00e1_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_se_zearalenone/SeZearalenone_Escriv2017_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SeZearalenone_Guerre2015_reference&quot;,&quot;label&quot;:&quot;Guerre_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_se_zearalenone/SeZearalenone_Guerre2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SeZearalenone_Mukherjee2014_reference&quot;,&quot;label&quot;:&quot;Mukherjee_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_se_zearalenone/SeZearalenone_Mukherjee2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SeZearalenone_Qin2026_zol&quot;,&quot;label&quot;:&quot;Qin_2026_zol&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_se_zearalenone/SeZearalenone_Qin2026_zol.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# (S,E)-Zearalenone — `SEZearalenone_Qu2024_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> Fecal excretion parameters (fe, Ae) for se zearalenone are assigned mass units (mg) despite dimensionless or amount definitions, causing a rejected structural mismatch.

<div class="pk-model-meta" hidden drug="(S,E)-Zearalenone" model-id="SEZearalenone_Qu2024_reference" status="rejected" stale="false" population="female Dezhou Donkeys" measured-compound="(S,E)-Zearalenone" parameterization="mechanistic" topology="1C"></div>

## Citation
Qu H, Zheng Y, Kang R, Feng Y, Li P, Wang Y et al. Toxicokinetics of Zearalenone following Oral Administration in Female Dezhou Donkeys. Toxins 16(1) (2024).
  ·  DOI: [10.3390/toxins16010051](https://doi.org/10.3390/toxins16010051)

## Population and dosing

**Population:** female Dezhou Donkeys · condition healthy · age group adult · n = 4.

**Dosing:** 140 mg, oral, single.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fe_s_e_zearalenone ae_s_e_zearalenone t1_2z_s_e_zearalenone v_s_e_zearalenone cl_s_e_zearalenone tlag_s_e_zearalenone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ZEN excretion via feces | fe | 1.61 | mg |
| α-ZOL excretion via feces | Ae | 2.96 | mg |
| elimination of half-life | t1/2z | 1.63 | h |
| volume of distribution | V | 216.17 | L/kg |
| CL | CL | 0.34 | L/h/kg |
| Aflatoxin B2 tRa | tlag | 5.0 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_se_zearalenone/SEZearalenone_Qu2024_reference/SEZearalenone_Qu2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Fecal excretion parameters (fe, Ae) for se zearalenone are assigned mass units (mg) despite dimensionless or amount definitions, causing a rejected structural mismatch.**

The fecal excretion fraction (fe) is recorded as 1.61 mg and the excreted amount (Ae) as 2.96 mg, but these parameters represent a dimensionless fraction and an absolute amount, respectively. This unit inconsistency triggered a dimension mismatch error because the mass unit conflicts with the parameter's definition. Additionally, the provided units lacked necessary conversion metadata to derive valid SI values, contributing to the rejection. Extracted — se zearalenone: fe 1.61 mg, Ae 2.96 mg, t1/2z 1.63 h, V 216 L/kg, CL 0.34 L/h/kg, tlag 5 min.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ZEN excretion via feces | `Q44` · fe | 1.61 | mg |  |  | mg | llm_confirmed (0.6) | toxins-16-00051-t004:row2:col1, toxins-16-00051-t004:row2:col2 |
| α-ZOL excretion via feces | `Q91` · Ae | 2.96 | mg | 2.96e-06 | kg | mg | llm_corrected (0.6) | toxins-16-00051-t004:row3:col1, toxins-16-00051-t004:row3:col2 |
| elimination of half-life | `Q57` · t1/2z | 1.63 | h | 5868 | s | h | half_life_rule (0.95) | Qu_2024:other_prose |
| volume of distribution | `Q61` · V | 216.17 | L/kg | 15.13 | m3 | L | exact (1) | Qu_2024:other_prose |
| CL | `Q22` · CL | 0.34 | L/h/kg | 6.611e-06 | m3/s | L/h | review_gapfill (0.7) | Buranatragool_2015:review |
| Aflatoxin B2 tRa | `Q83` · tlag | 5.0 | min | 300 | s | h | review_gapfill (0.7) | Braun_2020_2:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'mass value (mg)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'the amount ofsubstance (µmol)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'ZEN intake' — extend the ontology if this is a real PK parameter (source ['toxins-16-00051-t004:row1:col1', 'toxins-16-00051-t004:row1:col2'])
- unit_dimension_mismatch: 'ZEN excretion via feces' → Q44 (unit '[mass]' vs ontology 'dimensionless') — route to review
- dropped duplicate Q91 ('β-ZOL excretion via feces', value '3.24') — already have one for this compound
- unit_dimension_mismatch: 'Total ZEN excretion through feces (%)' → Q91 (unit 'dimensionless' vs ontology '[mass]') — route to review
- dropped duplicate Q91 ('Total ZEN excretion through feces (%)', value '2.50') — already have one for this compound
- dropped 'Absorption rate (%)' → Q49: unit '%' is a statistic (%, CV, RSE, shrinkage or fold), not a rate — the row is a variability or a ratio, not the estimate
- dropped duplicate Q91 ('ZEN excretion via urine', value '1.31') — already have one for this compound
- dropped duplicate Q91 ('α-ZOL excretion via urine', value '2.11') — already have one for this compound
- dropped duplicate Q91 ('β-ZOL excretion via urine', value '3.06') — already have one for this compound
- dropped duplicate Q44 ('Total ZEN excretion through urine (%)', value '2.11') — already have one for this compound
- salvaged Q57 ('elimination of half-life'=1.63) from results prose — parameter table was unreadable
- salvaged Q61 ('volume of distribution'=216.17) from results prose — parameter table was unreadable
- implicit units: 'volume of distribution' → L/kg (from the paper text: "The paper text explicitly states: 'the volume of distribution (Vd) was up to 216.17 ± 58.71 L/kg' and 'the volume of dis")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=(S,E)-Zearalenone
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 5 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- gap-filled Q22 (CL) from Buranatragool_2015's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Braun_2020_2's review values (primary lacked it)

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Buranatragool_2015:review'] |
| C5_dimension_Q44 | fail | dimensionless | mg ([mass]) | ['toxins-16-00051-t004:row2:col1', 'toxins-16-00051-t004:row2:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Qu_2024:other_prose'] |
| C5_dimension_Q83 | pass | [time] |  | ['Braun_2020_2:review'] |
| C5_dimension_Q91 | pass | [mass] |  | ['toxins-16-00051-t004:row3:col1', 'toxins-16-00051-t004:row3:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.34 | ['Buranatragool_2015:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 23.8 L/h | ['Buranatragool_2015:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.51e+04 L | ['Qu_2024:other_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bse_zearalenone%5D%20SEZearalenone_Qu2024_reference&amp;body=Drug%3A%20se_zearalenone%0ARecord%3A%20SEZearalenone_Qu2024_reference%0APaper%3A%20Qu_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_se_zearalenone%2FSEZearalenone_Qu2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 01:01 UTC</sub>
