<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P01B&quot;,&quot;href&quot;:&quot;atc/P01B.md&quot;},{&quot;label&quot;:&quot;artenimol&quot;,&quot;href&quot;:&quot;drugs/drug_artenimol/&quot;},{&quot;label&quot;:&quot;Kang_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Artenimol_Ding2024_reference&quot;,&quot;label&quot;:&quot;Ding_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_artenimol/Artenimol_Ding2024_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# artenimol — `Artenimol_Kang2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Kabs has no unit.

<div class="pk-model-meta" hidden drug="artenimol" model-id="Artenimol_Kang2024_reference" status="needs_review" stale="false" population="hamsters, rats, and dogs (preclinical allometric scaling to humans)" measured-compound="dihydroartemisinin" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Kang DW, Kim JH, Kim KM, Cho SJ, Choi GW, Cho HY. Inter-Species Pharmacokinetic Modeling and Scaling for Drug Repurposing of Pyronaridine and Artesunate. International journal of molecular sciences 25(13) (2024).
  ·  DOI: [10.3390/ijms25136998](https://doi.org/10.3390/ijms25136998)

## Population and dosing

**Population:** hamsters, rats, and dogs (preclinical allometric scaling to humans) · condition healthy.

**Dosing:** 4200, 6300, 12600, 25200 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed artesunate, measured dihydroartemisinin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CL/F, CLm,norm/F, Q/F, V/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_pyronaridine v_f_pyronaridine cl_f_pyronaridine v2_f_pyronaridine q_f_pyronaridine v_dihydroartemisinin clm_norm_f_dihydroartemisinin kfm_dihydroartemisinin kabs_dihydroartemisinin fab_dihydroartemisinin"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| ka | kabs | 1.54 | 1/h | 24.85 | 0.02 (13.44% RSE) |
| V/F | V/F | 33.03 | L/kg | 14.81 | 1.69 (16.25% RSE) |
| CL/F | CL/F | 13.33 | L/h/kg | 14.61 | 0.04 (28.17% RSE) |
| V2/F | V2/F | 481.05 | L/kg | 21.47 |  |
| CL2/F | Q/F | 82.69 | L/h/kg | 13.45 | 0.18 (0.06% RSE) |
| Vm/(F∙Fm) | V | 0.16 | L/kg | 25.23 |  |
| CLm/(F∙Fm) | CLm,norm/F | 237.25 | L/h/kg | 34.09 |  |
| kenz | kfm | 1.04 | 1/h | 28.48 |  |
| ε (artesunate) | kabs | 35.19 | artesunate | 18.81 |  |
| ε (dihydroartemisinin) | Fab | 194.67 | dihydroartemisinin | 25.47 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_artenimol/Artenimol_Kang2024_reference/Artenimol_Kang2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.727). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Kabs has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (kabs and Fab), so that value has no SI equivalent. Extracted — pyronaridine: kabs 1.54 1/h, V/F 33 L/kg, CL/F 13.3 L/h/kg, V2/F 481 L/kg, Q/F 82.7 L/h/kg; artenimol: V 0.16 L/kg, CLm,norm/F 237 L/h/kg, kfm 1.04 1/h, kabs 35.2 artesunate, Fab 195 dihydroartemisinin.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of ka: this record has none, the second reading 1.54; it also differs on 5 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| ka | `Q49` · kabs | 1.54 | 1/h | 0.0004278 | 1/s | 1/h | 24.85 | exact (1) | ijms-25-06998-t001:row3:col1, ijms-25-06998-t001:row3:col2, ijms-25-06998-t001:row3:col3, ijms-25-06998-t001:row8:col1, ijms-25-06998-t001:row8:col2, ijms-25-06998-t001:row8:col3, ijms-25-06998-t001:row13:col1, ijms-25-06998-t001:row13:col2, ijms-25-06998-t001:row13:col3, ijms-25-06998-t001:row21:col1, ijms-25-06998-t001:row21:col2, ijms-25-06998-t001:row21:col3, ijms-25-06998-t001:row32:col1, ijms-25-06998-t001:row32:col2, ijms-25-06998-t001:row32:col3 | 0.02 (13.44% RSE) |
| V/F | `Q76` · V/F | 33.03 | L/kg | 2.312 | m3 | L | 14.81 | exact (1) | ijms-25-06998-t001:row4:col2, ijms-25-06998-t001:row4:col3, ijms-25-06998-t001:row9:col2, ijms-25-06998-t001:row9:col3, ijms-25-06998-t001:row14:col2, ijms-25-06998-t001:row14:col3, ijms-25-06998-t001:row22:col2, ijms-25-06998-t001:row22:col3, ijms-25-06998-t001:row33:col2, ijms-25-06998-t001:row33:col3 | 1.69 (16.25% RSE) |
| CL/F | `Q27` · CL/F | 13.33 | L/h/kg | 0.0002592 | m3/s | L/h | 14.61 | exact (1) | ijms-25-06998-t001:row5:col2, ijms-25-06998-t001:row5:col3, ijms-25-06998-t001:row10:col2, ijms-25-06998-t001:row10:col3, ijms-25-06998-t001:row16:col2, ijms-25-06998-t001:row16:col3, ijms-25-06998-t001:row23:col2, ijms-25-06998-t001:row23:col3, ijms-25-06998-t001:row35:col2, ijms-25-06998-t001:row35:col3 | 0.04 (28.17% RSE) |
| V2/F | `Q82` · V2/F | 481.05 | L/kg | 33.67 | m3 | L | 21.47 | exact (1) | ijms-25-06998-t001:row15:col2, ijms-25-06998-t001:row15:col3, ijms-25-06998-t001:row34:col2, ijms-25-06998-t001:row34:col3 |  |
| CL2/F | `Q69` · Q/F | 82.69 | L/h/kg | 0.001608 | m3/s | L/h | 13.45 | exact (1) | ijms-25-06998-t001:row17:col2, ijms-25-06998-t001:row17:col3, ijms-25-06998-t001:row36:col2, ijms-25-06998-t001:row36:col3 | 0.18 (0.06% RSE) |
| Vm/(F∙Fm) | `Q61` · V | 0.16 | L/kg | 0.0112 | m3 | L | 25.23 | exact (1) | ijms-25-06998-t001:row24:col2, ijms-25-06998-t001:row24:col3, ijms-25-06998-t001:row37:col2, ijms-25-06998-t001:row37:col3 |  |
| CLm/(F∙Fm) | `Q375` · CLm,norm/F | 237.25 | L/h/kg | 0.004613 | m3/s | L/h | 34.09 | exact (1) | ijms-25-06998-t001:row25:col2, ijms-25-06998-t001:row25:col3, ijms-25-06998-t001:row38:col2, ijms-25-06998-t001:row38:col3 |  |
| kenz | `Q305` · kfm | 1.04 | 1/h | 0.0002889 | 1/s | 1/h | 28.48 | exact (1) | ijms-25-06998-t001:row26:col1, ijms-25-06998-t001:row26:col2, ijms-25-06998-t001:row26:col3, ijms-25-06998-t001:row39:col1, ijms-25-06998-t001:row39:col2, ijms-25-06998-t001:row39:col3 |  |
| ε (artesunate) | `Q49` · kabs | 35.19 | artesunate |  |  | artesunate | 18.81 | llm (0.6) | ijms-25-06998-t001:row29:col2, ijms-25-06998-t001:row29:col3, ijms-25-06998-t001:row42:col2, ijms-25-06998-t001:row42:col3 |  |
| ε (dihydroartemisinin) | `Q40` · Fab | 194.67 | dihydroartemisinin |  |  | d·ihydroartemisinin | 25.47 | llm (0.6) | ijms-25-06998-t001:row30:col2, ijms-25-06998-t001:row30:col3, ijms-25-06998-t001:row43:col2, ijms-25-06998-t001:row43:col3 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ka' routed out of structural estimates ('IIV * (%RSE)')
- table section iiv: 'V/F' routed out of structural estimates ('IIV * (%RSE)')
- table section iiv: 'CL/F' routed out of structural estimates ('IIV * (%RSE)')
- table section iiv: 'CL2/F' routed out of structural estimates ('IIV * (%RSE)')
- table section iiv: 'CLm/(F∙Fm)' routed out of structural estimates ('IIV * (%RSE)')
- table section iiv: 'kenz' routed out of structural estimates ('IIV * (%RSE)')
- table section iiv: '* inter-individual variability (ω)' routed out of structural estimates ('* inter-individual variability (ω); IIVs in hamsters could not be estimated since the naïve-pooled method was used for PK modeling.')
- column 'unit' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- routed 'ε' → Q316 (prop_error) to residual_error — variability estimate, not a structural parameter
- unit_dimension_unknown: 'F∙Fm' (V1)
- unit_dimension_unknown: 'F∙Fm' (CL)
- dropped PD-category row 'Emax' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['ijms-25-06998-t001:row27:col2', 'ijms-25-06998-t001:row27:col3', 'ijms-25-06998-t001:row40:col2', 'ijms-25-06998-t001:row40:col3'])
- dropped PD-category row 'EC50' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['ijms-25-06998-t001:row28:col2', 'ijms-25-06998-t001:row28:col3', 'ijms-25-06998-t001:row41:col2', 'ijms-25-06998-t001:row41:col3'])
- unit_dimension_unknown: 'artesunate' (kabs)
- unit_dimension_unknown: 'dihydroartemisinin' (Fab)
- unit inherited for kabs (Q49): 'artesunate' from a same-Q-code sibling (this row's label had no unit)
- implicit units: 'ka' → 1/h (from the paper text: "Text: 'The ka for artesunate was estimated to be 2.08−1 in hamsters and 1.54 h−1 in rats'")
- implicit units: 'V/F' → L/kg (from the paper text: 'Text reports Vss/F of artesunate as 514.08 L/kg in rats; V/F is a volume parameter in the same per-kg model')
- implicit units: 'CL/F' → L/h/kg (from the paper text: "Text: 'the CL/F of artesunate was estimated to be 3555.94 and 13.33 L/kg in hamsters and rats' (clearance per kg, i.e., ")
- implicit units: 'V2/F' → L/kg (from the paper text: 'Volume of peripheral compartment in the same per-kg parameterization as Vss/F (514.08 L/kg)')
- implicit units: 'CL2/F' → L/h/kg (from the popPK convention: 'Intercompartmental clearance in the same per-kg clearance parameterization as CL/F (13.33 L/h/kg)')
- implicit units: 'Vm/(F∙Fm)' → L/kg (from the paper text: "Text: 'the Vm/(F∙Fm) of dihydroartemisinin was estimated to be 0.02 and 0.16 L/kg in hamsters and rats'")
- implicit units: 'CLm/(F∙Fm)' → L/h/kg (from the paper text: 'Metabolite clearance in the same per-kg parameterization; scaled value 48.68 L/h in rats corresponds to 237.25 in hamste')
- implicit units: 'kenz' → 1/h (from the popPK convention: "First-order rate constant governing metabolite formation; rate constants are in reciprocal time (h−1) per text: 'first-o")
- metabolite dihydroartemisinin: Q22→Q375 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- metabolite volume: 'Vm/(F∙Fm)' Q63→Q61 for dihydroartemisinin — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=dihydroartemisinin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [1]
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 14/14 row label(s) assigned, 66 linked by role; re-tagged parent→pyronaridine ×50, parent→dihydroartemisinin ×28
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.727 (16/22 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ka]` |  | 1.54 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 1.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kenz]` |  | 1.04 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kenz]` | 1.04 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ε]` | 35.19 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ε]` | 194.67 |  | only_one_extracted |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['ijms-25-06998-t001:row5:col2', 'ijms-25-06998-t001:row5:col3', 'ijms-25-06998-t001:row10:col2', 'ijms-25-06998-t001:row10:col3', 'ijms-25-06998-t001:row16:col2', 'ijms-25-06998-t001:row16:col3', 'ijms-25-06998-t001:row23:col2', 'ijms-25-06998-t001:row23:col3', 'ijms-25-06998-t001:row35:col2', 'ijms-25-06998-t001:row35:col3'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['ijms-25-06998-t001:row26:col1', 'ijms-25-06998-t001:row26:col2', 'ijms-25-06998-t001:row26:col3', 'ijms-25-06998-t001:row39:col1', 'ijms-25-06998-t001:row39:col2', 'ijms-25-06998-t001:row39:col3'] |
| C5_dimension_Q375 | pass | [length] ** 3 / [time] |  | ['ijms-25-06998-t001:row25:col2', 'ijms-25-06998-t001:row25:col3', 'ijms-25-06998-t001:row38:col2', 'ijms-25-06998-t001:row38:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['ijms-25-06998-t001:row3:col1', 'ijms-25-06998-t001:row3:col2', 'ijms-25-06998-t001:row3:col3', 'ijms-25-06998-t001:row8:col1', 'ijms-25-06998-t001:row8:col2', 'ijms-25-06998-t001:row8:col3', 'ijms-25-06998-t001:row13:col1', 'ijms-25-06998-t001:row13:col2', 'ijms-25-06998-t001:row13:col3', 'ijms-25-06998-t001:row21:col1', 'ijms-25-06998-t001:row21:col2', 'ijms-25-06998-t001:row21:col3', 'ijms-25-06998-t001:row32:col1', 'ijms-25-06998-t001:row32:col2', 'ijms-25-06998-t001:row32:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['ijms-25-06998-t001:row24:col2', 'ijms-25-06998-t001:row24:col3', 'ijms-25-06998-t001:row37:col2', 'ijms-25-06998-t001:row37:col3'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['ijms-25-06998-t001:row17:col2', 'ijms-25-06998-t001:row17:col3', 'ijms-25-06998-t001:row36:col2', 'ijms-25-06998-t001:row36:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['ijms-25-06998-t001:row4:col2', 'ijms-25-06998-t001:row4:col3', 'ijms-25-06998-t001:row9:col2', 'ijms-25-06998-t001:row9:col3', 'ijms-25-06998-t001:row14:col2', 'ijms-25-06998-t001:row14:col3', 'ijms-25-06998-t001:row22:col2', 'ijms-25-06998-t001:row22:col3', 'ijms-25-06998-t001:row33:col2', 'ijms-25-06998-t001:row33:col3'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['ijms-25-06998-t001:row15:col2', 'ijms-25-06998-t001:row15:col3', 'ijms-25-06998-t001:row34:col2', 'ijms-25-06998-t001:row34:col3'] |
| C5_unit_missing_Q49 | fail | 1 / [time] | artesunate | ['ijms-25-06998-t001:row29:col2', 'ijms-25-06998-t001:row29:col3', 'ijms-25-06998-t001:row42:col2', 'ijms-25-06998-t001:row42:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 933 L/h | ['ijms-25-06998-t001:row5:col2', 'ijms-25-06998-t001:row5:col3', 'ijms-25-06998-t001:row10:col2', 'ijms-25-06998-t001:row10:col3', 'ijms-25-06998-t001:row16:col2', 'ijms-25-06998-t001:row16:col3', 'ijms-25-06998-t001:row23:col2', 'ijms-25-06998-t001:row23:col3', 'ijms-25-06998-t001:row35:col2', 'ijms-25-06998-t001:row35:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 11.2 L | ['ijms-25-06998-t001:row24:col2', 'ijms-25-06998-t001:row24:col3', 'ijms-25-06998-t001:row37:col2', 'ijms-25-06998-t001:row37:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 2.31e+03 L | ['ijms-25-06998-t001:row4:col2', 'ijms-25-06998-t001:row4:col3', 'ijms-25-06998-t001:row9:col2', 'ijms-25-06998-t001:row9:col3', 'ijms-25-06998-t001:row14:col2', 'ijms-25-06998-t001:row14:col3', 'ijms-25-06998-t001:row22:col2', 'ijms-25-06998-t001:row22:col3', 'ijms-25-06998-t001:row33:col2', 'ijms-25-06998-t001:row33:col3'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 3.37e+04 L | ['ijms-25-06998-t001:row15:col2', 'ijms-25-06998-t001:row15:col3', 'ijms-25-06998-t001:row34:col2', 'ijms-25-06998-t001:row34:col3'] |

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
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bartenimol%5D%20Artenimol_Kang2024_reference&body=Drug%3A%20artenimol%0ARecord%3A%20Artenimol_Kang2024_reference%0APaper%3A%20Kang_2024%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_artenimol/Artenimol_Kang2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 06:35 UTC</sub>
