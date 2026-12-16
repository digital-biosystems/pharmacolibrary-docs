<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;durvalumab&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/&quot;},{&quot;label&quot;:&quot;Ogasawara_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Durvalumab_Ogasawara2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ogasawara_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Ogasawara2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Durvalumab_Ogasawara2020_reference&quot;,&quot;label&quot;:&quot;Ogasawara_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Durvalumab_Abegesah2025_reference&quot;,&quot;label&quot;:&quot;Abegesah_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Abegesah2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Durvalumab_Zhao2026_reference&quot;,&quot;label&quot;:&quot;Zhao_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_durvalumab/Durvalumab_Zhao2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# durvalumab — `Durvalumab_Ogasawara2020_reference`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="durvalumab" model-id="Durvalumab_Ogasawara2020_reference" status="accepted_with_caveats" stale="false" population="patients with hematologic malignancies" measured-compound="durvalumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Ogasawara K, Newhall K, Maxwell SE, Dell'Aringa J, Komashko V, Kilavuz N et al. Population Pharmacokinetics of an Anti-PD-L1 Antibody, Durvalumab in Patients with Hematologic Malignancies. Clinical pharmacokinetics 59(2):217–227 (2020).
  ·  DOI: [10.1007/s40262-019-00804-x](https://doi.org/10.1007/s40262-019-00804-x)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with hematologic malignancies · condition hematologic malignancies · age group adult · n = 267.

**Dosing:** 1500 mg, iv, multiple, every 240 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference.svg" alt="Durvalumab_Ogasawara2020_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_durvalumab v1_durvalumab q_durvalumab v2_durvalumab wt_on_clb_durvalumab sex_on_clb_durvalumab wt_on_vcc_durvalumab sex_on_vcc_durvalumab"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| TVCL, L/h | CL | 0.0107 | L/h | 3.1 |
| TVVc, L | V1 | 4.63 | L | 2.1 |
| TVQ, L/h | Q | 0.0376 | L/h | 11.6 |
| TVVp, L | V2 | 2.68 | L | 6.3 |
| wt_on_clb | wt_on_clb | 0.581 |  | 15.5 |
| sex_on_clb | sex_on_clb | 0.791 |  | 4.2 |
| wt_on_vcc | wt_on_vcc | 0.451 |  | 18.9 |
| sex_on_vcc | sex_on_vcc | 0.790 |  | 4.2 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Ogasawara_2020_durvalumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ogasawara_2020_durvalumab.R) (commit `2a61de6bd8`), imported as [`Durvalumab_Ogasawara2020_nlmixr2lib`](drugs/drug_durvalumab/Durvalumab_Ogasawara2020_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); 4 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 323.7 | 323.7 | 1 |
| AUC (mg·h/L) | 1.242e+05 | 1.242e+05 | 0.9999 |

<sub>Dose 1500 mg, over 1512 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.0107 L/h | 0.0107 L/h | 1 | ✓ |
| V1 | 4.63 L | 4.63 L | 1 | ✓ |
| Q | 0.0376 L/h | 0.0376 L/h | 1 | ✓ |
| V2 | 2.68 L | 2.68 L | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.522). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of alb on clb: this record has -1.58, the second reading none; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| TVCL, L/h | `Q22` · CL | 0.0107 | L/h | 2.972e-09 | m3/s | l/h | 3.1 | tv_prefix (0.95) | Tab3:row2:col1 |
| TVVc, L | `Q63` · V1 | 4.63 | L | 0.00463 | m3 | l | 2.1 | tv_prefix (0.95) | Tab3:row3:col1 |
| TVQ, L/h | `Q30` · Q | 0.0376 | L/h | 1.044e-08 | m3/s | l/h | 11.6 | tv_prefix (0.95) | Tab3:row4:col1 |
| TVVp, L | `Q64` · V2 | 2.68 | L | 0.00268 | m3 | l | 6.3 | tv_prefix (0.95) | Tab3:row5:col1 |
| wt_on_clb | `Q900` · wt_on_clb | 0.581 |  |  |  |  | 15.5 |  | Tab3:row10:col1 |
| sex_on_clb | `Q900` · sex_on_clb | 0.791 |  |  |  |  | 4.2 |  | Tab3:row11:col1 |
| wt_on_vcc | `Q900` · wt_on_vcc | 0.451 |  |  |  |  | 18.9 |  | Tab3:row14:col1 |
| sex_on_vcc | `Q900` · sex_on_vcc | 0.790 |  |  |  |  | 4.2 |  | Tab3:row15:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'CL, CV%' routed out of structural estimates ('Inter-individual variability')
- table section iiv: 'Vc, CV%' routed out of structural estimates ('Inter-individual variability')
- table section residual_error: 'Log additive error' routed out of structural estimates ('Residual variability')
- column 'parameter estimates (%rse)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'ALB on CLb' — extend the ontology if this is a real PK parameter (source ['Tab3:row6:col1'])
- dropped unlinked row (NIL): 'IgG on CLb' — extend the ontology if this is a real PK parameter (source ['Tab3:row7:col1'])
- dropped unlinked row (NIL): 'sPD-L1 on CLb' — extend the ontology if this is a real PK parameter (source ['Tab3:row8:col1'])
- dropped unlinked row (NIL): 'LDH on CLb' — extend the ontology if this is a real PK parameter (source ['Tab3:row9:col1'])
- covariate level 'WT on CLb' → Q900:wt_on_clb = 0.581 (linear_fractional on Q22)
- covariate level 'Sex on CLb' → Q900:sex_on_clb = 0.791 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'MDS/AML on CLb' — extend the ontology if this is a real PK parameter (source ['Tab3:row12:col1'])
- dropped unlinked row (NIL): 'ALB on Vcc' — extend the ontology if this is a real PK parameter (source ['Tab3:row13:col1'])
- covariate level 'WT on Vcc' → Q900:wt_on_vcc = 0.451 (linear_fractional on Q22)
- covariate level 'Sex on Vcc' → Q900:sex_on_vcc = 0.790 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'MM on Vcc' — extend the ontology if this is a real PK parameter (source ['Tab3:row16:col1'])
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number -1.58 (source ['Tab3:footnote', 'Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.258 (source ['Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.0617 (source ['Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.115 (source ['Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.581 (source ['Tab3:footnote', 'Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.791 (source ['Tab3:footnote', 'Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 1.26 (source ['Tab3:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.82 (source ['Tab3:footnote']); the table cell was unparseable — needs review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=durvalumab
- molar mass: none found for 'durvalumab' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell Tab3:row2:col2 = '0.0107 (0.0100–0.0113)'
- unparsed cell Tab3:row3:col2 = '4.62 (4.43–4.84)'
- unparsed cell Tab3:row4:col2 = '0.0375 (0.0298–0.0468)'
- unparsed cell Tab3:row5:col2 = '2.69 (2.43–2.98)'
- unparsed cell Tab3:row6:col2 = '−1.58 (−1.81 to −1.36)'
- unparsed cell Tab3:row7:col2 = '0.258 (0.193–0.317)'
- unparsed cell Tab3:row8:col2 = '0.0597 (0.0198–0.116)'
- unparsed cell Tab3:row9:col2 = '0.117 (0.0423–0.199)'
- unparsed cell Tab3:row10:col2 = '0.581 (0.385–0.766)'
- unparsed cell Tab3:row11:col2 = '0.789 (0.724–0.857)'
- unparsed cell Tab3:row12:col2 = '1.26 (1.15–1.37)'
- unparsed cell Tab3:row13:col2 = '−0.561 (−0.800 to −0.363)'
- unparsed cell Tab3:row14:col2 = '0.448 (0.284–0.591)'
- unparsed cell Tab3:row15:col2 = '0.790 (0.726–0.859)'
- unparsed cell Tab3:row16:col2 = '0.822 (0.756–0.893)'
- unparsed cell Tab3:row19:col2 = '25.3 (21.6–29.5)'
- unparsed cell Tab3:row20:col2 = '24.5 (22.1–26.8)'
- unparsed cell Tab3:row22:col2 = '0.197 (0.179–0.215)'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.522 (12/23 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[alb on clb]` | -1.58 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[igg on clb]` |  | 0.258 | only_one_extracted |
| `qwen3.8-27b` | `parameters[sex_on_clb]` |  | 0.791 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_clb_sex]` | 0.791 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_clb_wt]` |  | 0.581 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q319_wt]` | 0.581 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q40_sex]` |  | 0.790 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q61_wt]` |  | 0.451 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_v1_sex]` | 0.790 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[tvcl].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[tvvc].covariate_forms` | ['linear_fractional'] | [] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab3:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab3:row4:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab3:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab3:row5:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0107 | ['Tab3:row2:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0107 L/h | ['Tab3:row2:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.63 L | ['Tab3:row3:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.68 L | ['Tab3:row5:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 4 of 4 shared parameters agree with the nlmixr2lib model |
| T3_output_variable |  | pass | C_central (measured=durvalumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_agreement_auc | reference | pass | 1.242e+05 | 1.242e+05 | 0.9999 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ogasawara_2020_durvalumab) solved in rxode2, same dose 1500 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 323.7 | 323.7 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Ogasawara_2020_durvalumab) solved in rxode2, same dose 1500 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_modelica.zip" download>Durvalumab_Ogasawara2020_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_fmi.zip" download>Durvalumab_Ogasawara2020_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_matlab.zip" download>Durvalumab_Ogasawara2020_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_matlab_simbio.zip" download>Durvalumab_Ogasawara2020_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_sbml.zip" download>Durvalumab_Ogasawara2020_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_cellml.zip" download>Durvalumab_Ogasawara2020_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_nlmixr2.zip" download>Durvalumab_Ogasawara2020_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0015 | kg |
| input | model | `Cl` | 2.972e-09 | m3/s |
| input | model | `VdPerKg` | 6.614e-05 | m3/kg |
| input | model | `VdpPerKg` | 3.829e-05 | m3/kg |
| input | model | `k12` | 1.044e-08 | m3/s |
| input | model | `k21` | 1.044e-08 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ogasawara K, Newhall K, Maxwell SE, Dell'Aringa J, Komashko V, Kilavuz N et al. Population Pharmacokinetics of an Anti-PD-L1 Antibody, Durvalumab in Patients with Hematologic Malignancies. Clinical pharmacokinetics 59(2):217–227 (2020). [doi:10.1007/s40262-019-00804-x](https://doi.org/10.1007/s40262-019-00804-x)

**This record:** Pharmacolibrary, model `Durvalumab_Ogasawara2020_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference>

```bibtex
@misc{pharmacolibrary_DurvalumabOgasawara2020reference,
  title  = {{Pharmacolibrary model Durvalumab_Ogasawara2020_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference},
  note   = {Parameters from doi:10.1007/s40262-019-00804-x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 1500 mg infusion over 10 min, single dose. Dose in the paper: 1500 mg.

<dbs-fmusim paramsurl="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_durvalumab/Durvalumab_Ogasawara2020_reference/Durvalumab_Ogasawara2020_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Durvalumab_Ogasawara2020_reference_params.json` · controls `Durvalumab_Ogasawara2020_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdurvalumab%5D%20Durvalumab_Ogasawara2020_reference&amp;body=Drug%3A%20durvalumab%0ARecord%3A%20Durvalumab_Ogasawara2020_reference%0APaper%3A%20Ogasawara_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_durvalumab%2FDurvalumab_Ogasawara2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:18 UTC</sub>
