<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B01A&quot;,&quot;href&quot;:&quot;atc/B01A.md&quot;},{&quot;label&quot;:&quot;dabigatran etexilate&quot;,&quot;href&quot;:&quot;drugs/drug_dabigatran_etexilate/&quot;},{&quot;label&quot;:&quot;Kong_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;DabigatranEtexilate_Kong2025_reference&quot;,&quot;label&quot;:&quot;Kong_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Liesenfeld_2003_PAGE_ECT&quot;,&quot;label&quot;:&quot;Liesenfeld_2003_PAGE \u00b7 ECT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dabigatran_etexilate/pd_Liesenfeld_2003_PAGE_ECT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Liesenfeld_2003_PAGE_aPTT&quot;,&quot;label&quot;:&quot;Liesenfeld_2003_PAGE \u00b7 aPTT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dabigatran_etexilate/pd_Liesenfeld_2003_PAGE_aPTT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Liesenfeld_2006_ECT&quot;,&quot;label&quot;:&quot;Liesenfeld_2006 \u00b7 ECT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dabigatran_etexilate/pd_Liesenfeld_2006_ECT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Liesenfeld_2006_aPTT&quot;,&quot;label&quot;:&quot;Liesenfeld_2006 \u00b7 aPTT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dabigatran_etexilate/pd_Liesenfeld_2006_aPTT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# dabigatran etexilate — `DabigatranEtexilate_Kong2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="dabigatran etexilate" model-id="DabigatranEtexilate_Kong2025_reference" status="needs_review" stale="false" population="healthy volunteers and ESRD patients" measured-compound="dabigatran etexilate" parameterization="apparent" topology="2C"></div>

## Citation
Kong W, Pan Y, Wu Y, Hu Y, Jiang Z, Tian X et al. Microdose Cocktail Study Reveals the Activity and Key Influencing Factors of OATP1B, P-Gp, BCRP, and CYP3A in End-Stage Renal Disease Patients. Clinical pharmacology and therapeutics 117(5):1303–1312 (2025).
  ·  DOI: [10.1002/cpt.3546](https://doi.org/10.1002/cpt.3546)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers and ESRD patients · condition end-stage renal disease · age group adult.

**Dosing:** 0.01, 0.05, 0.1, 0.375 mg, oral, single.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference.svg" alt="DabigatranEtexilate_Kong2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_dabigatran_etexilate cl_f_dabigatran_etexilate v1_f_dabigatran_etexilate v2_f_dabigatran_etexilate q_f_dabigatran_etexilate"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| k a | kabs | 7.53 | 1/h | 19.8 | 21.5 (56.0% RSE) |
| CL/F | CL/F | 363 | L/h | 4.50 | 9.60 (37.6% RSE) |
| V c/F | V1/F | 835 | L | 7.00 | 25.9 (29.0% RSE) |
| V p/F | V2/F | 5830 | L | 9.90 | 86.0 (40.9% RSE) |
| Q/F | Q/F | 3920 | L/h | 0 | 7.60 (None% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — dabigatran etexilate: kabs 7.53 1/h, CL/F 363 L/h, V1/F 835 L, V2/F 5.83e+03 L, Q/F 3.92e+03 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has dabigatran etexilate, the second reading unknown; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| k a | `Q49` · kabs | 7.53 | 1/h | 0.002092 | 1/s | 1/h | 19.8 | space_fold (0.95) | cpt3546-tbl-0003:row2:col1, cpt3546-tbl-0003:row10:col1, cpt3546-tbl-0003:row10:col2, cpt3546-tbl-0003:row17:col1, cpt3546-tbl-0003:row17:col2, cpt3546-tbl-0003:row17:col4, cpt3546-tbl-0003:row25:col1, cpt3546-tbl-0003:row32:col1, cpt3546-tbl-0003:row32:col2 | 21.5 (56.0% RSE) |
| CL/F | `Q27` · CL/F | 363 | L/h | 0.0001008 | m3/s | L/h | 4.50 | exact (1) | cpt3546-tbl-0003:row3:col2, cpt3546-tbl-0003:row11:col2, cpt3546-tbl-0003:row18:col2, cpt3546-tbl-0003:row26:col2, cpt3546-tbl-0003:row33:col2 | 9.60 (37.6% RSE) |
| V c/F | `Q290` · V1/F | 835 | L | 0.835 | m3 | L | 7.00 | space_fold (0.95) | cpt3546-tbl-0003:row6:col2, cpt3546-tbl-0003:row13:col2, cpt3546-tbl-0003:row20:col2, cpt3546-tbl-0003:row28:col2, cpt3546-tbl-0003:row34:col2 | 25.9 (29.0% RSE) |
| V p/F | `Q82` · V2/F | 5830 | L | 5.83 | m3 | L | 9.90 | space_fold (0.95) | cpt3546-tbl-0003:row7:col2, cpt3546-tbl-0003:row14:col2, cpt3546-tbl-0003:row22:col2, cpt3546-tbl-0003:row29:col2, cpt3546-tbl-0003:row35:col2 | 86.0 (40.9% RSE) |
| Q/F | `Q69` · Q/F | 3920 | L/h | 0.001089 | m3/s | L/h | 0 | exact (1) | cpt3546-tbl-0003:row8:col2, cpt3546-tbl-0003:row15:col2, cpt3546-tbl-0003:row23:col2, cpt3546-tbl-0003:row30:col2, cpt3546-tbl-0003:row36:col2 | 7.60 (None% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'CL/F' routed out of structural estimates ('IIV% (RSE%)')
- table section iiv: 'Q/F' routed out of structural estimates ('IIV% (RSE%)')
- table section iiv: 'k a' routed out of structural estimates ('IIV% (RSE%)')
- table section iiv: 'V c/F' routed out of structural estimates ('IIV% (RSE%)')
- table section iiv: 'V p/F' routed out of structural estimates ('IIV% (RSE%)')
- column 'unit' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'DISPTV on CL/F' — extend the ontology if this is a real PK parameter (source ['cpt3546-tbl-0003:row4:col2'])
- dropped unlinked row (NIL): 'Veil on CL/F' — extend the ontology if this is a real PK parameter (source ['cpt3546-tbl-0003:row5:col2'])
- dropped duplicate Q27 ('DISDZB on CL/F', value '-0.869') — already have one for this compound
- dropped unlinked row (NIL): 'Clos on CL/F' — extend the ontology if this is a real PK parameter (source ['cpt3546-tbl-0003:row19:col2'])
- dropped unlinked row (NIL): 'ALB on V c/F' — extend the ontology if this is a real PK parameter (source ['cpt3546-tbl-0003:row21:col2'])
- dropped duplicate Q27 ('DISMDZ on CL/F', value '0.94') — already have one for this compound
- implicit units: 'k a' → 1/h (from the popPK convention: 'First-order absorption rate constants (ka) are conventionally expressed in reciprocal time units. In population PK model')
- implicit units: 'CL/F' → L/h (from the popPK convention: 'Clearance (CL/F) is conventionally expressed in volume per time. In population PK studies for small molecules, L/h is th')
- implicit units: 'V c/F' → L (from the popPK convention: 'Volume of distribution (Vc/F) is conventionally expressed in volume. L is the standard unit in population PK for total b')
- implicit units: 'V p/F' → L (from the popPK convention: 'Volume of distribution (Vp/F) is conventionally expressed in volume. L is the standard unit in population PK. The value ')
- implicit units: 'Q/F' → L/h (from the popPK convention: 'Inter-compartmental clearance (Q/F) is conventionally expressed in volume per time, analogous to total clearance. L/h is')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=dabigatran etexilate
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell cpt3546-tbl-0003:row2:col2 = '18 (NA)'
- unparsed cell cpt3546-tbl-0003:row2:col4 = '18 (18, 18)'
- unparsed cell cpt3546-tbl-0003:row3:col4 = '17 (15, 18)'
- unparsed cell cpt3546-tbl-0003:row4:col4 = '−0.37 (−0.47, −0.29)'
- unparsed cell cpt3546-tbl-0003:row5:col4 = '−0.79 (−1.2, −0.14)'
- unparsed cell cpt3546-tbl-0003:row6:col4 = '25 (22, 29)'
- unparsed cell cpt3546-tbl-0003:row7:col4 = '78 (65, 87)'
- unparsed cell cpt3546-tbl-0003:row8:col4 = '8.1 (6.6, 9.4)'
- unparsed cell cpt3546-tbl-0003:row10:col4 = '1.0 (0.51, 1.93)'
- unparsed cell cpt3546-tbl-0003:row11:col4 = '145 (128, 165)'
- unparsed cell cpt3546-tbl-0003:row12:col4 = '−0.86 (−0.91, −0.82)'
- unparsed cell cpt3546-tbl-0003:row13:col4 = '656 (372, 1,215)'
- unparsed cell cpt3546-tbl-0003:row14:col4 = '528 (129, 728)'
- unparsed cell cpt3546-tbl-0003:row15:col4 = '107 (32, 153)'
- unparsed cell cpt3546-tbl-0003:row18:col4 = '48 (29, 57)'
- unparsed cell cpt3546-tbl-0003:row19:col4 = '−2.9 (−4.8, −1.7)'
- unparsed cell cpt3546-tbl-0003:row20:col4 = '282 (197, 382)'
- unparsed cell cpt3546-tbl-0003:row21:col4 = '−6.6 (−8.0, −4.9)'
- unparsed cell cpt3546-tbl-0003:row22:col4 = '2,407 (1,893, 3,589)'
- unparsed cell cpt3546-tbl-0003:row23:col4 = '45 (35, 62)'
- unparsed cell cpt3546-tbl-0003:row25:col2 = '13 (NA)'
- unparsed cell cpt3546-tbl-0003:row25:col4 = '13 (13, 13)'
- unparsed cell cpt3546-tbl-0003:row26:col4 = '68 (52, 84)'
- unparsed cell cpt3546-tbl-0003:row27:col4 = '0.96 (0.20, 1.68)'
- unparsed cell cpt3546-tbl-0003:row28:col4 = '188 (137, 252)'
- unparsed cell cpt3546-tbl-0003:row29:col4 = '358 (86, 580)'
- unparsed cell cpt3546-tbl-0003:row30:col4 = '36 (24, 45)'
- unparsed cell cpt3546-tbl-0003:row32:col4 = '22 (−36, 57)'
- unparsed cell cpt3546-tbl-0003:row33:col4 = '356 (280, 458)'
- unparsed cell cpt3546-tbl-0003:row34:col4 = '821 (226, 1,930)'
- unparsed cell cpt3546-tbl-0003:row35:col4 = '5,971 (4,228, 7,339)'
- unparsed cell cpt3546-tbl-0003:row36:col4 = '3,302 (2,185, 5,013)'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (5/20 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['dabigatran etexilate', 'dabigatran', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[alb on v c/f]` |  | -6.42 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auclast]` |  | 0.10 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clos on cl/f]` |  | -3.26 | only_one_extracted |
| `gpt-oss-120b` | `parameters[disdzb on cl/f]` |  | -0.869 | only_one_extracted |
| `gpt-oss-120b` | `parameters[dismdz on cl/f]` |  | 0.94 | only_one_extracted |
| `gpt-oss-120b` | `parameters[disptv on cl/f]` |  | -0.381 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` | 3920 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` |  | 3920 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v c/f]` | 835 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v c/f]` |  | 835 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v p/f]` | 5830 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v p/f]` |  | 5830 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | dabigatran etexilate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | dabigatran etexilate | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cpt3546-tbl-0003:row3:col2', 'cpt3546-tbl-0003:row11:col2', 'cpt3546-tbl-0003:row18:col2', 'cpt3546-tbl-0003:row26:col2', 'cpt3546-tbl-0003:row33:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['cpt3546-tbl-0003:row6:col2', 'cpt3546-tbl-0003:row13:col2', 'cpt3546-tbl-0003:row20:col2', 'cpt3546-tbl-0003:row28:col2', 'cpt3546-tbl-0003:row34:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cpt3546-tbl-0003:row2:col1', 'cpt3546-tbl-0003:row10:col1', 'cpt3546-tbl-0003:row10:col2', 'cpt3546-tbl-0003:row17:col1', 'cpt3546-tbl-0003:row17:col2', 'cpt3546-tbl-0003:row17:col4', 'cpt3546-tbl-0003:row25:col1', 'cpt3546-tbl-0003:row32:col1', 'cpt3546-tbl-0003:row32:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['cpt3546-tbl-0003:row8:col2', 'cpt3546-tbl-0003:row15:col2', 'cpt3546-tbl-0003:row23:col2', 'cpt3546-tbl-0003:row30:col2', 'cpt3546-tbl-0003:row36:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['cpt3546-tbl-0003:row7:col2', 'cpt3546-tbl-0003:row14:col2', 'cpt3546-tbl-0003:row22:col2', 'cpt3546-tbl-0003:row29:col2', 'cpt3546-tbl-0003:row35:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 363 L/h | ['cpt3546-tbl-0003:row3:col2', 'cpt3546-tbl-0003:row11:col2', 'cpt3546-tbl-0003:row18:col2', 'cpt3546-tbl-0003:row26:col2', 'cpt3546-tbl-0003:row33:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 835 L | ['cpt3546-tbl-0003:row6:col2', 'cpt3546-tbl-0003:row13:col2', 'cpt3546-tbl-0003:row20:col2', 'cpt3546-tbl-0003:row28:col2', 'cpt3546-tbl-0003:row34:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 5.83e+03 L | ['cpt3546-tbl-0003:row7:col2', 'cpt3546-tbl-0003:row14:col2', 'cpt3546-tbl-0003:row22:col2', 'cpt3546-tbl-0003:row29:col2', 'cpt3546-tbl-0003:row35:col2'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=dabigatran etexilate) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.25 (5 of 20 compared fields agree, 12 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.25 | cross-check contradicted by a second reader: verdict disputed; agreement 0.25 (5 of 20 compared fields agree, 12 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_modelica.zip" download>DabigatranEtexilate_Kong2025_reference_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_fmi.zip" download>DabigatranEtexilate_Kong2025_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_matlab.zip" download>DabigatranEtexilate_Kong2025_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_matlab_simbio.zip" download>DabigatranEtexilate_Kong2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_sbml.zip" download>DabigatranEtexilate_Kong2025_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_cellml.zip" download>DabigatranEtexilate_Kong2025_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_nlmixr2.zip" download>DabigatranEtexilate_Kong2025_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.6277 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-08 | kg |
| input | model | `Cl` | 0.0001008 | m3/s |
| input | model | `VdPerKg` | 0.01193 | m3/kg |
| input | model | `VdpPerKg` | 0.08329 | m3/kg |
| input | model | `k12` | 0.001089 | m3/s |
| input | model | `k21` | 0.001089 | m3/s |
| input | model | `ka` | 0.002092 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kong W, Pan Y, Wu Y, Hu Y, Jiang Z, Tian X et al. Microdose Cocktail Study Reveals the Activity and Key Influencing Factors of OATP1B, P-Gp, BCRP, and CYP3A in End-Stage Renal Disease Patients. Clinical pharmacology and therapeutics 117(5):1303–1312 (2025). [doi:10.1002/cpt.3546](https://doi.org/10.1002/cpt.3546)

**This record:** Pharmacolibrary, model `DabigatranEtexilate_Kong2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference>

```bibtex
@misc{pharmacolibrary_DabigatranEtexilateKong2025reference,
  title  = {{Pharmacolibrary model DabigatranEtexilate_Kong2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference},
  note   = {Parameters from doi:10.1002/cpt.3546},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 0.01 mg, single dose, first-order absorption (ka 7.53 /h, F 1). Doses in the paper: 0.01, 0.05, 0.1, 0.375 mg.

<dbs-fmusim paramsurl="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_dabigatran_etexilate/DabigatranEtexilate_Kong2025_reference/DabigatranEtexilate_Kong2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `DabigatranEtexilate_Kong2025_reference_params.json` · controls `DabigatranEtexilate_Kong2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdabigatran_etexilate%5D%20DabigatranEtexilate_Kong2025_reference&amp;body=Drug%3A%20dabigatran_etexilate%0ARecord%3A%20DabigatranEtexilate_Kong2025_reference%0APaper%3A%20Kong_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dabigatran_etexilate%2FDabigatranEtexilate_Kong2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-13 12:27 UTC</sub>
