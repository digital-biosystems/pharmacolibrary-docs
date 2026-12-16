<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;sacituzumab govitecan&quot;,&quot;href&quot;:&quot;drugs/drug_sacituzumab_govitecan/&quot;},{&quot;label&quot;:&quot;Sathe_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SacituzumabGovitecan_Sathe2025_reference&quot;,&quot;label&quot;:&quot;Sathe_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sacituzumab govitecan — `SacituzumabGovitecan_Sathe2025_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · molar_mass_missing:free SN-38: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Needs review</span>

> Ka use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+5 more).

<div class="pk-model-meta" hidden drug="sacituzumab govitecan" model-id="SacituzumabGovitecan_Sathe2025_reference" status="needs_review" stale="false" population="patients with HR+/HER2− mBC, mTNBC, or other solid tumors" measured-compound="sacituzumab_govitecan" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Sathe AG, Jones AK, Diderichsen PM, Wang X, Chang P, Verret W et al. Sacituzumab Govitecan Population Pharmacokinetics: Updated Analyses Using HR+/HER2- Metastatic Breast Cancer Data From the Phase 3 TROPiCS-02 Trial. Clinical and translational science 18(7):e70291 (2025).
  ·  DOI: [10.1111/cts.70291](https://doi.org/10.1111/cts.70291)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with HR+/HER2− mBC, mTNBC, or other solid tumors · condition metastatic breast cancer · age group adult.

**Dosing:** 700 mg, iv, multiple, every 168 h.

## Model

**Structure:** 3-compartment, oral mammillary model — template `PK_3C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 13 extracted, plus 8 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference.svg" alt="SacituzumabGovitecan_Sathe2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_sacituzumab_govitecan q_sacituzumab_govitecan v1_sacituzumab_govitecan v2_sacituzumab_govitecan baseline_serum_albumin_exponent_on_clsg_sacituzumab_govitecan kfm_free_sn_38 cl_f_free_sn_38 q_f_free_sn_38 v1_f_free_sn_38 v2_f_free_sn_38 cl_total_antibody q_total_antibody v1_total_antibody v2_total_antibody baseline_serum_albumin_exponent_on_cltab_total_antibody male_sex_on_v1tab_total_antibody theta_q319_weight_power_sacituzumab_govitecan theta_q319_weight_power_sacituzumab_govitecan_2 theta_q319_weight_power_free_sn_38 theta_q319_weight_power_total_antibody theta_q319_weight_power_total_antibody_2"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CLSG, L/h | CL | 0.128 | L/h | 1.01 |
| QSG, L/h | Q | 0.00513 | L/h | 3.07 |
| V1SG, L | V1 | 2.650 | L | 0.87 |
| V2SG, L | V2 | 0.929 | L | 3.29 |
| baseline_serum_albumin_exponent_on_clsg | baseline_serum_albumin_exponent_on_clsg | -0.395 |  | 14.9 |
| Log (KREL), 1/h | kfm | 0.0937 | 1/h | 2.61 |
| Log (CLSN38/F), L/h | CL/F | 401 | L/h | 1.05 |
| Log (QSN38/F), L/h | Q/F | 243 | L/h | 0.47 |
| V1SN38/F, L b | V1/F | 49.0 | L |  |
| V2SN38/F, L b | V2/F | 2177 | L |  |
| CLtAB, L/h | CL | 0.0155 | L/h | 2.76 |
| QtAB, L/h | Q | 0.0105 | L/h | 9.62 |
| V1tAB, L | V1 | 2.97 | L | 1.18 |
| V2tAB, L | V2 | 1.32 | L | 10.9 |
| baseline_serum_albumin_exponent_on_cltab | baseline_serum_albumin_exponent_on_cltab | -0.734 |  | 20.2 |
| male_sex_on_v1tab | male_sex_on_v1tab | 0.153 |  | 23.5 |
| theta_q319_weight_power | theta_q319_weight_power | 0.523 |  | 6.77 |
| theta_q319_weight_power | theta_q319_weight_power | 0.540 |  | 6.28 |
| theta_q319_weight_power | theta_q319_weight_power | 0.519 |  | 13.3 |
| theta_q319_weight_power | theta_q319_weight_power | 0.422 |  | 10.2 |
| theta_q319_weight_power | theta_q319_weight_power | 0.458 |  | 2.26 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.
- a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · molar_mass_missing:free SN-38: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.143). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Ka use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+5 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. The base model was simulated, not the covariate effects the record defines. Extracted — sacituzumab govitecan: CL 0.128 L/h, Q 0.00513 L/h, V1 2.65 L, V2 0.929 L; free SN-38: kfm 0.0937 1/h, CL/F 401 L/h, Q/F 243 L/h, V1/F 49 L, V2/F 2.18e+03 L; total antibody: CL 0.0155 L/h, Q 0.0105 L/h, V1 2.97 L, V2 1.32 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has sacituzumab_govitecan, the second reading sacituzumab govitecan; it also differs on 29 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CLSG, L/h | `Q22` · CL | 0.128 | L/h | 3.556e-08 | m3/s | l/h | 1.01 | llm (0.6) | cts70291-tbl-0002:row1:col1, cts70291-tbl-0002:row1:col2 |
| QSG, L/h | `Q30` · Q | 0.00513 | L/h | 1.425e-09 | m3/s | l/h | 3.07 | llm (0.6) | cts70291-tbl-0002:row2:col1, cts70291-tbl-0002:row2:col2 |
| V1SG, L | `Q63` · V1 | 2.650 | L | 0.00265 | m3 | l | 0.87 | exact (1) | cts70291-tbl-0002:row3:col1, cts70291-tbl-0002:row3:col2 |
| V2SG, L | `Q64` · V2 | 0.929 | L | 0.000929 | m3 | l | 3.29 | exact (1) | cts70291-tbl-0002:row4:col1, cts70291-tbl-0002:row4:col2 |
| baseline_serum_albumin_exponent_on_clsg | `Q900` · baseline_serum_albumin_exponent_on_clsg | -0.395 |  |  |  |  | 14.9 |  | cts70291-tbl-0002:row8:col1, cts70291-tbl-0002:row8:col2 |
| Log (KREL), 1/h | `Q305` · kfm | 0.0937 | 1/h | 2.603e-05 | 1/s | 1/h | 2.61 | exact (1) | Sathe_2025_table_3:row0:col1, Sathe_2025_table_3:row0:col2, Sathe_2025_table_3:row0:col3 |
| Log (CLSN38/F), L/h | `Q27` · CL/F | 401 | L/h | 0.0001114 | m3/s | l/h | 1.05 | exact (1) | Sathe_2025_table_3:row1:col1, Sathe_2025_table_3:row1:col2, Sathe_2025_table_3:row1:col3 |
| Log (QSN38/F), L/h | `Q69` · Q/F | 243 | L/h | 6.75e-05 | m3/s | l/h | 0.47 | exact (1) | Sathe_2025_table_3:row2:col1, Sathe_2025_table_3:row2:col2, Sathe_2025_table_3:row2:col3 |
| V1SN38/F, L b | `Q290` · V1/F | 49.0 | L | 0.049 | m3 | L |  | exact (1) | Sathe_2025_table_3:row3:col1, Sathe_2025_table_3:row3:col2 |
| V2SN38/F, L b | `Q82` · V2/F | 2177 | L | 2.177 | m3 | L |  | exact (1) | Sathe_2025_table_3:row4:col1, Sathe_2025_table_3:row4:col2 |
| CLtAB, L/h | `Q22` · CL | 0.0155 | L/h | 4.306e-09 | m3/s | l/h | 2.76 | llm (0.6) | Sathe_2025_table_4:row0:col1, Sathe_2025_table_4:row0:col2 |
| QtAB, L/h | `Q30` · Q | 0.0105 | L/h | 2.917e-09 | m3/s | l/h | 9.62 | llm (0.6) | Sathe_2025_table_4:row1:col1, Sathe_2025_table_4:row1:col2 |
| V1tAB, L | `Q63` · V1 | 2.97 | L | 0.00297 | m3 | l | 1.18 | exact (1) | Sathe_2025_table_4:row2:col1, Sathe_2025_table_4:row2:col2 |
| V2tAB, L | `Q64` · V2 | 1.32 | L | 0.00132 | m3 | l | 10.9 | exact (1) | Sathe_2025_table_4:row3:col1, Sathe_2025_table_4:row3:col2 |
| baseline_serum_albumin_exponent_on_cltab | `Q900` · baseline_serum_albumin_exponent_on_cltab | -0.734 |  |  |  |  | 20.2 |  | Sathe_2025_table_4:row6:col1, Sathe_2025_table_4:row6:col2 |
| male_sex_on_v1tab | `Q900` · male_sex_on_v1tab | 0.153 |  |  |  |  | 23.5 |  | Sathe_2025_table_4:row8:col1, Sathe_2025_table_4:row8:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.523 |  |  |  |  | 6.77 |  | cts70291-tbl-0002:row6:col1, cts70291-tbl-0002:row6:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.540 |  |  |  |  | 6.28 |  | cts70291-tbl-0002:row7:col1, cts70291-tbl-0002:row7:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.519 |  |  |  |  | 13.3 |  | Sathe_2025_table_3:row7:col1, Sathe_2025_table_3:row7:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.422 |  |  |  |  | 10.2 |  | Sathe_2025_table_4:row4:col1, Sathe_2025_table_4:row4:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.458 |  |  |  |  | 2.26 |  | Sathe_2025_table_4:row5:col1, Sathe_2025_table_4:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- covariate level 'Baseline serum albumin exponent on CLSG' → Q900:baseline_serum_albumin_exponent_on_clsg = -0.395 (power on Q22)
- covariate level 'Baseline serum albumin exponent on CLtAB' → Q900:baseline_serum_albumin_exponent_on_cltab = -0.734 (power on Q22)
- dropped unlinked row (NIL): 'Other cancer type on CLtAB' — extend the ontology if this is a real PK parameter (source ['Sathe_2025_table_4:row7:col1', 'Sathe_2025_table_4:row7:col2'])
- covariate level 'Male sex on V1tAB' → Q900:male_sex_on_v1tab = 0.153 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'Maximum relative reduction of CLtAB, %' — extend the ontology if this is a real PK parameter (source ['Sathe_2025_table_4:row10:col1', 'Sathe_2025_table_4:row10:col2'])
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'V1SN38/F, L b' → L (from the paper text: "The text states: 'V1SN38/F and V2SN38/F were fixed to the values reported in the literature (49 L and 2177 L, respective")
- implicit units: 'V2SN38/F, L b' → L (from the paper text: "The text states: 'V1SN38/F and V2SN38/F were fixed to the values reported in the literature (49 L and 2177 L, respective")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=sacituzumab_govitecan
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [2]
- row roles (LLM): model_class=compartmental; 41/41 row label(s) assigned, 29 linked by role; re-tagged parent→free SN-38 ×32, parent→total antibody ×34
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- companion parameter table 3 transcribed (32 record(s))
- companion parameter table 4 transcribed (36 record(s))
- LLM selected parameter table(s) 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.143 (5/35 fields) | 30 |

<details><summary>30 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['sacituzumab_govitecan', 'free sn-38', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[baseline_serum_albumin_exponent_on_clsg]` | -0.395 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[baseline_serum_albumin_exponent_on_cltab]` | -0.734 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clsg].covariate_forms` | ['linear_fractional', 'power', 'power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[clsg].value` | 0.128 | 0.133 | mismatch |
| `gpt-oss-120b` | `parameters[cltab]` | 0.0155 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[log (clsn38/f)]` |  | 6.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[log (clsn38/f)]` | 401 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[log (krel)]` | 0.0937 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[log (qsn38/f)]` | 243 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[male_sex_on_v1tab]` | 0.153 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[maximum relative reduction of cltab, %]` |  | 16.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[qsg]` | 0.00513 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qtab]` | 0.0105 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power]` | 0.519 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power]` | 0.422 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power].value` | 0.523 | 0.508 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q38_albumin_power]` |  | -0.355 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_sex]` |  | 0.121 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1sg].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[v1sg].value` | 2.650 | 2.770 | mismatch |
| `gpt-oss-120b` | `parameters[v1sn38/f, l b]` |  | 49.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1sn38/f, l b]` | 49.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1tab]` | 2.97 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2sg].value` | 0.929 | 0.908 | mismatch |
| `gpt-oss-120b` | `parameters[v2sn38/f, l b]` |  | 2177 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2sn38/f, l b]` | 2177 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2tab]` | 1.32 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | sacituzumab_govitecan | sacituzumab govitecan | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | sacituzumab_govitecan | sacituzumab govitecan | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 13 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['cts70291-tbl-0002:row1:col1', 'cts70291-tbl-0002:row1:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Sathe_2025_table_4:row0:col1', 'Sathe_2025_table_4:row0:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Sathe_2025_table_3:row1:col1', 'Sathe_2025_table_3:row1:col2', 'Sathe_2025_table_3:row1:col3'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Sathe_2025_table_3:row3:col1', 'Sathe_2025_table_3:row3:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['cts70291-tbl-0002:row2:col1', 'cts70291-tbl-0002:row2:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Sathe_2025_table_4:row1:col1', 'Sathe_2025_table_4:row1:col2'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['Sathe_2025_table_3:row0:col1', 'Sathe_2025_table_3:row0:col2', 'Sathe_2025_table_3:row0:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['cts70291-tbl-0002:row3:col1', 'cts70291-tbl-0002:row3:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Sathe_2025_table_4:row2:col1', 'Sathe_2025_table_4:row2:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['cts70291-tbl-0002:row4:col1', 'cts70291-tbl-0002:row4:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Sathe_2025_table_4:row3:col1', 'Sathe_2025_table_4:row3:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Sathe_2025_table_3:row2:col1', 'Sathe_2025_table_3:row2:col2', 'Sathe_2025_table_3:row2:col3'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Sathe_2025_table_3:row4:col1', 'Sathe_2025_table_3:row4:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.128 L/h | ['cts70291-tbl-0002:row1:col1', 'cts70291-tbl-0002:row1:col2'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0155 L/h | ['Sathe_2025_table_4:row0:col1', 'Sathe_2025_table_4:row0:col2'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 401 L/h | ['Sathe_2025_table_3:row1:col1', 'Sathe_2025_table_3:row1:col2', 'Sathe_2025_table_3:row1:col3'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 49 L | ['Sathe_2025_table_3:row3:col1', 'Sathe_2025_table_3:row3:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.65 L | ['cts70291-tbl-0002:row3:col1', 'cts70291-tbl-0002:row3:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.97 L | ['Sathe_2025_table_4:row2:col1', 'Sathe_2025_table_4:row2:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.929 L | ['cts70291-tbl-0002:row4:col1', 'cts70291-tbl-0002:row4:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.32 L | ['Sathe_2025_table_4:row3:col1', 'Sathe_2025_table_4:row3:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 2.18e+03 L | ['Sathe_2025_table_3:row4:col1', 'Sathe_2025_table_3:row4:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_metabolite_built[free SN-38] |  | fail | own V, CL and formation clearance &gt; 0 | {'V': 0, 'CL': 0, 'formation': 0} |  | free SN-38: V, CL, formation not set — the metabolite's compartment would be the template default |
| T3_metabolite_output[free SN-38] |  | skipped |  |  |  | the simulation recorded no per-molecule outputs |
| T3_molar_mass[free SN-38] |  | fail |  | {'MW': 0, 'MW_m1': 0} |  | a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule |
| T3_output_variable |  | pass | C_central (measured=sacituzumab_govitecan) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 12 scholar param(s) emitted or defaulted | 12 covered |  | all structural parameters accounted for |
| T3_rate_constant_conversion |  | pass | Kfm (rate_constant) → CL = k·V | no explicit k·V edge found in model |  | rate constant must not be used raw as a clearance |
| T3_topology_template |  | fail | parent_metabolite_central → PK_3M_9C* | PK_3C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.143 (5 of 35 compared fields agree, 21 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.143 | cross-check contradicted by a second reader: verdict disputed; agreement 0.143 (5 of 35 compared fields agree, 21 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_modelica.zip" download>SacituzumabGovitecan_Sathe2025_reference_modelica.zip</a> <span class="pk-size">(5.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_fmi.zip" download>SacituzumabGovitecan_Sathe2025_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3C_enteral.fmu" download>PK_3C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_matlab.zip" download>SacituzumabGovitecan_Sathe2025_reference_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_matlab_simbio.zip" download>SacituzumabGovitecan_Sathe2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_sbml.zip" download>SacituzumabGovitecan_Sathe2025_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_cellml.zip" download>SacituzumabGovitecan_Sathe2025_reference_cellml.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 1.602 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0007 | kg |
| input | model | `Cl` | 3.556e-08 | m3/s |
| input | model | `VdPerKg` | 3.786e-05 | m3/kg |
| input | model | `Vdp2PerKg` | 0.0311 | m3/kg |
| input | model | `VdpPerKg` | 1.327e-05 | m3/kg |
| input | model | `k12` | 1.425e-09 | m3/s |
| input | model | `k13` | 6.75e-05 | m3/s |
| input | model | `k21` | 1.425e-09 | m3/s |
| input | model | `k31` | 6.75e-05 | m3/s |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Sathe AG, Jones AK, Diderichsen PM, Wang X, Chang P, Verret W et al. Sacituzumab Govitecan Population Pharmacokinetics: Updated Analyses Using HR+/HER2- Metastatic Breast Cancer Data From the Phase 3 TROPiCS-02 Trial. Clinical and translational science 18(7):e70291 (2025). [doi:10.1111/cts.70291](https://doi.org/10.1111/cts.70291)

**This record:** Pharmacolibrary, model `SacituzumabGovitecan_Sathe2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference>

```bibtex
@misc{pharmacolibrary_SacituzumabGovitecanSathe2025reference,
  title  = {{Pharmacolibrary model SacituzumabGovitecan_Sathe2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference},
  note   = {Parameters from doi:10.1111/cts.70291},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 700 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Dose in the paper: 700 mg.

<dbs-fmusim paramsurl="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_params.json" metaurl="assets/fmu/PK_3C_enteral.vr.json" wasmurl="assets/fmu/PK_3C_enteral.js" controlsurl="drugs/drug_sacituzumab_govitecan/SacituzumabGovitecan_Sathe2025_reference/SacituzumabGovitecan_Sathe2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C_enteral` · parameters `SacituzumabGovitecan_Sathe2025_reference_params.json` · controls `SacituzumabGovitecan_Sathe2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsacituzumab_govitecan%5D%20SacituzumabGovitecan_Sathe2025_reference&amp;body=Drug%3A%20sacituzumab_govitecan%0ARecord%3A%20SacituzumabGovitecan_Sathe2025_reference%0APaper%3A%20Sathe_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sacituzumab_govitecan%2FSacituzumabGovitecan_Sathe2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 19:58 UTC</sub>
