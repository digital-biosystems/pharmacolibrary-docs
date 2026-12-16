<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01E&quot;,&quot;href&quot;:&quot;atc/J01E.md&quot;},{&quot;label&quot;:&quot;trimethoprim&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/&quot;},{&quot;label&quot;:&quot;Leegwater_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Trimethoprim_Chen2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/Trimethoprim_Chen2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimethoprim_Leegwater2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Leegwater_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimethoprim_Boulanger2024_reference&quot;,&quot;label&quot;:&quot;Boulanger_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/Trimethoprim_Boulanger2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimethoprim_Tu1989_reference&quot;,&quot;label&quot;:&quot;Tu_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/Trimethoprim_Tu1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimethoprim_Leegwater2025_reference&quot;,&quot;label&quot;:&quot;Leegwater_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Mead_2026_CFU_mL_1&quot;,&quot;label&quot;:&quot;Mead_2026 \u00b7 CFU mL -1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_trimethoprim/pd_Mead_2026_CFU_mL_1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# trimethoprim — `Trimethoprim_Leegwater2025_reference`

> ## <span class="pk-badge pk-badge--red" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka; model values that differ from the nlmixr2lib model's: Cl, Vd, ka · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Rejected</span>

> The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 2.29, model 58.1); the model does not reproduce the paper's nlmixr2lib agreement auc (paper 43.9, model 301) (+5 more).

<div class="pk-model-meta" hidden drug="trimethoprim" model-id="Trimethoprim_Leegwater2025_reference" status="rejected" stale="false" population="hospitalized patients with renal insufficiency or receiving CRRT" measured-compound="trimethoprim" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Leegwater E, Baidjoe L, Wilms EB, Visser LG, Touw DJ, de Winter BCM et al. Population Pharmacokinetics of Trimethoprim/Sulfamethoxazole: Dosage Optimization for Patients with Renal Insufficiency or Receiving Continuous Renal Replacement Therapy. Clinical pharmacology and therapeutics 117(1):184–192 (2025).
  ·  DOI: [10.1002/cpt.3421](https://doi.org/10.1002/cpt.3421)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** hospitalized patients with renal insufficiency or receiving CRRT · condition renal insufficiency or CRRT · age group adult · n = 168.

**Dosed compound ≠ measured compound:** dosed cotrimoxazole, measured trimethoprim.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_reference/Trimethoprim_Leegwater2025_reference.svg" alt="Trimethoprim_Leegwater2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_trimethoprim kabs_trimethoprim cl_f_trimethoprim egfr_on_cl_trimethoprim v_trimethoprim"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Biological availability | Fab | 1 |  |  |  |
| Absorption rate constant | kabs | 0.95 | 1/h | 45 |  |
| Apparent clearance (L/hour)a | CL/F | 1.33 | L/h | 4 |  |
| egfr_on_cl | egfr_on_cl | 0.79 |  | 7 |  |
| Volume of distribution (L) | V | 3.87 | L | 24 | 60.2 (11% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_reference/Trimethoprim_Leegwater2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka; model values that differ from the nlmixr2lib model's: Cl, Vd, ka
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Leegwater_2025_trimethoprim`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Leegwater_2025_trimethoprim.R) (commit `2a61de6bd8`), imported as [`Trimethoprim_Leegwater2025_nlmixr2lib`](drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 25.355, AUC ratio 6.855).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 58.06 | 2.29 | 25.36 |
| AUC (mg·h/L) | 300.6 | 43.85 | 6.855 |

<sub>Dose 400 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 1.33 L/h | 4.75748 L/h | 0.2796 | ✗ |
| V1 | 3.87 L | 134 L | 0.0289 | ✗ |
| ka | 0.95 1/h | 0.337 1/h | 2.819 | ✗ |
| F | 1 | — | — | default on the other side |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cl | 3.694e-07 | 1.322e-06 | 0.2796 |
| Vd | 0.00387 | 0.134 | 0.0289 |
| ka | 0.0002639 | 9.361e-05 | 2.819 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red" title="nlmixr2lib_parameter_note: parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka; model values that differ from the nlmixr2lib model's: Cl, Vd, ka · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.125). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 2.29, model 58.1); the model does not reproduce the paper's nlmixr2lib agreement auc (paper 43.9, model 301) (+5 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement auc differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — trimethoprim: Fab 1, kabs 0.95 1/h, CL/F 1.33 L/h, V 3.87 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has cotrimoxazole, the second reading trimethoprim/sulfamethoxazole; it also differs on 13 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Biological availability | `Q40` · Fab | 1 |  | 1 |  |  |  | llm (0.6) | cpt3421-tbl-0002:row2:col1, cpt3421-tbl-0002:row2:col3, Leegwater_2025_table_3:row1:col1, Leegwater_2025_table_3:row1:col3 |  |
| Absorption rate constant | `Q49` · kabs | 0.95 | 1/h | 0.0002639 | 1/s | 1/h | 45 | exact (1) | cpt3421-tbl-0002:row3:col1, cpt3421-tbl-0002:row3:col2, cpt3421-tbl-0002:row3:col3, cpt3421-tbl-0002:row3:col4, Leegwater_2025_table_3:row2:col1, Leegwater_2025_table_3:row2:col2, Leegwater_2025_table_3:row2:col3, Leegwater_2025_table_3:row2:col4 |  |
| Apparent clearance (L/hour)a | `Q27` · CL/F | 1.33 | L/h | 3.694e-07 | m3/s | L/h | 4 | llm_confirmed (0.6) | cpt3421-tbl-0002:row4:col1, cpt3421-tbl-0002:row4:col2, cpt3421-tbl-0002:row4:col3, cpt3421-tbl-0002:row4:col4, Leegwater_2025_table_3:row3:col1, Leegwater_2025_table_3:row3:col2, Leegwater_2025_table_3:row3:col3, Leegwater_2025_table_3:row3:col4, Leegwater_2025_table_3:row11:col1, Leegwater_2025_table_3:row11:col2, Leegwater_2025_table_3:row11:col3, Leegwater_2025_table_3:row11:col4 |  |
| egfr_on_cl | `Q900` · egfr_on_cl | 0.79 |  |  |  |  | 7 |  | cpt3421-tbl-0002:row5:col1, cpt3421-tbl-0002:row5:col2, cpt3421-tbl-0002:row5:col3, cpt3421-tbl-0002:row5:col4, Leegwater_2025_table_3:row4:col1, Leegwater_2025_table_3:row4:col2, Leegwater_2025_table_3:row4:col3, Leegwater_2025_table_3:row4:col4, Leegwater_2025_table_3:row12:col1, Leegwater_2025_table_3:row12:col2, Leegwater_2025_table_3:row12:col3, Leegwater_2025_table_3:row12:col4 |  |
| Volume of distribution (L) | `Q61` · V | 3.87 | L | 0.00387 | m3 | l | 24 | exact (1) | cpt3421-tbl-0002:row7:col1, cpt3421-tbl-0002:row7:col2, cpt3421-tbl-0002:row7:col3, cpt3421-tbl-0002:row7:col4, Leegwater_2025_table_3:row6:col1, Leegwater_2025_table_3:row6:col2, Leegwater_2025_table_3:row6:col3, Leegwater_2025_table_3:row6:col4, Leegwater_2025_table_3:row14:col1, Leegwater_2025_table_3:row14:col2, Leegwater_2025_table_3:row14:col3, Leegwater_2025_table_3:row14:col4 | 60.2 (11% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- covariate level 'eGFR on CL' → Q900:egfr_on_cl = 0.79 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'CRRT on CL' — extend the ontology if this is a real PK parameter (source ['cpt3421-tbl-0002:row6:col1', 'cpt3421-tbl-0002:row6:col2', 'cpt3421-tbl-0002:row6:col3', 'cpt3421-tbl-0002:row6:col4', 'Leegwater_2025_table_3:row5:col1', 'Leegwater_2025_table_3:row5:col2', 'Leegwater_2025_table_3:row5:col3', 'Leegwater_2025_table_3:row5:col4', 'Leegwater_2025_table_3:row13:col1', 'Leegwater_2025_table_3:row13:col2', 'Leegwater_2025_table_3:row13:col3', 'Leegwater_2025_table_3:row13:col4'])
- dropped unlinked row (NIL): 'Trimethoprim' — extend the ontology if this is a real PK parameter (source ['cpt3421-tbl-0002:row12:col1', 'cpt3421-tbl-0002:row12:col2', 'cpt3421-tbl-0002:row12:col3', 'cpt3421-tbl-0002:row12:col4'])
- dropped unlinked row (NIL): 'Sulfamethoxazole' — extend the ontology if this is a real PK parameter (source ['Leegwater_2025_table_3:row17:col1', 'Leegwater_2025_table_3:row17:col2', 'Leegwater_2025_table_3:row17:col3', 'Leegwater_2025_table_3:row17:col4'])
- dropped unlinked row (NIL): 'N‐acetyl sulfamethoxazole' — extend the ontology if this is a real PK parameter (source ['Leegwater_2025_table_3:row18:col1', 'Leegwater_2025_table_3:row18:col2', 'Leegwater_2025_table_3:row18:col3', 'Leegwater_2025_table_3:row18:col4'])
- implicit units: 'Absorption rate constant' → 1/h (from the popPK convention: 'The parameter is an absorption rate constant (first-order), which is conventionally expressed in inverse time units. Giv')
- implicit units: 'Apparent clearance (L/hour)a' → L/h (from the popPK convention: "The parameter is an apparent clearance. While the table header text provided in the prompt contains a typo or artifact '")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=trimethoprim
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [0]
- row roles (LLM): model_class=compartmental; 12/12 row label(s) assigned, 32 linked by role; re-tagged parent→trimethoprim ×88, parent→sulfamethoxazole ×4, parent→N-acetyl sulfamethoxazole ×4
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it
- engineer: parent_metabolite composite downgraded to a 1C model of the measured compound — the paper reports the metabolite's own CL and V but neither the parent's disposition nor a formation rate, so the parent sub-component could not be populated; the parent's concentration-time course is NOT produced by this model

**Extraction notes:**
- companion parameter table 3 transcribed (58 record(s))
- no LLM table selection; kept 2 deterministically-scored parameter table(s)
- LLM region Leegwater_2025:other_prose: Error code: 429 - {'error': {'message': 'Rate limit exceeded for api_key: 8d79104cac3d0b5a8019d9c3dd60ff02e7a84591fb3552ddb3bbcabd52b31d23. Limit type: max_parallel_requests. Current limit: 4, Remaining: 0. Limit resets at: 2026-10-07 11:46:33 UTC', 'type': 'throttling_error', 'param': None, 'code': '429'}}

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.125 (2/16 fields) | 14 |

<details><summary>14 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['sulfamethoxazole', 'n-acetyl sulfamethoxazole', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[absorption rate constant]` |  | 0.364 | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption rate constant]` | 0.95 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent clearance (l/hour)a]` |  | 4.23 | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent clearance (l/hour)a]` | 1.33 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[biological availability]` |  | 1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[biological availability]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[crrt on cl]` |  | 1.13 | only_one_extracted |
| `gpt-oss-120b` | `parameters[crrt on cl]` | 0.68 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[egfr_on_cl]` | 0.79 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_egfr]` |  | 0.319 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution]` |  | 132 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution]` | 3.87 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | cotrimoxazole | trimethoprim/sulfamethoxazole | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cpt3421-tbl-0002:row4:col1', 'cpt3421-tbl-0002:row4:col2', 'cpt3421-tbl-0002:row4:col3', 'cpt3421-tbl-0002:row4:col4', 'Leegwater_2025_table_3:row3:col1', 'Leegwater_2025_table_3:row3:col2', 'Leegwater_2025_table_3:row3:col3', 'Leegwater_2025_table_3:row3:col4', 'Leegwater_2025_table_3:row11:col1', 'Leegwater_2025_table_3:row11:col2', 'Leegwater_2025_table_3:row11:col3', 'Leegwater_2025_table_3:row11:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cpt3421-tbl-0002:row3:col1', 'cpt3421-tbl-0002:row3:col2', 'cpt3421-tbl-0002:row3:col3', 'cpt3421-tbl-0002:row3:col4', 'Leegwater_2025_table_3:row2:col1', 'Leegwater_2025_table_3:row2:col2', 'Leegwater_2025_table_3:row2:col3', 'Leegwater_2025_table_3:row2:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['cpt3421-tbl-0002:row7:col1', 'cpt3421-tbl-0002:row7:col2', 'cpt3421-tbl-0002:row7:col3', 'cpt3421-tbl-0002:row7:col4', 'Leegwater_2025_table_3:row6:col1', 'Leegwater_2025_table_3:row6:col2', 'Leegwater_2025_table_3:row6:col3', 'Leegwater_2025_table_3:row6:col4', 'Leegwater_2025_table_3:row14:col1', 'Leegwater_2025_table_3:row14:col2', 'Leegwater_2025_table_3:row14:col3', 'Leegwater_2025_table_3:row14:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.33 L/h | ['cpt3421-tbl-0002:row4:col1', 'cpt3421-tbl-0002:row4:col2', 'cpt3421-tbl-0002:row4:col3', 'cpt3421-tbl-0002:row4:col4', 'Leegwater_2025_table_3:row3:col1', 'Leegwater_2025_table_3:row3:col2', 'Leegwater_2025_table_3:row3:col3', 'Leegwater_2025_table_3:row3:col4', 'Leegwater_2025_table_3:row11:col1', 'Leegwater_2025_table_3:row11:col2', 'Leegwater_2025_table_3:row11:col3', 'Leegwater_2025_table_3:row11:col4'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 3.87 L | ['cpt3421-tbl-0002:row7:col1', 'cpt3421-tbl-0002:row7:col2', 'cpt3421-tbl-0002:row7:col3', 'cpt3421-tbl-0002:row7:col4', 'Leegwater_2025_table_3:row6:col1', 'Leegwater_2025_table_3:row6:col2', 'Leegwater_2025_table_3:row6:col3', 'Leegwater_2025_table_3:row6:col4', 'Leegwater_2025_table_3:row14:col1', 'Leegwater_2025_table_3:row14:col2', 'Leegwater_2025_table_3:row14:col3', 'Leegwater_2025_table_3:row14:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters that differ from the nlmixr2lib model by more than 5%: CL, V1, ka; model values that differ from the nlmixr2lib model's: Cl, Vd, ka |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | fail | Metabolite_C (measured=trimethoprim) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_rate_constant_conversion |  | pass | Kfm (rate_constant) → CL = k·V | no explicit k·V edge found in model |  | rate constant must not be used raw as a clearance |
| T3_topology_template |  | fail | parent_metabolite → PK_3M_9C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_agreement_auc | reference | fail | 43.85 | 300.6 | 6.855 | this record's Modelica model vs the nlmixr2lib model of the same paper (Leegwater_2025_trimethoprim) solved in rxode2, same dose 400 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 2.29 | 58.06 | 25.36 | this record's Modelica model vs the nlmixr2lib model of the same paper (Leegwater_2025_trimethoprim) solved in rxode2, same dose 400 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 400 mg, single dose, first-order absorption (ka 0.95 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 400 mg oral (J01EA01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_reference/Trimethoprim_Leegwater2025_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_trimethoprim/Trimethoprim_Leegwater2025_reference/Trimethoprim_Leegwater2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Trimethoprim_Leegwater2025_reference_params.json` · controls `Trimethoprim_Leegwater2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethoprim%5D%20Trimethoprim_Leegwater2025_reference&amp;body=Drug%3A%20trimethoprim%0ARecord%3A%20Trimethoprim_Leegwater2025_reference%0APaper%3A%20Leegwater_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trimethoprim%2FTrimethoprim_Leegwater2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 11:16 UTC</sub>
