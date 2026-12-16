<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;fedratinib&quot;,&quot;href&quot;:&quot;drugs/drug_fedratinib/&quot;},{&quot;label&quot;:&quot;Ogasawara_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fedratinib_Ogasawara2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ogasawara_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fedratinib/Fedratinib_Ogasawara2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fedratinib_Wu2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wu_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fedratinib/Fedratinib_Wu2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Fedratinib_Ogasawara2019_reference&quot;,&quot;label&quot;:&quot;Ogasawara_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# fedratinib — `Fedratinib_Ogasawara2019_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

> The covariate scenarios were not simulated; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="fedratinib" model-id="Fedratinib_Ogasawara2019_reference" status="needs_review" stale="false" population="adults with myelofibrosis, polycythemia vera, or essential thrombocythemia" measured-compound="fedratinib" parameterization="apparent" topology="1C"></div>

## Citation
Ogasawara K, Zhou S, Krishna G, Palmisano M, Li Y. Population pharmacokinetics of fedratinib in patients with myelofibrosis, polycythemia vera, and essential thrombocythemia. Cancer chemotherapy and pharmacology 84(4):891–898 (2019).
  ·  DOI: [10.1007/s00280-019-03929-9](https://doi.org/10.1007/s00280-019-03929-9)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with myelofibrosis, polycythemia vera, or essential thrombocythemia · condition myelofibrosis, polycythemia vera, or essential thrombocythemia · age group adult · n = 452.

**Dosing:** 100, 800 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference.svg" alt="Fedratinib_Ogasawara2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_fedratinib v2_f_fedratinib q_f_fedratinib v3_f_fedratinib kabs_fedratinib tlag_fedratinib equation_variable_fedratinib theta_q319_weight_fedratinib"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| TVCL/F (L/h) | CL/F | 13.0 | L/h | 0.255 (None% RSE) |
| TVV2/F (L) | V2/F | 311 | L | 0.383 (None% RSE) |
| TVQ/F (L/h) | Q/F | 45.2 | L/h |  |
| TVV3/F (L) | V3/F | 1460 | L |  |
| TVKa (h−1) | kabs | 1.57 | h−1 | 1.07 (None% RSE) |
| TVALAG1 (h) | tlag | 0.265 | h |  |
| PV on V2/Fc | equation variable | 1.87 |  |  |
| theta_q319_weight | theta_q319_weight | 0.727 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Ogasawara_2019_fedratinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ogasawara_2019_fedratinib.R) (commit `2a61de6bd8`), imported as [`Fedratinib_Ogasawara2019_nlmixr2lib`](drugs/drug_fedratinib/Fedratinib_Ogasawara2019_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 6 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.2417 | 0.2417 | 1 |
| AUC (mg·h/L) | 2.156 | 2.156 | 0.9999 |

<sub>Dose 100 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 13.0 L/h | 13 L/h | 1 | ✓ |
| V1 | 311 L | 311 L | 1 | ✓ |
| Q | 45.2 L/h | 45.2 L/h | 1 | ✓ |
| V2 | 1460 L | 1460 L | 1 | ✓ |
| ka | 1.57 h−1 | 1.57 1/h | 1 | ✓ |
| tlag | 0.265 h | 0.265 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.647). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; t3_topology_template (+1 more).**

The base model was simulated, not the covariate effects the record defines. Extracted — fedratinib: CL/F 13 L/h, V2/F 311 L, Q/F 45.2 L/h, V3/F 1.46e+03 L, kabs 1.57 h−1, tlag 0.265 h.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of pv on cl/fb: this record has none, the second reading 1.54; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| TVCL/F (L/h) | `Q27` · CL/F | 13.0 | L/h | 3.611e-06 | m3/s | l/h | tv_prefix (0.95) | Tab2:row2:col1 | 0.255 (None% RSE) |
| TVV2/F (L) | `Q82` · V2/F | 311 | L | 0.311 | m3 | l | tv_prefix (0.95) | Tab2:row3:col1 | 0.383 (None% RSE) |
| TVQ/F (L/h) | `Q69` · Q/F | 45.2 | L/h | 1.256e-05 | m3/s | l/h | tv_prefix (0.95) | Tab2:row4:col1 |  |
| TVV3/F (L) | `Q78` · V3/F | 1460 | L | 1.46 | m3 | l | tv_prefix (0.95) | Tab2:row5:col1 |  |
| TVKa (h−1) | `Q49` · kabs | 1.57 | h−1 | 0.0004361 | 1/s | 1/h | tv_prefix (0.95) | Tab2:row6:col1 | 1.07 (None% RSE) |
| TVALAG1 (h) | `Q83` · tlag | 0.265 | h | 954 | s | h | llm (0.6) | Tab2:row7:col1 |  |
| PV on V2/Fc | `Q900` · equation variable | 1.87 |  |  |  |  | llm (0.6) | Tab2:row10:col1 |  |
| theta_q319_weight | `Q900` · theta_q319_weight | 0.727 |  |  |  |  |  | Tab2:row11:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F | Q40 | exact |

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section iiv: 'ω2, CL/F' routed out of structural estimates ('Inter-individual variability')
- table section iiv: 'ω2, V2/F' routed out of structural estimates ('Inter-individual variability')
- table section iiv: 'COVCL/F-V2/F' routed out of structural estimates ('Inter-individual variability')
- table section iiv: 'ω2, Ka' routed out of structural estimates ('Inter-individual variability')
- table section residual_error: 'σ2 (Log additive)' routed out of structural estimates ('Residual variability')
- dropped duplicate Q27 ('PV on CL/Fb', value '1.54') — already have one for this compound
- dropped duplicate Q27 ('CLcr on CL/Fb', value '0.294') — already have one for this compound
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number '1.54' (source ['Tab2:footnote', 'Tab2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number '0.294' (source ['Tab2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number '0.727' (source ['Tab2:footnote']); the table cell was unparseable — needs review
- dropped value-less row: 'Dose'
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=fedratinib
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- bound model equation to Q40 (Fab): F = 311 * 1.87(if PV) * (Weight/70.1)^0.727 * (Dose/400)^-0.279
- Q40 (Fab) is equation-defined: value moved to equation-variable 'F'; equation kept verbatim
- nonmem_v2_central: 'TVV2/F (L)' read as the central volume and 'TVV3/F (L)' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- unparsed cell Tab2:row2:col2 = '13.1 (12.4 to 13.9)'
- unparsed cell Tab2:row3:col2 = '313 (282 to 343)'
- unparsed cell Tab2:row4:col2 = '45.2 (38.5 to 52.9)'
- unparsed cell Tab2:row5:col2 = '1470 (1190 to 1790)'
- unparsed cell Tab2:row6:col2 = '1.64 (1.34 to 2.05)'
- unparsed cell Tab2:row7:col2 = '0.265 (0.264 to 0.321)'
- unparsed cell Tab2:row8:col2 = '1.51 (1.23 to 1.96)'
- unparsed cell Tab2:row9:col2 = '0.297 (0.157 to 0.441)'
- unparsed cell Tab2:row10:col2 = '1.85 (1.40 to 2.42)'
- unparsed cell Tab2:row11:col2 = '0.733 (0.383 to 1.10)'
- unparsed cell Tab2:row15:col2 = '0.250 (0.176 to 0.352)'
- unparsed cell Tab2:row16:col2 = '0.371 (0.247 to 0.510)'
- unparsed cell Tab2:row17:col2 = '0.193 (0.145 to 0.249)'
- unparsed cell Tab2:row18:col2 = '1.09 (0.728 to 1.54)'
- unparsed cell Tab2:row20:col2 = '0.194 (0.159 to 0.264)'
- LLM selected parameter table(s) 2
- captured model equation F = 311 * 1.87(if PV) * (Weight/70.1)^0.727 * (Dose/400)^-0.279

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.647 (11/17 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[pv on cl/fb]` |  | 1.54 | only_one_extracted |
| `qwen3.8-27b` | `parameters[pv on v2/fc]` | 1.87 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q319_weight]` | 0.727 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_v2_f_weight]` |  | 0.727 | only_one_extracted |
| `qwen3.8-27b` | `parameters[tvalag1].parameter_id` | Q83 | Q17 | mismatch |
| `qwen3.8-27b` | `parameters[tvv2/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Tab2:row2:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row6:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Tab2:row4:col1'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['Tab2:row5:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Tab2:row3:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['Tab2:row7:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 13 L/h | ['Tab2:row2:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 311 L | ['Tab2:row3:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 6 of 6 shared parameters agree with the nlmixr2lib model |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=fedratinib) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.647 (11 of 17 compared fields agree, 4 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) | 0.647 | cross-check contradicted by a second reader: verdict disputed; agreement 0.647 (11 of 17 compared fields agree, 4 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 2.156 | 2.156 | 0.9999 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ogasawara_2019_fedratinib) solved in rxode2, same dose 100 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 0.2417 | 0.2417 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ogasawara_2019_fedratinib) solved in rxode2, same dose 100 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_modelica.zip" download>Fedratinib_Ogasawara2019_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_fmi.zip" download>Fedratinib_Ogasawara2019_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_matlab.zip" download>Fedratinib_Ogasawara2019_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_matlab_simbio.zip" download>Fedratinib_Ogasawara2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_sbml.zip" download>Fedratinib_Ogasawara2019_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_cellml.zip" download>Fedratinib_Ogasawara2019_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_nlmixr2.zip" download>Fedratinib_Ogasawara2019_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5247 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 954 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 3.611e-06 | m3/s |
| input | model | `VdPerKg` | 0.004443 | m3/kg |
| input | model | `VdpPerKg` | 0.02086 | m3/kg |
| input | model | `k12` | 1.256e-05 | m3/s |
| input | model | `k21` | 1.256e-05 | m3/s |
| input | model | `ka` | 0.0004361 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ogasawara K, Zhou S, Krishna G, Palmisano M, Li Y. Population pharmacokinetics of fedratinib in patients with myelofibrosis, polycythemia vera, and essential thrombocythemia. Cancer chemotherapy and pharmacology 84(4):891–898 (2019). [doi:10.1007/s00280-019-03929-9](https://doi.org/10.1007/s00280-019-03929-9)

**This record:** Pharmacolibrary, model `Fedratinib_Ogasawara2019_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference>

```bibtex
@misc{pharmacolibrary_FedratinibOgasawara2019reference,
  title  = {{Pharmacolibrary model Fedratinib_Ogasawara2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference},
  note   = {Parameters from doi:10.1007/s00280-019-03929-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 1.57 /h, lag 15.9 min, F 1). Doses in the paper: 100–800 mg.

<dbs-fmusim paramsurl="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_fedratinib/Fedratinib_Ogasawara2019_reference/Fedratinib_Ogasawara2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Fedratinib_Ogasawara2019_reference_params.json` · controls `Fedratinib_Ogasawara2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfedratinib%5D%20Fedratinib_Ogasawara2019_reference&amp;body=Drug%3A%20fedratinib%0ARecord%3A%20Fedratinib_Ogasawara2019_reference%0APaper%3A%20Ogasawara_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fedratinib%2FFedratinib_Ogasawara2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 00:40 UTC</sub>
