<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;ustekinumab&quot;,&quot;href&quot;:&quot;drugs/drug_ustekinumab/&quot;},{&quot;label&quot;:&quot;Aguiar_2021 \u00b7 final&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ustekinumab_Adedokun2022_reference&quot;,&quot;label&quot;:&quot;Adedokun_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ustekinumab/Ustekinumab_Adedokun2022_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ustekinumab_Lam2026_reference&quot;,&quot;label&quot;:&quot;Lam_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ustekinumab/Ustekinumab_Lam2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ustekinumab_RodrguezFernndez2022_reference&quot;,&quot;label&quot;:&quot;Rodr\u00edguez-Fern\u00e1ndez_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ustekinumab/Ustekinumab_RodrguezFernndez2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ustekinumab_Widigson2024_reference&quot;,&quot;label&quot;:&quot;Widigson_2024_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ustekinumab/Ustekinumab_Widigson2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ustekinumab — `Ustekinumab_Aguiar2021_final`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> V/F has no unit; parameter(s) whose unit cannot belong to their code left out: 'Kd (nmol/L)' 0.168 nmol/L ≠ Q331.

<div class="pk-model-meta" hidden drug="ustekinumab" model-id="Ustekinumab_Aguiar2021_final" status="needs_review" stale="false" population="patients with Crohn&#39;s disease" measured-compound="ustekinumab" parameterization="apparent" topology="3C"></div>

## Citation
Aguiar Zdovc J, Hanžel J, Kurent T, Sever N, Koželj M, Smrekar N et al. Ustekinumab Dosing Individualization in Crohn's Disease Guided by a Population Pharmacokinetic-Pharmacodynamic Model. Pharmaceutics 13(10) (2021).
  ·  DOI: [10.3390/pharmaceutics13101587](https://doi.org/10.3390/pharmaceutics13101587)

## Population and dosing

**Population:** patients with Crohn's disease · condition Crohn's disease · age group adult.

**Dosing:** 90, 260, 390, 520 mg, mixed (iv, sc), multiple.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_ustekinumab cl_ustekinumab serum_albumin_on_cl_ustekinumab v1_ustekinumab q_ustekinumab v2_ustekinumab v_f_ustekinumab v_ustekinumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ka (day−1) | kabs | 0.381 | day−1 |
| CL (L/day) a | CL | 0.277 | L/day |
| serum_albumin_on_cl | serum_albumin_on_cl | -0.0165 |  |
| Vc (L) b | V1 | 3.57 | L |
| Q (L/day) | Q | 1.89 | L/day |
| Vp (L) c | V2 | 3.30 | L |
| FCGR3A-158 V/F, F/F | V/F | 71.0 |  |
| Vc–target (L) | V | 2.44 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ustekinumab/Ustekinumab_Aguiar2021_final/Ustekinumab_Aguiar2021_final_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**V/F has no unit; parameter(s) whose unit cannot belong to their code left out: 'Kd (nmol/L)' 0.168 nmol/L ≠ Q331.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — ustekinumab: kabs 0.381 day−1, CL 0.277 L/day, V1 3.57 L, Q 1.89 L/day, V2 3.3 L, V/F 71, V 2.44 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl (l/day) a].covariate_forms`: this record has none, the second reading ['linear_fractional']; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ka (day−1) | `Q49` · kabs | 0.381 | day−1 | 4.41e-06 | 1/s | 1/d | exact (1) | pharmaceutics-13-01587-t002:row3:col2 |
| CL (L/day) a | `Q22` · CL | 0.277 | L/day | 3.206e-09 | m3/s | L/h | llm_confirmed (0.6) | pharmaceutics-13-01587-t002:row4:col2 |
| serum_albumin_on_cl | `Q900` · serum_albumin_on_cl | -0.0165 |  |  |  |  |  | pharmaceutics-13-01587-t002:row7:col2 |
| Vc (L) b | `Q63` · V1 | 3.57 | L | 0.00357 | m3 | L | llm_confirmed (0.6) | pharmaceutics-13-01587-t002:row8:col2 |
| Q (L/day) | `Q30` · Q | 1.89 | L/day | 2.187e-08 | m3/s | l/d | exact (1) | pharmaceutics-13-01587-t002:row10:col2 |
| Vp (L) c | `Q64` · V2 | 3.30 | L | 0.0033 | m3 | L | llm_confirmed (0.6) | pharmaceutics-13-01587-t002:row11:col2 |
| FCGR3A-158 V/F, F/F | `Q76` · V/F | 71.0 |  |  |  |  | llm_confirmed (0.6) | pharmaceutics-13-01587-t002:row15:col2 |
| Vc–target (L) | `Q61` · V | 2.44 | L | 0.00244 | m3 | l | llm_corrected (0.6) | pharmaceutics-13-01587-t002:row20:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'IIV CL (%, CV) e' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'IIV Vc (%, CV) e' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'IIV Vp (%, CV) e' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'IIV F (%, SD) e' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'IIV Ksyn (%, CV) e' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'Additive RUV (nmol/L) e' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional RUV (%) e' routed out of structural estimates ('Residual variability')
- dropped unlinked row (NIL): 'FFM on CL' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row5:col2'])
- dropped unlinked row (NIL): 'bio-naïve on CL' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row6:col2'])
- covariate level 'Serum albumin on CL' → Q900:serum_albumin_on_cl = -0.0165 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'FFM on Vc' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row9:col2'])
- dropped unlinked row (NIL): 'FFM on Vp' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row12:col2'])
- dropped unlinked row (NIL): 'FCGR3A-158 V/V' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row14:col2'])
- dropped unlinked row (NIL): 'Serum CRP on Ksyn' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row18:col2'])
- dropped duplicate Q30 ('Qtarget (L/d)', value '0.493') — already have one for this compound
- dropped unlinked row (NIL): 'Vp–target (L)' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-01587-t002:row22:col2'])
- unit_dimension_mismatch: 'Kd (nmol/L)' → Q331 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Kd (nmol/L)' left out of the parameters: its unit 'nmol/L' cannot be Q331 (KD) — see dimension_conflicts
- implicit units: 'CL (L/day) a' → L/day (from the paper text: "The paper text states: 'our study: 0.277 L/day' when comparing the linear CL to Wang et al.")
- implicit units: 'Vc (L) b' → L (from the popPK convention: "The table caption defines Vc as 'volume of distribution in central compartment'. Standard convention for volume paramete")
- implicit units: 'Vp (L) c' → L (from the popPK convention: "The table caption defines Vp as 'volume of distribution in peripheral compartment'. Standard convention for volume param")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=ustekinumab
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count
- model-stage split: 'final model' is the final model of Aguiar_2021 (paper reports 2 stages: base model, final model); same population, different model-building step
- molar mass: none found for 'ustekinumab' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell pharmaceutics-13-01587-t002:row3:col3 = '0.380 (0.341–0.422)'
- unparsed cell pharmaceutics-13-01587-t002:row4:col3 = '0.275 (0.259–0.294)'
- unparsed cell pharmaceutics-13-01587-t002:row5:col3 = '0.596 (0.539–0.673)'
- unparsed cell pharmaceutics-13-01587-t002:row6:col3 = '−0.232 (−0.280–−0.192)'
- unparsed cell pharmaceutics-13-01587-t002:row7:col3 = '−0.0170 (−0.0224–−0.0127)'
- unparsed cell pharmaceutics-13-01587-t002:row8:col3 = '3.56 (3.41–3.70)'
- unparsed cell pharmaceutics-13-01587-t002:row9:col3 = '0.587 (0.534–0.644)'
- unparsed cell pharmaceutics-13-01587-t002:row10:col3 = '1.88 (1.69–2.11)'
- unparsed cell pharmaceutics-13-01587-t002:row11:col3 = '3.27 (3.01–3.52)'
- unparsed cell pharmaceutics-13-01587-t002:row12:col3 = '0.581 (0.512–0.660)'
- unparsed cell pharmaceutics-13-01587-t002:row14:col3 = '88.8 (86.1–92.4)'
- unparsed cell pharmaceutics-13-01587-t002:row15:col3 = '70.8 (65.3–75.8)'
- unparsed cell pharmaceutics-13-01587-t002:row18:col3 = '0.0843 (0.0772–0.0883)'
- unparsed cell pharmaceutics-13-01587-t002:row20:col3 = '2.44 (2.27–2.81)'
- unparsed cell pharmaceutics-13-01587-t002:row21:col3 = '0.488 (0.440–0.539)'
- unparsed cell pharmaceutics-13-01587-t002:row22:col3 = '10.9 (9.87–12.0)'
- unparsed cell pharmaceutics-13-01587-t002:row25:col3 = '0.168 (0.154–0.196)'
- unparsed cell pharmaceutics-13-01587-t002:row27:col3 = '18.0 (16.0–20.1)'
- unparsed cell pharmaceutics-13-01587-t002:row28:col3 = '9.79 (8.88–10.8)'
- unparsed cell pharmaceutics-13-01587-t002:row29:col3 = '23.6 (19.7–26.0)'
- unparsed cell pharmaceutics-13-01587-t002:row30:col3 = '17.4 (15.8–20.2)'
- unparsed cell pharmaceutics-13-01587-t002:row31:col3 = '98.4 (83.4–110)'
- unparsed cell pharmaceutics-13-01587-t002:row33:col3 = '4.58 (4.09–5.86)'
- unparsed cell pharmaceutics-13-01587-t002:row34:col3 = '7.74 (6.94–8.55)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (10/15 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl (l/day) a].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[ffm on cl]` | 0.598 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ffm on vp]` | 0.586 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_albumin]` |  | -0.0165 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q46_albumin]` | -0.0165 |  | only_one_extracted |

</details>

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-13-01587-t002:row4:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-13-01587-t002:row10:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['pharmaceutics-13-01587-t002:row3:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['pharmaceutics-13-01587-t002:row20:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pharmaceutics-13-01587-t002:row8:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-13-01587-t002:row11:col2'] |
| C5_unit_missing_Q76 | fail | [length] ** 3 |  | ['pharmaceutics-13-01587-t002:row15:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0115 L/h | ['pharmaceutics-13-01587-t002:row4:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.44 L | ['pharmaceutics-13-01587-t002:row20:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.57 L | ['pharmaceutics-13-01587-t002:row8:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 3.3 L | ['pharmaceutics-13-01587-t002:row11:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bustekinumab%5D%20Ustekinumab_Aguiar2021_final&amp;body=Drug%3A%20ustekinumab%0ARecord%3A%20Ustekinumab_Aguiar2021_final%0APaper%3A%20Aguiar_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ustekinumab%2FUstekinumab_Aguiar2021_final%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 01:03 UTC</sub>
