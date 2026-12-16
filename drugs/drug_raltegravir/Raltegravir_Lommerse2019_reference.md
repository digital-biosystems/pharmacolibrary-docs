<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;raltegravir&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/&quot;},{&quot;label&quot;:&quot;Lommerse_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Raltegravir_ArabAlameddine2012_nlmixr2lib&quot;,&quot;label&quot;:&quot;ArabAlameddine_2012_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_ArabAlameddine2012_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Gurjar2023_reference&quot;,&quot;label&quot;:&quot;Gurjar_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Gurjar2023_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Gurjar2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Gurjar_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Gurjar2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Raltegravir_Lommerse2019_reference&quot;,&quot;label&quot;:&quot;Lommerse_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Raltegravir_Narongchartsopon2024_reference&quot;,&quot;label&quot;:&quot;Narongchartsopon_2024_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_raltegravir/Raltegravir_Narongchartsopon2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# raltegravir — `Raltegravir_Lommerse2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T3_topology_template; x1_cross_check.

<div class="pk-model-meta" hidden drug="raltegravir" model-id="Raltegravir_Lommerse2019_reference" status="needs_review" stale="false" population="mothers and neonates with in utero raltegravir exposure" measured-compound="raltegravir" parameterization="mechanistic" topology="1C"></div>

## Citation
Lommerse J, Clarke D, Kerbusch T, Merdjan H, Witjes H, Teppler H et al. Maternal-Neonatal Raltegravir Population Pharmacokinetics Modeling: Implications for Initial Neonatal Dosing. CPT: pharmacometrics & systems pharmacology 8(9):643–653 (2019).
  ·  DOI: [10.1002/psp4.12443](https://doi.org/10.1002/psp4.12443)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** mothers and neonates with in utero raltegravir exposure · condition HIV-1 exposure (pregnant women and neonates) · age group neonate.

**Dosing:** 105, 210, 420 mg, oral, multiple, every 12 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference.svg" alt="Raltegravir_Lommerse2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v2_raltegravir v3_raltegravir cl_raltegravir q_raltegravir kabs_raltegravir fab_raltegravir"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| V2 | V2 | 7.04 | L |  |
| V3 | V3 | 10.3 | L |  |
| CLmax | CL | 9.44 | L/h | 0.33 (None% RSE) |
| Q | Q | 0.786 | L/h |  |
| KAmax | kabs | 0.43 | 1/h | 0.196 (None% RSE) |
| F | Fab | 0.517 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Lommerse_2019_raltegravir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Lommerse_2019_raltegravir.R) (commit `2a61de6bd8`), imported as [`Raltegravir_Lommerse2019_nlmixr2lib`](drugs/drug_raltegravir/Raltegravir_Lommerse2019_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 9.44 L/h | — | — | pipeline only |
| V1 | 7.04 L | — | — | pipeline only |
| Q | 0.786 L/h | — | — | pipeline only |
| V2 | 10.3 L | — | — | pipeline only |
| ka | 0.43 1/h | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.167). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T3_topology_template; x1_cross_check.**

Extracted — raltegravir: V2 7.04 L, V3 10.3 L, CL 9.44 L/h, Q 0.786 L/h, kabs 0.43 1/h, Fab 0.517.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has raltegravir, the second reading unknown; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| V2 | `Q64` · V2 | 7.04 | L | 0.00704 | m3 | L | exact (1) | psp412443-tbl-0002:row3:col2, psp412443-tbl-0002:row3:col3, psp412443-tbl-0002:row3:col4, psp412443-tbl-0002:row3:col5, psp412443-tbl-0002:row3:col6, psp412443-tbl-0002:row3:col7 |  |
| V3 | `Q77` · V3 | 10.3 | L | 0.0103 | m3 | L | exact (1) | psp412443-tbl-0002:row4:col2, psp412443-tbl-0002:row4:col3, psp412443-tbl-0002:row4:col4, psp412443-tbl-0002:row4:col5, psp412443-tbl-0002:row4:col6, psp412443-tbl-0002:row4:col7 |  |
| CLmax | `Q22` · CL | 9.44 | L/h | 2.622e-06 | m3/s | L/h | llm (0.6) | psp412443-tbl-0002:row5:col2, psp412443-tbl-0002:row5:col3, psp412443-tbl-0002:row5:col4, psp412443-tbl-0002:row5:col5, psp412443-tbl-0002:row5:col6, psp412443-tbl-0002:row5:col7 | 0.33 (None% RSE) |
| Q | `Q30` · Q | 0.786 | L/h | 2.183e-07 | m3/s | L/h | exact (1) | psp412443-tbl-0002:row6:col2, psp412443-tbl-0002:row6:col3, psp412443-tbl-0002:row6:col4, psp412443-tbl-0002:row6:col5, psp412443-tbl-0002:row6:col6, psp412443-tbl-0002:row6:col7 |  |
| KAmax | `Q49` · kabs | 0.43 | 1/h | 0.0001194 | 1/s | 1/h | llm (0.6) | psp412443-tbl-0002:row7:col1, psp412443-tbl-0002:row7:col2, psp412443-tbl-0002:row7:col3, psp412443-tbl-0002:row7:col4, psp412443-tbl-0002:row7:col5, psp412443-tbl-0002:row7:col6, psp412443-tbl-0002:row7:col7 | 0.196 (None% RSE) |
| F | `Q40` · Fab | 0.517 |  |  |  |  | exact (1) | psp412443-tbl-0002:row21:col2, psp412443-tbl-0002:row21:col3, psp412443-tbl-0002:row21:col4, psp412443-tbl-0002:row21:col5, psp412443-tbl-0002:row21:col6, psp412443-tbl-0002:row21:col7 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section residual_error: 'RUV‐prop' routed out of structural estimates ('Residual error')
- table section residual_error: 'RUV‐add' routed out of structural estimates ('Residual error')
- column 'bootstrap result' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'unit' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'raltegravir unexposed and raltegravir exposed' (CL)
- unit_dimension_unknown: 'raltegravir unexposed and raltegravir exposed' (kabs)
- dropped unlinked row (NIL): 'F4 (fixed)' — extend the ontology if this is a real PK parameter (source ['psp412443-tbl-0002:row8:col2', 'psp412443-tbl-0002:row8:col5', 'psp412443-tbl-0002:row8:col6', 'psp412443-tbl-0002:row8:col7'])
- dropped duplicate Q22 ('CLbase', value '0') — already have one for this compound
- dropped duplicate Q22 ('CLtau', value '11.3') — already have one for this compound
- dropped duplicate Q49 ('Kabase', value '0.0915') — already have one for this compound
- dropped unlinked row (NIL): 'Katau' — extend the ontology if this is a real PK parameter (source ['psp412443-tbl-0002:row12:col1', 'psp412443-tbl-0002:row12:col2', 'psp412443-tbl-0002:row12:col3', 'psp412443-tbl-0002:row12:col4', 'psp412443-tbl-0002:row12:col5', 'psp412443-tbl-0002:row12:col6', 'psp412443-tbl-0002:row12:col7'])
- unit_dimension_unknown: 'fixed' (V2)
- dropped duplicate Q64 ('V2 (fixed)', value '3.52') — already have one for this compound
- unit_dimension_unknown: 'fixed' (V3)
- dropped duplicate Q77 ('V3 (fixed)', value '27') — already have one for this compound
- unit_dimension_unknown: 'fixed' (CL)
- dropped duplicate Q22 ('CL (fixed)', value '9.73') — already have one for this compound
- unit_dimension_unknown: 'fixed' (Q)
- dropped duplicate Q30 ('Q (fixed)', value '0.866') — already have one for this compound
- dropped duplicate Q49 ('KA', value '0.175') — already have one for this compound
- NIL: refused to back-fill base 'allometric_exponent' from footnote/prose loose number 25 (source ['psp412443-tbl-0002:footnote']); the table cell was unparseable — needs review
- implicit units: 'V2' → L (from the paper text: '"The estimates of central V and peripheral V of distribution were 7.03 and 10.4 L, respectively."')
- implicit units: 'V3' → L (from the paper text: '"The estimates of central V and peripheral V of distribution were 7.03 and 10.4 L, respectively."')
- implicit units: 'CLmax' → L/h (from the paper text: '"the CL increased ... to an estimated 9.44 L/hour at full maturation"')
- implicit units: 'Q' → L/h (from the popPK convention: 'No unit stated for Q; intercompartmental clearances are conventionally in L/h, consistent with clearances in L/hour in t')
- implicit units: 'KAmax' → 1/h (from the paper text: '"At birth, the estimated KA was 0.0915 hour−1"; absorption rate constants are in 1/h.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=raltegravir
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it
- nonmem_v2_central: 'V2' read as the central volume and 'V3' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.167 (2/12 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` | 0.517 | 0.734 | mismatch |
| `gpt-oss-120b` | `parameters[clmax].value` | 9.44 | 11.8 | mismatch |
| `gpt-oss-120b` | `parameters[f4]` |  | 15.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[f].value` | 0.517 | 0.734 | mismatch |
| `gpt-oss-120b` | `parameters[kamax].value` | 0.43 | 0.875 | mismatch |
| `gpt-oss-120b` | `parameters[q].value` | 0.786 | 1.2 | mismatch |
| `gpt-oss-120b` | `parameters[v2].value` | 7.04 | 9.91 | mismatch |
| `gpt-oss-120b` | `parameters[v3].value` | 10.3 | 13.4 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | raltegravir | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | raltegravir | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C2_base_Q40 | fail | 0.517 | 25 | 48.36 | 0.05 | footnote reference category |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['psp412443-tbl-0002:row5:col2', 'psp412443-tbl-0002:row5:col3', 'psp412443-tbl-0002:row5:col4', 'psp412443-tbl-0002:row5:col5', 'psp412443-tbl-0002:row5:col6', 'psp412443-tbl-0002:row5:col7'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['psp412443-tbl-0002:row6:col2', 'psp412443-tbl-0002:row6:col3', 'psp412443-tbl-0002:row6:col4', 'psp412443-tbl-0002:row6:col5', 'psp412443-tbl-0002:row6:col6', 'psp412443-tbl-0002:row6:col7'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['psp412443-tbl-0002:row7:col1', 'psp412443-tbl-0002:row7:col2', 'psp412443-tbl-0002:row7:col3', 'psp412443-tbl-0002:row7:col4', 'psp412443-tbl-0002:row7:col5', 'psp412443-tbl-0002:row7:col6', 'psp412443-tbl-0002:row7:col7'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['psp412443-tbl-0002:row3:col2', 'psp412443-tbl-0002:row3:col3', 'psp412443-tbl-0002:row3:col4', 'psp412443-tbl-0002:row3:col5', 'psp412443-tbl-0002:row3:col6', 'psp412443-tbl-0002:row3:col7'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  |  |  | ['psp412443-tbl-0002:row4:col2', 'psp412443-tbl-0002:row4:col3', 'psp412443-tbl-0002:row4:col4', 'psp412443-tbl-0002:row4:col5', 'psp412443-tbl-0002:row4:col6', 'psp412443-tbl-0002:row4:col7'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 9.44 |  |  | ['psp412443-tbl-0002:row5:col2', 'psp412443-tbl-0002:row5:col3', 'psp412443-tbl-0002:row5:col4', 'psp412443-tbl-0002:row5:col5', 'psp412443-tbl-0002:row5:col6', 'psp412443-tbl-0002:row5:col7'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 9.44 L/h |  |  | ['psp412443-tbl-0002:row5:col2', 'psp412443-tbl-0002:row5:col3', 'psp412443-tbl-0002:row5:col4', 'psp412443-tbl-0002:row5:col5', 'psp412443-tbl-0002:row5:col6', 'psp412443-tbl-0002:row5:col7'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 7.04 L |  |  | ['psp412443-tbl-0002:row3:col2', 'psp412443-tbl-0002:row3:col3', 'psp412443-tbl-0002:row3:col4', 'psp412443-tbl-0002:row3:col5', 'psp412443-tbl-0002:row3:col6', 'psp412443-tbl-0002:row3:col7'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=raltegravir) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.167 | cross-check contradicted by a second reader: verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_modelica.zip" download>Raltegravir_Lommerse2019_reference_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_fmi.zip" download>Raltegravir_Lommerse2019_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_matlab.zip" download>Raltegravir_Lommerse2019_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_matlab_simbio.zip" download>Raltegravir_Lommerse2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_sbml.zip" download>Raltegravir_Lommerse2019_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_cellml.zip" download>Raltegravir_Lommerse2019_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_nlmixr2.zip" download>Raltegravir_Lommerse2019_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4444 | kg/mol |
| input | dosing | `F` | 0.517 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.000105 | kg |
| input | model | `Cl` | 2.622e-06 | m3/s |
| input | model | `VdPerKg` | 0.0001006 | m3/kg |
| input | model | `VdpPerKg` | 0.0001471 | m3/kg |
| input | model | `k12` | 2.183e-07 | m3/s |
| input | model | `k21` | 2.183e-07 | m3/s |
| input | model | `ka` | 0.0001194 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Lommerse J, Clarke D, Kerbusch T, Merdjan H, Witjes H, Teppler H et al. Maternal-Neonatal Raltegravir Population Pharmacokinetics Modeling: Implications for Initial Neonatal Dosing. CPT: pharmacometrics & systems pharmacology 8(9):643–653 (2019). [doi:10.1002/psp4.12443](https://doi.org/10.1002/psp4.12443)

**This record:** Pharmacolibrary, model `Raltegravir_Lommerse2019_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference>

```bibtex
@misc{pharmacolibrary_RaltegravirLommerse2019reference,
  title  = {{Pharmacolibrary model Raltegravir_Lommerse2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference},
  note   = {Parameters from doi:10.1002/psp4.12443},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 105 mg, single dose, first-order absorption (ka 0.43 /h, F 0.517). Doses in the paper: 105, 210, 420 mg.

<dbs-fmusim paramsurl="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_raltegravir/Raltegravir_Lommerse2019_reference/Raltegravir_Lommerse2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Raltegravir_Lommerse2019_reference_params.json` · controls `Raltegravir_Lommerse2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Braltegravir%5D%20Raltegravir_Lommerse2019_reference&amp;body=Drug%3A%20raltegravir%0ARecord%3A%20Raltegravir_Lommerse2019_reference%0APaper%3A%20Lommerse_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_raltegravir%2FRaltegravir_Lommerse2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 16:27 UTC</sub>
