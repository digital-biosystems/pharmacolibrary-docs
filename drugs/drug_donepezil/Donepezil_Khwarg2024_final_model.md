<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;donepezil&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/&quot;},{&quot;label&quot;:&quot;Khwarg_2024 \u00b7 final_model&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Donepezil_Khwarg2024_nlmixr2lib_oral&quot;,&quot;label&quot;:&quot;Khwarg_2024_nlmixr2lib_oral&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Jeon2017_reference&quot;,&quot;label&quot;:&quot;Jeon_2017_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Jeon2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Lee2022_ir&quot;,&quot;label&quot;:&quot;Lee_2022_ir&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Lee2022_ir.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Lee2022_sr_1&quot;,&quot;label&quot;:&quot;Lee_2022_sr_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Lee2022_sr_1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Park2025_reference&quot;,&quot;label&quot;:&quot;Park_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Park2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Donepezil_Tsyplakova2021_reference&quot;,&quot;label&quot;:&quot;Tsyplakova_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donepezil/Donepezil_Tsyplakova2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# donepezil — `Donepezil_Khwarg2024_final_model`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: V2">Needs review</span>

> The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.017, model 0.0377); the model does not reproduce the paper's nlmixr2lib agreement auc (paper 0.209, model 0.565) (+4 more).

<div class="pk-model-meta" hidden drug="donepezil" model-id="Donepezil_Khwarg2024_final_model" status="model_quarantined" stale="false" population="healthy adults" measured-compound="donepezil" parameterization="mechanistic" topology="1C"></div>

## Citation
Khwarg J, Lee H, Yu KS, Seol E, Chung JY. Population Pharmacokinetic Modeling and Simulation for Dose Optimization of GB-5001, a Long-Acting Intramuscular Injection of Donepezil, in Healthy Participants. Neurology and therapy 13(5):1453–1466 (2024).
  ·  DOI: [10.1007/s40120-024-00643-4](https://doi.org/10.1007/s40120-024-00643-4)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

**Dosing:** 10, 70, 140, 280 mg, im/oral, single.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_donepezil cl_donepezil v_donepezil q_donepezil tlag_donepezil"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| Absorption rate constant (depot 1) | kabs | 0.21 | 1/h |  |
| Clearance | CL | 14.35 | L/h | 0.045 (None% RSE) |
| Volume of distribution (central) | V | 40.737 | L | 1.498 (None% RSE) |
| Intercompartmental clearance | Q | 86.514 | L/h |  |
| Absorption lag time (depot 1) | tlag | 0.931 | h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_donepezil/Donepezil_Khwarg2024_final_model/Donepezil_Khwarg2024_final_model_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters in one model only: V2

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Khwarg_2024_donepezil_oral`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Khwarg_2024_donepezil_oral.R) (commit `2a61de6bd8`), imported as [`Donepezil_Khwarg2024_nlmixr2lib_oral`](drugs/drug_donepezil/Donepezil_Khwarg2024_nlmixr2lib_oral.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 2.220, AUC ratio 2.705).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.0377 | 0.01698 | 2.22 |
| AUC (mg·h/L) | 0.5647 | 0.2087 | 2.705 |

<sub>Dose 10 mg, over 25 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 14.35 L/h | 14.3 L/h | 1.004 | ✓ |
| V1 | 40.737 L | 39.5 L | 1.031 | ✓ |
| Q | 86.514 L/h | 84.9 L/h | 1.019 | ✓ |
| V2 | — | 1080 L | — | nlmixr2lib only |
| ka | 0.21 1/h | 0.203 1/h | 1.034 | ✓ |
| tlag | 0.931 h | 0.931 h | 1 | ✓ |
| F | — | 1 | — | default on the other side |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: V2">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.9). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement cmax (paper 0.017, model 0.0377); the model does not reproduce the paper's nlmixr2lib agreement auc (paper 0.209, model 0.565) (+4 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement cmax differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement auc differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. Extracted — donepezil: kabs 0.21 1/h, CL 14.3 L/h, V 40.7 L, Q 86.5 L/h, tlag 0.931 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of f1 oral bioavailability: this record has none, the second reading none. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| Absorption rate constant (depot 1) | `Q49` · kabs | 0.21 | 1/h | 5.833e-05 | 1/s | 1/h | exact (1) | Tab2:row3:col5 |  |
| Clearance | `Q22` · CL | 14.35 | L/h | 3.986e-06 | m3/s | L/h | exact (1) | Tab2:row4:col2, Tab2:row4:col5 | 0.045 (None% RSE) |
| Volume of distribution (central) | `Q61` · V | 40.737 | L | 0.04074 | m3 | L | exact (1) | Tab2:row5:col5 | 1.498 (None% RSE) |
| Intercompartmental clearance | `Q30` · Q | 86.514 | L/h | 2.403e-05 | m3/s | L/h | exact (1) | Tab2:row6:col2, Tab2:row6:col5 |  |
| Absorption lag time (depot 1) | `Q83` · tlag | 0.931 | h | 3352 | s | h | exact (1) | Tab2:row8:col2, Tab2:row8:col5 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F1 oral bioavailability | Q40 | llm_confirmed |

## Departures & gaps

**Interpretation flags:**
- table section covariance: 'IIV volume of distribution (peripheral)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'IIV oral bioavailability' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Proportional error' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Additive error' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Intramuscular' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Fraction of dose (depot 5)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Absorption rate constant (depot 4)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Absorption rate constant (depot 5)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Clearance' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Volume of distribution (central)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Intercompartmental clearance' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Volume of distribution (peripheral)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Duration of zero order absorption' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Absorption lag time (depot 4)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Absorption lag time (depot 5)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'IIV on clearance' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'IIV on volume of distribution (central)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- table section covariance: 'Covariance clearance vs volume of distribution (central)' routed out of structural estimates ('Covariance clearance vs. volume of distribution (central)')
- dropped unlinked row (NIL): 'Oral' — extend the ontology if this is a real PK parameter (source ['Tab2:row2:col3'])
- unit_dimension_unknown: 'depot 1' (kabs)
- unit_dimension_unknown: 'central' (V)
- unit_dimension_unknown: 'peripheral' (V)
- dropped duplicate Q61 ('Volume of distribution (peripheral)', value '1073.55') — already have one for this compound
- unit_dimension_unknown: 'depot 1' (tlag)
- implicit units: 'Absorption rate constant (depot 1)' → 1/h (from the popPK convention: 'No unit stated for absorption rate constant; first-order rate constants conventionally in 1/h, and 0.21 1/h is consisten')
- implicit units: 'Clearance' → L/h (from the popPK convention: 'No unit stated for CL in the population table; clearances conventionally in L/h, consistent with CL/F = dose/AUCinf for ')
- implicit units: 'Volume of distribution (central)' → L (from the paper text: "Text states 'The estimated parameter for central Vd showed a significant difference between the oral and IM formulations")
- implicit units: 'Intercompartmental clearance' → L/h (from the popPK convention: 'No unit stated for Q; intercompartmental clearances conventionally in L/h, consistent with the magnitude 86.514.')
- implicit units: 'Absorption lag time (depot 1)' → h (from the popPK convention: 'No unit stated for lag time; absorption lag times conventionally in h, consistent with 0.931 h.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=donepezil
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'final model' subgroup of Khwarg_2024 (paper reports 2 populations: bootstrapa, final model)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell Tab2:row2:col2 = 'F1'
- unparsed cell Tab2:row3:col2 = '0.203 h−1'
- unparsed cell Tab2:row3:col3 = '11.40%'
- unparsed cell Tab2:row4:col3 = '6.50%'
- unparsed cell Tab2:row5:col1 = 'V2'
- unparsed cell Tab2:row5:col2 = '39.5 L'
- unparsed cell Tab2:row5:col3 = '36.50%'
- unparsed cell Tab2:row6:col3 = '9.60%'
- unparsed cell Tab2:row7:col1 = 'V3'
- unparsed cell Tab2:row7:col2 = '1080 L'
- unparsed cell Tab2:row7:col3 = '5.90%'
- unparsed cell Tab2:row8:col1 = 'ALAG1'
- unparsed cell Tab2:row8:col3 = '1.70%'
- unparsed cell Tab2:row9:col2 = '0.0475 (22.1%)b'
- unparsed cell Tab2:row9:col3 = '39.20%'
- unparsed cell Tab2:row9:col4 = '48.30%'
- unparsed cell Tab2:row10:col2 = '1.59 (197.6%)b'
- unparsed cell Tab2:row10:col3 = '31.10%'
- unparsed cell Tab2:row10:col4 = '45.60%'
- unparsed cell Tab2:row12:col2 = '0.0153 (12.4%)b'
- unparsed cell Tab2:row12:col3 = '44.10%'
- unparsed cell Tab2:row12:col4 = '61%'
- unparsed cell Tab2:row13:col2 = '0.0162 (12.8%)b'
- unparsed cell Tab2:row13:col3 = '28.60%'
- unparsed cell Tab2:row13:col4 = '50.70%'
- unparsed cell Tab2:row14:col3 = '11.50%'
- unparsed cell Tab2:row15:col3 = '13%'
- unparsed cell Tab2:row16:col2 = 'F4'
- unparsed cell Tab2:row16:col4 = '1.90%'
- unparsed cell Tab2:row17:col1 = 'F5'
- unparsed cell Tab2:row17:col3 = '11.20%'
- unparsed cell Tab2:row18:col1 = 'KA4'
- unparsed cell Tab2:row18:col2 = '0.00402 h−1'
- unparsed cell Tab2:row18:col3 = '6.70%'
- unparsed cell Tab2:row19:col1 = 'KA5'
- unparsed cell Tab2:row19:col2 = '0.0134 h−1'
- unparsed cell Tab2:row19:col3 = '17.20%'
- unparsed cell Tab2:row19:col6 = '(0.011—0.034)'
- unparsed cell Tab2:row20:col3 = '6.10%'
- unparsed cell Tab2:row21:col1 = 'V2'
- unparsed cell Tab2:row21:col2 = '503 L'
- unparsed cell Tab2:row21:col3 = '29%'
- unparsed cell Tab2:row22:col3 = '18.10%'
- unparsed cell Tab2:row23:col1 = 'V3'
- unparsed cell Tab2:row23:col2 = '1160 L'
- unparsed cell Tab2:row23:col3 = '8.30%'
- unparsed cell Tab2:row24:col1 = 'D2'
- unparsed cell Tab2:row24:col3 = '0.20%'
- unparsed cell Tab2:row25:col1 = 'ALAG4'
- unparsed cell Tab2:row25:col3 = '0.50%'
- unparsed cell Tab2:row26:col1 = 'ALAG5'
- unparsed cell Tab2:row26:col3 = '0.20%'
- unparsed cell Tab2:row27:col2 = '0.0936 (31.3%)b'
- unparsed cell Tab2:row27:col3 = '24%'
- unparsed cell Tab2:row27:col4 = '18.10%'
- unparsed cell Tab2:row28:col2 = '1.13 (144.8%)b'
- unparsed cell Tab2:row28:col3 = '39.70%'
- unparsed cell Tab2:row28:col4 = '20.70%'
- unparsed cell Tab2:row29:col3 = '55.20%'
- unparsed cell Tab2:row29:col6 = '(− 0.02–0.239)'
- unparsed cell Tab2:row30:col3 = '5%'
- unparsed cell Tab2:row31:col3 = '14.40%'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.9 (9/10 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f1 oral bioavailability]` |  |  | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row4:col2', 'Tab2:row4:col5'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab2:row6:col2', 'Tab2:row6:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row3:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Tab2:row5:col5'] |
| C5_dimension_Q83 | pass | [time] |  | ['Tab2:row8:col2', 'Tab2:row8:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14.35 | ['Tab2:row4:col2', 'Tab2:row4:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 14.3 L/h | ['Tab2:row4:col2', 'Tab2:row4:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 40.7 L | ['Tab2:row5:col5'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters in one model only: V2 |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=donepezil) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.9 (9 of 10 compared fields agree, 1 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.9 | a second reader did not contradict the extraction |
| T1_cmax | reference | skipped | 1.012 | 3.77e-05 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped |  | 3.77e-05 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 3.77e-05 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_agreement_auc | reference | fail | 0.2087 | 0.5647 | 2.705 | this record's Modelica model vs the nlmixr2lib model of the same paper (Khwarg_2024_donepezil_oral) solved in rxode2, same dose 10 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | fail | 0.01698 | 0.0377 | 2.22 | this record's Modelica model vs the nlmixr2lib model of the same paper (Khwarg_2024_donepezil_oral) solved in rxode2, same dose 10 mg; pass within 2%, fail beyond 10% |
| T1_t_half_beta | reference | skipped |  | 6.172 |  | the transcribed record carries no number for this value |
| T1_t_half_beta | reference | skipped |  | 6.172 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | skipped |  | 6.463 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdonepezil%5D%20Donepezil_Khwarg2024_final_model&amp;body=Drug%3A%20donepezil%0ARecord%3A%20Donepezil_Khwarg2024_final_model%0APaper%3A%20Khwarg_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_donepezil%2FDonepezil_Khwarg2024_final_model%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 01:30 UTC</sub>
