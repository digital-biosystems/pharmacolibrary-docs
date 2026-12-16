<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;talazoparib&quot;,&quot;href&quot;:&quot;drugs/drug_talazoparib/&quot;},{&quot;label&quot;:&quot;Hadigol_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Talazoparib_Guo2022_estimate&quot;,&quot;label&quot;:&quot;Guo_2022_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_talazoparib/Talazoparib_Guo2022_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# talazoparib — `Talazoparib_Hadigol2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q49 unit mL/ng ([length] ** 3 / [mass]) vs 1 / [time].

<div class="pk-model-meta" hidden drug="talazoparib" model-id="Talazoparib_Hadigol2026_reference" status="rejected" stale="false" population="patients with metastatic castration-resistant prostate cancer" measured-compound="talazoparib" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Hadigol M, Williams JH, Shi H, Yang DZ, Hoffman J, Wang DD. Population Pharmacokinetics Analysis of Talazoparib and Enzalutamide Combination Therapy for Patients With Metastatic Castration-Resistant Prostate Cancer. Journal of clinical pharmacology 66(2):e70125 (2026).
  ·  DOI: [10.1002/jcph.70125](https://doi.org/10.1002/jcph.70125)

## Population and dosing

**Population:** patients with metastatic castration-resistant prostate cancer · condition metastatic castration-resistant prostate cancer · age group adult.

**Dosing:** 0.5, 1 mg, oral, multiple, every 24 h.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 15 extracted, plus 5 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_talazoparib v1_f_talazoparib v_talazoparib q_talazoparib kabs_talazoparib cl_f_enzalutamide v_f_enzalutamide q_f_enzalutamide kabs_enzalutamide fe_enzalutamide cl_n_desmethyl_enzalutamide v1_n_desmethyl_enzalutamide q_n_desmethyl_enzalutamide v2_n_desmethyl_enzalutamide fm_n_desmethyl_enzalutamide theta_cl_f_age_enzalutamide theta_cl_f_body_weight_enzalutamide theta_q319_body_weight_enzalutamide theta_q354_body_weight_n_desmethyl_enzalutamide theta_q1_body_weight_n_desmethyl_enzalutamide"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| (L/h) | CL | 5.078 | L/h | 3.887 |
| θ Vct/Ft (L) | V1/F | 14.389 | L | 0.462 |
| θ Vpt/Ft (L) | V | 382.135 | L | 4.735 |
| θ Qt/Ft (L/h) | Q | 15.568 | L/h | 0.053 |
| θ kat (1/h) | kabs | 0.157 | mL/ng | 0.071 |
| θ CLe/Fe (L/h) | CL/F | 0.425 | L/h | 0.74 |
| θ Vce/Fe (L) | V/F | 25.293 | L | 11.31 |
| θ Qe/Fe (L/h) | Q/F | 20.644 | L/h | 7.29 |
| θ kae (1/h) | kabs | 3.431 | mL/ng | 13.85 |
| θ Fe (Fixed) | fe | 1.000 | Fixed |  |
| θ CLn (L/h) | CL | 0.286 | L/h | 0.89 |
| θ Vcn (L) | V1 | 44.944 | L | 9.32 |
| θ Qn (L/h) | Q | 9.443 | L/h | 14.28 |
| θ Vpn (L) | V2 | 52.373 | L | 7.23 |
| θ Fmet (Fixed) | fm | 0.634 | Fixed |  |
| theta_cl_f_age | theta_cl_f_age | -0.003 |  | 27.53 |
| theta_cl_f_body_weight | theta_cl_f_body_weight | 0.549 |  | 6.42 |
| theta_q319_body_weight | theta_q319_body_weight | 3.495 |  | 7.99 |
| theta_q354_body_weight | theta_q354_body_weight | 0.006 |  | 9.42 |
| theta_q1_body_weight | theta_q1_body_weight | 0.027 |  | 2.52 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_talazoparib/Talazoparib_Hadigol2026_reference/Talazoparib_Hadigol2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.48). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q49 unit mL/ng ([length] ** 3 / [mass]) vs 1 / [time].**

A reported unit could not be converted (kabs, kabs, fe and fm), so that value has no SI equivalent. Extracted — talazoparib: CL 5.08 L/h, V1/F 14.4 L, V 382 L, Q 15.6 L/h, kabs 0.157 mL/ng; enzalutamide: CL/F 0.425 L/h, V/F 25.3 L, Q/F 20.6 L/h, kabs 3.43 mL/ng, fe 1 Fixed; N-desmethyl enzalutamide: CL 0.286 L/h, V1 44.9 L, Q 9.44 L/h, V2 52.4 L, fm 0.634 Fixed.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has talazoparib, the second reading unknown; it also differs on 25 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| (L/h) | `Q22` · CL | 5.078 | L/h | 1.411e-06 | m3/s | l/h | 3.887 | exact (1) | jcph70125-tbl-0003:row1:col1, jcph70125-tbl-0003:row1:col2, jcph70125-tbl-0003:row1:col3 |
| θ Vct/Ft (L) | `Q290` · V1/F | 14.389 | L | 0.01439 | m3 | l | 0.462 | llm (0.6) | jcph70125-tbl-0003:row2:col1, jcph70125-tbl-0003:row2:col2, jcph70125-tbl-0003:row2:col3 |
| θ Vpt/Ft (L) | `Q61` · V | 382.135 | L | 0.3821 | m3 | l | 4.735 | llm (0.6) | jcph70125-tbl-0003:row3:col1, jcph70125-tbl-0003:row3:col2, jcph70125-tbl-0003:row3:col3 |
| θ Qt/Ft (L/h) | `Q30` · Q | 15.568 | L/h | 4.324e-06 | m3/s | l/h | 0.053 | exact (1) | jcph70125-tbl-0003:row4:col1, jcph70125-tbl-0003:row4:col2, jcph70125-tbl-0003:row4:col3 |
| θ kat (1/h) | `Q49` · kabs | 0.157 | mL/ng |  |  | ml/ng | 0.071 | exact (1) | jcph70125-tbl-0003:row6:col1, jcph70125-tbl-0003:row6:col3 |
| θ CLe/Fe (L/h) | `Q27` · CL/F | 0.425 | L/h | 1.181e-07 | m3/s | l/h | 0.74 | llm (0.6) | Hadigol_2026_table_1:row0:col1, Hadigol_2026_table_1:row0:col2, Hadigol_2026_table_1:row0:col3 |
| θ Vce/Fe (L) | `Q76` · V/F | 25.293 | L | 0.02529 | m3 | l | 11.31 | llm (0.6) | Hadigol_2026_table_1:row1:col1, Hadigol_2026_table_1:row1:col2, Hadigol_2026_table_1:row1:col3 |
| θ Qe/Fe (L/h) | `Q69` · Q/F | 20.644 | L/h | 5.734e-06 | m3/s | l/h | 7.29 | llm (0.6) | Hadigol_2026_table_1:row2:col1, Hadigol_2026_table_1:row2:col2, Hadigol_2026_table_1:row2:col3 |
| θ kae (1/h) | `Q49` · kabs | 3.431 | mL/ng |  |  | ml/ng | 13.85 | exact (1) | Hadigol_2026_table_1:row4:col1, Hadigol_2026_table_1:row4:col2, Hadigol_2026_table_1:row4:col3 |
| θ Fe (Fixed) | `Q44` · fe | 1.000 | Fixed |  |  | fixed |  | llm_confirmed (0.6) | Hadigol_2026_table_1:row5:col1 |
| θ CLn (L/h) | `Q22` · CL | 0.286 | L/h | 7.944e-08 | m3/s | l/h | 0.89 | exact (1) | Hadigol_2026_table_2:row0:col1, Hadigol_2026_table_2:row0:col2, Hadigol_2026_table_2:row0:col3 |
| θ Vcn (L) | `Q63` · V1 | 44.944 | L | 0.04494 | m3 | l | 9.32 | exact (1) | Hadigol_2026_table_2:row1:col1, Hadigol_2026_table_2:row1:col2, Hadigol_2026_table_2:row1:col3 |
| θ Qn (L/h) | `Q30` · Q | 9.443 | L/h | 2.623e-06 | m3/s | l/h | 14.28 | exact (1) | Hadigol_2026_table_2:row2:col1, Hadigol_2026_table_2:row2:col2, Hadigol_2026_table_2:row2:col3 |
| θ Vpn (L) | `Q64` · V2 | 52.373 | L | 0.05237 | m3 | l | 7.23 | exact (1) | Hadigol_2026_table_2:row3:col1, Hadigol_2026_table_2:row3:col2, Hadigol_2026_table_2:row3:col3 |
| θ Fmet (Fixed) | `Q45` · fm | 0.634 | Fixed |  |  | fixed |  | exact (1) | Hadigol_2026_table_2:row4:col1 |
| theta_cl_f_age | `Q900` · theta_cl_f_age | -0.003 |  |  |  |  | 27.53 |  | Hadigol_2026_table_1:row7:col1, Hadigol_2026_table_1:row7:col2, Hadigol_2026_table_1:row7:col3 |
| theta_cl_f_body_weight | `Q900` · theta_cl_f_body_weight | 0.549 |  |  |  |  | 6.42 |  | Hadigol_2026_table_1:row8:col1, Hadigol_2026_table_1:row8:col2, Hadigol_2026_table_1:row8:col3 |
| theta_q319_body_weight | `Q900` · theta_q319_body_weight | 3.495 |  |  |  |  | 7.99 |  | Hadigol_2026_table_1:row10:col1, Hadigol_2026_table_1:row10:col2, Hadigol_2026_table_1:row10:col3 |
| theta_q354_body_weight | `Q900` · theta_q354_body_weight | 0.006 |  |  |  |  | 9.42 |  | Hadigol_2026_table_2:row5:col1, Hadigol_2026_table_2:row5:col2, Hadigol_2026_table_2:row5:col3 |
| theta_q1_body_weight | `Q900` · theta_q1_body_weight | 0.027 |  |  |  |  | 2.52 |  | Hadigol_2026_table_2:row6:col1, Hadigol_2026_table_2:row6:col2, Hadigol_2026_table_2:row6:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- linked '(L/h)' as 'CL' → Q22 (CL) for  — compound marker removed
- linked 'θ Qt/Ft (L/h)' as 'Q' → Q30 (Q) for  — compound marker removed
- dropped unlinked row (NIL): 'θ Ft (Fixed)' — extend the ontology if this is a real PK parameter (source ['jcph70125-tbl-0003:row5:col1'])
- dropped value-less row: 'θ slope (mL/ng)' (captured trailing unit 'mL/ng' for child rows)
- routed 'Thetarized σ' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'BCCL effect on' — extend the ontology if this is a real PK parameter (source ['jcph70125-tbl-0003:row9:col1', 'jcph70125-tbl-0003:row9:col2', 'jcph70125-tbl-0003:row9:col3'])
- dropped unlinked row (NIL): 'OFV' — extend the ontology if this is a real PK parameter (source ['jcph70125-tbl-0003:row12:col1', 'Hadigol_2026_table_1:row14:col1', 'Hadigol_2026_table_2:row11:col1'])
- dropped duplicate Q76 ('θ Vpe/Fe (L)', value '45.928') — already have one for this compound
- unit 'mL/ng' inherited from a section-header row for kabs (not printed on this row itself) — see the unit_dimension_mismatch check below if this is wrong
- unit_dimension_mismatch: 'θ kae (1/h)' → Q49 (unit '[length] ** 3 / [mass]' vs ontology '1 / [time]') — route to review
- unit_dimension_unknown: 'Fixed' (fe)
- routed 'Thetarized sigma' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'Age effect on θ Vce/Fe' — extend the ontology if this is a real PK parameter (source ['Hadigol_2026_table_1:row9:col1', 'Hadigol_2026_table_1:row9:col2', 'Hadigol_2026_table_1:row9:col3'])
- unit_dimension_unknown: 'Fixed' (fm)
- dropped value-less row: 'CLe/Fe'
- dropped value-less row: 'CLn'
- dropped value-less row: 'Fe'
- dropped value-less row: 'Fmet'
- dropped value-less row: 'kae'
- dropped value-less row: 'Qe/Fe'
- dropped value-less row: 'Qn'
- dropped value-less row: 'Vce/Fe'
- dropped value-less row: 'Vcn'
- dropped value-less row: 'Vpe/Fe'
- dropped value-less row: 'Vpn'
- unit inherited for kabs (Q49): 'mL/ng' from a same-Q-code sibling (this row's label had no unit)
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q354 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q1 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=talazoparib
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [2]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 47/47 row label(s) assigned, 52 linked by role; re-tagged parent→enzalutamide ×46, parent→N-desmethyl enzalutamide ×33, talazoparib→enzalutamide ×6, talazoparib→N-desmethyl enzalutamide ×5
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell jcph70125-tbl-0003:row1:col6 = '5.072 [4.821, 5.344]'
- unparsed cell jcph70125-tbl-0003:row2:col6 = '14.382 [14.067, 14.735]'
- unparsed cell jcph70125-tbl-0003:row3:col6 = '382.208 [364.472, 399.944]'
- unparsed cell jcph70125-tbl-0003:row4:col6 = '15.568 [15.536, 15.598]'
- unparsed cell jcph70125-tbl-0003:row6:col2 = '1.11 × 10−4'
- unparsed cell jcph70125-tbl-0003:row6:col6 = '0.157 [0.156, 0.157]'
- unparsed cell jcph70125-tbl-0003:row7:col1 = '6.58 × 10−6'
- unparsed cell jcph70125-tbl-0003:row7:col2 = '1.22 × 10−6'
- unparsed cell jcph70125-tbl-0003:row7:col6 = '6.56 × 10−6 [4.98 × 10−6, 8.21 × 10−6]'
- unparsed cell jcph70125-tbl-0003:row8:col6 = '0.354 [0.344, 0.365]'
- unparsed cell jcph70125-tbl-0003:row9:col6 = '0.452 [0.38, 0.523]'
- unparsed cell jcph70125-tbl-0003:row10:col6 = '0.074 [0.062, 0.087]'
- unparsed cell jcph70125-tbl-0003:row11:col6 = '2.55 [2.023, 3.325]'
- unparsed cell Hadigol_2026_table_1:row0:col6 = '0.425 [0.419, 0.431]'
- unparsed cell Hadigol_2026_table_1:row1:col6 = '25.155 [21.773, 28.655]'
- unparsed cell Hadigol_2026_table_1:row2:col6 = '20.655 [18.274, 23.322]'
- unparsed cell Hadigol_2026_table_1:row3:col6 = '46.001 [43.1, 48.806]'
- unparsed cell Hadigol_2026_table_1:row4:col6 = '3.423 [2.79, 4.552]'
- unparsed cell Hadigol_2026_table_1:row6:col6 = '0.146 [0.143, 0.149]'
- unparsed cell Hadigol_2026_table_1:row7:col6 = '−0.003 [−0.005, −0.002]'
- unparsed cell Hadigol_2026_table_1:row8:col6 = '0.55 [0.485, 0.619]'
- unparsed cell Hadigol_2026_table_1:row9:col6 = '1.238 [0.647, 1.842]'
- unparsed cell Hadigol_2026_table_1:row10:col6 = '3.505 [3.105, 3.904]'
- unparsed cell Hadigol_2026_table_1:row11:col6 = '0.037 [0.034, 0.041]'
- unparsed cell Hadigol_2026_table_1:row12:col6 = '−0.015 [−0.029, −0.002]'
- unparsed cell Hadigol_2026_table_1:row13:col6 = '0.354 [0.283, 0.453]'
- companion parameter table 1 transcribed (47 record(s), model stage 'final')
- unparsed cell Hadigol_2026_table_2:row0:col6 = '0.286 [0.281, 0.291]'
- unparsed cell Hadigol_2026_table_2:row1:col6 = '45.032 [41.657, 48.433]'
- unparsed cell Hadigol_2026_table_2:row2:col6 = '9.433 [8.157, 10.909'
- unparsed cell Hadigol_2026_table_2:row3:col6 = '52.341 [49.486, 54.751]'
- unparsed cell Hadigol_2026_table_2:row5:col6 = '0.006 [0.005, 0.007]'
- unparsed cell Hadigol_2026_table_2:row6:col6 = '0.027 [0.026, 0.028]'
- unparsed cell Hadigol_2026_table_2:row7:col6 = '0.126 [0.123, 0.128]'
- unparsed cell Hadigol_2026_table_2:row8:col6 = '0.057 [0.051, 0.063]'
- unparsed cell Hadigol_2026_table_2:row9:col6 = '0.006 [−0.005, 0.017]'
- unparsed cell Hadigol_2026_table_2:row10:col6 = '0.341 [0.292, 0.395]'
- companion parameter table 2 transcribed (38 record(s), model stage 'final')
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.48 (24/50 fields) | 26 |

<details><summary>26 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[1‐normal]` |  | 5.16 | only_one_extracted |
| `gpt-oss-120b` | `parameters[2‐mild]` |  | 4.75 | only_one_extracted |
| `gpt-oss-120b` | `parameters[]` | 5.078 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[]` |  | 5.078 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_body_weight]` | 0.549 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_body_weight]` | 0.027 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_body_weight]` |  | 0.549 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight]` | 3.495 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_body_weight]` |  | 3.495 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_body_weight]` |  | 0.027 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v_f_age]` |  | 1.223 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ cle/fe].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[θ ft]` |  | 1.000 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ kat]` | 0.157 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ kat]` |  | 0.157 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ qt/ft]` | 15.568 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ qt/ft]` |  | 15.568 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vce/fe].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[θ vcn].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[θ vct/ft]` | 14.389 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vct/ft]` |  | 14.389 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vpe/fe]` |  | 45.928 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vpt/ft]` | 382.135 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vpt/ft]` |  | 382.135 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | talazoparib | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | talazoparib | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 15 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['jcph70125-tbl-0003:row1:col1', 'jcph70125-tbl-0003:row1:col2', 'jcph70125-tbl-0003:row1:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Hadigol_2026_table_2:row0:col1', 'Hadigol_2026_table_2:row0:col2', 'Hadigol_2026_table_2:row0:col3'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Hadigol_2026_table_1:row0:col1', 'Hadigol_2026_table_1:row0:col2', 'Hadigol_2026_table_1:row0:col3'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['jcph70125-tbl-0003:row2:col1', 'jcph70125-tbl-0003:row2:col2', 'jcph70125-tbl-0003:row2:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['jcph70125-tbl-0003:row4:col1', 'jcph70125-tbl-0003:row4:col2', 'jcph70125-tbl-0003:row4:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Hadigol_2026_table_2:row2:col1', 'Hadigol_2026_table_2:row2:col2', 'Hadigol_2026_table_2:row2:col3'] |
| C5_dimension_Q49 | fail | 1 / [time] | mL/ng ([length] ** 3 / [mass]) | ['Hadigol_2026_table_1:row4:col1', 'Hadigol_2026_table_1:row4:col2', 'Hadigol_2026_table_1:row4:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['jcph70125-tbl-0003:row3:col1', 'jcph70125-tbl-0003:row3:col2', 'jcph70125-tbl-0003:row3:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Hadigol_2026_table_2:row1:col1', 'Hadigol_2026_table_2:row1:col2', 'Hadigol_2026_table_2:row1:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Hadigol_2026_table_2:row3:col1', 'Hadigol_2026_table_2:row3:col2', 'Hadigol_2026_table_2:row3:col3'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Hadigol_2026_table_1:row2:col1', 'Hadigol_2026_table_1:row2:col2', 'Hadigol_2026_table_1:row2:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Hadigol_2026_table_1:row1:col1', 'Hadigol_2026_table_1:row1:col2', 'Hadigol_2026_table_1:row1:col3'] |
| C5_unit_missing_Q49 | fail | 1 / [time] | mL/ng | ['jcph70125-tbl-0003:row6:col1', 'jcph70125-tbl-0003:row6:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.08 L/h | ['jcph70125-tbl-0003:row1:col1', 'jcph70125-tbl-0003:row1:col2', 'jcph70125-tbl-0003:row1:col3'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.286 L/h | ['Hadigol_2026_table_2:row0:col1', 'Hadigol_2026_table_2:row0:col2', 'Hadigol_2026_table_2:row0:col3'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.425 L/h | ['Hadigol_2026_table_1:row0:col1', 'Hadigol_2026_table_1:row0:col2', 'Hadigol_2026_table_1:row0:col3'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 14.4 L | ['jcph70125-tbl-0003:row2:col1', 'jcph70125-tbl-0003:row2:col2', 'jcph70125-tbl-0003:row2:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 382 L | ['jcph70125-tbl-0003:row3:col1', 'jcph70125-tbl-0003:row3:col2', 'jcph70125-tbl-0003:row3:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 44.9 L | ['Hadigol_2026_table_2:row1:col1', 'Hadigol_2026_table_2:row1:col2', 'Hadigol_2026_table_2:row1:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 52.4 L | ['Hadigol_2026_table_2:row3:col1', 'Hadigol_2026_table_2:row3:col2', 'Hadigol_2026_table_2:row3:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 25.3 L | ['Hadigol_2026_table_1:row1:col1', 'Hadigol_2026_table_1:row1:col2', 'Hadigol_2026_table_1:row1:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btalazoparib%5D%20Talazoparib_Hadigol2026_reference&amp;body=Drug%3A%20talazoparib%0ARecord%3A%20Talazoparib_Hadigol2026_reference%0APaper%3A%20Hadigol_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_talazoparib%2FTalazoparib_Hadigol2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 21:44 UTC</sub>
