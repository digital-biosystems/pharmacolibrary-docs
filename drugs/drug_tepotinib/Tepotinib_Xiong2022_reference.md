<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;tepotinib&quot;,&quot;href&quot;:&quot;drugs/drug_tepotinib/&quot;},{&quot;label&quot;:&quot;Xiong_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tepotinib_Hu2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hu_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tepotinib/Tepotinib_Hu2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tepotinib_Xiong2022_reference&quot;,&quot;label&quot;:&quot;Xiong_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tepotinib/Tepotinib_Xiong2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tepotinib — `Tepotinib_Xiong2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; t3_topology_template.

<div class="pk-model-meta" hidden drug="tepotinib" model-id="Tepotinib_Xiong2022_reference" status="needs_review" stale="false" population="patients with cancer and healthy participants" measured-compound="tepotinib" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Xiong W, Papasouliotis O, Jonsson EN, Strotmann R, Girard P. Population pharmacokinetic analysis of tepotinib, an oral MET kinase inhibitor, including data from the VISION study. Cancer chemotherapy and pharmacology 89(5):655–669 (2022).
  ·  DOI: [10.1007/s00280-022-04423-5](https://doi.org/10.1007/s00280-022-04423-5)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with cancer and healthy participants · condition cancer and healthy participants · age group adult.

**Dosing:** 30, 1400 mg, oral, multiple, every 24 h.

## Model

**Structure:** 3-compartment, oral mammillary model — template `PK_3C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted, plus 6 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference.svg" alt="Tepotinib_Xiong2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_tepotinib v1_f_tepotinib kabs_tepotinib q_f_tepotinib v2_f_tepotinib d1_tepotinib egfr_at_baseline_covariate_on_clpar_f_tepotinib body_weight_at_baseline_covariate_on_fpar_tepotinib serum_albumin_at_baseline_covariate_on_qpar_f_tepotinib cl_msc2571109a v1_msc2571109a q_msc2571109a v2_msc2571109a egfr_at_baseline_covariate_on_clmet_msc2571109a body_weight_at_baseline_covariate_on_clmet_msc2571109a theta_v1_f_age_tepotinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CLpar/Fa (L/h) | CL/F | 20.4 | L/h |
| Vc,par/Fa (L) | V1/F | 1020 | L |
| ka (h−1) | kabs | 0.278 | h−1 |
| Qpar/Fa (L/h) | Q/F | 1.32 | L/h |
| Vp,par/Fa (L) | V2/F | 1180 | L |
| D1 (h) | D1 | 4.09 | h |
| egfr_at_baseline_covariate_on_clpar_f | egfr_at_baseline_covariate_on_clpar_f | 0.199 |  |
| body_weight_at_baseline_covariate_on_fpar | body_weight_at_baseline_covariate_on_fpar | -0.475 |  |
| serum_albumin_at_baseline_covariate_on_qpar_f | serum_albumin_at_baseline_covariate_on_qpar_f | 4.14 |  |
| CLmeta (L/h) | CL | 40.2 | L/h |
| Vc, meta (L) | V1 | 131 | L |
| Qmet a (L/h) | Q | 106 | L/h |
| Vp, meta (L) | V2 | 152 | L |
| egfr_at_baseline_covariate_on_clmet | egfr_at_baseline_covariate_on_clmet | 0.311 |  |
| body_weight_at_baseline_covariate_on_clmet | body_weight_at_baseline_covariate_on_clmet | -0.696 |  |
| theta_v1_f_age | theta_v1_f_age | 0.219 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Xiong_2022_tepotinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Xiong_2022_tepotinib.R) (commit `2a61de6bd8`), imported as [`Tepotinib_Xiong2022_nlmixr2lib`](drugs/drug_tepotinib/Tepotinib_Xiong2022_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 20.4 L/h | — | — | pipeline only |
| V1 | 1020 L | — | — | pipeline only |
| Q | 1.32 L/h | — | — | pipeline only |
| V2 | 1180 L | — | — | pipeline only |
| ka | 0.278 h−1 | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.733). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; t3_topology_template.**

The base model was simulated, not the covariate effects the record defines. Extracted — tepotinib: CL/F 20.4 L/h, V1/F 1.02e+03 L, kabs 0.278 h−1, Q/F 1.32 L/h, V2/F 1.18e+03 L, D1 4.09 h; MSC2571109A: CL 40.2 L/h, V1 131 L, Q 106 L/h, V2 152 L.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of cf1 covariate on fpar: this record has none, the second reading -0.656; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CLpar/Fa (L/h) | `Q27` · CL/F | 20.4 | L/h | 5.667e-06 | m3/s | l/h | llm (0.6) | Tab3:row3:col1, Tab3:row3:col2 |
| Vc,par/Fa (L) | `Q290` · V1/F | 1020 | L | 1.02 | m3 | l | llm_corrected (0.6) | Tab3:row4:col1, Tab3:row4:col2 |
| ka (h−1) | `Q49` · kabs | 0.278 | h−1 | 7.722e-05 | 1/s | 1/h | exact (1) | Tab3:row5:col1, Tab3:row5:col2 |
| Qpar/Fa (L/h) | `Q69` · Q/F | 1.32 | L/h | 3.667e-07 | m3/s | l/h | llm (0.6) | Tab3:row6:col1, Tab3:row6:col2 |
| Vp,par/Fa (L) | `Q82` · V2/F | 1180 | L | 1.18 | m3 | l | llm_corrected (0.6) | Tab3:row7:col1, Tab3:row7:col2 |
| D1 (h) | `Q310` · D1 | 4.09 | h | 1.472e+04 | s | h | exact (1) | Tab3:row8:col1, Tab3:row8:col2 |
| egfr_at_baseline_covariate_on_clpar_f | `Q900` · egfr_at_baseline_covariate_on_clpar_f | 0.199 |  |  |  |  |  | Tab3:row20:col1, Tab3:row20:col2 |
| body_weight_at_baseline_covariate_on_fpar | `Q900` · body_weight_at_baseline_covariate_on_fpar | -0.475 |  |  |  |  |  | Tab3:row25:col1, Tab3:row25:col2 |
| serum_albumin_at_baseline_covariate_on_qpar_f | `Q900` · serum_albumin_at_baseline_covariate_on_qpar_f | 4.14 |  |  |  |  |  | Tab3:row28:col1 |
| CLmeta (L/h) | `Q22` · CL | 40.2 | L/h | 1.117e-05 | m3/s | l/h | exact (1) | Tab3:row42:col1, Tab3:row42:col2 |
| Vc, meta (L) | `Q63` · V1 | 131 | L | 0.131 | m3 | l | exact (1) | Tab3:row43:col1, Tab3:row43:col2 |
| Qmet a (L/h) | `Q30` · Q | 106 | L/h | 2.944e-05 | m3/s | l/h | exact (1) | Tab3:row44:col1, Tab3:row44:col2 |
| Vp, meta (L) | `Q64` · V2 | 152 | L | 0.152 | m3 | l | exact (1) | Tab3:row45:col1, Tab3:row45:col2 |
| egfr_at_baseline_covariate_on_clmet | `Q900` · egfr_at_baseline_covariate_on_clmet | 0.311 |  |  |  |  |  | Tab3:row46:col1, Tab3:row46:col2 |
| body_weight_at_baseline_covariate_on_clmet | `Q900` · body_weight_at_baseline_covariate_on_clmet | -0.696 |  |  |  |  |  | Tab3:row47:col1, Tab3:row47:col2 |
| theta_v1_f_age | `Q900` · theta_v1_f_age | 0.219 |  |  |  |  |  | Tab3:row29:col1, Tab3:row29:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped unlinked row (NIL): 'Relative Fpar (CV)' — extend the ontology if this is a real PK parameter (source ['Tab3:row9:col1'])
- dropped unlinked row (NIL): 'Fasting state covariate on D1' — extend the ontology if this is a real PK parameter (source ['Tab3:row10:col1', 'Tab3:row10:col2'])
- dropped unlinked row (NIL): 'DOSE covariate on Fpar (/100 mg)' — extend the ontology if this is a real PK parameter (source ['Tab3:row11:col1', 'Tab3:row11:col2'])
- dropped unlinked row (NIL): 'Fasting state covariate on Fpar' — extend the ontology if this is a real PK parameter (source ['Tab3:row12:col1', 'Tab3:row12:col2'])
- dropped unlinked row (NIL): 'High-fat meal covariate on Fpar' — extend the ontology if this is a real PK parameter (source ['Tab3:row13:col1', 'Tab3:row13:col2'])
- dropped unlinked row (NIL): 'CF1 covariate on Fpar' — extend the ontology if this is a real PK parameter (source ['Tab3:row14:col1', 'Tab3:row14:col2'])
- dropped unlinked row (NIL): 'TF3 covariate on Fpar' — extend the ontology if this is a real PK parameter (source ['Tab3:row15:col1', 'Tab3:row15:col2'])
- dropped unlinked row (NIL): 'Fasting state covariate on ka' — extend the ontology if this is a real PK parameter (source ['Tab3:row16:col1', 'Tab3:row16:col2'])
- dropped unlinked row (NIL): 'CF1 covariate on ka' — extend the ontology if this is a real PK parameter (source ['Tab3:row17:col1', 'Tab3:row17:col2'])
- dropped unlinked row (NIL): 'TF1 covariate on ka' — extend the ontology if this is a real PK parameter (source ['Tab3:row18:col1', 'Tab3:row18:col2'])
- dropped duplicate Q49 ('TF1* covariate on ka', value '0.674') — already have one for this compound
- covariate level 'eGFR at baseline covariate on CLpar/F' → Q900:egfr_at_baseline_covariate_on_clpar_f = 0.199 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'Hepatocellular carcinoma covariate on CLpar/F' — extend the ontology if this is a real PK parameter (source ['Tab3:row21:col1', 'Tab3:row21:col2'])
- dropped unlinked row (NIL): 'Colorectal cancer covariate on CLpar/F' — extend the ontology if this is a real PK parameter (source ['Tab3:row22:col1', 'Tab3:row22:col2'])
- dropped unlinked row (NIL): 'μ-Opioids covariate on CLpar/F' — extend the ontology if this is a real PK parameter (source ['Tab3:row23:col1', 'Tab3:row23:col2'])
- dropped unlinked row (NIL): 'NCI-ODG class &gt; 0 covariate (liver dysfunction) on D1' — extend the ontology if this is a real PK parameter (source ['Tab3:row24:col1', 'Tab3:row24:col2'])
- covariate level 'Body weight at baseline covariate on Fpar' → Q900:body_weight_at_baseline_covariate_on_fpar = -0.475 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'NCI-ODG class &gt; 0 covariate on Fpar' — extend the ontology if this is a real PK parameter (source ['Tab3:row26:col1', 'Tab3:row26:col2'])
- dropped unlinked row (NIL): 'INR at baseline covariate on Qpar/F' — extend the ontology if this is a real PK parameter (source ['Tab3:row27:col1', 'Tab3:row27:col2'])
- covariate level 'Serum albumin at baseline covariate on Qpar/F' → Q900:serum_albumin_at_baseline_covariate_on_qpar_f = 4.14 (linear_fractional on Q27)
- dropped 'Non-small cell lung cancer covariate on Vc,par/F' → Q290 = -0.232: a volume of -0.232 is not a parameter value (source ['Tab3:row30:col1', 'Tab3:row30:col2'])
- dropped 'Patient/participant covariate on Vp,par/F' → Q82 = -0.810: a volume of -0.810 is not a parameter value (source ['Tab3:row31:col1', 'Tab3:row31:col2'])
- dropped unlinked row (NIL): 'Study MS200095-0028 covariate on CLpar/F' — extend the ontology if this is a real PK parameter (source ['Tab3:row32:col1', 'Tab3:row32:col2'])
- covariate level 'eGFR at baseline covariate on CLmet' → Q900:egfr_at_baseline_covariate_on_clmet = 0.311 (linear_fractional on Q27)
- covariate level 'Body weight at baseline covariate on CLmet' → Q900:body_weight_at_baseline_covariate_on_clmet = -0.696 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'Non-small cell lung cancer covariate on CLmet' — extend the ontology if this is a real PK parameter (source ['Tab3:row48:col1', 'Tab3:row48:col2'])
- dropped unlinked row (NIL): 'Hepatocellular carcinoma covariate on FM' — extend the ontology if this is a real PK parameter (source ['Tab3:row49:col1', 'Tab3:row49:col2'])
- dropped unlinked row (NIL): 'East Asian on Qmet' — extend the ontology if this is a real PK parameter (source ['Tab3:row50:col1', 'Tab3:row50:col2'])
- dropped duplicate Q64 ('Patient/participant covariate on Vp,met', value '2.31') — already have one for this compound
- dropped unlinked row (NIL): 'NCI-ODG class &gt; 0 covariate on Vc.met' — extend the ontology if this is a real PK parameter (source ['Tab3:row52:col1', 'Tab3:row52:col2'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=tepotinib
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [2]
- row roles (LLM): model_class=compartmental; 55/55 row label(s) assigned, 18 linked by role; re-tagged tepotinib→parent ×82, tepotinib→MSC2571109A ×40
- molar mass: no plausible PubChem entry for 'MSC2571109A' ('R-enantiomer of M506') — left in mass units
- molar mass: none found for 'MSC2571109A' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.733 (22/30 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[cf1 covariate on fpar]` |  | -0.656 | only_one_extracted |
| `qwen3.8-27b` | `parameters[dose covariate on fpar]` | -0.0412 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[fasting state covariate on d1]` | -0.370 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[fasting state covariate on fpar]` | -0.209 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[hepatocellular carcinoma covariate on fm]` | -0.398 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[inr at baseline covariate on qpar/f]` | 3.81 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[non-small cell lung cancer covariate on clmet]` | 0.498 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[qpar/fa].parameter_id` | Q80 | Q309 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab3:row42:col1', 'Tab3:row42:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Tab3:row3:col1', 'Tab3:row3:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Tab3:row4:col1', 'Tab3:row4:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab3:row44:col1', 'Tab3:row44:col2'] |
| C5_dimension_Q310 | pass | [time] |  | ['Tab3:row8:col1', 'Tab3:row8:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab3:row5:col1', 'Tab3:row5:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab3:row43:col1', 'Tab3:row43:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab3:row45:col1', 'Tab3:row45:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Tab3:row6:col1', 'Tab3:row6:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Tab3:row7:col1', 'Tab3:row7:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 40.2 L/h | ['Tab3:row42:col1', 'Tab3:row42:col2'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 20.4 L/h | ['Tab3:row3:col1', 'Tab3:row3:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 1.02e+03 L | ['Tab3:row4:col1', 'Tab3:row4:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 131 L | ['Tab3:row43:col1', 'Tab3:row43:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 152 L | ['Tab3:row45:col1', 'Tab3:row45:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 1.18e+03 L | ['Tab3:row7:col1', 'Tab3:row7:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=tepotinib) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 9 scholar param(s) emitted or defaulted | 9 covered | all structural parameters accounted for |
| T3_topology_template |  | fail | parent_metabolite_central → PK_3M_9C* | PK_3C_enteral | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |
| T1_t_half_terminal | reference | skipped |  | 39.66 | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 39.66 | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_modelica.zip" download>Tepotinib_Xiong2022_reference_modelica.zip</a> <span class="pk-size">(5.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_fmi.zip" download>Tepotinib_Xiong2022_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_3C_enteral.fmu" download>PK_3C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_matlab.zip" download>Tepotinib_Xiong2022_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_matlab_simbio.zip" download>Tepotinib_Xiong2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_sbml.zip" download>Tepotinib_Xiong2022_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_cellml.zip" download>Tepotinib_Xiong2022_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_nlmixr2.zip" download>Tepotinib_Xiong2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4926 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 3e-05 | kg |
| input | model | `Cl` | 5.667e-06 | m3/s |
| input | model | `VdPerKg` | 0.01457 | m3/kg |
| input | model | `Vdp2PerKg` | 0.002171 | m3/kg |
| input | model | `VdpPerKg` | 0.01686 | m3/kg |
| input | model | `k12` | 3.667e-07 | m3/s |
| input | model | `k13` | 2.944e-05 | m3/s |
| input | model | `k21` | 3.667e-07 | m3/s |
| input | model | `k31` | 2.944e-05 | m3/s |
| input | model | `ka` | 7.722e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Xiong W, Papasouliotis O, Jonsson EN, Strotmann R, Girard P. Population pharmacokinetic analysis of tepotinib, an oral MET kinase inhibitor, including data from the VISION study. Cancer chemotherapy and pharmacology 89(5):655–669 (2022). [doi:10.1007/s00280-022-04423-5](https://doi.org/10.1007/s00280-022-04423-5)

**This record:** Pharmacolibrary, model `Tepotinib_Xiong2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_tepotinib/Tepotinib_Xiong2022_reference>

```bibtex
@misc{pharmacolibrary_TepotinibXiong2022reference,
  title  = {{Pharmacolibrary model Tepotinib_Xiong2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_tepotinib/Tepotinib_Xiong2022_reference},
  note   = {Parameters from doi:10.1007/s00280-022-04423-5},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 30 mg, single dose, first-order absorption (ka 0.278 /h, F 1). Doses in the paper: 30–1400 mg.

<dbs-fmusim paramsurl="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_params.json" metaurl="assets/fmu/PK_3C_enteral.vr.json" wasmurl="assets/fmu/PK_3C_enteral.js" controlsurl="drugs/drug_tepotinib/Tepotinib_Xiong2022_reference/Tepotinib_Xiong2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C_enteral` · parameters `Tepotinib_Xiong2022_reference_params.json` · controls `Tepotinib_Xiong2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btepotinib%5D%20Tepotinib_Xiong2022_reference&amp;body=Drug%3A%20tepotinib%0ARecord%3A%20Tepotinib_Xiong2022_reference%0APaper%3A%20Xiong_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tepotinib%2FTepotinib_Xiong2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:14 UTC</sub>
