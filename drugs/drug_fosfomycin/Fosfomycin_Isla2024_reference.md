<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01X&quot;,&quot;href&quot;:&quot;atc/J01X.md&quot;},{&quot;label&quot;:&quot;fosfomycin&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/&quot;},{&quot;label&quot;:&quot;Isla_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fosfomycin_Cojutti2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Cojutti_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_Cojutti2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium&quot;,&quot;label&quot;:&quot;Isla_2024_nlmixr2lib_fosfomycincalcium&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fosfomycin_OrtizZacarias2018_nlmixr2lib_iv&quot;,&quot;label&quot;:&quot;OrtizZacarias_2018_nlmixr2lib_iv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fosfomycin/Fosfomycin_OrtizZacarias2018_nlmixr2lib_iv.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fosfomycin — `Fosfomycin_Isla2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: Vdp; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="fosfomycin" model-id="Fosfomycin_Isla2024_reference" status="model_quarantined" stale="false" population="healthy women" measured-compound="fosfomycin" parameterization="apparent" topology="1C"></div>

## Citation
Isla A, Alarcia-Lacalle A, Solinís MÁ, Del Pozo-Rodríguez A, Abajo Z, Cabero M et al. Population pharmacokinetics of oral fosfomycin calcium in healthy women. The Journal of antimicrobial chemotherapy 79(11):2837–2845 (2024).
  ·  DOI: [10.1093/jac/dkae295](https://doi.org/10.1093/jac/dkae295)

## Population and dosing

**Population:** healthy women · age group adult.

**Dosing:** 500, 1000 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed fosfomycin calcium, measured fosfomycin.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_fosfomycin v_f_fosfomycin q_f_fosfomycin vss_fosfomycin kabs_fosfomycin tlag_fosfomycin"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F (L/h) = θCL*e(θCLCR*(CLCR-108)) | CL/F | 23.7 | L/h | 5 | 15.7 (27% RSE) |
| V1/F (L) = θV1*(BW/64) | V/F | 24.4 | L | 14 | 29.4 (47% RSE) |
| Q/F (L/h) = θQ | Q/F | 4.04 | L/h | 24 |  |
| Vss/F =(V1*(1 + θV2)) | Vss | 4.94 | L | 38 |  |
| KA (capsules) = θKA1 | kabs | 0.15 | 1/h | 10 | 32.7 (18% RSE) |
| TLAG (capsules) = θTLAG1 | tlag | 0.84 | h | 2 | 4.8 (34% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fosfomycin/Fosfomycin_Isla2024_reference/Fosfomycin_Isla2024_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Isla_2024_fosfomycinCalcium`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Isla_2024_fosfomycinCalcium.R) (commit `2a61de6bd8`), imported as [`Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium`](drugs/drug_fosfomycin/Fosfomycin_Isla2024_nlmixr2lib_fosfomycincalcium.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 23.7 L/h | 23.7 L/h | 1 | ✓ |
| V1 | 24.4 L | 24.4 L | 1 | ✓ |
| Q | 4.04 L/h | 4.04 L/h | 1 | ✓ |
| V2 | — | 120.536 L | — | nlmixr2lib only |
| ka | 0.15 1/h | 0.15 1/h | 1 | ✓ |
| tlag | 0.84 h | 0.84 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.941). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: Vdp; t3_topology_template (+1 more).**

Extracted — fosfomycin: CL/F 23.7 L/h, V/F 24.4 L, Q/F 4.04 L/h, Vss 4.94 L, kabs 0.15 1/h, tlag 0.84 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of ka (suspension) = θka1x θka2: this record has 1.17, the second reading none. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) = θCL*e(θCLCR*(CLCR-108)) | `Q27` · CL/F | 23.7 | L/h | 6.583e-06 | m3/s | L/h | 5 | llm_confirmed (0.6) | dkae295-T2:row1:col2, dkae295-T2:row1:col3 | 15.7 (27% RSE) |
| V1/F (L) = θV1*(BW/64) | `Q76` · V/F | 24.4 | L | 0.0244 | m3 | L | 14 | llm_confirmed (0.6) | dkae295-T2:row3:col2, dkae295-T2:row3:col3 | 29.4 (47% RSE) |
| Q/F (L/h) = θQ | `Q69` · Q/F | 4.04 | L/h | 1.122e-06 | m3/s | L/h | 24 | llm_confirmed (0.6) | dkae295-T2:row4:col2, dkae295-T2:row4:col3 |  |
| Vss/F =(V1*(1 + θV2)) | `Q65` · Vss | 4.94 | L | 0.00494 | m3 | L | 38 | llm_corrected (0.6) | dkae295-T2:row5:col2, dkae295-T2:row5:col3 |  |
| KA (capsules) = θKA1 | `Q49` · kabs | 0.15 | 1/h | 4.167e-05 | 1/s | 1/h | 10 | llm_confirmed (0.6) | dkae295-T2:row6:col2, dkae295-T2:row6:col3 | 32.7 (18% RSE) |
| TLAG (capsules) = θTLAG1 | `Q83` · tlag | 0.84 | h | 3024 | s | h | 2 | llm_confirmed (0.6) | dkae295-T2:row9:col2, dkae295-T2:row9:col3 | 4.8 (34% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'BW/64' (V1/F)
- dropped duplicate Q49 ('KA (suspension) = θKA1x θKA2', value '1.17') — already have one for this compound
- dropped duplicate Q83 ('TLAG (suspension) = θTLAG1xθTLAG2', value '0.84') — already have one for this compound
- routed 'RE additive (mg/L)' → Q317 (add_error) to residual_error — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'RE proportional (%)' — extend the ontology if this is a real PK parameter (source ['dkae295-T2:row20:col2', 'dkae295-T2:row20:col3'])
- dropped unlinked row (NIL): 'Mean (SD)' — extend the ontology if this is a real PK parameter (source ['Isla_2024_table_3:row0:col1', 'Isla_2024_table_3:row0:col2', 'Isla_2024_table_3:row0:col3'])
- dropped unlinked row (NIL): 'Median' — extend the ontology if this is a real PK parameter (source ['Isla_2024_table_3:row1:col1', 'Isla_2024_table_3:row1:col2', 'Isla_2024_table_3:row1:col3'])
- implicit units: 'CL/F (L/h) = θCL*e(θCLCR*(CLCR-108))' → L/h (from the paper text: 'The paper text states: "According to the model, the typical value for V1/F, inter-compartmental clearance (Q/F) and stea')
- implicit units: 'V1/F (L) = θV1*(BW/64)' → L (from the paper text: 'The paper text states: "According to the model, the typical value for V1/F, inter-compartmental clearance (Q/F) and stea')
- implicit units: 'Q/F (L/h) = θQ' → L/h (from the paper text: 'The paper text states: "According to the model, the typical value for V1/F, inter-compartmental clearance (Q/F) and stea')
- implicit units: 'Vss/F =(V1*(1 + θV2))' → L (from the paper text: 'The paper text states: "According to the model, the typical value for V1/F, inter-compartmental clearance (Q/F) and stea')
- implicit units: 'KA (capsules) = θKA1' → 1/h (from the popPK convention: 'KA is a first-order absorption rate constant, and the standard unit in population pharmacokinetics is inverse hours (1/h')
- implicit units: 'TLAG (capsules) = θTLAG1' → h (from the popPK convention: 'TLAG is a lag time, and the standard unit in population pharmacokinetics is hours (h).')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=fosfomycin
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q290→Q76 (single-compartment model has no central/peripheral split; 'V1/F (L) = θV1*(BW/64)' is the general volume)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell dkae295-T2:row1:col5 = '23.1 (20.5–25.6)'
- unparsed cell dkae295-T2:row3:col1 = 'θV1'
- unparsed cell dkae295-T2:row3:col5 = '24.9 (18.9–32.5)'
- unparsed cell dkae295-T2:row4:col5 = '4.40 (2.56–6.53)'
- unparsed cell dkae295-T2:row5:col1 = 'θV2'
- unparsed cell dkae295-T2:row5:col5 = '5.13 (3.14–16.21)'
- unparsed cell dkae295-T2:row6:col1 = 'θKA1'
- unparsed cell dkae295-T2:row6:col5 = '0.15 (0.12–0.19)'
- unparsed cell dkae295-T2:row7:col1 = 'θKA2'
- unparsed cell dkae295-T2:row7:col5 = '1.15 (0.98–1.42)'
- unparsed cell dkae295-T2:row9:col1 = 'θTLAG1'
- unparsed cell dkae295-T2:row9:col5 = '0.84 (0.81–0.86)'
- unparsed cell dkae295-T2:row10:col1 = 'θTLAG2'
- unparsed cell dkae295-T2:row10:col5 = '0.83 (0.73–0.91)'
- unparsed cell dkae295-T2:row13:col5 = '15.7 (6.3–22.6)'
- unparsed cell dkae295-T2:row14:col5 = '30.8 (10.5–51.6)'
- unparsed cell dkae295-T2:row15:col5 = '32.8 (21.0–44.2)'
- unparsed cell dkae295-T2:row16:col5 = '5.1 (2.1–7.5)'
- unparsed cell dkae295-T2:row17:col5 = '33.8 (27.8–39.4)'
- unparsed cell dkae295-T2:row18:col5 = '63.9 (43.2–83.3)'
- unparsed cell dkae295-T2:row19:col5 = '0.201 (0.128–0.309)'
- unparsed cell dkae295-T2:row20:col4 = '0.198 (0.159–0.229)'
- companion parameter table 3 transcribed (6 record(s))
- LLM selected parameter table(s) 3
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.941 (16/17 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ka (suspension) = θka1x θka2]` | 1.17 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['dkae295-T2:row1:col2', 'dkae295-T2:row1:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['dkae295-T2:row6:col2', 'dkae295-T2:row6:col3'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['dkae295-T2:row5:col2', 'dkae295-T2:row5:col3'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['dkae295-T2:row4:col2', 'dkae295-T2:row4:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['dkae295-T2:row3:col2', 'dkae295-T2:row3:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['dkae295-T2:row9:col2', 'dkae295-T2:row9:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 23.7 L/h | ['dkae295-T2:row1:col2', 'dkae295-T2:row1:col3'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 4.94 L | ['dkae295-T2:row5:col2', 'dkae295-T2:row5:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 24.4 L | ['dkae295-T2:row3:col2', 'dkae295-T2:row3:col3'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template | fail | 1C → PK_1C* | PK_2C_enteral | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check | skipped |  |  | no second reading of this record |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfosfomycin%5D%20Fosfomycin_Isla2024_reference&amp;body=Drug%3A%20fosfomycin%0ARecord%3A%20Fosfomycin_Isla2024_reference%0APaper%3A%20Isla_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fosfomycin%2FFosfomycin_Isla2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-13 11:16 UTC</sub>
