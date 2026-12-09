<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;ensitrelvir&quot;,&quot;href&quot;:&quot;drugs/drug_ensitrelvir/&quot;},{&quot;label&quot;:&quot;Ishibashi_2024 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ensitrelvir_Ishibashi2024_mean&quot;,&quot;label&quot;:&quot;Ishibashi_2024_mean&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_mean.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ensitrelvir_Ishibashi2024_median&quot;,&quot;label&quot;:&quot;Ishibashi_2024_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_median.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ensitrelvir_Ishibashi2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ishibashi_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ensitrelvir — `Ensitrelvir_Ishibashi2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.943, model 0.0107); the covariate scenarios were not simulated.

<div class="pk-model-meta" hidden drug="ensitrelvir" model-id="Ensitrelvir_Ishibashi2024_nlmixr2lib" status="needs_review" stale="false" population="healthy participants and participants infected with SARS-CoV-2" measured-compound="ensitrelvir" parameterization="apparent" topology="2C"></div>

## Citation
Ishibashi T, Shimizu R, Kubota R. Population Pharmacokinetics of Ensitrelvir in Healthy Participants and Participants with SARS-CoV-2 Infection in the SCORPIO-SR Study. Clinical pharmacokinetics 63(12):1723–1734 (2024).
  ·  DOI: [10.1007/s40262-024-01446-4](https://doi.org/10.1007/s40262-024-01446-4)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Ishibashi_2024_ensitrelvir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ishibashi_2024_ensitrelvir.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at FED = 0, FORM_TABLET = 0, WT = 62.6, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** healthy adults (175 participants, 8.5%) pooled with participants with mild-to-moderate SARS-CoV-2 infection (1885 participants, 91.5%) · condition healthy adults (175 participants, 8.5%) pooled with participants with mild-to-moderate SARS-CoV-2 infection (1885 participants, 91.5%) · n = 2060.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib.svg" alt="Ensitrelvir_Ishibashi2024_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_ensitrelvir v1_f_ensitrelvir q_f_ensitrelvir v2_f_ensitrelvir kabs_ensitrelvir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 0.211 | L/h |
| vc | V1/F | 14.7 | L |
| q | Q/F | 0.539 | L/h |
| vp | V2/F | 2.5 | L |
| ka | kabs | 1.5 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.943, model 0.0107); the covariate scenarios were not simulated.**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — ensitrelvir: CL/F 0.211 L/h, V1/F 14.7 L, Q/F 0.539 L/h, V2/F 2.5 L, kabs 1.5 1/h.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 0.211 | L/h | 5.861e-08 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 14.7 | L | 0.0147 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 0.539 | L/h | 1.497e-07 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 2.5 | L | 0.0025 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 1.5 | 1/h | 0.0004167 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Ishibashi_2024_ensitrelvir (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell Tab3:row2:col1 = '1.50 (1.25–1.75)'
- unparsed cell Tab3:row2:col3 = '1.50 (1.23–1.80)'
- unparsed cell Tab3:row2:col4 = '1.50 (1.23–1.80)'
- unparsed cell Tab3:row3:col1 = '0.211 (0.208–0.214)'
- unparsed cell Tab3:row3:col3 = '0.211 (0.207–0.214)'
- unparsed cell Tab3:row3:col4 = '0.211 (0.207–0.214)'
- unparsed cell Tab3:row4:col1 = '14.7 (13.9–15.5)'
- unparsed cell Tab3:row4:col3 = '14.8 (13.9–15.5)'
- unparsed cell Tab3:row4:col4 = '14.8 (13.9–15.5)'
- unparsed cell Tab3:row5:col1 = '0.539 (0.321–0.757)'
- unparsed cell Tab3:row5:col3 = '0.534 (0.331–0.823)'
- unparsed cell Tab3:row5:col4 = '0.534 (0.331–0.823)'
- unparsed cell Tab3:row6:col1 = '2.50 (1.80–3.20)'
- unparsed cell Tab3:row6:col3 = '2.49 (1.74–3.26)'
- unparsed cell Tab3:row6:col4 = '2.49 (1.74–3.26)'
- unparsed cell Tab3:row7:col1 = '0.594 (0.398–0.790)'
- unparsed cell Tab3:row7:col3 = '0.599 (0.447–1.00)'
- unparsed cell Tab3:row7:col4 = '0.599 (0.447–1.00)'
- unparsed cell Tab3:row8:col1 = '0.362 (0.262–0.462)'
- unparsed cell Tab3:row8:col3 = '0.367 (0.280–0.469)'
- unparsed cell Tab3:row8:col4 = '0.367 (0.280–0.469)'
- unparsed cell Tab3:row9:col1 = '0.521 (0.456–0.586)'
- unparsed cell Tab3:row9:col3 = '0.527 (0.459–0.585)'
- unparsed cell Tab3:row9:col4 = '0.527 (0.459–0.585)'
- unparsed cell Tab3:row10:col1 = '1.04 (0.960–1.12)'
- unparsed cell Tab3:row10:col3 = '1.04 (0.959–1.11)'
- unparsed cell Tab3:row10:col4 = '1.04 (0.959–1.11)'
- unparsed cell Tab3:row12:col1 = '72.9 (64.3–80.6)'
- unparsed cell Tab3:row12:col3 = '72.1 (64.4–80.4)'
- unparsed cell Tab3:row12:col4 = '72.1 (64.4–80.4)'
- unparsed cell Tab3:row13:col1 = '21.3 (19.7–22.8)'
- unparsed cell Tab3:row13:col3 = '21.3 (20.0–23.0)'
- unparsed cell Tab3:row13:col4 = '21.3 (20.0–23.0)'
- unparsed cell Tab3:row14:col3 = '0.0217 (0.0179–0.0263)'
- unparsed cell Tab3:row14:col4 = '0.0217 (0.0179–0.0263)'
- unparsed cell Tab3:row15:col1 = '14.7 (12.8–16.3)'
- unparsed cell Tab3:row15:col3 = '14.6 (12.7–16.5)'
- unparsed cell Tab3:row15:col4 = '14.6 (12.7–16.5)'
- unparsed cell Tab3:row17:col1 = '19.9 (18.5–21.3)'
- unparsed cell Tab3:row17:col3 = '19.8 (18.6–21.2)'
- unparsed cell Tab3:row17:col4 = '19.8 (18.6–21.2)'
- unparsed cell Tab3:row18:col1 = '0.0317 (0.0224–0.0410)'
- unparsed cell Tab3:row18:col3 = '0.0331 (0.00945–0.0570)'
- unparsed cell Tab3:row18:col4 = '0.0331 (0.00945–0.0570)'
- companion parameter table 4 transcribed (140 record(s))
- LLM selected parameter table(s) 4
- dropped sensitivity-analysis table(s) 3 from the LLM selection — perturbations of a model, not a model

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.211 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 14.7 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 2.5 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=ensitrelvir) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.943 | 0.0107 | 0.0113 | reported 943.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0234 | 0.0107 | 0.4573 | reported 23.4 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.005 | 0.0107 | 2.14 | reported 5.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0213 | 0.0107 | 0.5024 | reported 21.3 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.0103 | 0.0107 | 1.039 | reported 10.3 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0229 | 0.0107 | 0.4673 | reported 22.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.041 | 0.0107 | 0.261 | reported 41.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.925 | 0.0107 | 0.0116 | reported 925.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0266 | 0.0107 | 0.4023 | reported 26.6 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.00487 | 0.0107 | 2.197 | reported 4.87 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0183 | 0.0107 | 0.5847 | reported 18.3 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0143 | 0.0107 | 0.7483 | reported 14.3 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0262 | 0.0107 | 0.4084 | reported 26.2 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0468 | 0.0107 | 0.2287 | reported 46.8 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.925 | 0.0107 | 0.0116 | reported 925.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0266 | 0.0107 | 0.4023 | reported 26.6 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.00488 | 0.0107 | 2.193 | reported 4.88 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0183 | 0.0107 | 0.5847 | reported 18.3 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0143 | 0.0107 | 0.7483 | reported 14.3 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0262 | 0.0107 | 0.4084 | reported 26.2 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0468 | 0.0107 | 0.2287 | reported 46.8 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.942 | 0.0107 | 0.0114 | reported 942.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0489 | 0.0107 | 0.2188 | reported 48.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.0107 | 0.0107 | 1 | reported 10.7 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0219 | 0.0107 | 0.4886 | reported 21.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0249 | 0.0107 | 0.4298 | reported 24.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0477 | 0.0107 | 0.2243 | reported 47.7 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0869 | 0.0107 | 0.1231 | reported 86.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.92 | 0.0107 | 0.0116 | reported 920.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0564 | 0.0107 | 0.1897 | reported 56.4 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.011 | 0.0107 | 0.9728 | reported 11.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0196 | 0.0107 | 0.546 | reported 19.6 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0319 | 0.0107 | 0.3354 | reported 31.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0551 | 0.0107 | 0.1942 | reported 55.1 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.104 | 0.0107 | 0.1029 | reported 104.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.92 | 0.0107 | 0.0116 | reported 920.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0564 | 0.0107 | 0.1897 | reported 56.4 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.011 | 0.0107 | 0.9728 | reported 11.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0195 | 0.0107 | 0.5488 | reported 19.5 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0319 | 0.0107 | 0.3354 | reported 31.9 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0551 | 0.0107 | 0.1942 | reported 55.1 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.104 | 0.0107 | 0.1029 | reported 104.0 μg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 0.41 | 0.0107 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.741 | 0.0107 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 2.5 | 0.0107 |  | unresolved concentration unit (exp 'h', sim 'kg/m3') |
| T1_cmax | reference | skipped | 6 | 0.0107 |  | unresolved concentration unit (exp 'h', sim 'kg/m3') |
| T1_nlmixr2lib_auc | reference | pass | 795.8 | 795.7 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 175 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 10.7 | 10.7 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 175 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_modelica.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_fmi.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_matlab.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_matlab_simbio.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_sbml.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_cellml.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_nlmixr2.zip" download>Ensitrelvir_Ishibashi2024_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5319 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.000175 | kg |
| input | model | `Cl` | 5.861e-08 | m3/s |
| input | model | `VdPerKg` | 0.00021 | m3/kg |
| input | model | `VdpPerKg` | 3.571e-05 | m3/kg |
| input | model | `k12` | 1.497e-07 | m3/s |
| input | model | `k21` | 1.497e-07 | m3/s |
| input | model | `ka` | 0.0004167 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ishibashi T, Shimizu R, Kubota R. Population Pharmacokinetics of Ensitrelvir in Healthy Participants and Participants with SARS-CoV-2 Infection in the SCORPIO-SR Study. Clinical pharmacokinetics 63(12):1723–1734 (2024). [doi:10.1007/s40262-024-01446-4](https://doi.org/10.1007/s40262-024-01446-4)

**This record:** Pharmacolibrary, model `Ensitrelvir_Ishibashi2024_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_EnsitrelvirIshibashi2024nlmixr2lib,
  title  = {{Pharmacolibrary model Ensitrelvir_Ishibashi2024_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib},
  note   = {Parameters from doi:10.1007/s40262-024-01446-4},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 175 mg, single dose, first-order absorption (ka 1.5 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 175 mg oral (J05AE16) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_ensitrelvir/Ensitrelvir_Ishibashi2024_nlmixr2lib/Ensitrelvir_Ishibashi2024_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Ensitrelvir_Ishibashi2024_nlmixr2lib_params.json` · controls `Ensitrelvir_Ishibashi2024_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bensitrelvir%5D%20Ensitrelvir_Ishibashi2024_nlmixr2lib&amp;body=Drug%3A%20ensitrelvir%0ARecord%3A%20Ensitrelvir_Ishibashi2024_nlmixr2lib%0APaper%3A%20Ishibashi_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ensitrelvir%2FEnsitrelvir_Ishibashi2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:23 UTC</sub>
