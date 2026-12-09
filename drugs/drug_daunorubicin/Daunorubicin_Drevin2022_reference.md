<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01D&quot;,&quot;href&quot;:&quot;atc/L01D.md&quot;},{&quot;label&quot;:&quot;daunorubicin&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/&quot;},{&quot;label&quot;:&quot;Drevin_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Daunorubicin_Hempel2003_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hempel_2003_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/Daunorubicin_Hempel2003_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daunorubicin_Wang2019_nlmixr2lib_cpx351&quot;,&quot;label&quot;:&quot;Wang_2019_nlmixr2lib_cpx351&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/Daunorubicin_Wang2019_nlmixr2lib_cpx351.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Daunorubicin_Hempel2000_reference&quot;,&quot;label&quot;:&quot;Hempel_2000_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/Daunorubicin_Hempel2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Gumbo_2020_2_cfu_mL&quot;,&quot;label&quot;:&quot;Gumbo_2020_2 \u00b7 cfu/mL&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/pd_Gumbo_2020_2_cfu_mL.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Cook_2018_ACoP_ANC&quot;,&quot;label&quot;:&quot;Cook_2018_ACoP \u00b7 ANC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/pd_Cook_2018_ACoP_ANC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Quartino_2007_SI&quot;,&quot;label&quot;:&quot;Quartino_2007 \u00b7 SI&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_daunorubicin/pd_Quartino_2007_SI.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# daunorubicin — `Daunorubicin_Drevin2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · molar_mass_missing:daunorubicinol: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Needs review</span>

> The covariate scenarios were not simulated; model_quarantined: core parameter(s) left to base-class default: Cl (+4 more).

<div class="pk-model-meta" hidden drug="daunorubicin" model-id="Daunorubicin_Drevin2022_reference" status="model_quarantined" stale="false" population="adults with acute myeloid leukaemia" measured-compound="daunorubicin and daunorubicinol" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Drevin G, Briet M, Bazzoli C, Gyan E, Schmidt A, Dombret H et al. Daunorubicin and Its Active Metabolite Pharmacokinetic Profiles in Acute Myeloid Leukaemia Patients: A Pharmacokinetic Ancillary Study of the BIG-1 Trial. Pharmaceutics 14(4) (2022).
  ·  DOI: [10.3390/pharmaceutics14040792](https://doi.org/10.3390/pharmaceutics14040792)

## Population and dosing

**Population:** adults with acute myeloid leukaemia · condition acute myeloid leukaemia · age group adult · n = 14.

**Dosing:** 90 mg/m2, iv, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed daunorubicin, measured daunorubicin and daunorubicinol.

## Model

**Structure:** 3-compartment, IV mammillary model — template `PK_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted, plus 1 covariate effect.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_daunorubicin_and_daunorubicinol v2_daunorubicin_and_daunorubicinol v3_daunorubicin_and_daunorubicinol q_daunorubicin_and_daunorubicinol q2_daunorubicin_and_daunorubicinol q3_daunorubicinol v2_daunorubicinol kfm_daunorubicinol cl_daunorubicinol creatinine_mol_l_on_clm_daunorubicinol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| V1 (L) | V1 | 22.37 | L |
| V2 (L) | V2 | 1393 | L |
| V3 (L) | V3 | 330 | L |
| Q1 (L/h) | Q | 75.1 | L/h |
| Q2 (L/h) | Q2 | 135 | L/h |
| Q3 (L/h) | Q3 | 573 | L/h |
| V5 (L) | V2 | 79.2 | L |
| Kp1m (1/h) | kfm | 3.9 | 1/h |
| Clm (L/h) | CL | 35.8 | L/h |
| creatinine_mol_l_on_clm | creatinine_mol_l_on_clm | -0.027 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_daunorubicin/Daunorubicin_Drevin2022_reference/Daunorubicin_Drevin2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.
- a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated. · molar_mass_missing:daunorubicinol: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by qwen3.8-27b (not confirmed, agreement 0.045), gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓ (majority) 1/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; model_quarantined: core parameter(s) left to base-class default: Cl (+4 more).**

The base model was simulated, not the covariate effects the record defines. Extracted — daunorubicin: V1 22.4 L, V2 1.39e+03 L, V3 330 L, Q 75.1 L/h, Q2 135 L/h; daunorubicinol: Q3 573 L/h, V2 79.2 L, kfm 3.9 1/h, CL 35.8 L/h.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on which molecule was measured: this record has daunorubicin and daunorubicinol, the second reading daunorubicin; it also differs on 20 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| V1 (L) | `Q63` · V1 | 22.37 | L | 0.02237 | m3 | l | exact (1) | pharmaceutics-14-00792-t002:row3:col1, pharmaceutics-14-00792-t002:row3:col2 |
| V2 (L) | `Q64` · V2 | 1393 | L | 1.393 | m3 | l | exact (1) | pharmaceutics-14-00792-t002:row4:col1, pharmaceutics-14-00792-t002:row4:col2 |
| V3 (L) | `Q77` · V3 | 330 | L | 0.33 | m3 | l | exact (1) | pharmaceutics-14-00792-t002:row5:col1, pharmaceutics-14-00792-t002:row5:col2 |
| Q1 (L/h) | `Q30` · Q | 75.1 | L/h | 2.086e-05 | m3/s | l/h | exact (1) | pharmaceutics-14-00792-t002:row6:col1, pharmaceutics-14-00792-t002:row6:col2 |
| Q2 (L/h) | `Q99` · Q2 | 135 | L/h | 3.75e-05 | m3/s | l/h | exact (1) | pharmaceutics-14-00792-t002:row7:col1, pharmaceutics-14-00792-t002:row7:col2 |
| Q3 (L/h) | `Q308` · Q3 | 573 | L/h | 0.0001592 | m3/s | l/h | exact (1) | pharmaceutics-14-00792-t002:row8:col1, pharmaceutics-14-00792-t002:row8:col2 |
| V5 (L) | `Q64` · V2 | 79.2 | L | 0.0792 | m3 | l | exact (1) | pharmaceutics-14-00792-t002:row9:col1, pharmaceutics-14-00792-t002:row9:col2 |
| Kp1m (1/h) | `Q305` · kfm | 3.9 | 1/h | 0.001083 | 1/s | 1/h | exact (1) | pharmaceutics-14-00792-t002:row11:col1, pharmaceutics-14-00792-t002:row11:col2 |
| Clm (L/h) | `Q22` · CL | 35.8 | L/h | 9.944e-06 | m3/s | l/h | exact (1) | pharmaceutics-14-00792-t002:row12:col1, pharmaceutics-14-00792-t002:row12:col2 |
| creatinine_mol_l_on_clm | `Q900` · creatinine_mol_l_on_clm | -0.027 |  |  |  |  |  | pharmaceutics-14-00792-t002:row13:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- 'Q3 (L/h)' kept its own link Q308 (Q3) over the row role 'Q': the label names a specific parameter
- dropped unlinked row (NIL): 'β BSA (m2) on V5' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00792-t002:row10:col1'])
- covariate level 'β creatinine (µmol/L) on Clm' → Q900:creatinine_mol_l_on_clm = -0.027 (linear_fractional on Q30)
- dropped unlinked row (NIL): 'β BSA (m2) on Clm' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00792-t002:row14:col1'])
- dropped duplicate Q305 ('Kp3m (1/h)', value '0.26') — already have one for this compound
- conflicting Q305 for daunorubicinol: 'Kp3m (1/h)' = '0.26' vs 'Kp1m (1/h)' = '3.9' — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=daunorubicin and daunorubicinol
- template fit: PK_3M_9C — formed from central; parent 3, metabolites [1]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 14/14 row label(s) assigned, 20 linked by role; re-tagged parent→daunorubicinol ×13
- molar mass: no plausible PubChem entry for 'daunorubicin and daunorubicinol' ('no full name in the paper') — left in mass units
- molar mass: none found for 'daunorubicin and daunorubicinol' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓ (majority)</span>  ·  1 of 2 readers agree  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.045 (1/22 fields) | 21 |
| `gpt-oss-120b` | confirmed | 1.0 (12/12 fields) | none |

<details><summary>21 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `model.links` | [['daunorubicin', 'daunorubicinol', 'metabolism']] | [] | mismatch |
| `qwen3.8-27b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `qwen3.8-27b` | `parameters[clm]` |  | 35.8 | only_one_extracted |
| `qwen3.8-27b` | `parameters[clm]` | 41.3 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[creatinine_mol_l_on_clm]` |  | -0.027 | only_one_extracted |
| `qwen3.8-27b` | `parameters[kp1m]` |  | 3.9 | only_one_extracted |
| `qwen3.8-27b` | `parameters[kp1m]` | 3.73 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[q1].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[q1].value` | 69.4 | 75.1 | mismatch |
| `qwen3.8-27b` | `parameters[q2]` | 125 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[q3]` |  | 573 | only_one_extracted |
| `qwen3.8-27b` | `parameters[q3]` | 591 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q335_creatinine]` | -0.027 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v1]` |  | 22.37 | only_one_extracted |
| `qwen3.8-27b` | `parameters[v1]` | 21.1 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v2].value` | 1449 | 1393 | mismatch |
| `qwen3.8-27b` | `parameters[v3].value` | 323 | 330 | mismatch |
| `qwen3.8-27b` | `parameters[v5]` | 536 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[β bsa (m2) on clm]` | 1.04 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[β bsa (m2) on v5]` |  | 0.98 | only_one_extracted |
| `qwen3.8-27b` | `screen.primary_analyte` | daunorubicin and daunorubicinol | daunorubicin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00792-t002:row12:col1', 'pharmaceutics-14-00792-t002:row12:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00792-t002:row6:col1', 'pharmaceutics-14-00792-t002:row6:col2'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['pharmaceutics-14-00792-t002:row11:col1', 'pharmaceutics-14-00792-t002:row11:col2'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00792-t002:row8:col1', 'pharmaceutics-14-00792-t002:row8:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pharmaceutics-14-00792-t002:row3:col1', 'pharmaceutics-14-00792-t002:row3:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-14-00792-t002:row4:col1', 'pharmaceutics-14-00792-t002:row4:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-14-00792-t002:row9:col1', 'pharmaceutics-14-00792-t002:row9:col2'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['pharmaceutics-14-00792-t002:row5:col1', 'pharmaceutics-14-00792-t002:row5:col2'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00792-t002:row7:col1', 'pharmaceutics-14-00792-t002:row7:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 35.8 | ['pharmaceutics-14-00792-t002:row12:col1', 'pharmaceutics-14-00792-t002:row12:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 35.8 L/h | ['pharmaceutics-14-00792-t002:row12:col1', 'pharmaceutics-14-00792-t002:row12:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 22.4 L | ['pharmaceutics-14-00792-t002:row3:col1', 'pharmaceutics-14-00792-t002:row3:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.39e+03 L | ['pharmaceutics-14-00792-t002:row4:col1', 'pharmaceutics-14-00792-t002:row4:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 79.2 L | ['pharmaceutics-14-00792-t002:row9:col1', 'pharmaceutics-14-00792-t002:row9:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_metabolite_built[daunorubicinol] |  | fail | own V, CL and formation clearance &gt; 0 | {'V': 0, 'CL': 0, 'formation': 0} | daunorubicinol: V, CL, formation not set — the metabolite's compartment would be the template default |
| T3_metabolite_output[daunorubicinol] |  | skipped |  |  | the simulation recorded no per-molecule outputs |
| T3_molar_mass[daunorubicinol] |  | fail |  | {'MW': 0, 'MW_m1': 0} | a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered | all structural parameters accounted for |
| T3_rate_constant_conversion |  | pass | none (rate_constant) → CL = k·V | no explicit k·V edge found in model | rate constant must not be used raw as a clearance |
| T3_shared_parameters |  | pass | 5 shared param(s) bound once | bound once | shared params must bind one value to both compartments |
| T3_topology_template |  | fail | parent_metabolite_central → PK_3M_9C* | PK_3C | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdaunorubicin%5D%20Daunorubicin_Drevin2022_reference&amp;body=Drug%3A%20daunorubicin%0ARecord%3A%20Daunorubicin_Drevin2022_reference%0APaper%3A%20Drevin_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_daunorubicin%2FDaunorubicin_Drevin2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 16:52 UTC</sub>
