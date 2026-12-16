<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B01A&quot;,&quot;href&quot;:&quot;atc/B01A.md&quot;},{&quot;label&quot;:&quot;clopidogrel&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/&quot;},{&quot;label&quot;:&quot;Jung_2024 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Clopidogrel_Jung2024&quot;,&quot;label&quot;:&quot;Jung_2024_EM&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Jung2024.md&quot;,&quot;status&quot;:&quot;Curated (human-checked)&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Clopidogrel_Jung2024_reference&quot;,&quot;label&quot;:&quot;Jung_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference.md&quot;,&quot;status&quot;:&quot;Curated (human-checked)&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Clopidogrel_Jung2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jung_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Clopidogrel_Ma2014_reference&quot;,&quot;label&quot;:&quot;Ma_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Ma2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ernest_2008_MPA&quot;,&quot;label&quot;:&quot;Ernest_2008 \u00b7 MPA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pd_Ernest_2008_MPA.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Jung_2024_PRU&quot;,&quot;label&quot;:&quot;Jung_2024 \u00b7 PRU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pd_Jung_2024_PRU.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Simon_2015_IPA&quot;,&quot;label&quot;:&quot;Simon_2015 \u00b7 IPA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pd_Simon_2015_IPA.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pgx_Jung_2024_CYP2C19_Q45&quot;,&quot;label&quot;:&quot;Jung_2024 \u00b7 CYP2C19&quot;,&quot;group&quot;:&quot;PGx&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pgx_Jung_2024_CYP2C19_Q45.md&quot;,&quot;status&quot;:&quot;Simulated \u00b7 quantitative&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# clopidogrel — `Clopidogrel_Jung2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="clopidogrel" model-id="Clopidogrel_Jung2024_nlmixr2lib" status="simulated" stale="false" population="" measured-compound="clopidogrel" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Jung YS, Jin BH, Park MS, Kim CO, Chae D. Population pharmacokinetic-pharmacodynamic modeling of clopidogrel for dose regimen optimization based on CYP2C19 phenotypes: A proof of concept study. CPT: pharmacometrics & systems pharmacology 13(1):29–40 (2024).
  ·  DOI: [10.1002/psp4.13053](https://doi.org/10.1002/psp4.13053)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Jung_2024_clopidogrel`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Jung_2024_clopidogrel.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CYP2C19_IM = 0, CYP2C19_PM = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Healthy male volunteers. Body mass index 18.5-27.0 kg/m^2. Excluded: clinically significant pulmonary, cardiovascular, hepatobiliary, neurological, endocrine or immune disease; current smokers; gastrointestinal disease or surgery affecting absorption; clinically significant bleeding history; and scr · condition Healthy male volunteers. Body mass index 18.5-27.0 kg/m^2. Excluded: clinically significant pulmonary, cardiovascular, hepatobiliary, neurological, endocrine or immune disease; current smokers; gastrointestinal disease or surgery affecting absorption; clinically significant bleeding history; and scr · n = 36.

**Dosing:** oral.

## Model

**Structure:** parent–metabolite model: parent with 2 compartment(s) plus a liver compartment (first pass); metabolite clopidogrel H4 active thiol: 1 compartment(s); metabolite clopidogrel carboxylic acid: 2 compartment(s); formed in the liver; oral dose — template `PK_3M_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 15 mapped to a Modelica template; the nlmixr2lib model has 24 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib.svg" alt="Clopidogrel_Jung2024_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="tlag_clopidogrel kabs_clopidogrel v1_clopidogrel v2_clopidogrel cl_clopidogrel qh_clopidogrel q_clopidogrel fm_clopidogrel_h4_active_thiol fm_clopidogrel_h4_active_thiol_2 v_clopidogrel_h4_active_thiol cl_clopidogrel_h4_active_thiol v1_clopidogrel_carboxylic_acid v2_clopidogrel_carboxylic_acid cl_clopidogrel_carboxylic_acid q_clopidogrel_carboxylic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| tlag | tlag | 0.196 | h |
| ka | kabs | 19.64 | 1/h |
| vc | V1 | 1463.92 | L |
| vp | V2 | 2823.98 | L |
| cl | CL | 9257.28 | L/h |
| q_liver | QH | 845.7 | L/h |
| q | Q | 587.93 | L/h |
| fm1 | fm | 0.125 |  |
| fm2 | fm | 0.96 |  |
| vc_h4 | V | 51.45 | L |
| cl_h4 | CL | 74.25 | L/h |
| vc_cloca | V1 | 17.34 | L |
| vp_cloca | V2 | 51.89 | L |
| cl_cloca | CL | 7.248 | L/h |
| q_cloca | Q | 4.476 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Jung_2024_clopidogrel` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_cyp2c19_im_logitfm1` | -0.45 |  | as estimated |  |  |
| `e_cyp2c19_im_logitfm2` | -1.428 |  | as estimated |  |  |
| `e_cyp2c19_pm_logitfm1` | -0.996 |  | as estimated |  |  |
| `e_cyp2c19_pm_logitfm2` | -2.432 |  | as estimated |  |  |
| `hill` | 1.851 |  | as estimated |  |  |
| `lcl` | 9257 | L/h | log (shown back-transformed) |  |  |
| `lcl_cloca` | 7.248 | L/h | log (shown back-transformed) |  | 12.35 |
| `lcl_h4` | 74.25 | L/h | log (shown back-transformed) |  |  |
| `lec50` | 67.32 | ng/mL | log (shown back-transformed) |  |  |
| `lemax` | 57.84 |  | log (shown back-transformed) |  | 53.41 |
| `lka` | 19.64 | 1/h | log (shown back-transformed) |  |  |
| `lkin` | 1.225 | 1/h | log (shown back-transformed) |  | 12.04 |
| `lkout` | 0.00576 | 1/h | log (shown back-transformed) |  |  |
| `logitfm1` | -1.946 |  | logit; inverse logit 0.125 | yes | 25.92 |
| `logitfm2` | 3.178 |  | logit; inverse logit 0.96 | yes | 160.8 |
| `lq` | 587.9 | L/h | log (shown back-transformed) |  |  |
| `lq_cloca` | 4.476 | L/h | log (shown back-transformed) |  |  |
| `lq_liver` | 845.7 | L/h | log (shown back-transformed) |  | 31.44 |
| `ltlag` | 0.196 | h | log (shown back-transformed) |  |  |
| `lvc` | 1464 | L | log (shown back-transformed) |  |  |
| `lvc_cloca` | 17.34 | L | log (shown back-transformed) |  |  |
| `lvc_h4` | 51.45 | L | log (shown back-transformed) |  |  |
| `lvp` | 2824 | L | log (shown back-transformed) |  |  |
| `lvp_cloca` | 51.89 | L | log (shown back-transformed) |  | 29.09 |


## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

This pipeline also extracted this paper: record [`Clopidogrel_Jung2024_reference`](drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference.md). Its Modelica model is compared with this nlmixr2lib model's rxode2 solve.

**Verdict: Not comparable** — different route: the pipeline's model is intravenous (PK_3M_3C), the nlmixr2lib model is dosed into 'depot'.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 9257.28 L/h | 9257.28 L/h | 1 | ✓ |
| V1 | 1463.92 L | 1463.92 L | 1 | ✓ |
| Q | 587.93 L/h | 587.93 L/h | 1 | ✓ |
| V2 | 2823.98 L | 2823.98 L | 1 | ✓ |
| ka | 19.64 h−1 | 19.64 1/h | 1 | ✓ |
| tlag | 0.196 h | 0.196 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| tlag | `Q83` · tlag | 0.196 | h | 705.6 | s | h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:tlag |
| ka | `Q49` · kabs | 19.64 | 1/h | 0.005456 | 1/s | 1/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:ka |
| vc | `Q63` · V1 | 1463.92 | L | 1.464 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vc |
| vp | `Q64` · V2 | 2823.98 | L | 2.824 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vp |
| cl | `Q22` · CL | 9257.28 | L/h | 0.002571 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:cl |
| q_liver | `Q369` · QH | 845.7 | L/h | 0.0002349 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:q_liver |
| q | `Q30` · Q | 587.93 | L/h | 0.0001633 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:q |
| fm1 | `Q45` · fm | 0.125 |  | 0.125 |  |  | nlmixr2lib_llm_read (1) | nlmixr2lib:model:fm1 |
| fm2 | `Q45` · fm | 0.96 |  | 0.96 |  |  | nlmixr2lib_llm_read (1) | nlmixr2lib:model:fm2 |
| vc_h4 | `Q61` · V | 51.45 | L | 0.05145 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vc_h4 |
| cl_h4 | `Q22` · CL | 74.25 | L/h | 2.062e-05 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:cl_h4 |
| vc_cloca | `Q63` · V1 | 17.34 | L | 0.01734 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vc_cloca |
| vp_cloca | `Q64` · V2 | 51.89 | L | 0.05189 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vp_cloca |
| cl_cloca | `Q22` · CL | 7.248 | L/h | 2.013e-06 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:cl_cloca |
| q_cloca | `Q30` · Q | 4.476 | L/h | 1.243e-06 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:q_cloca |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Jung_2024_clopidogrel (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates
- structure and parameter roles read by an LLM (ollama:glm-5.3) from the nlmixr2lib model code and confirmed by rules against the model and its rxode2 solve (pk.nlmixr2_read K1–K6)

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 15 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass |  |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q22 | pass |  |  | ['nlmixr2lib:model:cl_h4'] |
| C5_dimension_Q22 | pass |  |  | ['nlmixr2lib:model:cl_cloca'] |
| C5_dimension_Q30 | pass |  |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q30 | pass |  |  | ['nlmixr2lib:model:q_cloca'] |
| C5_dimension_Q369 | pass |  |  | ['nlmixr2lib:model:q_liver'] |
| C5_dimension_Q45 | pass |  |  | ['nlmixr2lib:model:fm1'] |
| C5_dimension_Q45 | pass |  |  | ['nlmixr2lib:model:fm2'] |
| C5_dimension_Q49 | pass |  |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q61 | pass |  |  | ['nlmixr2lib:model:vc_h4'] |
| C5_dimension_Q63 | pass |  |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q63 | pass |  |  | ['nlmixr2lib:model:vc_cloca'] |
| C5_dimension_Q64 | pass |  |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q64 | pass |  |  | ['nlmixr2lib:model:vp_cloca'] |
| C5_dimension_Q83 | pass |  |  | ['nlmixr2lib:model:tlag'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 9.26e+03 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 74.2 L/h | ['nlmixr2lib:model:cl_h4'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 7.25 L/h | ['nlmixr2lib:model:cl_cloca'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 51.5 L | ['nlmixr2lib:model:vc_h4'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 1.46e+03 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 17.3 L | ['nlmixr2lib:model:vc_cloca'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.82e+03 L | ['nlmixr2lib:model:vp'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 51.9 L | ['nlmixr2lib:model:vp_cloca'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_metabolite_built[clopidogrel H4 active thiol] |  | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.05145, 'CL': 2.0625e-05, 'formation': 0.0003085760000000001} |  | clopidogrel H4 active thiol = compartment M1 with its own numbers |
| T3_metabolite_built[clopidogrel carboxylic acid] |  | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.01734, 'CL': 2.0133333333333333e-06, 'formation': 0.0021600320000000005} |  | clopidogrel carboxylic acid = compartment M2 with its own numbers |
| T3_metabolite_output[clopidogrel H4 active thiol] |  | pass |  | 0.0001146 |  | C_M1 (clopidogrel H4 active thiol) must rise above 0 when the parent is dosed |
| T3_metabolite_output[clopidogrel carboxylic acid] |  | pass |  | 0.002462 |  | C_M2 (clopidogrel carboxylic acid) must rise above 0 when the parent is dosed |
| T3_molar_mass[clopidogrel H4 active thiol] |  | pass |  | {'MW': 0.321822, 'MW_m1': 0.3559351} |  | formation is molecule-for-molecule |
| T3_molar_mass[clopidogrel carboxylic acid] |  | pass |  | {'MW': 0.321822, 'MW_m2': 0.30766180000000004} |  | formation is molecule-for-molecule |
| T3_output_variable |  | pass | C_central (measured=clopidogrel) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 12 scholar param(s) emitted or defaulted | 12 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | parent_metabolite_hepatic → PK_3M_3C* | PK_3M_3C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 0.007744 | 0.007743 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 75 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.003073 | 0.003074 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 75 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_modelica.zip" download>Clopidogrel_Jung2024_nlmixr2lib_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_fmi.zip" download>Clopidogrel_Jung2024_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/PK_3M_3C.fmu" download>PK_3M_3C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_matlab.zip" download>Clopidogrel_Jung2024_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_sbml.zip" download>Clopidogrel_Jung2024_nlmixr2lib_sbml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_cellml.zip" download>Clopidogrel_Jung2024_nlmixr2lib_cellml.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_nlmixr2.zip" download>Clopidogrel_Jung2024_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_3C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 705.6 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7.5e-05 | kg |
| input | model | `CL1` | 0.0001029 | m3/s |
| input | model | `CLm1` | 2.062e-05 | m3/s |
| input | model | `CLm2` | 2.013e-06 | m3/s |
| input | model | `MW` | 0.3218 |  |
| input | model | `MW_m1` | 0.3559 |  |
| input | model | `MW_m2` | 0.3077 |  |
| input | model | `Vd1` | 1.464 |  |
| input | model | `Vd1m1` | 0.05145 | m3 |
| input | model | `Vd1m2` | 0.01734 | m3 |
| input | model | `Vd2` | 1.464 |  |
| input | model | `Vd2m2` | 0.05189 |  |
| input | model | `Vd3` | 2.824 |  |
| input | model | `ka` | 0.005456 | 1/s |
| input | model | `q12` | 0.0002349 |  |
| input | model | `q1_m11` | 0.0003086 | m3/s |
| input | model | `q1_m21` | 0.00216 | m3/s |
| input | model | `q21` | 0.0002349 |  |
| input | model | `q23` | 0.0001633 |  |
| input | model | `q32` | 0.0001633 |  |
| input | model | `qm21_m22` | 1.243e-06 |  |
| input | model | `qm22_m21` | 1.243e-06 |  |
| output | concentration | `C_central` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |
| output | concentration | `C_M2` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_3C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Jung YS, Jin BH, Park MS, Kim CO, Chae D. Population pharmacokinetic-pharmacodynamic modeling of clopidogrel for dose regimen optimization based on CYP2C19 phenotypes: A proof of concept study. CPT: pharmacometrics & systems pharmacology 13(1):29–40 (2024). [doi:10.1002/psp4.13053](https://doi.org/10.1002/psp4.13053)

**This record:** Pharmacolibrary, model `Clopidogrel_Jung2024_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_ClopidogrelJung2024nlmixr2lib,
  title  = {{Pharmacolibrary model Clopidogrel_Jung2024_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib},
  note   = {Parameters from doi:10.1002/psp4.13053},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 75 mg, single dose, first-order absorption into a hepatic compartment first (first pass) (ka 19.6 /h, lag 11.8 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 75 mg oral (B01AC04) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_params.json" metaurl="assets/fmu/PK_3M_3C.vr.json" wasmurl="assets/fmu/PK_3M_3C.js" controlsurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib/Clopidogrel_Jung2024_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_3C` · parameters `Clopidogrel_Jung2024_nlmixr2lib_params.json` · controls `Clopidogrel_Jung2024_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclopidogrel%5D%20Clopidogrel_Jung2024_nlmixr2lib&amp;body=Drug%3A%20clopidogrel%0ARecord%3A%20Clopidogrel_Jung2024_nlmixr2lib%0APaper%3A%20Jung_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_clopidogrel%2FClopidogrel_Jung2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
