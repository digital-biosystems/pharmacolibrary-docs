<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;Cheng_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_Cheng2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_Cheng2021_reference" status="rejected" stale="false" population="SCID Beige mice bearing orthotopic A549 human lung tumors" measured-compound="paclitaxel (PTX)" parameterization="mechanistic" topology="2C"></div>

## Citation
Cheng S, Nethi SK, Al-Kofahi M, Prabha S. Pharmacokinetic-Pharmacodynamic Modeling of Tumor Targeted Drug Delivery Using Nano-Engineered Mesenchymal Stem Cells. Pharmaceutics 13(1):92 (2021).
  ·  DOI: [10.3390/pharmaceutics13010092](https://doi.org/10.3390/pharmaceutics13010092)

## Population and dosing

**Population:** SCID Beige mice bearing orthotopic A549 human lung tumors · condition tumor-bearing (orthotopic A549 human lung tumor xenograft) · age group adult.

**Dosed compound ≠ measured compound:** dosed paclitaxel (PTX) in solution, PTX-PLGA nanoparticles, or PTX-loaded PLGA nanoparticle-engineered mesenchymal stem cells, measured paclitaxel (PTX).

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="k12_paclitaxel_ptx q_paclitaxel_ptx cl_pd_paclitaxel_ptx v1_paclitaxel_ptx v2_paclitaxel_ptx fu_paclitaxel_ptx kp_derm_paclitaxel_ptx kel_paclitaxel_ptx clnr_paclitaxel_ptx cl_paclitaxel_ptx"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| DPTX | k12 | 0.01 | cm2/h |  |
| CLPTX | Q | 0.909 | mL/h | 23 |
| CLDPTX | CL_PD | 0.336 | mL/h | 68 |
| VPTXcentral | V1 | 6.64 | mL | 30 |
| VPTXperipheral | V2 | 18.5 | mL | 53 |
| fuPTX | fu | 0.0237 | unitless | 46 |
| PNP | Kp_derm | 0.00035 | cm/h |  |
| Krel | kel | 0.0085 | 1/h |  |
| CLNP | CLNR | 0.241 | mL/h | 17 |
| CLDNP | CL | 0.0627 | mL/h | 48 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_Cheng2021_reference/Paclitaxel_Cheng2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.524). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

A reported unit could not be converted (k12 and fu), so that value has no SI equivalent. Extracted — paclitaxel: k12 0.01 cm2/h, Q 0.909 mL/h, CL_PD 0.336 mL/h, V1 6.64 mL, V2 18.5 mL, fu 0.0237 unitless, Kp_derm 0.00035 cm/h, kel 0.0085 1/h, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has paclitaxel (PTX) in solution, PTX-PLGA nanoparticles, or PTX-loaded PLGA nanoparticle-engineered mesenchymal stem cells, the second reading Paclitaxel; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| DPTX | `Q301` · k12 | 0.01 | cm2/h |  |  | cm2/h |  | llm (0.6) | pharmaceutics-13-00092-t001:row3:col1 |
| CLPTX | `Q30` · Q | 0.909 | mL/h | 2.525e-10 | m3/s | ml/h | 23 | llm (0.6) | pharmaceutics-13-00092-t001:row9:col1 |
| CLDPTX | `Q358` · CL_PD | 0.336 | mL/h | 9.333e-11 | m3/s | ml/h | 68 | llm (0.6) | pharmaceutics-13-00092-t001:row10:col1 |
| VPTXcentral | `Q63` · V1 | 6.64 | mL | 6.64e-06 | m3 | ml | 30 | llm (0.6) | pharmaceutics-13-00092-t001:row11:col1 |
| VPTXperipheral | `Q64` · V2 | 18.5 | mL | 1.85e-05 | m3 | ml | 53 | llm (0.6) | pharmaceutics-13-00092-t001:row12:col1 |
| fuPTX | `Q46` · fu | 0.0237 | unitless |  |  | unitless | 46 | llm (0.6) | pharmaceutics-13-00092-t001:row13:col1 |
| PNP | `Q412` · Kp_derm | 0.00035 | cm/h | 9.722e-10 | s | cm/h |  | llm (0.6) | pharmaceutics-13-00092-t001:row14:col1 |
| Krel | `Q47` · kel | 0.0085 | 1/h | 2.361e-06 | 1/s | 1/h |  | llm (0.6) | pharmaceutics-13-00092-t001:row17:col1 |
| CLNP | `Q79` · CLNR | 0.241 | mL/h | 6.694e-11 | m3/s | ml/h | 17 | llm (0.6) | pharmaceutics-13-00092-t001:row18:col1 |
| CLDNP | `Q22` · CL | 0.0627 | mL/h | 1.742e-11 | m3/s | ml/h | 48 | llm (0.6) | pharmaceutics-13-00092-t001:row19:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'εPTX_plasma' routed out of structural estimates ('Residual Unexplained Variability (RUV, proportional, CV%)')
- table section residual_error: 'εPTX_tumor' routed out of structural estimates ('Residual Unexplained Variability (RUV, proportional, CV%)')
- table section residual_error: 'εNP_plasma' routed out of structural estimates ('Residual Unexplained Variability (RUV, proportional, CV%)')
- table section residual_error: 'εNP_tumor' routed out of structural estimates ('Residual Unexplained Variability (RUV, proportional, CV%)')
- table section residual_error: 'εMSC_plasma' routed out of structural estimates ('Residual Unexplained Variability (RUV, proportional, CV%)')
- table section residual_error: 'εMSC_tumor' routed out of structural estimates ('Residual Unexplained Variability (RUV, proportional, CV%)')
- table representations disagree for 'PPTX'; source reconciliation required
- table representations disagree for 'DPTX'; source reconciliation required
- table representations disagree for 'EPTX'; source reconciliation required
- table representations disagree for 'Rkrogh'; source reconciliation required
- table representations disagree for 'Rcap'; source reconciliation required
- table representations disagree for 'CLPTX'; source reconciliation required
- table representations disagree for 'CLDPTX'; source reconciliation required
- table representations disagree for 'VPTXcentral'; source reconciliation required
- table representations disagree for 'VPTXperipheral'; source reconciliation required
- table representations disagree for 'fuPTX'; source reconciliation required
- table representations disagree for 'PNP'; source reconciliation required
- table representations disagree for 'ENP'; source reconciliation required
- table representations disagree for 'Krel'; source reconciliation required
- table representations disagree for 'CLNP'; source reconciliation required
- table representations disagree for 'CLDNP'; source reconciliation required
- table representations disagree for 'VNPcentral'; source reconciliation required
- table representations disagree for 'VNPperipheral'; source reconciliation required
- table representations disagree for 'fuNP'; source reconciliation required
- table representations disagree for 'Kexo'; source reconciliation required
- table representations disagree for 'Kct'; source reconciliation required
- table representations disagree for 'Kcp'; source reconciliation required
- table representations disagree for 'VMSCperipheral'; source reconciliation required
- dropped unlinked row (NIL): 'PPTX' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row2:col1'])
- unit_dimension_unknown: 'cm2/h' (k12)
- dropped unlinked row (NIL): 'EPTX' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row4:col1'])
- dropped unlinked row (NIL): 'Rkrogh' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row5:col1'])
- dropped unlinked row (NIL): 'Rcap' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row6:col1'])
- unit_dimension_unknown: 'unitless' (fu)
- dropped unlinked row (NIL): 'ENP' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row16:col1'])
- dropped duplicate Q63 ('VNPcentral', value '1.32') — already have one for this compound
- dropped duplicate Q64 ('VNPperipheral', value '43.2') — already have one for this compound
- dropped unlinked row (NIL): 'fuNP' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00092-t001:row22:col1'])
- relinked 'Kexo' Q50 → Q47: a pool's clearance rate constant, not excretion into urine or faeces (the unit decides, not the label)
- dropped duplicate Q47 ('Kexo', value '0.081') — already have one for this compound
- dropped duplicate Q301 ('Kct', value '1.45') — already have one for this compound
- dropped duplicate Q301 ('Kcp', value '10.2') — already have one for this compound
- dropped duplicate Q64 ('VMSCperipheral', value '15021') — already have one for this compound
- dropped value-less row: 'Table 1. Parameters for pharmacokinetic model.'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=paclitaxel (PTX)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 3 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- molar mass: none found for 'paclitaxel (PTX)' — its concentrations stay mass-only

**Extraction notes:**
- table pharmaceutics-13-00092-t001: unparsed_numeric_cell
- table pharmaceutics-13-00092-t001: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1
- toxin: the located table(s) gave no kinetic value — 5 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.524 (11/21 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cldnp]` | 0.0627 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cldptx]` | 0.336 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clnp]` | 0.241 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clptx].parameter_id` | Q30 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[dptx]` | 0.01 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kct]` |  | 1.45 | only_one_extracted |
| `gpt-oss-120b` | `parameters[pnp]` | 0.00035 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[pptx]` |  | 0.0875 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | paclitaxel (PTX) in solution, PTX-PLGA nanoparticles, or PTX-loaded PLGA nanoparticle-engineered mesenchymal stem cells | Paclitaxel | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | paclitaxel (PTX) | Paclitaxel | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-13-00092-t001:row19:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-13-00092-t001:row9:col1'] |
| C5_dimension_Q358 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-13-00092-t001:row10:col1'] |
| C5_dimension_Q412 | pass | [length] / [time] |  | ['pharmaceutics-13-00092-t001:row14:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['pharmaceutics-13-00092-t001:row17:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pharmaceutics-13-00092-t001:row11:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-13-00092-t001:row12:col1'] |
| C5_dimension_Q79 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-13-00092-t001:row18:col1'] |
| C5_unit_missing_Q301 | fail | 1 / [time] | cm2/h | ['pharmaceutics-13-00092-t001:row3:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0627 | ['pharmaceutics-13-00092-t001:row19:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 6.27e-05 L/h | ['pharmaceutics-13-00092-t001:row19:col1'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.00664 L | ['pharmaceutics-13-00092-t001:row11:col1'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.0185 L | ['pharmaceutics-13-00092-t001:row12:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Cheng2021_reference&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Cheng2021_reference%0APaper%3A%20Cheng_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_Cheng2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:01 UTC</sub>
