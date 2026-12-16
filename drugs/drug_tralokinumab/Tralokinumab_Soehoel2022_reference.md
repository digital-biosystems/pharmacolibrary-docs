<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;tralokinumab&quot;,&quot;href&quot;:&quot;drugs/drug_tralokinumab/&quot;},{&quot;label&quot;:&quot;Soehoel_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tralokinumab_Soehoel2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Soehoel_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tralokinumab_Soehoel2022_reference&quot;,&quot;label&quot;:&quot;Soehoel_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tralokinumab — `Tralokinumab_Soehoel2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: F">Needs review</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve (some parameters differ)">nlmixr2lib agrees</span>

> The model does not reproduce the paper's nlmixr2lib agreement note; t3_topology_template.

<div class="pk-model-meta" hidden drug="tralokinumab" model-id="Tralokinumab_Soehoel2022_reference" status="needs_review" stale="false" population="adults with atopic dermatitis, asthma, and healthy subjects" measured-compound="tralokinumab" parameterization="mechanistic" topology="1C"></div>

## Citation
Soehoel A, Larsen MS, Timmermann S. Population Pharmacokinetics of Tralokinumab in Adult Subjects With Moderate to Severe Atopic Dermatitis. Clinical pharmacology in drug development 11(8):910–921 (2022).
  ·  DOI: [10.1002/cpdd.1113](https://doi.org/10.1002/cpdd.1113)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with atopic dermatitis, asthma, and healthy subjects · age group adult.

**Dosing:** 45, 150, 300, 600 mg, iv, sc, multiple, every 14 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference.svg" alt="Tralokinumab_Soehoel2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_tralokinumab v2_tralokinumab cl_tralokinumab v3_tralokinumab q_tralokinumab fab_tralokinumab equation_variable_tralokinumab"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| ka (absorption rate constant) | kabs | 0.184 | 1/day | 4 |
| V2 (central volume of distribution) | V2 | 2.71 | L | 7 |
| CL (clearance) | CL | 0.149 | L/day | 5 |
| V3 (peripheral volume of distribution) | V3 | 1.44 | L | 6 |
| Q (intercompartmental clearance) | Q | 0.159 | L/day | 8 |
| F (bioavailability) | Fab | 0.761 | bioavailability | 5 |
| ka ∼ dilution f | equation variable | -0.519 |  | 9 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters in one model only: F

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Soehoel_2022_tralokinumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Soehoel_2022_tralokinumab.R) (commit `2a61de6bd8`), imported as [`Tralokinumab_Soehoel2022_nlmixr2lib`](drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees, with caveats** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); parameters on one side only: F.  
_Cmax and AUC within 2 %, but a parameter differs, is in one model only, or the templates differ. The record can be "Reproduces with caveats"; the caveat names the parameters._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 1.999 | 1.999 | 1 |
| AUC (mg·h/L) | 25.1 | 25.1 | 1 |

<sub>Dose 45 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 0.149 L/day | 0.00620833 L/h | 1 | ✓ |
| V1 | 2.71 L | 2.71 L | 1 | ✓ |
| Q | 0.159 L/day | 0.006625 L/h | 1 | ✓ |
| V2 | 1.44 L | 1.44 L | 1 | ✓ |
| ka | 0.184 1/day | 0.00766667 1/h | 1 | ✓ |
| F | — | 0.761 | — | nlmixr2lib only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: F">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.895). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement note; t3_topology_template.**

Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Fab), so that value has no SI equivalent. Extracted — tralokinumab: kabs 0.184 1/day, V2 2.71 L, CL 0.149 L/day, V3 1.44 L, Q 0.159 L/day, Fab 0.761 bioavailability.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of f ∼ dilution f: this record has none, the second reading 0.354; it also differs on 1 more field. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| ka (absorption rate constant) | `Q49` · kabs | 0.184 | 1/day | 2.13e-06 | 1/s | 1/h | 4 | exact (1) | cpdd1113-tbl-0002:row2:col2, cpdd1113-tbl-0002:row2:col3 |
| V2 (central volume of distribution) | `Q64` · V2 | 2.71 | L | 0.00271 | m3 | L | 7 | exact (1) | cpdd1113-tbl-0002:row3:col2, cpdd1113-tbl-0002:row3:col3 |
| CL (clearance) | `Q22` · CL | 0.149 | L/day | 1.725e-09 | m3/s | L/h | 5 | exact (1) | cpdd1113-tbl-0002:row4:col2, cpdd1113-tbl-0002:row4:col3 |
| V3 (peripheral volume of distribution) | `Q77` · V3 | 1.44 | L | 0.00144 | m3 | L | 6 | exact (1) | cpdd1113-tbl-0002:row5:col2, cpdd1113-tbl-0002:row5:col3 |
| Q (intercompartmental clearance) | `Q30` · Q | 0.159 | L/day | 1.84e-09 | m3/s | L/h | 8 | exact (1) | cpdd1113-tbl-0002:row6:col2, cpdd1113-tbl-0002:row6:col3 |
| F (bioavailability) | `Q40` · Fab | 0.761 | bioavailability |  |  |  | 5 | exact (1) | cpdd1113-tbl-0002:row7:col2, cpdd1113-tbl-0002:row7:col3 |
| ka ∼ dilution f | `Q900` · equation variable | -0.519 |  |  |  |  | 9 | llm_corrected (0.6) | cpdd1113-tbl-0002:row20:col2, cpdd1113-tbl-0002:row20:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- table section iiv: 'IIV on V2' routed out of structural estimates ('IIV d')
- table section iiv: 'IIV on CL' routed out of structural estimates ('IIV d')
- table section iiv: 'IIV on V2:CL' routed out of structural estimates ('IIV d')
- column 'estimate a' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'absorption rate constant' (kabs)
- unit_dimension_unknown: 'central volume of distribution' (V2)
- unit_dimension_unknown: 'clearance' (CL)
- unit_dimension_unknown: 'peripheral volume of distribution' (V3)
- unit_dimension_unknown: 'intercompartmental clearance' (Q)
- dropped unlinked row (NIL): 'V2 and V3 ∼ weight' — extend the ontology if this is a real PK parameter (source ['cpdd1113-tbl-0002:row15:col2', 'cpdd1113-tbl-0002:row15:col3'])
- dropped unlinked row (NIL): 'CL and Q ∼ weight' — extend the ontology if this is a real PK parameter (source ['cpdd1113-tbl-0002:row16:col2', 'cpdd1113-tbl-0002:row16:col3'])
- dropped duplicate Q22 ('CL ∼ non‐ECZTRA trials', value '0.344') — already have one for this compound
- dropped duplicate Q64 ('V2 ∼ non‐ECZTRA trials', value '0.258') — already have one for this compound
- dropped unlinked row (NIL): 'F ∼ dilution f' — extend the ontology if this is a real PK parameter (source ['cpdd1113-tbl-0002:row19:col2', 'cpdd1113-tbl-0002:row19:col3'])
- implicit units: 'ka (absorption rate constant)' → 1/day (from the paper text: "The text states: 'The estimated CL (0.149 L/day), SC bioavailability (76.1%), absorption rate constant (0.184 day) and t")
- implicit units: 'V2 (central volume of distribution)' → L (from the paper text: "The text states: 'The volume of distribution at steady state, calculated based on the final population PK model, was est")
- implicit units: 'CL (clearance)' → L/day (from the paper text: "The text explicitly states: 'The estimated CL (0.149 L/day)...'.")
- implicit units: 'V3 (peripheral volume of distribution)' → L (from the paper text: "The text states: 'The volume of distribution at steady state, calculated based on the final population PK model, was est")
- implicit units: 'Q (intercompartmental clearance)' → L/day (from the popPK convention: 'Q is an intercompartmental clearance. Clearance parameters in this model are scaled by body weight with an allometric ex')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=tralokinumab
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'tralokinumab' — its concentrations stay mass-only
- nonmem_v2_central: 'V2 (central volume of distribution)' read as the central volume and 'V3 (peripheral volume of distribution)' as the peripheral one (ADVAN4 numbering, no V1/Vc reported)

**Extraction notes:**
- unparsed cell cpdd1113-tbl-0002:row2:col4 = '0.164 to 0.202'
- unparsed cell cpdd1113-tbl-0002:row3:col4 = '2.33 to 3.00'
- unparsed cell cpdd1113-tbl-0002:row4:col4 = '0.136 to 0.164'
- unparsed cell cpdd1113-tbl-0002:row5:col4 = '1.21 to 1.71'
- unparsed cell cpdd1113-tbl-0002:row6:col4 = '0.125 to 0.199'
- unparsed cell cpdd1113-tbl-0002:row7:col4 = '0.697 to 0.831'
- unparsed cell cpdd1113-tbl-0002:row8:col4 = '0.123 to 0.366'
- unparsed cell cpdd1113-tbl-0002:row9:col4 = '0.207 to 0.224'
- unparsed cell cpdd1113-tbl-0002:row11:col4 = '34.4 to 48.5'
- unparsed cell cpdd1113-tbl-0002:row12:col4 = '29.6 to 33.0'
- unparsed cell cpdd1113-tbl-0002:row15:col4 = '0.727 to 0.842'
- unparsed cell cpdd1113-tbl-0002:row16:col4 = '0.816 to 0.930'
- unparsed cell cpdd1113-tbl-0002:row17:col4 = '0.308 to 0.387'
- unparsed cell cpdd1113-tbl-0002:row18:col4 = '0.198 to 0.327'
- unparsed cell cpdd1113-tbl-0002:row19:col4 = '0.220 to 0.499'
- unparsed cell cpdd1113-tbl-0002:row20:col4 = '–0.605 to 0.394'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.895 (17/19 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f ∼ dilution f]` |  | 0.354 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka ∼ dilution f]` | -0.519 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['cpdd1113-tbl-0002:row4:col2', 'cpdd1113-tbl-0002:row4:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['cpdd1113-tbl-0002:row6:col2', 'cpdd1113-tbl-0002:row6:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cpdd1113-tbl-0002:row2:col2', 'cpdd1113-tbl-0002:row2:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['cpdd1113-tbl-0002:row3:col2', 'cpdd1113-tbl-0002:row3:col3'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['cpdd1113-tbl-0002:row5:col2', 'cpdd1113-tbl-0002:row5:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.149 | ['cpdd1113-tbl-0002:row4:col2', 'cpdd1113-tbl-0002:row4:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00621 L/h | ['cpdd1113-tbl-0002:row4:col2', 'cpdd1113-tbl-0002:row4:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.71 L | ['cpdd1113-tbl-0002:row3:col2', 'cpdd1113-tbl-0002:row3:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters in one model only: F |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=tralokinumab) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.895 (17 of 19 compared fields agree, 2 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.895 | a second reader did not contradict the extraction |
| T1_nlmixr2lib_agreement_auc | reference | pass | 25.1 | 25.1 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Soehoel_2022_tralokinumab) solved in rxode2, same dose 45 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 1.999 | 1.999 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Soehoel_2022_tralokinumab) solved in rxode2, same dose 45 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_modelica.zip" download>Tralokinumab_Soehoel2022_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_fmi.zip" download>Tralokinumab_Soehoel2022_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_matlab.zip" download>Tralokinumab_Soehoel2022_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_matlab_simbio.zip" download>Tralokinumab_Soehoel2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_sbml.zip" download>Tralokinumab_Soehoel2022_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_cellml.zip" download>Tralokinumab_Soehoel2022_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_nlmixr2.zip" download>Tralokinumab_Soehoel2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 0.761 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 4.5e-05 | kg |
| input | model | `Cl` | 1.725e-09 | m3/s |
| input | model | `VdPerKg` | 3.871e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.057e-05 | m3/kg |
| input | model | `k12` | 1.84e-09 | m3/s |
| input | model | `k21` | 1.84e-09 | m3/s |
| input | model | `ka` | 2.13e-06 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Soehoel A, Larsen MS, Timmermann S. Population Pharmacokinetics of Tralokinumab in Adult Subjects With Moderate to Severe Atopic Dermatitis. Clinical pharmacology in drug development 11(8):910–921 (2022). [doi:10.1002/cpdd.1113](https://doi.org/10.1002/cpdd.1113)

**This record:** Pharmacolibrary, model `Tralokinumab_Soehoel2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference>

```bibtex
@misc{pharmacolibrary_TralokinumabSoehoel2022reference,
  title  = {{Pharmacolibrary model Tralokinumab_Soehoel2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference},
  note   = {Parameters from doi:10.1002/cpdd.1113},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 45 mg, single dose, first-order absorption (ka 0.00767 /h, F 0.761). Doses in the paper: 45, 150, 300, 600 mg.

<dbs-fmusim paramsurl="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_tralokinumab/Tralokinumab_Soehoel2022_reference/Tralokinumab_Soehoel2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Tralokinumab_Soehoel2022_reference_params.json` · controls `Tralokinumab_Soehoel2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btralokinumab%5D%20Tralokinumab_Soehoel2022_reference&amp;body=Drug%3A%20tralokinumab%0ARecord%3A%20Tralokinumab_Soehoel2022_reference%0APaper%3A%20Soehoel_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tralokinumab%2FTralokinumab_Soehoel2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:03 UTC</sub>
