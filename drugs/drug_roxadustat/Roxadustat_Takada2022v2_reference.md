<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B03X&quot;,&quot;href&quot;:&quot;atc/B03X.md&quot;},{&quot;label&quot;:&quot;roxadustat&quot;,&quot;href&quot;:&quot;drugs/drug_roxadustat/&quot;},{&quot;label&quot;:&quot;Takada_2022_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Roxadustat_Takada2022v2_nlmixr2lib&quot;,&quot;label&quot;:&quot;Takada_2022_2_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_roxadustat/Roxadustat_Takada2022v2_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Roxadustat_Takada2022v2_reference&quot;,&quot;label&quot;:&quot;Takada_2022_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# roxadustat — `Roxadustat_Takada2022v2_reference`

> ## <span class="pk-badge pk-badge--green" title="nlmixr2lib_parameter_note: parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve (some parameters differ)">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="roxadustat" model-id="Roxadustat_Takada2022v2_reference" status="accepted_with_caveats" stale="false" population="Japanese dialysis-dependent chronic kidney disease patients with anaemia" measured-compound="roxadustat" parameterization="apparent" topology="2C"></div>

## Citation
Takada A, Shibata T, Shiga T, Groenendaal-van de Meent D, Komatsu K. Population pharmacokinetics of roxadustat in Japanese dialysis-dependent chronic kidney disease patients with anaemia. British journal of clinical pharmacology 88(2):787–797 (2022).
  ·  DOI: [10.1111/bcp.15023](https://doi.org/10.1111/bcp.15023)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Japanese dialysis-dependent chronic kidney disease patients with anaemia · age group adult.

**Dosing:** 20, 250 mg, oral, multiple.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference.svg" alt="Roxadustat_Takada2022v2_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_roxadustat v1_f_roxadustat kabs_roxadustat q_f_roxadustat v2_f_roxadustat t1_2_roxadustat age_ge_65_y_for_cl_roxadustat"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F (L/h) | CL/F | 0.914 | L/h |
| Vc/F (L) | V1/F | 14.4 | L |
| Ka (h−1) | kabs | 0.639 | h−1 |
| Q/F (L/h) | Q/F | 0.131 | L/h |
| Vp/F (L) | V2/F | 2.89 | L |
| ALAG1 (h) | t1/2γ | 0.287 | h |
| age_ge_65_y_for_cl | age_ge_65_y_for_cl | 0.791 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.
- see the reviewer checks below

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Takada_2022_roxadustat`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Takada_2022_roxadustat.R) (commit `2a61de6bd8`), imported as [`Roxadustat_Takada2022v2_nlmixr2lib`](drugs/drug_roxadustat/Roxadustat_Takada2022v2_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees, with caveats** — simulations agree (Cmax ratio 1.016, AUC ratio 1.010); parameters on one side only: tlag; model values that differ: Tlag.  
_Cmax and AUC within 2 %, but a parameter differs, is in one model only, or the templates differ. The record can be "Reproduces with caveats"; the caveat names the parameters._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 1.053 | 1.036 | 1.016 |
| AUC (mg·h/L) | 21.05 | 20.85 | 1.01 |

<sub>Dose 20 mg, over 72 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.914 L/h | 0.923 L/h | 0.9902 | ✓ |
| V1 | 14.4 L | 14.6 L | 0.9863 | ✓ |
| Q | 0.131 L/h | 0.134 L/h | 0.9776 | ✓ |
| V2 | 2.89 L | 2.89 L | 1 | ✓ |
| ka | 0.639 h−1 | 0.63 1/h | 1.014 | ✓ |
| tlag | — | 0.287 h | — | nlmixr2lib only |
| F | — | 1 | — | default on the other side |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Tlag | 0 | 1033 | 0 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="nlmixr2lib_parameter_note: parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.15). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the model does not reproduce the paper's nlmixr2lib agreement note; the covariate scenarios were not simulated (+1 more) (advisory).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — roxadustat: CL/F 0.914 L/h, V1/F 14.4 L, kabs 0.639 h−1, Q/F 0.131 L/h, V2/F 2.89 L, t1/2γ 0.287 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has roxadustat, the second reading unknown; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 0.914 | L/h | 2.539e-07 | m3/s | l/h | exact (1) | bcp15023-tbl-0004:row1:col1, bcp15023-tbl-0004:row1:col2, bcp15023-tbl-0004:row1:col5, bcp15023-tbl-0004:row1:col6 |
| Vc/F (L) | `Q290` · V1/F | 14.4 | L | 0.0144 | m3 | l | exact (1) | bcp15023-tbl-0004:row2:col1, bcp15023-tbl-0004:row2:col2, bcp15023-tbl-0004:row2:col5, bcp15023-tbl-0004:row2:col6 |
| Ka (h−1) | `Q49` · kabs | 0.639 | h−1 | 0.0001775 | 1/s | 1/h | exact (1) | bcp15023-tbl-0004:row3:col1, bcp15023-tbl-0004:row3:col2, bcp15023-tbl-0004:row3:col5, bcp15023-tbl-0004:row3:col6 |
| Q/F (L/h) | `Q69` · Q/F | 0.131 | L/h | 3.639e-08 | m3/s | l/h | exact (1) | bcp15023-tbl-0004:row4:col1, bcp15023-tbl-0004:row4:col2, bcp15023-tbl-0004:row4:col5, bcp15023-tbl-0004:row4:col6 |
| Vp/F (L) | `Q82` · V2/F | 2.89 | L | 0.00289 | m3 | l | exact (1) | bcp15023-tbl-0004:row5:col1, bcp15023-tbl-0004:row5:col2, bcp15023-tbl-0004:row5:col5, bcp15023-tbl-0004:row5:col6 |
| ALAG1 (h) | `Q89` · t1/2γ | 0.287 | h | 1033 | s | h | llm (0.6) | bcp15023-tbl-0004:row6:col1, bcp15023-tbl-0004:row6:col2, bcp15023-tbl-0004:row6:col5, bcp15023-tbl-0004:row6:col6 |
| age_ge_65_y_for_cl | `Q900` · age_ge_65_y_for_cl | 0.791 |  |  |  |  |  | bcp15023-tbl-0004:row13:col1, bcp15023-tbl-0004:row13:col2, bcp15023-tbl-0004:row13:col5, bcp15023-tbl-0004:row13:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped unlinked row (NIL): 'SBUSE on F1' — extend the ontology if this is a real PK parameter (source ['bcp15023-tbl-0004:row7:col1', 'bcp15023-tbl-0004:row7:col2', 'bcp15023-tbl-0004:row7:col5', 'bcp15023-tbl-0004:row7:col6'])
- dropped unlinked row (NIL): 'CUSE on F1' — extend the ontology if this is a real PK parameter (source ['bcp15023-tbl-0004:row8:col1', 'bcp15023-tbl-0004:row8:col2', 'bcp15023-tbl-0004:row8:col5', 'bcp15023-tbl-0004:row8:col6'])
- dropped unlinked row (NIL): 'LUSE on F1' — extend the ontology if this is a real PK parameter (source ['bcp15023-tbl-0004:row9:col1', 'bcp15023-tbl-0004:row9:col2', 'bcp15023-tbl-0004:row9:col5', 'bcp15023-tbl-0004:row9:col6'])
- dropped unlinked row (NIL): 'FUSE on F1' — extend the ontology if this is a real PK parameter (source ['bcp15023-tbl-0004:row10:col1', 'bcp15023-tbl-0004:row10:col2', 'bcp15023-tbl-0004:row10:col5', 'bcp15023-tbl-0004:row10:col6'])
- dropped unlinked row (NIL): 'SCUSE on F1' — extend the ontology if this is a real PK parameter (source ['bcp15023-tbl-0004:row11:col1', 'bcp15023-tbl-0004:row11:col2', 'bcp15023-tbl-0004:row11:col5', 'bcp15023-tbl-0004:row11:col6'])
- dropped unlinked row (NIL): 'No time separation of PBs in phase 2 on F1' — extend the ontology if this is a real PK parameter (source ['bcp15023-tbl-0004:row12:col1', 'bcp15023-tbl-0004:row12:col2', 'bcp15023-tbl-0004:row12:col5', 'bcp15023-tbl-0004:row12:col6'])
- covariate level 'Age ≥65 y for CL' → Q900:age_ge_65_y_for_cl = 0.791 (additive_shift on Q27)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=roxadustat
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell bcp15023-tbl-0004:row1:col3 = '7.0%'
- unparsed cell bcp15023-tbl-0004:row2:col3 = '9.5%'
- unparsed cell bcp15023-tbl-0004:row3:col3 = '18.3%'
- unparsed cell bcp15023-tbl-0004:row4:col3 = '48.7%'
- unparsed cell bcp15023-tbl-0004:row5:col3 = '23.0%'
- unparsed cell bcp15023-tbl-0004:row6:col3 = '2.6%'
- unparsed cell bcp15023-tbl-0004:row7:col3 = '9.5%'
- unparsed cell bcp15023-tbl-0004:row8:col3 = '7.2%'
- unparsed cell bcp15023-tbl-0004:row9:col3 = '7.0%'
- unparsed cell bcp15023-tbl-0004:row10:col3 = '9.7%'
- unparsed cell bcp15023-tbl-0004:row11:col3 = '21.1%'
- unparsed cell bcp15023-tbl-0004:row12:col3 = '2.6%'
- unparsed cell bcp15023-tbl-0004:row13:col3 = '4.9%'
- unparsed cell bcp15023-tbl-0004:row18:col3 = '26.8%'
- unparsed cell bcp15023-tbl-0004:row18:col4 = '12.4%'
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.15 (3/20 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[age_ge_65_y_for_cl]` | 0.791 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[alag1]` | 0.287 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[alag1]` |  | 0.287 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` | 0.914 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 0.914 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fuse on f1]` |  | 0.737 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 0.639 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 0.639 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` | 0.131 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` |  | 0.131 | only_one_extracted |
| `gpt-oss-120b` | `parameters[sbuse on f1]` |  | 0.739 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_age]` |  | 0.791 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` | 14.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` |  | 14.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/f]` | 2.89 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/f]` |  | 2.89 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | roxadustat | unknown | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['bcp15023-tbl-0004:row1:col1', 'bcp15023-tbl-0004:row1:col2', 'bcp15023-tbl-0004:row1:col5', 'bcp15023-tbl-0004:row1:col6'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['bcp15023-tbl-0004:row2:col1', 'bcp15023-tbl-0004:row2:col2', 'bcp15023-tbl-0004:row2:col5', 'bcp15023-tbl-0004:row2:col6'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['bcp15023-tbl-0004:row3:col1', 'bcp15023-tbl-0004:row3:col2', 'bcp15023-tbl-0004:row3:col5', 'bcp15023-tbl-0004:row3:col6'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['bcp15023-tbl-0004:row4:col1', 'bcp15023-tbl-0004:row4:col2', 'bcp15023-tbl-0004:row4:col5', 'bcp15023-tbl-0004:row4:col6'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['bcp15023-tbl-0004:row5:col1', 'bcp15023-tbl-0004:row5:col2', 'bcp15023-tbl-0004:row5:col5', 'bcp15023-tbl-0004:row5:col6'] |
| C5_dimension_Q89 | pass | [time] |  | ['bcp15023-tbl-0004:row6:col1', 'bcp15023-tbl-0004:row6:col2', 'bcp15023-tbl-0004:row6:col5', 'bcp15023-tbl-0004:row6:col6'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.914 L/h | ['bcp15023-tbl-0004:row1:col1', 'bcp15023-tbl-0004:row1:col2', 'bcp15023-tbl-0004:row1:col5', 'bcp15023-tbl-0004:row1:col6'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 14.4 L | ['bcp15023-tbl-0004:row2:col1', 'bcp15023-tbl-0004:row2:col2', 'bcp15023-tbl-0004:row2:col5', 'bcp15023-tbl-0004:row2:col6'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 2.89 L | ['bcp15023-tbl-0004:row5:col1', 'bcp15023-tbl-0004:row5:col2', 'bcp15023-tbl-0004:row5:col5', 'bcp15023-tbl-0004:row5:col6'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Tlag |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=roxadustat) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.15 (3 of 20 compared fields agree, 16 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.15 | cross-check contradicted by a second reader: verdict disputed; agreement 0.15 (3 of 20 compared fields agree, 16 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 20.85 | 21.05 | 1.01 | this record's Modelica model vs the nlmixr2lib model of the same paper (Takada_2022_roxadustat) solved in rxode2, same dose 20 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 1.036 | 1.053 | 1.016 | this record's Modelica model vs the nlmixr2lib model of the same paper (Takada_2022_roxadustat) solved in rxode2, same dose 20 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_modelica.zip" download>Roxadustat_Takada2022v2_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_fmi.zip" download>Roxadustat_Takada2022v2_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_matlab.zip" download>Roxadustat_Takada2022v2_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_matlab_simbio.zip" download>Roxadustat_Takada2022v2_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_sbml.zip" download>Roxadustat_Takada2022v2_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_cellml.zip" download>Roxadustat_Takada2022v2_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_nlmixr2.zip" download>Roxadustat_Takada2022v2_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3523 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2e-05 | kg |
| input | model | `Cl` | 2.539e-07 | m3/s |
| input | model | `VdPerKg` | 0.0002057 | m3/kg |
| input | model | `VdpPerKg` | 4.129e-05 | m3/kg |
| input | model | `k12` | 3.639e-08 | m3/s |
| input | model | `k21` | 3.639e-08 | m3/s |
| input | model | `ka` | 0.0001775 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Takada A, Shibata T, Shiga T, Groenendaal-van de Meent D, Komatsu K. Population pharmacokinetics of roxadustat in Japanese dialysis-dependent chronic kidney disease patients with anaemia. British journal of clinical pharmacology 88(2):787–797 (2022). [doi:10.1111/bcp.15023](https://doi.org/10.1111/bcp.15023)

**This record:** Pharmacolibrary, model `Roxadustat_Takada2022v2_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference>

```bibtex
@misc{pharmacolibrary_RoxadustatTakada2022v2reference,
  title  = {{Pharmacolibrary model Roxadustat_Takada2022v2_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference},
  note   = {Parameters from doi:10.1111/bcp.15023},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 20 mg, single dose, first-order absorption (ka 0.639 /h, F 1). Doses in the paper: 20–250 mg.

<dbs-fmusim paramsurl="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference/Roxadustat_Takada2022v2_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Roxadustat_Takada2022v2_reference_params.json` · controls `Roxadustat_Takada2022v2_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Broxadustat%5D%20Roxadustat_Takada2022v2_reference&amp;body=Drug%3A%20roxadustat%0ARecord%3A%20Roxadustat_Takada2022v2_reference%0APaper%3A%20Takada_2022_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_roxadustat%2FRoxadustat_Takada2022v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 18:36 UTC</sub>
