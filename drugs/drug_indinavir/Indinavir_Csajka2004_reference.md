<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;indinavir&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/&quot;},{&quot;label&quot;:&quot;Csajka_2004 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Indinavir_Csajka2004_nlmixr2lib&quot;,&quot;label&quot;:&quot;Csajka_2004_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Csajka2004_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Indinavir_Dubois2008_reference&quot;,&quot;label&quot;:&quot;Dubois_2008_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Dubois2008_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Indinavir_Kappelhoff2005_nlmixr2lib&quot;,&quot;label&quot;:&quot;Kappelhoff_2005_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Kappelhoff2005_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Indinavir_Brendel2003_reference&quot;,&quot;label&quot;:&quot;Brendel_2003_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Brendel2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Indinavir_Cressey2011_reference&quot;,&quot;label&quot;:&quot;Cressey_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Cressey2011_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Indinavir_Csajka2004_reference&quot;,&quot;label&quot;:&quot;Csajka_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Csajka2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Indinavir_Kappelhoff2005_reference&quot;,&quot;label&quot;:&quot;Kappelhoff_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indinavir/Indinavir_Kappelhoff2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# indinavir — `Indinavir_Csajka2004_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, ka; parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Cl, Tlag, ka">Needs review</span>

> The model does not reproduce the paper's nlmixr2lib agreement auc (paper 57, model 74.1); the model does not reproduce the paper's nlmixr2lib agreement note (+2 more).

<div class="pk-model-meta" hidden drug="indinavir" model-id="Indinavir_Csajka2004_reference" status="needs_review" stale="false" population="patients infected with human immunodeficiency virus" measured-compound="indinavir" parameterization="apparent" topology="1C"></div>

## Citation
Csajka C, Marzolini C, Fattinger K, Décosterd LA, Telenti A, Biollaz J et al. Population pharmacokinetics of indinavir in patients infected with human immunodeficiency virus. Antimicrobial agents and chemotherapy 48(9):3226–3232 (2004).
  ·  DOI: [10.1128/AAC.48.9.3226-3232.2004](https://doi.org/10.1128/AAC.48.9.3226-3232.2004)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients infected with human immunodeficiency virus · condition HIV infection · age group adult · n = 239.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference.svg" alt="Indinavir_Csajka2004_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_indinavir v_f_indinavir fab_indinavir kabs_indinavir tlag_indinavir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL | CL | 32.4 | liters/h |
| oral V | V/F | 65.7 | liters |
| rate constant of absorption (K(a)) | Fab | 1.0 | h(-1) |
| absorption rate constant | kabs | 0.871 | h -1 |
| absorption lag-time | tlag | 0.485 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters that differ from the nlmixr2lib model by more than 5%: CL, ka; parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Cl, Tlag, ka

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Csajka_2004_indinavir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Csajka_2004_indinavir.R) (commit `2a61de6bd8`), imported as [`Indinavir_Csajka2004_nlmixr2lib`](drugs/drug_indinavir/Indinavir_Csajka2004_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 1.054, AUC ratio 1.300).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 17.38 | 16.5 | 1.054 |
| AUC (mg·h/L) | 74.07 | 56.99 | 1.3 |

<sub>Dose 2400 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 32.4 liters/h | 42.12 L/h | 0.7692 | ✗ |
| V1 | 65.7 liters | 65.7 L | 1 | ✓ |
| ka | 0.871 h -1 | 1 1/h | 0.871 | ✗ |
| tlag | 0.485 h | — | — | pipeline only |
| F | — | 1 | — | default on the other side |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cl | 9e-06 | 1.17e-05 | 0.7692 |
| Tlag | 1746 | 0 | — |
| ka | 0.0002419 | 0.0002778 | 0.871 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, ka; parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Cl, Tlag, ka">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement auc (paper 57, model 74.1); the model does not reproduce the paper's nlmixr2lib agreement note (+2 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement auc differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — indinavir: CL 32.4 liters/h, V/F 65.7 liters, Fab 1 h(-1), kabs 0.871 h -1, tlag 0.485 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has indinavir, the second reading unknown; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 32.4 | liters/h | 9e-06 | m3/s | l/h | exact (1) | Csajka_2004:abstract, Csajka_2004:abstract, Csajka_2004:abstract, Csajka_2004:abstract, Csajka_2004:abstract |
| oral V | `Q76` · V/F | 65.7 | liters | 0.0657 | m3 | l | llm (0.6) | Csajka_2004:abstract, Csajka_2004:abstract |
| rate constant of absorption (K(a)) | `Q40` · Fab | 1.0 | h(-1) |  |  | 1/h | boundary_llm_dim_refused (0.8) | Csajka_2004:abstract, Csajka_2004:abstract |
| absorption rate constant | `Q49` · kabs | 0.871 | h -1 | 0.0002419 | 1/s | 1/h | review_gapfill (0.7) | Kappelhoff_2005:review |
| absorption lag-time | `Q83` · tlag | 0.485 | h | 1746 | s | h | review_gapfill (0.7) | Kappelhoff_2005:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- routed 'interpatient variability' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed 'intrapatient variability' → Q313 (IOV) to iov — variability estimate, not a structural parameter
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=indinavir
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Kappelhoff_2005's review values (primary lacked it)
- gap-filled Q83 (tlag) from Kappelhoff_2005's review values (primary lacked it)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Csajka_2004_metadata.yaml (13 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption lag-time]` | 0.485 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption rate constant]` | 0.871 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl decrease with ritonavir intake]` |  | 63 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 32.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` |  | 32.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k]` |  | 1.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[oral v]` | 65.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[oral v]` |  | 65.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate constant of absorption (k(a))]` | 1.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | indinavir | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | indinavir | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Csajka_2004:abstract', 'Csajka_2004:abstract', 'Csajka_2004:abstract', 'Csajka_2004:abstract', 'Csajka_2004:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Kappelhoff_2005:review'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Csajka_2004:abstract', 'Csajka_2004:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Kappelhoff_2005:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 32.4 L/h | ['Csajka_2004:abstract', 'Csajka_2004:abstract', 'Csajka_2004:abstract', 'Csajka_2004:abstract', 'Csajka_2004:abstract'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 65.7 L | ['Csajka_2004:abstract', 'Csajka_2004:abstract'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters that differ from the nlmixr2lib model by more than 5%: CL, ka; parameters in one model only: tlag; model values that differ from the nlmixr2lib model's: Cl, Tlag, ka |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=indinavir) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.154 (2 of 13 compared fields agree, 9 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.154 | cross-check contradicted by a second reader: verdict disputed; agreement 0.154 (2 of 13 compared fields agree, 9 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_nlmixr2lib_agreement_auc | reference | fail | 56.99 | 74.07 | 1.3 | this record's Modelica model vs the nlmixr2lib model of the same paper (Csajka_2004_indinavir) solved in rxode2, same dose 2400 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_modelica.zip" download>Indinavir_Csajka2004_reference_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_fmi.zip" download>Indinavir_Csajka2004_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_matlab.zip" download>Indinavir_Csajka2004_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_matlab_simbio.zip" download>Indinavir_Csajka2004_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_sbml.zip" download>Indinavir_Csajka2004_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_cellml.zip" download>Indinavir_Csajka2004_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_nlmixr2.zip" download>Indinavir_Csajka2004_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.6138 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 1746 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0024 | kg |
| input | model | `Cl` | 9e-06 | m3/s |
| input | model | `VdPerKg` | 0.0009386 | m3/kg |
| input | model | `ka` | 0.0002419 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Csajka C, Marzolini C, Fattinger K, Décosterd LA, Telenti A, Biollaz J et al. Population pharmacokinetics of indinavir in patients infected with human immunodeficiency virus. Antimicrobial agents and chemotherapy 48(9):3226–3232 (2004). [doi:10.1128/AAC.48.9.3226-3232.2004](https://doi.org/10.1128/AAC.48.9.3226-3232.2004)

**This record:** Pharmacolibrary, model `Indinavir_Csajka2004_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_indinavir/Indinavir_Csajka2004_reference>

```bibtex
@misc{pharmacolibrary_IndinavirCsajka2004reference,
  title  = {{Pharmacolibrary model Indinavir_Csajka2004_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_indinavir/Indinavir_Csajka2004_reference},
  note   = {Parameters from doi:10.1128/AAC.48.9.3226-3232.2004},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 2400 mg, single dose, first-order absorption (ka 0.871 /h, lag 29.1 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 2400 mg oral (J05AE02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_indinavir/Indinavir_Csajka2004_reference/Indinavir_Csajka2004_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Indinavir_Csajka2004_reference_params.json` · controls `Indinavir_Csajka2004_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bindinavir%5D%20Indinavir_Csajka2004_reference&amp;body=Drug%3A%20indinavir%0ARecord%3A%20Indinavir_Csajka2004_reference%0APaper%3A%20Csajka_2004%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_indinavir%2FIndinavir_Csajka2004_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 13:01 UTC</sub>
