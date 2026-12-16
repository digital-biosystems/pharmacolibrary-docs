<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M04A&quot;,&quot;href&quot;:&quot;atc/M04A.md&quot;},{&quot;label&quot;:&quot;febuxostat&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/&quot;},{&quot;label&quot;:&quot;Iwama_2024 \u00b7 estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Febuxostat_Iwama2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Iwama_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/Febuxostat_Iwama2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Febuxostat_Iwama2024_estimate&quot;,&quot;label&quot;:&quot;Iwama_2024_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Febuxostat_Iwama2024_median&quot;,&quot;label&quot;:&quot;Iwama_2024_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/Febuxostat_Iwama2024_median.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Febuxostat_Kamel2022_estimate&quot;,&quot;label&quot;:&quot;Kamel_2022_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/Febuxostat_Kamel2022_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Febuxostat_Kamel2022_se_for_the_estimate&quot;,&quot;label&quot;:&quot;Kamel_2022_se_for_the_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/Febuxostat_Kamel2022_se_for_the_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Sun_2015_PAGE_sUA_CFB&quot;,&quot;label&quot;:&quot;Sun_2015_PAGE \u00b7 sUA CFB&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_febuxostat/pd_Sun_2015_PAGE_sUA_CFB.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# febuxostat — `Febuxostat_Iwama2024_estimate`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag">Needs review</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve (some parameters differ)">nlmixr2lib agrees</span>

> The model does not reproduce the paper's nlmixr2lib agreement note; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="febuxostat" model-id="Febuxostat_Iwama2024_estimate" status="needs_review" stale="false" population="pediatric patients with hyperuricemia and adult subjects" measured-compound="febuxostat" parameterization="apparent" topology="1C"></div>

## Citation
Iwama R, Nishida K, Ishii D, Iijima T. An integrated population pharmacokinetic model of febuxostat in pediatric patients with hyperuricemia including gout and adult population of healthy subjects and patients with renal dysfunction. Pharmacology research & perspectives 12(6):e70032 (2024).
  ·  DOI: [10.1002/prp2.70032](https://doi.org/10.1002/prp2.70032)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pediatric patients with hyperuricemia and adult subjects · condition hyperuricemia · age group mixed.

**Dosing:** 5, 10, 20, 30, 40, 60, 160 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate.svg" alt="Febuxostat_Iwama2024_estimate diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_febuxostat v2_f_febuxostat q_f_febuxostat v3_f_febuxostat kabs_febuxostat fab_febuxostat"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL/F, L/h | CL/F | 6.53 | L/h | 0.0662 (None% RSE) |
| V2/F, L | V2/F | 19.4 | L | 0.0638 (None% RSE) |
| Q/F, L/h | Q/F | 1.80 | L/h | 0.411 (None% RSE) |
| V3/F, L | V3/F | 15.6 | L | 0.307 (None% RSE) |
| Ka, 1/h | kabs | 3.43 | 1/h | 2.34 (None% RSE) |
| F1 (FED) | Fab | 0.838 | FED |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Iwama_2024_febuxostat`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Iwama_2024_febuxostat.R) (commit `2a61de6bd8`), imported as [`Febuxostat_Iwama2024_nlmixr2lib`](drugs/drug_febuxostat/Febuxostat_Iwama2024_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees, with caveats** — simulations agree (Cmax ratio 1.000, AUC ratio 1.002); parameters on one side only: tlag; model values that differ: Tlag.  
_Cmax and AUC within 2 %, but a parameter differs, is in one model only, or the templates differ. The record can be "Reproduces with caveats"; the caveat names the parameters._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.1914 | 0.1913 | 1 |
| AUC (mg·h/L) | 0.7312 | 0.7301 | 1.002 |

<sub>Dose 5 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 6.53 L/h | 6.53 L/h | 1 | ✓ |
| V1 | 19.4 L | 19.4 L | 1 | ✓ |
| Q | 1.80 L/h | 1.8 L/h | 1 | ✓ |
| V2 | 15.6 L | 15.6 L | 1 | ✓ |
| ka | 3.43 1/h | 3.43 1/h | 1 | ✓ |
| tlag | — | 0.437 h | — | nlmixr2lib only |
| F | — | 1 | — | default on the other side |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Tlag | 0 | 1573 | 0 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement note; t3_topology_template (+1 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Fab), so that value has no SI equivalent. Extracted — febuxostat: CL/F 6.53 L/h, V2/F 19.4 L, Q/F 1.8 L/h, V3/F 15.6 L, kabs 3.43 1/h, Fab 0.838 FED.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has febuxostat, the second reading unknown; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL/F, L/h | `Q27` · CL/F | 6.53 | L/h | 1.814e-06 | m3/s | l/h | exact (1) | prp270032-tbl-0002:row2:col1 | 0.0662 (None% RSE) |
| V2/F, L | `Q82` · V2/F | 19.4 | L | 0.0194 | m3 | l | exact (1) | prp270032-tbl-0002:row3:col1 | 0.0638 (None% RSE) |
| Q/F, L/h | `Q69` · Q/F | 1.80 | L/h | 5e-07 | m3/s | l/h | exact (1) | prp270032-tbl-0002:row4:col1 | 0.411 (None% RSE) |
| V3/F, L | `Q78` · V3/F | 15.6 | L | 0.0156 | m3 | l | exact (1) | prp270032-tbl-0002:row5:col1 | 0.307 (None% RSE) |
| Ka, 1/h | `Q49` · kabs | 3.43 | 1/h | 0.0009528 | 1/s | 1/h | exact (1) | prp270032-tbl-0002:row6:col1 | 2.34 (None% RSE) |
| F1 (FED) | `Q40` · Fab | 0.838 | FED |  |  | fed | exact (1) | prp270032-tbl-0002:row8:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section residual_error: 'σ 2 (exponential error)' routed out of structural estimates ('Residual variability')
- dropped unlinked row (NIL): 'ALAG1, h' — extend the ontology if this is a real PK parameter (source ['prp270032-tbl-0002:row7:col1'])
- unit_dimension_unknown: 'FED' (Fab)
- dropped unlinked row (NIL): 'CLWGT' — extend the ontology if this is a real PK parameter (source ['prp270032-tbl-0002:row9:col1'])
- dropped unlinked row (NIL): 'CLEGFR' — extend the ontology if this is a real PK parameter (source ['prp270032-tbl-0002:row10:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=febuxostat
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'estimate' subgroup of Iwama_2024 (paper reports 2 populations: estimate, median)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it
- nonmem_v2_central: 'V2/F, L' read as the central volume and 'V3/F, L' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- unparsed cell prp270032-tbl-0002:row2:col5 = '6.14, 6.92'
- unparsed cell prp270032-tbl-0002:row2:col8 = '6.13, 6.93'
- unparsed cell prp270032-tbl-0002:row3:col5 = '17.8, 21.0'
- unparsed cell prp270032-tbl-0002:row3:col8 = '17.9, 21.1'
- unparsed cell prp270032-tbl-0002:row4:col5 = '1.55, 2.05'
- unparsed cell prp270032-tbl-0002:row4:col8 = '1.52, 2.06'
- unparsed cell prp270032-tbl-0002:row5:col5 = '14.0, 17.2'
- unparsed cell prp270032-tbl-0002:row5:col8 = '13.8, 17.3'
- unparsed cell prp270032-tbl-0002:row6:col5 = '1.78, 5.08'
- unparsed cell prp270032-tbl-0002:row6:col8 = '2.47, 14.5'
- unparsed cell prp270032-tbl-0002:row7:col5 = '0.398, 0.476'
- unparsed cell prp270032-tbl-0002:row7:col8 = '0.406, 0.492'
- unparsed cell prp270032-tbl-0002:row8:col5 = '0.773, 0.903'
- unparsed cell prp270032-tbl-0002:row8:col8 = '0.780, 0.906'
- unparsed cell prp270032-tbl-0002:row9:col5 = '0.351, 0.817'
- unparsed cell prp270032-tbl-0002:row9:col8 = '0.347, 0.853'
- unparsed cell prp270032-tbl-0002:row10:col5 = '0.214, 0.434'
- unparsed cell prp270032-tbl-0002:row10:col8 = '0.207, 0.441'
- unparsed cell prp270032-tbl-0002:row12:col5 = '0.0435, 0.0889'
- unparsed cell prp270032-tbl-0002:row12:col8 = '0.0430, 0.0894'
- unparsed cell prp270032-tbl-0002:row13:col5 = '0.0279, 0.0687'
- unparsed cell prp270032-tbl-0002:row13:col8 = '0.0274, 0.0719'
- unparsed cell prp270032-tbl-0002:row15:col5 = '0.0258, 0.102'
- unparsed cell prp270032-tbl-0002:row15:col8 = '0.0312, 0.107'
- unparsed cell prp270032-tbl-0002:row16:col5 = '0.268, 0.554'
- unparsed cell prp270032-tbl-0002:row16:col8 = '0.281, 0.575'
- unparsed cell prp270032-tbl-0002:row17:col5 = '0.196, 0.418'
- unparsed cell prp270032-tbl-0002:row17:col8 = '0.209, 0.418'
- unparsed cell prp270032-tbl-0002:row19:col5 = '0.155, 0.363'
- unparsed cell prp270032-tbl-0002:row19:col8 = '0.165, 0.364'
- unparsed cell prp270032-tbl-0002:row20:col5 = '1.34, 3.34'
- unparsed cell prp270032-tbl-0002:row20:col8 = '1.60, 5.80'
- unparsed cell prp270032-tbl-0002:row24:col5 = '0.120, 0.152'
- unparsed cell prp270032-tbl-0002:row24:col8 = '0.120, 0.153'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (8/12 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[alag1]` |  | 0.437 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clwgt]` |  | 0.584 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | febuxostat | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | febuxostat | unknown | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['prp270032-tbl-0002:row2:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['prp270032-tbl-0002:row6:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['prp270032-tbl-0002:row4:col1'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['prp270032-tbl-0002:row5:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['prp270032-tbl-0002:row3:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 6.53 L/h | ['prp270032-tbl-0002:row2:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 19.4 L | ['prp270032-tbl-0002:row3:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=febuxostat) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.667 (8 of 12 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.667 | cross-check contradicted by a second reader: verdict disputed; agreement 0.667 (8 of 12 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 0.7301 | 0.7312 | 1.002 | this record's Modelica model vs the nlmixr2lib model of the same paper (Iwama_2024_febuxostat) solved in rxode2, same dose 5 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 0.1913 | 0.1914 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Iwama_2024_febuxostat) solved in rxode2, same dose 5 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_modelica.zip" download>Febuxostat_Iwama2024_estimate_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_fmi.zip" download>Febuxostat_Iwama2024_estimate_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_matlab.zip" download>Febuxostat_Iwama2024_estimate_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_matlab_simbio.zip" download>Febuxostat_Iwama2024_estimate_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_sbml.zip" download>Febuxostat_Iwama2024_estimate_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_cellml.zip" download>Febuxostat_Iwama2024_estimate_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_nlmixr2.zip" download>Febuxostat_Iwama2024_estimate_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3164 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 5e-06 | kg |
| input | model | `Cl` | 1.814e-06 | m3/s |
| input | model | `VdPerKg` | 0.0002771 | m3/kg |
| input | model | `VdpPerKg` | 0.0002229 | m3/kg |
| input | model | `k12` | 5e-07 | m3/s |
| input | model | `k21` | 5e-07 | m3/s |
| input | model | `ka` | 0.0009528 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Iwama R, Nishida K, Ishii D, Iijima T. An integrated population pharmacokinetic model of febuxostat in pediatric patients with hyperuricemia including gout and adult population of healthy subjects and patients with renal dysfunction. Pharmacology research & perspectives 12(6):e70032 (2024). [doi:10.1002/prp2.70032](https://doi.org/10.1002/prp2.70032)

**This record:** Pharmacolibrary, model `Febuxostat_Iwama2024_estimate`. <https://pharmacolibrary.github.io/#/drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate>

```bibtex
@misc{pharmacolibrary_FebuxostatIwama2024estimate,
  title  = {{Pharmacolibrary model Febuxostat_Iwama2024_estimate}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate},
  note   = {Parameters from doi:10.1002/prp2.70032},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 5 mg, single dose, first-order absorption (ka 3.43 /h, F 1). Doses in the paper: 5, 10, 20, 30, 40, 60, 160 mg.

<dbs-fmusim paramsurl="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_febuxostat/Febuxostat_Iwama2024_estimate/Febuxostat_Iwama2024_estimate_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Febuxostat_Iwama2024_estimate_params.json` · controls `Febuxostat_Iwama2024_estimate_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfebuxostat%5D%20Febuxostat_Iwama2024_estimate&amp;body=Drug%3A%20febuxostat%0ARecord%3A%20Febuxostat_Iwama2024_estimate%0APaper%3A%20Iwama_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_febuxostat%2FFebuxostat_Iwama2024_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 03:23 UTC</sub>
