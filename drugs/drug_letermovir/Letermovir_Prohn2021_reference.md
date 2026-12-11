<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;letermovir&quot;,&quot;href&quot;:&quot;drugs/drug_letermovir/&quot;},{&quot;label&quot;:&quot;Prohn_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Letermovir_Prohn2021_nlmixr2lib_hsct&quot;,&quot;label&quot;:&quot;Prohn_2021_nlmixr2lib_hsct&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Letermovir_Royston2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Royston_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_letermovir/Letermovir_Royston2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# letermovir — `Letermovir_Prohn2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C7 apparent-parameter coherence violated (double correction); c8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="letermovir" model-id="Letermovir_Prohn2021_reference" status="rejected" stale="false" population="healthy participants and allogeneic hematopoietic cell transplantation recipients" measured-compound="letermovir" parameterization="apparent" topology="2C"></div>

## Citation
Prohn M, Viberg A, Zhang D, Dykstra K, Davis C, Macha S et al. Population pharmacokinetics of letermovir following oral and intravenous administration in healthy participants and allogeneic hematopoietic cell transplantation recipients. CPT: pharmacometrics & systems pharmacology 10(3):255–267 (2021).
  ·  DOI: [10.1002/psp4.12593](https://doi.org/10.1002/psp4.12593)

## Population and dosing

**Population:** healthy participants and allogeneic hematopoietic cell transplantation recipients · condition healthy and cytomegalovirus prophylaxis · age group adult · n = 679.

**Dosing:** 30, 60, 240, 480, 720, 960 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_letermovir v1_letermovir weight_effect_on_vd_letermovir n_transit_letermovir mtt_letermovir cl_letermovir v2_letermovir fab_letermovir fe_letermovir kabs_letermovir tlag_letermovir theta_q319_weight_letermovir"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Clearance Vmax, L/h | CLm/F | 12.2 | L/h | 2.60 |  |
| Central volume of distribution, L | V1 | 7.45 | L | 6.30 | 0.0613 (30.7% RSE) |
| weight_effect_on_vd | weight_effect_on_vd | 0.656 |  | 10.9 |  |
| Number of transit compartments | n_transit | 3.60 |  | 1.70 |  |
| Mean transit time, h | MTT | 1.04 | h | 4.20 | 0.0836 (14.2% RSE) |
| Intercompartment clearance Vmax, L/h | CL | 4.41 | L/h | 4.90 | 0.0641 (9.90% RSE) |
| Peripheral volume, L | V2 | 25.8 | L | 4.00 | 0.229 (36.7% RSE) |
| Bioavailability | Fab | 0.938 |  | 2.10 | 0.137 (24.5% RSE) |
| Bioavailability with CSA | fe | 0.849 |  |  |  |
| Absorption rate, 1/h | kabs | 0.150 | 1/h |  | 0.719 (41.4% RSE) |
| Absorption lag, h | tlag | 0.674 | h |  |  |
| theta_q319_weight | theta_q319_weight | 0.560 |  | 26.4 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_letermovir/Letermovir_Prohn2021_reference/Letermovir_Prohn2021_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Prohn_2021_letermovir_hsct`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Prohn_2021_letermovir_hsct.R) (commit `2a61de6bd8`), imported as [`Letermovir_Prohn2021_nlmixr2lib_hsct`](drugs/drug_letermovir/Letermovir_Prohn2021_nlmixr2lib_hsct.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 4.41 L/h | 4.84 L/h | 0.9112 | ✗ |
| V1 | 7.45 L | 19.7 L | 0.3782 | ✗ |
| Q | — | 1.54 L/h | — | nlmixr2lib only |
| V2 | 25.8 L | 25.8 L | 1 | ✓ |
| ka | 0.150 1/h | 1.26 1/h | 0.119 | ✗ |
| tlag | 0.674 h | 0.674 h | 1 | ✓ |
| F | — | 1 | — | default on the other side |
| MTT | 1.04 h | — | — | pipeline only |
| NN | 3.60 | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.759). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C7 apparent-parameter coherence violated (double correction); c8 unreachable/orphan compartment or unlinked metabolite.**

Extracted — letermovir: CLm/F 12.2 L/h, V1 7.45 L, n_transit 3.6, MTT 1.04 h, CL 4.41 L/h, V2 25.8 L, Fab 0.938, fe 0.849, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has letermovir, the second reading unknown; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Clearance Vmax, L/h | `Q351` · CLm/F | 12.2 | L/h | 3.389e-06 | m3/s | l/h | 2.60 | llm_corrected (0.6) | psp412593-tbl-0002:row1:col2, psp412593-tbl-0002:row1:col3, psp412593-tbl-0002:row1:col4, psp412593-tbl-0002:row1:col5 |  |
| Central volume of distribution, L | `Q63` · V1 | 7.45 | L | 0.00745 | m3 | l | 6.30 | boundary_compartment (0.9) | psp412593-tbl-0002:row3:col2, psp412593-tbl-0002:row3:col3, psp412593-tbl-0002:row3:col4, psp412593-tbl-0002:row3:col5 | 0.0613 (30.7% RSE) |
| weight_effect_on_vd | `Q900` · weight_effect_on_vd | 0.656 |  |  |  |  | 10.9 |  | psp412593-tbl-0002:row4:col2, psp412593-tbl-0002:row4:col3, psp412593-tbl-0002:row4:col4, psp412593-tbl-0002:row4:col5 |  |
| Number of transit compartments | `Q311` · n_transit | 3.60 |  | 3.6 |  |  | 1.70 | exact (1) | psp412593-tbl-0002:row6:col2, psp412593-tbl-0002:row6:col3, psp412593-tbl-0002:row6:col4, psp412593-tbl-0002:row6:col5 |  |
| Mean transit time, h | `Q81` · MTT | 1.04 | h | 3744 | s | h | 4.20 | exact (1) | psp412593-tbl-0002:row7:col2, psp412593-tbl-0002:row7:col3, psp412593-tbl-0002:row7:col4, psp412593-tbl-0002:row7:col5 | 0.0836 (14.2% RSE) |
| Intercompartment clearance Vmax, L/h | `Q22` · CL | 4.41 | L/h | 1.225e-06 | m3/s | l/h | 4.90 | boundary_llm_dim_refused (0.8) | psp412593-tbl-0002:row9:col2, psp412593-tbl-0002:row9:col3, psp412593-tbl-0002:row9:col4, psp412593-tbl-0002:row9:col5 | 0.0641 (9.90% RSE) |
| Peripheral volume, L | `Q64` · V2 | 25.8 | L | 0.0258 | m3 | l | 4.00 | exact (1) | psp412593-tbl-0002:row10:col2, psp412593-tbl-0002:row10:col3, psp412593-tbl-0002:row10:col4, psp412593-tbl-0002:row10:col5, psp412593-tbl-0002:row12:col2, psp412593-tbl-0002:row12:col3, psp412593-tbl-0002:row12:col4, psp412593-tbl-0002:row12:col5, psp412593-tbl-0002:row19:col2, psp412593-tbl-0002:row19:col3, psp412593-tbl-0002:row19:col4, psp412593-tbl-0002:row19:col5, Prohn_2021_table_3:row3:col1, Prohn_2021_table_3:row3:col3, Prohn_2021_table_3:row3:col4 | 0.229 (36.7% RSE) |
| Bioavailability | `Q40` · Fab | 0.938 |  |  |  |  | 2.10 | exact (1) | psp412593-tbl-0002:row17:col2, psp412593-tbl-0002:row17:col3, psp412593-tbl-0002:row17:col4, psp412593-tbl-0002:row17:col5 | 0.137 (24.5% RSE) |
| Bioavailability with CSA | `Q44` · fe | 0.849 |  |  |  |  |  | llm_corrected (0.6) | Prohn_2021_table_3:row7:col1, Prohn_2021_table_3:row7:col3, Prohn_2021_table_3:row7:col4 |  |
| Absorption rate, 1/h | `Q49` · kabs | 0.150 | 1/h | 4.167e-05 | 1/s | 1/h |  | exact (1) | Prohn_2021_table_3:row8:col1, Prohn_2021_table_3:row8:col3, Prohn_2021_table_3:row8:col4 | 0.719 (41.4% RSE) |
| Absorption lag, h | `Q83` · tlag | 0.674 | h | 2426 | s | h |  | exact (1) | Prohn_2021_table_3:row10:col1, Prohn_2021_table_3:row10:col3, Prohn_2021_table_3:row10:col4 |  |
| theta_q319_weight | `Q900` · theta_q319_weight | 0.560 |  |  |  |  | 26.4 |  | psp412593-tbl-0002:row2:col2, psp412593-tbl-0002:row2:col3, psp412593-tbl-0002:row2:col4, psp412593-tbl-0002:row2:col5 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- covariate level 'Weight effect on Vd' → Q900:weight_effect_on_vd = 0.656 (linear_fractional on Q351)
- dropped unlinked row (NIL): 'Asian effect on Vd' — extend the ontology if this is a real PK parameter (source ['psp412593-tbl-0002:row5:col2', 'psp412593-tbl-0002:row5:col3', 'psp412593-tbl-0002:row5:col4'])
- dropped unlinked row (NIL): 'Dose effect on MTT' — extend the ontology if this is a real PK parameter (source ['psp412593-tbl-0002:row8:col2', 'psp412593-tbl-0002:row8:col3', 'psp412593-tbl-0002:row8:col4', 'psp412593-tbl-0002:row8:col5'])
- dropped duplicate Q22 ('Intercompartment clearance, L/h', value '4.91') — already have one for this compound
- dropped value-less row: 'Michaelis‐Menten constant, ng/ml'
- dropped PD-category row 'Turnover rate induction,/h' → Q326 (ke0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['psp412593-tbl-0002:row15:col2', 'psp412593-tbl-0002:row15:col4', 'psp412593-tbl-0002:row15:col5'])
- dropped unlinked row (NIL): 'Slope of induction effect' — extend the ontology if this is a real PK parameter (source ['psp412593-tbl-0002:row16:col2', 'psp412593-tbl-0002:row16:col4', 'psp412593-tbl-0002:row16:col5'])
- dropped duplicate Q22 ('CL non‐CSA treatment, L/h', value '4.84') — already have one for this compound
- dropped duplicate Q22 ('CL CSA treatment, L/h', value '3.38') — already have one for this compound
- dropped duplicate Q63 ('Central volume, L', value '19.7') — already have one for this compound
- dropped duplicate Q22 ('Intercompartment CL, L/h', value '1.54') — already have one for this compound
- dropped duplicate Q49 ('Absorption rate HP, 1/h', value '1.26') — already have one for this compound
- dropped duplicate Q64 ('Asian effect peripheral volume', value '0.609') — already have one for this compound
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=letermovir

**Extraction notes:**
- unparsed cell psp412593-tbl-0002:row3:col1 = 'V1'
- unparsed cell psp412593-tbl-0002:row5:col5 = '−0.334 to −0.227'
- unparsed cell psp412593-tbl-0002:row9:col1 = 'Q1 max'
- unparsed cell psp412593-tbl-0002:row10:col1 = 'V2'
- unparsed cell psp412593-tbl-0002:row11:col1 = 'Q2'
- unparsed cell psp412593-tbl-0002:row12:col1 = 'V3'
- unparsed cell psp412593-tbl-0002:row13:col2 = '2.68 × 103'
- unparsed cell psp412593-tbl-0002:row13:col4 = '2.72 × 103'
- unparsed cell psp412593-tbl-0002:row13:col5 = '2.20 × 103–3.41 × 103'
- unparsed cell psp412593-tbl-0002:row14:col1 = 'KMQ1'
- unparsed cell psp412593-tbl-0002:row14:col2 = '5.63 × 103'
- unparsed cell psp412593-tbl-0002:row14:col4 = '5.35 × 103'
- unparsed cell psp412593-tbl-0002:row14:col5 = '3.81 × 103–7.32 × 103'
- unparsed cell psp412593-tbl-0002:row17:col1 = 'F1'
- unparsed cell psp412593-tbl-0002:row18:col1 = 'Q3'
- unparsed cell psp412593-tbl-0002:row19:col1 = 'V4'
- unparsed cell psp412593-tbl-0002:row21:col1 = 'IIV–V1'
- unparsed cell psp412593-tbl-0002:row23:col1 = 'IIV–Q1 max'
- unparsed cell psp412593-tbl-0002:row24:col1 = 'IIV–V2'
- unparsed cell psp412593-tbl-0002:row25:col1 = 'IIV–F1'
- companion parameter table 3 transcribed (75 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.759 (22/29 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bioavailability without csa]` | 0.346 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartment clearance vmax]` |  | 4.41 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q]` | 1.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q367_weight]` | 0.560 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q66_weight]` |  | 0.560 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | letermovir | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | letermovir | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp412593-tbl-0002:row9:col2', 'psp412593-tbl-0002:row9:col3', 'psp412593-tbl-0002:row9:col4', 'psp412593-tbl-0002:row9:col5'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['psp412593-tbl-0002:row1:col2', 'psp412593-tbl-0002:row1:col3', 'psp412593-tbl-0002:row1:col4', 'psp412593-tbl-0002:row1:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Prohn_2021_table_3:row8:col1', 'Prohn_2021_table_3:row8:col3', 'Prohn_2021_table_3:row8:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['psp412593-tbl-0002:row3:col2', 'psp412593-tbl-0002:row3:col3', 'psp412593-tbl-0002:row3:col4', 'psp412593-tbl-0002:row3:col5'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['psp412593-tbl-0002:row10:col2', 'psp412593-tbl-0002:row10:col3', 'psp412593-tbl-0002:row10:col4', 'psp412593-tbl-0002:row10:col5', 'psp412593-tbl-0002:row12:col2', 'psp412593-tbl-0002:row12:col3', 'psp412593-tbl-0002:row12:col4', 'psp412593-tbl-0002:row12:col5', 'psp412593-tbl-0002:row19:col2', 'psp412593-tbl-0002:row19:col3', 'psp412593-tbl-0002:row19:col4', 'psp412593-tbl-0002:row19:col5', 'Prohn_2021_table_3:row3:col1', 'Prohn_2021_table_3:row3:col3', 'Prohn_2021_table_3:row3:col4'] |
| C5_dimension_Q81 | pass | [time] |  | ['psp412593-tbl-0002:row7:col2', 'psp412593-tbl-0002:row7:col3', 'psp412593-tbl-0002:row7:col4', 'psp412593-tbl-0002:row7:col5'] |
| C5_dimension_Q83 | pass | [time] |  | ['Prohn_2021_table_3:row10:col1', 'Prohn_2021_table_3:row10:col3', 'Prohn_2021_table_3:row10:col4'] |
| C7_apparent_coherence | fail | F==1, Fm==1, no molar corr. | absolute F=0.938 with apparent parameterization |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.41 L/h | ['psp412593-tbl-0002:row9:col2', 'psp412593-tbl-0002:row9:col3', 'psp412593-tbl-0002:row9:col4', 'psp412593-tbl-0002:row9:col5'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 7.45 L | ['psp412593-tbl-0002:row3:col2', 'psp412593-tbl-0002:row3:col3', 'psp412593-tbl-0002:row3:col4', 'psp412593-tbl-0002:row3:col5'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 25.8 L | ['psp412593-tbl-0002:row10:col2', 'psp412593-tbl-0002:row10:col3', 'psp412593-tbl-0002:row10:col4', 'psp412593-tbl-0002:row10:col5', 'psp412593-tbl-0002:row12:col2', 'psp412593-tbl-0002:row12:col3', 'psp412593-tbl-0002:row12:col4', 'psp412593-tbl-0002:row12:col5', 'psp412593-tbl-0002:row19:col2', 'psp412593-tbl-0002:row19:col3', 'psp412593-tbl-0002:row19:col4', 'psp412593-tbl-0002:row19:col5', 'Prohn_2021_table_3:row3:col1', 'Prohn_2021_table_3:row3:col3', 'Prohn_2021_table_3:row3:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bletermovir%5D%20Letermovir_Prohn2021_reference&amp;body=Drug%3A%20letermovir%0ARecord%3A%20Letermovir_Prohn2021_reference%0APaper%3A%20Prohn_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_letermovir%2FLetermovir_Prohn2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 13:49 UTC</sub>
