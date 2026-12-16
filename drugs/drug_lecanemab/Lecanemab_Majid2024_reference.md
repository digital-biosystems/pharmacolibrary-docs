<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;lecanemab&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/&quot;},{&quot;label&quot;:&quot;Majid_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lecanemab_Hayato2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hayato_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/Lecanemab_Hayato2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Lecanemab_Majid2024_reference&quot;,&quot;label&quot;:&quot;Majid_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/Lecanemab_Majid2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Bhagunde_2026_2_GFAP&quot;,&quot;label&quot;:&quot;Bhagunde_2026_2 \u00b7 GFAP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_Bhagunde_2026_2_GFAP.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Hayato_2022_SUVr&quot;,&quot;label&quot;:&quot;Hayato_2022 \u00b7 SUVr&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_Hayato_2022_SUVr.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Hayato_2022_PAGE_SUVr&quot;,&quot;label&quot;:&quot;Hayato_2022_PAGE \u00b7 SUVr&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_Hayato_2022_PAGE_SUVr.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_van_2025_amyloid_PET_plaque&quot;,&quot;label&quot;:&quot;van_2025 \u00b7 amyloid PET plaque&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_van_2025_amyloid_PET_plaque.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# lecanemab — `Lecanemab_Majid2024_reference`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="lecanemab" model-id="Lecanemab_Majid2024_reference" status="simulated" stale="false" population="subjects with early Alzheimer&#39;s disease (MCI or mild dementia)" measured-compound="lecanemab" parameterization="mechanistic" topology="2C"></div>

## Citation
Majid O, Cao Y, Willis BA, Hayato S, Takenaka O, Lalovic B et al. Population pharmacokinetics and exposure-response analyses of safety (ARIA-E and isolated ARIA-H) of lecanemab in subjects with early Alzheimer's disease. CPT: pharmacometrics & systems pharmacology 13(12):2111–2123 (2024).
  ·  DOI: [10.1002/psp4.13224](https://doi.org/10.1002/psp4.13224)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** subjects with early Alzheimer's disease (MCI or mild dementia) · condition early Alzheimer's disease · age group adult · n = 1619.

**Dosing:** 175, 350, 700 mg, intravenous, multiple, every 14 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference.svg" alt="Lecanemab_Majid2024_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_lecanemab v1_lecanemab v2_lecanemab q_lecanemab fe_lecanemab cl_ratio_lecanemab theta_q319_weight_power_lecanemab theta_q319_albumin_power_lecanemab theta_cl_ratio_ada_power_lecanemab theta_q319_weight_power_lecanemab_2"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL (L/h) | CL | 0.0154 | L/h | 34.9 (None% RSE) |
| V 1 (L) | V1 | 3.24 | L | 12.2 (None% RSE) |
| V 2 (L) | V2 | 2.00 | L | 94.6 (None% RSE) |
| Q (L/h) | Q | 0.00718 | L/h |  |
| F (comparability) for process B | fe | 0.904 |  |  |
| Females ~ CL (ratio to males) | CL_ratio | 0.791 | ratio to males |  |
| theta_q319_weight_power | theta_q319_weight_power | 0.353 |  |  |
| theta_q319_albumin_power | theta_q319_albumin_power | -0.374 |  |  |
| theta_cl_ratio_ada_power | theta_cl_ratio_ada_power | 1.13 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 0.513 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Majid_2024_lecanemab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Majid_2024_lecanemab.R) (commit `2a61de6bd8`), imported as [`Lecanemab_Majid2024_nlmixr2lib`](drugs/drug_lecanemab/Lecanemab_Majid2024_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.0154 L/h | — | — | pipeline only |
| V1 | 3.24 L | — | — | pipeline only |
| Q | 0.00718 L/h | — | — | pipeline only |
| V2 | 2.00 L | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--red" title="re-read by kimi-k3.1-pro (not confirmed, agreement 0.233), gpt-oss-120b (not confirmed, agreement 0.267). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (CL_ratio), so that value has no SI equivalent.

A second, independent reading of the paper (`kimi-k3.1-pro`) disagrees on `parameters[cl].value`: this record has 1.60, the second reading 0.0154; it also differs on 22 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 0.0154 | L/h | 4.278e-09 | m3/s | l/h | exact (1) | psp413224-tbl-0001:row3:col1, psp413224-tbl-0001:row3:col2, psp413224-tbl-0001:row3:col3, psp413224-tbl-0001:row3:col4 | 34.9 (None% RSE) |
| V 1 (L) | `Q63` · V1 | 3.24 | L | 0.00324 | m3 | l | space_fold (0.95) | psp413224-tbl-0001:row4:col1, psp413224-tbl-0001:row4:col2, psp413224-tbl-0001:row4:col3, psp413224-tbl-0001:row4:col4 | 12.2 (None% RSE) |
| V 2 (L) | `Q64` · V2 | 2.00 | L | 0.002 | m3 | l | space_fold (0.95) | psp413224-tbl-0001:row5:col1, psp413224-tbl-0001:row5:col2, psp413224-tbl-0001:row5:col3, psp413224-tbl-0001:row5:col4 | 94.6 (None% RSE) |
| Q (L/h) | `Q30` · Q | 0.00718 | L/h | 1.994e-09 | m3/s | l/h | exact (1) | psp413224-tbl-0001:row6:col1, psp413224-tbl-0001:row6:col2, psp413224-tbl-0001:row6:col3, psp413224-tbl-0001:row6:col4 |  |
| F (comparability) for process B | `Q44` · fe | 0.904 |  |  |  |  | llm (0.6) | psp413224-tbl-0001:row7:col1, psp413224-tbl-0001:row7:col2, psp413224-tbl-0001:row7:col3, psp413224-tbl-0001:row7:col4 |  |
| Females ~ CL (ratio to males) | `Q31` · CL_ratio | 0.791 | ratio to males |  |  | m·ales·ratio·to | llm_corrected (0.6) | psp413224-tbl-0001:row11:col1, psp413224-tbl-0001:row11:col2, psp413224-tbl-0001:row11:col3, psp413224-tbl-0001:row11:col4 |  |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.353 |  |  |  |  |  | psp413224-tbl-0001:row9:col1, psp413224-tbl-0001:row9:col2, psp413224-tbl-0001:row9:col3, psp413224-tbl-0001:row9:col4 |  |
| theta_q319_albumin_power | `Q900` · theta_q319_albumin_power | -0.374 |  |  |  |  |  | psp413224-tbl-0001:row10:col1, psp413224-tbl-0001:row10:col2, psp413224-tbl-0001:row10:col3 |  |
| theta_cl_ratio_ada_power | `Q900` · theta_cl_ratio_ada_power | 1.13 |  |  |  |  |  | psp413224-tbl-0001:row12:col1, psp413224-tbl-0001:row12:col2, psp413224-tbl-0001:row12:col3, psp413224-tbl-0001:row12:col4 |  |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.513 |  |  |  |  |  | psp413224-tbl-0001:row13:col1, psp413224-tbl-0001:row13:col2, psp413224-tbl-0001:row13:col3, psp413224-tbl-0001:row13:col4 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F | Q40 | exact |

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'CL' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'Correlation CL ~ V1 (R)' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'V 1' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'V 2' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'F' routed out of structural estimates ('Interindividual variability (%CV)')
- table section residual_error: 'Proportional (%CV)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Additive (SD; μg/mL)' routed out of structural estimates ('Residual variability')
- column 'nonmem' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'bootstrap' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'ratio to males' (CL_ratio)
- unit_dimension_unknown: 'ratio to males' (V1)
- dropped duplicate Q63 ('Females ~ V 1 (ratio to males)', value '0.868') — already have one for this compound
- dropped unlinked row (NIL): 'Japanese ethnicity ~ V 1 (ratio to non‐Japanese)' — extend the ontology if this is a real PK parameter (source ['psp413224-tbl-0001:row15:col1', 'psp413224-tbl-0001:row15:col2', 'psp413224-tbl-0001:row15:col3', 'psp413224-tbl-0001:row15:col4'])
- dropped unlinked row (NIL): 'Japanese ethnicity ~ V 2 (ratio to non‐Japanese)' — extend the ontology if this is a real PK parameter (source ['psp413224-tbl-0001:row16:col1', 'psp413224-tbl-0001:row16:col2', 'psp413224-tbl-0001:row16:col3', 'psp413224-tbl-0001:row16:col4'])
- NIL: refused to back-fill base 'CL' from footnote/prose loose number None (source ['psp413224-tbl-0001:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V1' from footnote/prose loose number None (source ['psp413224-tbl-0001:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V2' from footnote/prose loose number None (source ['psp413224-tbl-0001:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 60.2 (source ['psp413224-tbl-0001:footnote']); the table cell was unparseable — needs review
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=lecanemab
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'lecanemab' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell psp413224-tbl-0001:row10:col4 = '−0.482 to −0.261'
- unparsed cell psp413224-tbl-0001:row25:col4 = '&lt;0–1.62'
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `kimi-k3.1-pro` | not confirmed | 0.233 (7/30 fields) | 23 |
| `gpt-oss-120b` | not confirmed | 0.267 (8/30 fields) | 22 |

<details><summary>45 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].rse_percent` |  | 1.60 | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 1.60 | 0.0154 | mismatch |
| `gpt-oss-120b` | `parameters[f (comparability) for process b].rse_percent` |  | 0.750 | mismatch |
| `gpt-oss-120b` | `parameters[f (comparability) for process b].value` | 0.750 | 0.904 | mismatch |
| `gpt-oss-120b` | `parameters[females - cl].rse_percent` |  | 2.17 | mismatch |
| `gpt-oss-120b` | `parameters[females - cl].value` | 2.17 | 0.791 | mismatch |
| `gpt-oss-120b` | `parameters[q].rse_percent` |  | 4.23 | mismatch |
| `gpt-oss-120b` | `parameters[q].value` | 4.23 | 0.00718 | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_ratio_ada_power].rse_percent` |  | 0.860 | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_ratio_ada_power].value` | 0.860 | 1.13 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q319_albumin_power].rse_percent` |  | 9.71 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q319_albumin_power].value` | 9.71 | -0.374 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power].rse_percent` |  | 10.5 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power].value` | 10.5 | 0.353 | mismatch |
| `gpt-oss-120b` | `parameters[theta_v1_ethnicity_power].rse_percent` |  | 1.58 | mismatch |
| `gpt-oss-120b` | `parameters[theta_v1_ethnicity_power].value` | 1.58 | 0.920 | mismatch |
| `gpt-oss-120b` | `parameters[theta_v2_ethnicity_power].rse_percent` |  | 11.8 | mismatch |
| `gpt-oss-120b` | `parameters[theta_v2_ethnicity_power].value` | 11.8 | 0.671 | mismatch |
| `gpt-oss-120b` | `parameters[v 1].rse_percent` |  | 0.799 | mismatch |
| `gpt-oss-120b` | `parameters[v 1].value` | 0.799 | 3.24 | mismatch |
| `gpt-oss-120b` | `parameters[v 2].rse_percent` |  | 4.09 | mismatch |
| `gpt-oss-120b` | `parameters[v 2].value` | 4.09 | 2.00 | mismatch |
| `kimi-k3.1-pro` | `parameters[cl].rse_percent` |  | 1.60 | mismatch |
| `kimi-k3.1-pro` | `parameters[cl].value` | 1.60 | 0.0154 | mismatch |
| `kimi-k3.1-pro` | `parameters[f (comparability) for process b].rse_percent` |  | 0.750 | mismatch |
| `kimi-k3.1-pro` | `parameters[f (comparability) for process b].value` | 0.750 | 0.904 | mismatch |
| `kimi-k3.1-pro` | `parameters[females - cl].rse_percent` |  | 2.17 | mismatch |
| `kimi-k3.1-pro` | `parameters[females - cl].value` | 2.17 | 0.791 | mismatch |
| `kimi-k3.1-pro` | `parameters[q].rse_percent` |  | 4.23 | mismatch |
| `kimi-k3.1-pro` | `parameters[q].value` | 4.23 | 0.00718 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_cl_ratio_ada_power].rse_percent` |  | 0.860 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_cl_ratio_ada_power].value` | 0.860 | 1.13 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_q314_ethnicity_power]` |  | 0.920 | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[theta_q319_albumin_power].rse_percent` |  | 9.71 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_q319_albumin_power].value` | 9.71 | -0.374 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_q319_weight_power].rse_percent` |  | 10.5 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_q319_weight_power].value` | 10.5 | 0.353 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_v1_ethnicity_power]` | 1.58 |  | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[theta_v2_ethnicity_power].rse_percent` |  | 11.8 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_v2_ethnicity_power].value` | 11.8 | 0.671 | mismatch |
| `kimi-k3.1-pro` | `parameters[v 1].covariate_forms` | ['power'] | [] | mismatch |
| `kimi-k3.1-pro` | `parameters[v 1].rse_percent` |  | 0.799 | mismatch |
| `kimi-k3.1-pro` | `parameters[v 1].value` | 0.799 | 3.24 | mismatch |
| `kimi-k3.1-pro` | `parameters[v 2].rse_percent` |  | 4.09 | mismatch |
| `kimi-k3.1-pro` | `parameters[v 2].value` | 4.09 | 2.00 | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp413224-tbl-0001:row3:col1', 'psp413224-tbl-0001:row3:col2', 'psp413224-tbl-0001:row3:col3', 'psp413224-tbl-0001:row3:col4'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['psp413224-tbl-0001:row6:col1', 'psp413224-tbl-0001:row6:col2', 'psp413224-tbl-0001:row6:col3', 'psp413224-tbl-0001:row6:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['psp413224-tbl-0001:row4:col1', 'psp413224-tbl-0001:row4:col2', 'psp413224-tbl-0001:row4:col3', 'psp413224-tbl-0001:row4:col4'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['psp413224-tbl-0001:row5:col1', 'psp413224-tbl-0001:row5:col2', 'psp413224-tbl-0001:row5:col3', 'psp413224-tbl-0001:row5:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0154 | ['psp413224-tbl-0001:row3:col1', 'psp413224-tbl-0001:row3:col2', 'psp413224-tbl-0001:row3:col3', 'psp413224-tbl-0001:row3:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0154 L/h | ['psp413224-tbl-0001:row3:col1', 'psp413224-tbl-0001:row3:col2', 'psp413224-tbl-0001:row3:col3', 'psp413224-tbl-0001:row3:col4'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.24 L | ['psp413224-tbl-0001:row4:col1', 'psp413224-tbl-0001:row4:col2', 'psp413224-tbl-0001:row4:col3', 'psp413224-tbl-0001:row4:col4'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2 L | ['psp413224-tbl-0001:row5:col1', 'psp413224-tbl-0001:row5:col2', 'psp413224-tbl-0001:row5:col3', 'psp413224-tbl-0001:row5:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=lecanemab) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_modelica.zip" download>Lecanemab_Majid2024_reference_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_fmi.zip" download>Lecanemab_Majid2024_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_matlab.zip" download>Lecanemab_Majid2024_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_matlab_simbio.zip" download>Lecanemab_Majid2024_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_sbml.zip" download>Lecanemab_Majid2024_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_cellml.zip" download>Lecanemab_Majid2024_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_nlmixr2.zip" download>Lecanemab_Majid2024_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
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
| input | dosing | `adminMass` | 0.000175 | kg |
| input | model | `Cl` | 4.278e-09 | m3/s |
| input | model | `VdPerKg` | 4.629e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.857e-05 | m3/kg |
| input | model | `k12` | 1.994e-09 | m3/s |
| input | model | `k21` | 1.994e-09 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Majid O, Cao Y, Willis BA, Hayato S, Takenaka O, Lalovic B et al. Population pharmacokinetics and exposure-response analyses of safety (ARIA-E and isolated ARIA-H) of lecanemab in subjects with early Alzheimer's disease. CPT: pharmacometrics & systems pharmacology 13(12):2111–2123 (2024). [doi:10.1002/psp4.13224](https://doi.org/10.1002/psp4.13224)

**This record:** Pharmacolibrary, model `Lecanemab_Majid2024_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_lecanemab/Lecanemab_Majid2024_reference>

```bibtex
@misc{pharmacolibrary_LecanemabMajid2024reference,
  title  = {{Pharmacolibrary model Lecanemab_Majid2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_lecanemab/Lecanemab_Majid2024_reference},
  note   = {Parameters from doi:10.1002/psp4.13224},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 175 mg infusion over 10 min, single dose. Doses in the paper: 175, 350, 700 mg.

<dbs-fmusim paramsurl="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_lecanemab/Lecanemab_Majid2024_reference/Lecanemab_Majid2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Lecanemab_Majid2024_reference_params.json` · controls `Lecanemab_Majid2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blecanemab%5D%20Lecanemab_Majid2024_reference&amp;body=Drug%3A%20lecanemab%0ARecord%3A%20Lecanemab_Majid2024_reference%0APaper%3A%20Majid_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lecanemab%2FLecanemab_Majid2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 02:53 UTC</sub>
