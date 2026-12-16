<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;temocapril&quot;,&quot;href&quot;:&quot;drugs/drug_temocapril/&quot;},{&quot;label&quot;:&quot;Luo_2024 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# temocapril — `Temocapril_Luo2024_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> No volume or clearance — not a compartmental population PK model; c8 unreachable/orphan compartment or unlinked metabolite.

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
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_enalapril auct_temocapril_and_temocaprilat cmax_enalapril cmax_temocapril_and_temocaprilat auct_benazepril cmax_benazepril auct_cilazapril cmax_cilazapril"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0–t (μg × h/mL) | AUCt | 0.1229 | μg × h/mL |
| AUC0–t (μg × h/mL) | AUCt | 0.1600 | μg × h/mL |
| Cmax (ng/mL) | Cmax | 66.9 | ng/mL |
| Cmax (ng/mL) | Cmax | 72.1 | ng/mL |
| AUC0–t (μg × h/mL) | AUCt | 0.1390 | μg × h/mL |
| Cmax (ng/mL) | Cmax | 139.139 | ng/mL |
| AUC0–t (μg × h/mL) | AUCt | 0.0998 | μg × h/mL |
| Cmax (ng/mL) | Cmax | 33.9 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_temocapril/Temocapril_Luo2024_reference/Temocapril_Luo2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.059). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No volume or clearance — not a compartmental population PK model; c8 unreachable/orphan compartment or unlinked metabolite.**

The paper reports no distribution volume and no clearance or elimination rate; it is an exposure/outcome paper. Extracted — enalapril: AUCt 0.123 μg × h/mL, Cmax 66.9 ng/mL; temocapril: AUCt 0.16 μg × h/mL, Cmax 72.1 ng/mL; benazepril: AUCt 0.139 μg × h/mL, Cmax 139 ng/mL; cilazapril: AUCt 0.0998 μg × h/mL, Cmax 33.9 ng/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has temocapril hydrochloride, the second reading temocapril; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0–t (μg × h/mL) | `Q19` · AUCt | 0.1229 | μg × h/mL | 0.4424 | kg*s/m3 | (h·µg)/ml | exact (1) | Luo_2024_table_4:row2:col2, Luo_2024_table_4:row2:col9, Luo_2024_table_4:row3:col2, Luo_2024_table_4:row3:col9, Luo_2024_table_4:row4:col2, Luo_2024_table_4:row4:col9 |
| AUC0–t (μg × h/mL) | `Q19` · AUCt | 0.1600 | μg × h/mL | 0.576 | kg*s/m3 | (h·µg)/ml | exact (1) | Luo_2024_table_4:row2:col4, Luo_2024_table_4:row2:col5, Luo_2024_table_4:row2:col7, Luo_2024_table_4:row2:col8, Luo_2024_table_4:row2:col11, Luo_2024_table_4:row2:col12, Luo_2024_table_4:row2:col14, Luo_2024_table_4:row2:col15, Luo_2024_table_4:row3:col3, Luo_2024_table_4:row3:col4, Luo_2024_table_4:row3:col5, Luo_2024_table_4:row3:col6, Luo_2024_table_4:row3:col7, Luo_2024_table_4:row3:col8, Luo_2024_table_4:row3:col10, Luo_2024_table_4:row3:col11, Luo_2024_table_4:row3:col12, Luo_2024_table_4:row3:col13, Luo_2024_table_4:row3:col14, Luo_2024_table_4:row3:col15, Luo_2024_table_4:row4:col4, Luo_2024_table_4:row4:col5, Luo_2024_table_4:row4:col7, Luo_2024_table_4:row4:col8, Luo_2024_table_4:row4:col11, Luo_2024_table_4:row4:col12, Luo_2024_table_4:row4:col14, Luo_2024_table_4:row4:col15, Luo_2024_table_5:row2:col3, Luo_2024_table_5:row2:col4, Luo_2024_table_5:row2:col6, Luo_2024_table_5:row2:col8, Luo_2024_table_5:row2:col9, Luo_2024_table_5:row2:col10, Luo_2024_table_5:row2:col12, Luo_2024_table_5:row3:col3, Luo_2024_table_5:row3:col4, Luo_2024_table_5:row3:col5, Luo_2024_table_5:row3:col6, Luo_2024_table_5:row3:col8, Luo_2024_table_5:row3:col9, Luo_2024_table_5:row3:col10, Luo_2024_table_5:row3:col11, Luo_2024_table_5:row3:col12, Luo_2024_table_5:row4:col3, Luo_2024_table_5:row4:col4, Luo_2024_table_5:row4:col6, Luo_2024_table_5:row4:col8, Luo_2024_table_5:row4:col9, Luo_2024_table_5:row4:col10, Luo_2024_table_5:row4:col12, Luo_2024_table_6:row2:col3, Luo_2024_table_6:row2:col4, Luo_2024_table_6:row2:col5, Luo_2024_table_6:row2:col6, Luo_2024_table_6:row2:col7, Luo_2024_table_6:row2:col10, Luo_2024_table_6:row2:col11, Luo_2024_table_6:row2:col12, Luo_2024_table_6:row2:col13, Luo_2024_table_6:row2:col14, Luo_2024_table_6:row2:col15, Luo_2024_table_6:row2:col16, Luo_2024_table_6:row2:col17, Luo_2024_table_6:row2:col18, Luo_2024_table_6:row2:col19, Luo_2024_table_6:row3:col3, Luo_2024_table_6:row3:col4, Luo_2024_table_6:row3:col5, Luo_2024_table_6:row3:col6, Luo_2024_table_6:row3:col7, Luo_2024_table_6:row3:col9, Luo_2024_table_6:row3:col10, Luo_2024_table_6:row3:col11, Luo_2024_table_6:row3:col12, Luo_2024_table_6:row3:col13, Luo_2024_table_6:row3:col14, Luo_2024_table_6:row3:col15, Luo_2024_table_6:row3:col16, Luo_2024_table_6:row3:col17, Luo_2024_table_6:row3:col18, Luo_2024_table_6:row3:col19, Luo_2024_table_6:row4:col3, Luo_2024_table_6:row4:col4, Luo_2024_table_6:row4:col5, Luo_2024_table_6:row4:col6, Luo_2024_table_6:row4:col7, Luo_2024_table_6:row4:col10, Luo_2024_table_6:row4:col11, Luo_2024_table_6:row4:col12, Luo_2024_table_6:row4:col13, Luo_2024_table_6:row4:col14, Luo_2024_table_6:row4:col15, Luo_2024_table_6:row4:col16, Luo_2024_table_6:row4:col17, Luo_2024_table_6:row4:col18, Luo_2024_table_6:row4:col19 |
| Cmax (ng/mL) | `Q32` · Cmax | 66.9 | ng/mL | 6.69e-05 | kg/m3 | ng/ml | exact (1) | Luo_2024_table_4:row5:col2, Luo_2024_table_4:row5:col9, Luo_2024_table_4:row6:col2, Luo_2024_table_4:row6:col9, Luo_2024_table_4:row7:col2, Luo_2024_table_4:row7:col9 |
| Cmax (ng/mL) | `Q32` · Cmax | 72.1 | ng/mL | 7.21e-05 | kg/m3 | ng/ml | exact (1) | Luo_2024_table_4:row5:col4, Luo_2024_table_4:row5:col5, Luo_2024_table_4:row5:col7, Luo_2024_table_4:row5:col8, Luo_2024_table_4:row5:col11, Luo_2024_table_4:row5:col12, Luo_2024_table_4:row5:col14, Luo_2024_table_4:row5:col15, Luo_2024_table_4:row6:col3, Luo_2024_table_4:row6:col4, Luo_2024_table_4:row6:col5, Luo_2024_table_4:row6:col6, Luo_2024_table_4:row6:col7, Luo_2024_table_4:row6:col8, Luo_2024_table_4:row6:col10, Luo_2024_table_4:row6:col11, Luo_2024_table_4:row6:col12, Luo_2024_table_4:row6:col13, Luo_2024_table_4:row6:col14, Luo_2024_table_4:row6:col15, Luo_2024_table_4:row7:col4, Luo_2024_table_4:row7:col5, Luo_2024_table_4:row7:col7, Luo_2024_table_4:row7:col8, Luo_2024_table_4:row7:col11, Luo_2024_table_4:row7:col12, Luo_2024_table_4:row7:col14, Luo_2024_table_4:row7:col15, Luo_2024_table_5:row5:col3, Luo_2024_table_5:row5:col4, Luo_2024_table_5:row5:col5, Luo_2024_table_5:row5:col6, Luo_2024_table_5:row5:col8, Luo_2024_table_5:row5:col9, Luo_2024_table_5:row5:col10, Luo_2024_table_5:row5:col11, Luo_2024_table_5:row5:col12, Luo_2024_table_5:row6:col3, Luo_2024_table_5:row6:col4, Luo_2024_table_5:row6:col5, Luo_2024_table_5:row6:col6, Luo_2024_table_5:row6:col8, Luo_2024_table_5:row6:col9, Luo_2024_table_5:row6:col10, Luo_2024_table_5:row6:col11, Luo_2024_table_5:row6:col12, Luo_2024_table_5:row7:col3, Luo_2024_table_5:row7:col4, Luo_2024_table_5:row7:col5, Luo_2024_table_5:row7:col6, Luo_2024_table_5:row7:col8, Luo_2024_table_5:row7:col9, Luo_2024_table_5:row7:col10, Luo_2024_table_5:row7:col11, Luo_2024_table_5:row7:col12, Luo_2024_table_6:row5:col3, Luo_2024_table_6:row5:col4, Luo_2024_table_6:row5:col5, Luo_2024_table_6:row5:col6, Luo_2024_table_6:row5:col7, Luo_2024_table_6:row5:col9, Luo_2024_table_6:row5:col10, Luo_2024_table_6:row5:col11, Luo_2024_table_6:row5:col12, Luo_2024_table_6:row5:col13, Luo_2024_table_6:row5:col14, Luo_2024_table_6:row5:col15, Luo_2024_table_6:row5:col16, Luo_2024_table_6:row5:col17, Luo_2024_table_6:row5:col18, Luo_2024_table_6:row5:col19, Luo_2024_table_6:row6:col3, Luo_2024_table_6:row6:col4, Luo_2024_table_6:row6:col5, Luo_2024_table_6:row6:col6, Luo_2024_table_6:row6:col7, Luo_2024_table_6:row6:col9, Luo_2024_table_6:row6:col10, Luo_2024_table_6:row6:col11, Luo_2024_table_6:row6:col12, Luo_2024_table_6:row6:col13, Luo_2024_table_6:row6:col14, Luo_2024_table_6:row6:col15, Luo_2024_table_6:row6:col16, Luo_2024_table_6:row6:col17, Luo_2024_table_6:row6:col18, Luo_2024_table_6:row6:col19, Luo_2024_table_6:row7:col3, Luo_2024_table_6:row7:col4, Luo_2024_table_6:row7:col5, Luo_2024_table_6:row7:col6, Luo_2024_table_6:row7:col7, Luo_2024_table_6:row7:col9, Luo_2024_table_6:row7:col10, Luo_2024_table_6:row7:col11, Luo_2024_table_6:row7:col12, Luo_2024_table_6:row7:col13, Luo_2024_table_6:row7:col14, Luo_2024_table_6:row7:col15, Luo_2024_table_6:row7:col16, Luo_2024_table_6:row7:col17, Luo_2024_table_6:row7:col18, Luo_2024_table_6:row7:col19 |
| AUC0–t (μg × h/mL) | `Q19` · AUCt | 0.1390 | μg × h/mL | 0.5004 | kg*s/m3 | (h·µg)/ml | exact (1) | Luo_2024_table_5:row2:col2, Luo_2024_table_5:row2:col7, Luo_2024_table_5:row3:col2, Luo_2024_table_5:row3:col7, Luo_2024_table_5:row4:col2, Luo_2024_table_5:row4:col7 |
| Cmax (ng/mL) | `Q32` · Cmax | 139.139 | ng/mL | 0.0001391 | kg/m3 | ng/ml | exact (1) | Luo_2024_table_5:row5:col2, Luo_2024_table_5:row5:col7, Luo_2024_table_5:row6:col2, Luo_2024_table_5:row6:col7, Luo_2024_table_5:row7:col2, Luo_2024_table_5:row7:col7 |
| AUC0–t (μg × h/mL) | `Q19` · AUCt | 0.0998 | μg × h/mL | 0.3593 | kg*s/m3 | (h·µg)/ml | exact (1) | Luo_2024_table_6:row2:col2, Luo_2024_table_6:row2:col8, Luo_2024_table_6:row3:col2, Luo_2024_table_6:row3:col8, Luo_2024_table_6:row4:col2, Luo_2024_table_6:row4:col8 |
| Cmax (ng/mL) | `Q32` · Cmax | 33.9 | ng/mL | 3.39e-05 | kg/m3 | ng/ml | exact (1) | Luo_2024_table_6:row5:col2, Luo_2024_table_6:row5:col8, Luo_2024_table_6:row6:col2, Luo_2024_table_6:row6:col8, Luo_2024_table_6:row7:col2, Luo_2024_table_6:row7:col8 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| 29 | Q900 | llm |

## Departures & gaps

**Interpretation flags:**
- column 'dose (mg)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '28' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-16-00234-t003:row32:col3'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=temocapril and temocaprilat
- topology: 6 first-order transfer(s) across 15 compounds → general_linear
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=pbpk; 4/4 row label(s) assigned, 0 linked by role
- molar mass: no plausible PubChem entry for 'temocapril and temocaprilat' ('temocapril and temocaprilat') — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'enalaprilat' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'benazeprilat' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'cilazaprilat' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'perindoprilat' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'oseltamivir carboxylate' (LLM) — left in mass units
- molar mass: none found for 'enalaprilat' — its concentrations stay mass-only
- molar mass: none found for 'benazeprilat' — its concentrations stay mass-only
- molar mass: none found for 'cilazaprilat' — its concentrations stay mass-only
- molar mass: none found for 'perindoprilat' — its concentrations stay mass-only
- molar mass: none found for 'oseltamivir carboxylate' — its concentrations stay mass-only
- molar mass: none found for 'temocapril and temocaprilat' — its concentrations stay mass-only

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
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Luo_2024_table_4:row2:col2', 'Luo_2024_table_4:row2:col9', 'Luo_2024_table_4:row3:col2', 'Luo_2024_table_4:row3:col9', 'Luo_2024_table_4:row4:col2', 'Luo_2024_table_4:row4:col9'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Luo_2024_table_4:row2:col4', 'Luo_2024_table_4:row2:col5', 'Luo_2024_table_4:row2:col7', 'Luo_2024_table_4:row2:col8', 'Luo_2024_table_4:row2:col11', 'Luo_2024_table_4:row2:col12', 'Luo_2024_table_4:row2:col14', 'Luo_2024_table_4:row2:col15', 'Luo_2024_table_4:row3:col3', 'Luo_2024_table_4:row3:col4', 'Luo_2024_table_4:row3:col5', 'Luo_2024_table_4:row3:col6', 'Luo_2024_table_4:row3:col7', 'Luo_2024_table_4:row3:col8', 'Luo_2024_table_4:row3:col10', 'Luo_2024_table_4:row3:col11', 'Luo_2024_table_4:row3:col12', 'Luo_2024_table_4:row3:col13', 'Luo_2024_table_4:row3:col14', 'Luo_2024_table_4:row3:col15', 'Luo_2024_table_4:row4:col4', 'Luo_2024_table_4:row4:col5', 'Luo_2024_table_4:row4:col7', 'Luo_2024_table_4:row4:col8', 'Luo_2024_table_4:row4:col11', 'Luo_2024_table_4:row4:col12', 'Luo_2024_table_4:row4:col14', 'Luo_2024_table_4:row4:col15', 'Luo_2024_table_5:row2:col3', 'Luo_2024_table_5:row2:col4', 'Luo_2024_table_5:row2:col6', 'Luo_2024_table_5:row2:col8', 'Luo_2024_table_5:row2:col9', 'Luo_2024_table_5:row2:col10', 'Luo_2024_table_5:row2:col12', 'Luo_2024_table_5:row3:col3', 'Luo_2024_table_5:row3:col4', 'Luo_2024_table_5:row3:col5', 'Luo_2024_table_5:row3:col6', 'Luo_2024_table_5:row3:col8', 'Luo_2024_table_5:row3:col9', 'Luo_2024_table_5:row3:col10', 'Luo_2024_table_5:row3:col11', 'Luo_2024_table_5:row3:col12', 'Luo_2024_table_5:row4:col3', 'Luo_2024_table_5:row4:col4', 'Luo_2024_table_5:row4:col6', 'Luo_2024_table_5:row4:col8', 'Luo_2024_table_5:row4:col9', 'Luo_2024_table_5:row4:col10', 'Luo_2024_table_5:row4:col12', 'Luo_2024_table_6:row2:col3', 'Luo_2024_table_6:row2:col4', 'Luo_2024_table_6:row2:col5', 'Luo_2024_table_6:row2:col6', 'Luo_2024_table_6:row2:col7', 'Luo_2024_table_6:row2:col10', 'Luo_2024_table_6:row2:col11', 'Luo_2024_table_6:row2:col12', 'Luo_2024_table_6:row2:col13', 'Luo_2024_table_6:row2:col14', 'Luo_2024_table_6:row2:col15', 'Luo_2024_table_6:row2:col16', 'Luo_2024_table_6:row2:col17', 'Luo_2024_table_6:row2:col18', 'Luo_2024_table_6:row2:col19', 'Luo_2024_table_6:row3:col3', 'Luo_2024_table_6:row3:col4', 'Luo_2024_table_6:row3:col5', 'Luo_2024_table_6:row3:col6', 'Luo_2024_table_6:row3:col7', 'Luo_2024_table_6:row3:col9', 'Luo_2024_table_6:row3:col10', 'Luo_2024_table_6:row3:col11', 'Luo_2024_table_6:row3:col12', 'Luo_2024_table_6:row3:col13', 'Luo_2024_table_6:row3:col14', 'Luo_2024_table_6:row3:col15', 'Luo_2024_table_6:row3:col16', 'Luo_2024_table_6:row3:col17', 'Luo_2024_table_6:row3:col18', 'Luo_2024_table_6:row3:col19', 'Luo_2024_table_6:row4:col3', 'Luo_2024_table_6:row4:col4', 'Luo_2024_table_6:row4:col5', 'Luo_2024_table_6:row4:col6', 'Luo_2024_table_6:row4:col7', 'Luo_2024_table_6:row4:col10', 'Luo_2024_table_6:row4:col11', 'Luo_2024_table_6:row4:col12', 'Luo_2024_table_6:row4:col13', 'Luo_2024_table_6:row4:col14', 'Luo_2024_table_6:row4:col15', 'Luo_2024_table_6:row4:col16', 'Luo_2024_table_6:row4:col17', 'Luo_2024_table_6:row4:col18', 'Luo_2024_table_6:row4:col19'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Luo_2024_table_5:row2:col2', 'Luo_2024_table_5:row2:col7', 'Luo_2024_table_5:row3:col2', 'Luo_2024_table_5:row3:col7', 'Luo_2024_table_5:row4:col2', 'Luo_2024_table_5:row4:col7'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Luo_2024_table_6:row2:col2', 'Luo_2024_table_6:row2:col8', 'Luo_2024_table_6:row3:col2', 'Luo_2024_table_6:row3:col8', 'Luo_2024_table_6:row4:col2', 'Luo_2024_table_6:row4:col8'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Luo_2024_table_4:row5:col2', 'Luo_2024_table_4:row5:col9', 'Luo_2024_table_4:row6:col2', 'Luo_2024_table_4:row6:col9', 'Luo_2024_table_4:row7:col2', 'Luo_2024_table_4:row7:col9'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Luo_2024_table_4:row5:col4', 'Luo_2024_table_4:row5:col5', 'Luo_2024_table_4:row5:col7', 'Luo_2024_table_4:row5:col8', 'Luo_2024_table_4:row5:col11', 'Luo_2024_table_4:row5:col12', 'Luo_2024_table_4:row5:col14', 'Luo_2024_table_4:row5:col15', 'Luo_2024_table_4:row6:col3', 'Luo_2024_table_4:row6:col4', 'Luo_2024_table_4:row6:col5', 'Luo_2024_table_4:row6:col6', 'Luo_2024_table_4:row6:col7', 'Luo_2024_table_4:row6:col8', 'Luo_2024_table_4:row6:col10', 'Luo_2024_table_4:row6:col11', 'Luo_2024_table_4:row6:col12', 'Luo_2024_table_4:row6:col13', 'Luo_2024_table_4:row6:col14', 'Luo_2024_table_4:row6:col15', 'Luo_2024_table_4:row7:col4', 'Luo_2024_table_4:row7:col5', 'Luo_2024_table_4:row7:col7', 'Luo_2024_table_4:row7:col8', 'Luo_2024_table_4:row7:col11', 'Luo_2024_table_4:row7:col12', 'Luo_2024_table_4:row7:col14', 'Luo_2024_table_4:row7:col15', 'Luo_2024_table_5:row5:col3', 'Luo_2024_table_5:row5:col4', 'Luo_2024_table_5:row5:col5', 'Luo_2024_table_5:row5:col6', 'Luo_2024_table_5:row5:col8', 'Luo_2024_table_5:row5:col9', 'Luo_2024_table_5:row5:col10', 'Luo_2024_table_5:row5:col11', 'Luo_2024_table_5:row5:col12', 'Luo_2024_table_5:row6:col3', 'Luo_2024_table_5:row6:col4', 'Luo_2024_table_5:row6:col5', 'Luo_2024_table_5:row6:col6', 'Luo_2024_table_5:row6:col8', 'Luo_2024_table_5:row6:col9', 'Luo_2024_table_5:row6:col10', 'Luo_2024_table_5:row6:col11', 'Luo_2024_table_5:row6:col12', 'Luo_2024_table_5:row7:col3', 'Luo_2024_table_5:row7:col4', 'Luo_2024_table_5:row7:col5', 'Luo_2024_table_5:row7:col6', 'Luo_2024_table_5:row7:col8', 'Luo_2024_table_5:row7:col9', 'Luo_2024_table_5:row7:col10', 'Luo_2024_table_5:row7:col11', 'Luo_2024_table_5:row7:col12', 'Luo_2024_table_6:row5:col3', 'Luo_2024_table_6:row5:col4', 'Luo_2024_table_6:row5:col5', 'Luo_2024_table_6:row5:col6', 'Luo_2024_table_6:row5:col7', 'Luo_2024_table_6:row5:col9', 'Luo_2024_table_6:row5:col10', 'Luo_2024_table_6:row5:col11', 'Luo_2024_table_6:row5:col12', 'Luo_2024_table_6:row5:col13', 'Luo_2024_table_6:row5:col14', 'Luo_2024_table_6:row5:col15', 'Luo_2024_table_6:row5:col16', 'Luo_2024_table_6:row5:col17', 'Luo_2024_table_6:row5:col18', 'Luo_2024_table_6:row5:col19', 'Luo_2024_table_6:row6:col3', 'Luo_2024_table_6:row6:col4', 'Luo_2024_table_6:row6:col5', 'Luo_2024_table_6:row6:col6', 'Luo_2024_table_6:row6:col7', 'Luo_2024_table_6:row6:col9', 'Luo_2024_table_6:row6:col10', 'Luo_2024_table_6:row6:col11', 'Luo_2024_table_6:row6:col12', 'Luo_2024_table_6:row6:col13', 'Luo_2024_table_6:row6:col14', 'Luo_2024_table_6:row6:col15', 'Luo_2024_table_6:row6:col16', 'Luo_2024_table_6:row6:col17', 'Luo_2024_table_6:row6:col18', 'Luo_2024_table_6:row6:col19', 'Luo_2024_table_6:row7:col3', 'Luo_2024_table_6:row7:col4', 'Luo_2024_table_6:row7:col5', 'Luo_2024_table_6:row7:col6', 'Luo_2024_table_6:row7:col7', 'Luo_2024_table_6:row7:col9', 'Luo_2024_table_6:row7:col10', 'Luo_2024_table_6:row7:col11', 'Luo_2024_table_6:row7:col12', 'Luo_2024_table_6:row7:col13', 'Luo_2024_table_6:row7:col14', 'Luo_2024_table_6:row7:col15', 'Luo_2024_table_6:row7:col16', 'Luo_2024_table_6:row7:col17', 'Luo_2024_table_6:row7:col18', 'Luo_2024_table_6:row7:col19'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Luo_2024_table_5:row5:col2', 'Luo_2024_table_5:row5:col7', 'Luo_2024_table_5:row6:col2', 'Luo_2024_table_5:row6:col7', 'Luo_2024_table_5:row7:col2', 'Luo_2024_table_5:row7:col7'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Luo_2024_table_6:row5:col2', 'Luo_2024_table_6:row5:col8', 'Luo_2024_table_6:row6:col2', 'Luo_2024_table_6:row6:col8', 'Luo_2024_table_6:row7:col2', 'Luo_2024_table_6:row7:col8'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btemocapril%5D%20Temocapril_Luo2024_reference&amp;body=Drug%3A%20temocapril%0ARecord%3A%20Temocapril_Luo2024_reference%0APaper%3A%20Luo_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_temocapril%2FTemocapril_Luo2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 07:35 UTC</sub>
