<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;temocapril&quot;,&quot;href&quot;:&quot;drugs/drug_temocapril/&quot;},{&quot;label&quot;:&quot;Luo_2024 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# temocapril — `Temocapril_Luo2024_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> No volume or clearance — not a compartmental population PK model; c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q310 unit mg ([mass]) vs [time] (+1 more).

<div class="pk-model-meta" hidden drug="temocapril" model-id="Temocapril_Luo2024_reference" status="rejected" stale="false" population="healthy subjects and liver cirrhosis patients (virtual populations, CP-A/B/C)" measured-compound="temocapril and temocaprilat" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Luo X, Zhang Z, Mu R, Hu G, Liu L, Liu X. Simultaneously Predicting the Pharmacokinetics of CES1-Metabolized Drugs and Their Metabolites Using Physiologically Based Pharmacokinetic Model in Cirrhosis Subjects. Pharmaceutics 16(2) (2024).
  ·  DOI: [10.3390/pharmaceutics16020234](https://doi.org/10.3390/pharmaceutics16020234)

## Population and dosing

**Population:** healthy subjects and liver cirrhosis patients (virtual populations, CP-A/B/C) · condition liver cirrhosis · age group adult.

**Dosing:** 10 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed temocapril hydrochloride, measured temocapril and temocaprilat.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_flumazenil cmax_flumazenil"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0–t (μg × h/mL) | AUCt | 0.1600 | μg × h/mL |
| Cmax (ng/mL) | Cmax | 72.1 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_temocapril/Temocapril_Luo2024_reference/Temocapril_Luo2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.059). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No volume or clearance — not a compartmental population PK model; c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q310 unit mg ([mass]) vs [time] (+1 more).**

The paper reports no distribution volume and no clearance or elimination rate; it is an exposure/outcome paper. A reported unit could not be converted (AUCt and Cmax), so that value has no SI equivalent. None of the extracted parameters is temocapril's own; they describe flumazenil. Extracted — flumazenil: AUCt 0.16 μg × h/mL, Cmax 72.1 ng/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has temocapril hydrochloride, the second reading temocapril; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| AUC0–t (μg × h/mL) | `Q19` · AUCt | 0.1600 | μg × h/mL | (h·µg)/ml | exact (1) | Luo_2024_table_4:row2:col4, Luo_2024_table_4:row2:col5, Luo_2024_table_4:row2:col7, Luo_2024_table_4:row2:col8, Luo_2024_table_4:row2:col11, Luo_2024_table_4:row2:col12, Luo_2024_table_4:row2:col14, Luo_2024_table_4:row2:col15, Luo_2024_table_4:row3:col3, Luo_2024_table_4:row3:col4, Luo_2024_table_4:row3:col5, Luo_2024_table_4:row3:col6, Luo_2024_table_4:row3:col7, Luo_2024_table_4:row3:col8, Luo_2024_table_4:row3:col10, Luo_2024_table_4:row3:col11, Luo_2024_table_4:row3:col12, Luo_2024_table_4:row3:col13, Luo_2024_table_4:row3:col14, Luo_2024_table_4:row3:col15, Luo_2024_table_4:row4:col4, Luo_2024_table_4:row4:col5, Luo_2024_table_4:row4:col7, Luo_2024_table_4:row4:col8, Luo_2024_table_4:row4:col11, Luo_2024_table_4:row4:col12, Luo_2024_table_4:row4:col14, Luo_2024_table_4:row4:col15, Luo_2024_table_5:row2:col3, Luo_2024_table_5:row2:col4, Luo_2024_table_5:row2:col6, Luo_2024_table_5:row2:col8, Luo_2024_table_5:row2:col9, Luo_2024_table_5:row2:col10, Luo_2024_table_5:row2:col12, Luo_2024_table_5:row3:col3, Luo_2024_table_5:row3:col4, Luo_2024_table_5:row3:col5, Luo_2024_table_5:row3:col6, Luo_2024_table_5:row3:col8, Luo_2024_table_5:row3:col9, Luo_2024_table_5:row3:col10, Luo_2024_table_5:row3:col11, Luo_2024_table_5:row3:col12, Luo_2024_table_5:row4:col3, Luo_2024_table_5:row4:col4, Luo_2024_table_5:row4:col6, Luo_2024_table_5:row4:col8, Luo_2024_table_5:row4:col9, Luo_2024_table_5:row4:col10, Luo_2024_table_5:row4:col12, Luo_2024_table_6:row2:col3, Luo_2024_table_6:row2:col4, Luo_2024_table_6:row2:col5, Luo_2024_table_6:row2:col6, Luo_2024_table_6:row2:col7, Luo_2024_table_6:row2:col10, Luo_2024_table_6:row2:col11, Luo_2024_table_6:row2:col12, Luo_2024_table_6:row2:col13, Luo_2024_table_6:row2:col14, Luo_2024_table_6:row2:col15, Luo_2024_table_6:row2:col16, Luo_2024_table_6:row2:col17, Luo_2024_table_6:row2:col18, Luo_2024_table_6:row2:col19, Luo_2024_table_6:row3:col3, Luo_2024_table_6:row3:col4, Luo_2024_table_6:row3:col5, Luo_2024_table_6:row3:col6, Luo_2024_table_6:row3:col7, Luo_2024_table_6:row3:col9, Luo_2024_table_6:row3:col10, Luo_2024_table_6:row3:col11, Luo_2024_table_6:row3:col12, Luo_2024_table_6:row3:col13, Luo_2024_table_6:row3:col14, Luo_2024_table_6:row3:col15, Luo_2024_table_6:row3:col16, Luo_2024_table_6:row3:col17, Luo_2024_table_6:row3:col18, Luo_2024_table_6:row3:col19, Luo_2024_table_6:row4:col3, Luo_2024_table_6:row4:col4, Luo_2024_table_6:row4:col5, Luo_2024_table_6:row4:col6, Luo_2024_table_6:row4:col7, Luo_2024_table_6:row4:col10, Luo_2024_table_6:row4:col11, Luo_2024_table_6:row4:col12, Luo_2024_table_6:row4:col13, Luo_2024_table_6:row4:col14, Luo_2024_table_6:row4:col15, Luo_2024_table_6:row4:col16, Luo_2024_table_6:row4:col17, Luo_2024_table_6:row4:col18, Luo_2024_table_6:row4:col19 |
| Cmax (ng/mL) | `Q32` · Cmax | 72.1 | ng/mL | ng/ml | exact (1) | Luo_2024_table_4:row5:col4, Luo_2024_table_4:row5:col5, Luo_2024_table_4:row5:col7, Luo_2024_table_4:row5:col8, Luo_2024_table_4:row5:col11, Luo_2024_table_4:row5:col12, Luo_2024_table_4:row5:col14, Luo_2024_table_4:row5:col15, Luo_2024_table_4:row6:col3, Luo_2024_table_4:row6:col4, Luo_2024_table_4:row6:col5, Luo_2024_table_4:row6:col6, Luo_2024_table_4:row6:col7, Luo_2024_table_4:row6:col8, Luo_2024_table_4:row6:col10, Luo_2024_table_4:row6:col11, Luo_2024_table_4:row6:col12, Luo_2024_table_4:row6:col13, Luo_2024_table_4:row6:col14, Luo_2024_table_4:row6:col15, Luo_2024_table_4:row7:col4, Luo_2024_table_4:row7:col5, Luo_2024_table_4:row7:col7, Luo_2024_table_4:row7:col8, Luo_2024_table_4:row7:col11, Luo_2024_table_4:row7:col12, Luo_2024_table_4:row7:col14, Luo_2024_table_4:row7:col15, Luo_2024_table_5:row5:col3, Luo_2024_table_5:row5:col4, Luo_2024_table_5:row5:col5, Luo_2024_table_5:row5:col6, Luo_2024_table_5:row5:col8, Luo_2024_table_5:row5:col9, Luo_2024_table_5:row5:col10, Luo_2024_table_5:row5:col11, Luo_2024_table_5:row5:col12, Luo_2024_table_5:row6:col3, Luo_2024_table_5:row6:col4, Luo_2024_table_5:row6:col5, Luo_2024_table_5:row6:col6, Luo_2024_table_5:row6:col8, Luo_2024_table_5:row6:col9, Luo_2024_table_5:row6:col10, Luo_2024_table_5:row6:col11, Luo_2024_table_5:row6:col12, Luo_2024_table_5:row7:col3, Luo_2024_table_5:row7:col4, Luo_2024_table_5:row7:col5, Luo_2024_table_5:row7:col6, Luo_2024_table_5:row7:col8, Luo_2024_table_5:row7:col9, Luo_2024_table_5:row7:col10, Luo_2024_table_5:row7:col11, Luo_2024_table_5:row7:col12, Luo_2024_table_6:row5:col3, Luo_2024_table_6:row5:col4, Luo_2024_table_6:row5:col5, Luo_2024_table_6:row5:col6, Luo_2024_table_6:row5:col7, Luo_2024_table_6:row5:col9, Luo_2024_table_6:row5:col10, Luo_2024_table_6:row5:col11, Luo_2024_table_6:row5:col12, Luo_2024_table_6:row5:col13, Luo_2024_table_6:row5:col14, Luo_2024_table_6:row5:col15, Luo_2024_table_6:row5:col16, Luo_2024_table_6:row5:col17, Luo_2024_table_6:row5:col18, Luo_2024_table_6:row5:col19, Luo_2024_table_6:row6:col3, Luo_2024_table_6:row6:col4, Luo_2024_table_6:row6:col5, Luo_2024_table_6:row6:col6, Luo_2024_table_6:row6:col7, Luo_2024_table_6:row6:col9, Luo_2024_table_6:row6:col10, Luo_2024_table_6:row6:col11, Luo_2024_table_6:row6:col12, Luo_2024_table_6:row6:col13, Luo_2024_table_6:row6:col14, Luo_2024_table_6:row6:col15, Luo_2024_table_6:row6:col16, Luo_2024_table_6:row6:col17, Luo_2024_table_6:row6:col18, Luo_2024_table_6:row6:col19, Luo_2024_table_6:row7:col3, Luo_2024_table_6:row7:col4, Luo_2024_table_6:row7:col5, Luo_2024_table_6:row7:col6, Luo_2024_table_6:row7:col7, Luo_2024_table_6:row7:col9, Luo_2024_table_6:row7:col10, Luo_2024_table_6:row7:col11, Luo_2024_table_6:row7:col12, Luo_2024_table_6:row7:col13, Luo_2024_table_6:row7:col14, Luo_2024_table_6:row7:col15, Luo_2024_table_6:row7:col16, Luo_2024_table_6:row7:col17, Luo_2024_table_6:row7:col18, Luo_2024_table_6:row7:col19 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| 29 | Q310 | llm |

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): '28' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-16-00234-t003:row32:col3'])
- unit_dimension_mismatch: '29' → Q310 (unit '[mass]' vs ontology '[time]') — route to review
- unit_dimension_unknown: 'μg × h/mL' (AUCt)
- implicit units: 'AUC0–t (μg × h/mL)' — the LLM proposed 'μg × h/mL', whose dimension does not fit Q19; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=temocapril and temocaprilat
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 6 first-order transfer(s) across 15 compounds → general_linear
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 4/4 row label(s) assigned, 0 linked by role; re-tagged parent→flumazenil ×202, enalapril→flumazenil ×12, benazepril→flumazenil ×12, cilazapril→flumazenil ×12

**Extraction notes:**
- unparsed cell pharmaceutics-16-00234-t003:row32:col1 = 'Breimer LTM et al., 1991'
- unparsed cell pharmaceutics-16-00234-t003:row32:col5 = 'Healthy (7)'
- unparsed cell pharmaceutics-16-00234-t003:row32:col6 = '[128]'
- unparsed cell pharmaceutics-16-00234-t003:row33:col1 = 'Pomier-Layrargues Get al., 1989'
- unparsed cell pharmaceutics-16-00234-t003:row33:col5 = 'CP-B (8)'
- unparsed cell pharmaceutics-16-00234-t003:row33:col6 = '[129]'
- transposed table Luo_2024_table_4: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- companion parameter table 4 transcribed (68 record(s))
- transposed table Luo_2024_table_5: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- companion parameter table 5 transcribed (62 record(s))
- transposed table Luo_2024_table_6: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- companion parameter table 6 transcribed (106 record(s))
- LLM selected parameter table(s) 4, 5, 6
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.059 (1/17 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['temocapril', 'temocaprilat', 'hydrolysis'], ['enalapril', 'enalaprilat', 'hydrolysis'], ['benazepril', 'benazeprilat', 'hydrolysis'], ['cilazapril', 'cilazaprilat', 'hydrolysis'], ['perindopril', 'perindoprilat', 'hydrolysis'], ['oseltamivir', 'oseltamivir carboxylate', 'hydrolysis']] | [['enalapril', 'enalaprilat', 'metabolism'], ['benazepril', 'benazeprilat', 'metabolism'], ['cilazapril', 'cilazaprilat', 'metabolism'], ['temocapril', 'temocaprilat', 'metabolism'], ['perindopril', 'perindoprilat', 'metabolism'], ['oseltamivir', 'oseltamivir carboxylate', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[28]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[29]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[29]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t]` |  | 0.1600 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t]` |  | 0.1390 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t]` |  | 0.0998 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t]` |  | 0.1229 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc0-t]` | 0.1600 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 72.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 139.139 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 33.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  | 66.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` | 72.1 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | temocapril hydrochloride | temocapril | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | temocapril and temocaprilat | temocapril | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q310 | fail | [time] | mg ([mass]) | ['pharmaceutics-16-00234-t003:row33:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Luo_2024_table_4:row5:col4', 'Luo_2024_table_4:row5:col5', 'Luo_2024_table_4:row5:col7', 'Luo_2024_table_4:row5:col8', 'Luo_2024_table_4:row5:col11', 'Luo_2024_table_4:row5:col12', 'Luo_2024_table_4:row5:col14', 'Luo_2024_table_4:row5:col15', 'Luo_2024_table_4:row6:col3', 'Luo_2024_table_4:row6:col4', 'Luo_2024_table_4:row6:col5', 'Luo_2024_table_4:row6:col6', 'Luo_2024_table_4:row6:col7', 'Luo_2024_table_4:row6:col8', 'Luo_2024_table_4:row6:col10', 'Luo_2024_table_4:row6:col11', 'Luo_2024_table_4:row6:col12', 'Luo_2024_table_4:row6:col13', 'Luo_2024_table_4:row6:col14', 'Luo_2024_table_4:row6:col15', 'Luo_2024_table_4:row7:col4', 'Luo_2024_table_4:row7:col5', 'Luo_2024_table_4:row7:col7', 'Luo_2024_table_4:row7:col8', 'Luo_2024_table_4:row7:col11', 'Luo_2024_table_4:row7:col12', 'Luo_2024_table_4:row7:col14', 'Luo_2024_table_4:row7:col15', 'Luo_2024_table_5:row5:col3', 'Luo_2024_table_5:row5:col4', 'Luo_2024_table_5:row5:col5', 'Luo_2024_table_5:row5:col6', 'Luo_2024_table_5:row5:col8', 'Luo_2024_table_5:row5:col9', 'Luo_2024_table_5:row5:col10', 'Luo_2024_table_5:row5:col11', 'Luo_2024_table_5:row5:col12', 'Luo_2024_table_5:row6:col3', 'Luo_2024_table_5:row6:col4', 'Luo_2024_table_5:row6:col5', 'Luo_2024_table_5:row6:col6', 'Luo_2024_table_5:row6:col8', 'Luo_2024_table_5:row6:col9', 'Luo_2024_table_5:row6:col10', 'Luo_2024_table_5:row6:col11', 'Luo_2024_table_5:row6:col12', 'Luo_2024_table_5:row7:col3', 'Luo_2024_table_5:row7:col4', 'Luo_2024_table_5:row7:col5', 'Luo_2024_table_5:row7:col6', 'Luo_2024_table_5:row7:col8', 'Luo_2024_table_5:row7:col9', 'Luo_2024_table_5:row7:col10', 'Luo_2024_table_5:row7:col11', 'Luo_2024_table_5:row7:col12', 'Luo_2024_table_6:row5:col3', 'Luo_2024_table_6:row5:col4', 'Luo_2024_table_6:row5:col5', 'Luo_2024_table_6:row5:col6', 'Luo_2024_table_6:row5:col7', 'Luo_2024_table_6:row5:col9', 'Luo_2024_table_6:row5:col10', 'Luo_2024_table_6:row5:col11', 'Luo_2024_table_6:row5:col12', 'Luo_2024_table_6:row5:col13', 'Luo_2024_table_6:row5:col14', 'Luo_2024_table_6:row5:col15', 'Luo_2024_table_6:row5:col16', 'Luo_2024_table_6:row5:col17', 'Luo_2024_table_6:row5:col18', 'Luo_2024_table_6:row5:col19', 'Luo_2024_table_6:row6:col3', 'Luo_2024_table_6:row6:col4', 'Luo_2024_table_6:row6:col5', 'Luo_2024_table_6:row6:col6', 'Luo_2024_table_6:row6:col7', 'Luo_2024_table_6:row6:col9', 'Luo_2024_table_6:row6:col10', 'Luo_2024_table_6:row6:col11', 'Luo_2024_table_6:row6:col12', 'Luo_2024_table_6:row6:col13', 'Luo_2024_table_6:row6:col14', 'Luo_2024_table_6:row6:col15', 'Luo_2024_table_6:row6:col16', 'Luo_2024_table_6:row6:col17', 'Luo_2024_table_6:row6:col18', 'Luo_2024_table_6:row6:col19', 'Luo_2024_table_6:row7:col3', 'Luo_2024_table_6:row7:col4', 'Luo_2024_table_6:row7:col5', 'Luo_2024_table_6:row7:col6', 'Luo_2024_table_6:row7:col7', 'Luo_2024_table_6:row7:col9', 'Luo_2024_table_6:row7:col10', 'Luo_2024_table_6:row7:col11', 'Luo_2024_table_6:row7:col12', 'Luo_2024_table_6:row7:col13', 'Luo_2024_table_6:row7:col14', 'Luo_2024_table_6:row7:col15', 'Luo_2024_table_6:row7:col16', 'Luo_2024_table_6:row7:col17', 'Luo_2024_table_6:row7:col18', 'Luo_2024_table_6:row7:col19'] |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 | μg × h/mL | ['Luo_2024_table_4:row2:col4', 'Luo_2024_table_4:row2:col5', 'Luo_2024_table_4:row2:col7', 'Luo_2024_table_4:row2:col8', 'Luo_2024_table_4:row2:col11', 'Luo_2024_table_4:row2:col12', 'Luo_2024_table_4:row2:col14', 'Luo_2024_table_4:row2:col15', 'Luo_2024_table_4:row3:col3', 'Luo_2024_table_4:row3:col4', 'Luo_2024_table_4:row3:col5', 'Luo_2024_table_4:row3:col6', 'Luo_2024_table_4:row3:col7', 'Luo_2024_table_4:row3:col8', 'Luo_2024_table_4:row3:col10', 'Luo_2024_table_4:row3:col11', 'Luo_2024_table_4:row3:col12', 'Luo_2024_table_4:row3:col13', 'Luo_2024_table_4:row3:col14', 'Luo_2024_table_4:row3:col15', 'Luo_2024_table_4:row4:col4', 'Luo_2024_table_4:row4:col5', 'Luo_2024_table_4:row4:col7', 'Luo_2024_table_4:row4:col8', 'Luo_2024_table_4:row4:col11', 'Luo_2024_table_4:row4:col12', 'Luo_2024_table_4:row4:col14', 'Luo_2024_table_4:row4:col15', 'Luo_2024_table_5:row2:col3', 'Luo_2024_table_5:row2:col4', 'Luo_2024_table_5:row2:col6', 'Luo_2024_table_5:row2:col8', 'Luo_2024_table_5:row2:col9', 'Luo_2024_table_5:row2:col10', 'Luo_2024_table_5:row2:col12', 'Luo_2024_table_5:row3:col3', 'Luo_2024_table_5:row3:col4', 'Luo_2024_table_5:row3:col5', 'Luo_2024_table_5:row3:col6', 'Luo_2024_table_5:row3:col8', 'Luo_2024_table_5:row3:col9', 'Luo_2024_table_5:row3:col10', 'Luo_2024_table_5:row3:col11', 'Luo_2024_table_5:row3:col12', 'Luo_2024_table_5:row4:col3', 'Luo_2024_table_5:row4:col4', 'Luo_2024_table_5:row4:col6', 'Luo_2024_table_5:row4:col8', 'Luo_2024_table_5:row4:col9', 'Luo_2024_table_5:row4:col10', 'Luo_2024_table_5:row4:col12', 'Luo_2024_table_6:row2:col3', 'Luo_2024_table_6:row2:col4', 'Luo_2024_table_6:row2:col5', 'Luo_2024_table_6:row2:col6', 'Luo_2024_table_6:row2:col7', 'Luo_2024_table_6:row2:col10', 'Luo_2024_table_6:row2:col11', 'Luo_2024_table_6:row2:col12', 'Luo_2024_table_6:row2:col13', 'Luo_2024_table_6:row2:col14', 'Luo_2024_table_6:row2:col15', 'Luo_2024_table_6:row2:col16', 'Luo_2024_table_6:row2:col17', 'Luo_2024_table_6:row2:col18', 'Luo_2024_table_6:row2:col19', 'Luo_2024_table_6:row3:col3', 'Luo_2024_table_6:row3:col4', 'Luo_2024_table_6:row3:col5', 'Luo_2024_table_6:row3:col6', 'Luo_2024_table_6:row3:col7', 'Luo_2024_table_6:row3:col9', 'Luo_2024_table_6:row3:col10', 'Luo_2024_table_6:row3:col11', 'Luo_2024_table_6:row3:col12', 'Luo_2024_table_6:row3:col13', 'Luo_2024_table_6:row3:col14', 'Luo_2024_table_6:row3:col15', 'Luo_2024_table_6:row3:col16', 'Luo_2024_table_6:row3:col17', 'Luo_2024_table_6:row3:col18', 'Luo_2024_table_6:row3:col19', 'Luo_2024_table_6:row4:col3', 'Luo_2024_table_6:row4:col4', 'Luo_2024_table_6:row4:col5', 'Luo_2024_table_6:row4:col6', 'Luo_2024_table_6:row4:col7', 'Luo_2024_table_6:row4:col10', 'Luo_2024_table_6:row4:col11', 'Luo_2024_table_6:row4:col12', 'Luo_2024_table_6:row4:col13', 'Luo_2024_table_6:row4:col14', 'Luo_2024_table_6:row4:col15', 'Luo_2024_table_6:row4:col16', 'Luo_2024_table_6:row4:col17', 'Luo_2024_table_6:row4:col18', 'Luo_2024_table_6:row4:col19'] |
| C8_topology | fail |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Btemocapril%5D%20Temocapril_Luo2024_reference&body=Drug%3A%20temocapril%0ARecord%3A%20Temocapril_Luo2024_reference%0APaper%3A%20Luo_2024%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_temocapril/Temocapril_Luo2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 07:35 UTC</sub>
