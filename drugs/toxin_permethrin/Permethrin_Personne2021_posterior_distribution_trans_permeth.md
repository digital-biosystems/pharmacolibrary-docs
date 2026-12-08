<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Permethrin&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/&quot;},{&quot;label&quot;:&quot;Personne_2021 \u00b7 posterior_distribution_trans_permethrin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Permethrin_Personne2021_gd15_aucest&quot;,&quot;label&quot;:&quot;Personne_2021_gd15_aucest&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Permethrin_Personne2021_gd1_aucobs&quot;,&quot;label&quot;:&quot;Personne_2021_gd1_aucobs&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/Permethrin_Personne2021_gd1_aucobs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Permethrin_Personne2021_reference&quot;,&quot;label&quot;:&quot;Personne_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/Permethrin_Personne2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Permethrin — `Permethrin_Personne2021_posterior_distribution_trans_permeth`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Record rejected because cis-permethrin parameters use non-standard units, preventing kinetic quantity extraction.

<div class="pk-model-meta" hidden drug="Permethrin" model-id="Permethrin_Personne2021_posterior_distribution_trans_permeth" status="rejected" stale="false" population="Pregnant Sprague-Dawley rats" measured-compound="cis-" parameterization="mechanistic" topology="1C"></div>

## Citation
Personne S, Brochot C, Marcelo P, Corona A, Desmots S, Robidel F et al. Evaluation of Placental Transfer and Tissue Distribution of cis- and Trans-Permethrin in Pregnant Rats and Fetuses Using a Physiological-Based Pharmacokinetic Model. Frontiers in pediatrics 9:730383 (2021).
  ·  DOI: [10.3389/fped.2021.730383](https://doi.org/10.3389/fped.2021.730383)

## Population and dosing

**Population:** Pregnant Sprague-Dawley rats · condition experimental exposure · age group adult.

**Dosing:** 3500 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Permethrin, measured cis-.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fu_tissue_cis ktr_cis fe_cis q3_cis"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fat: blood (PCFat) | fu_tissue | 60.5 | PCFat |
| Stomach–intestine transfer (Ksi) | ktr | 0.058 | h−1 |
| Fecal excretion (KFec) | fe | 0.09 | KFec |
| Dam to fetus (scKtrans1) | Q3 | 1.91 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_permethrin/Permethrin_Personne2021_posterior_distribution_trans_permeth/Permethrin_Personne2021_posterior_distribution_trans_permeth_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Record rejected because cis-permethrin parameters use non-standard units, preventing kinetic quantity extraction.**

The unbound fraction in fat and fecal excretion fraction use units 'PCFat' and 'KFec', which are not standard pharmacokinetic units. Consequently, these parameters lacked valid SI values, so no valid clearance or rate constant could be computed. A second reader also noted missing brain partition and half-life parameters. Extracted — cis-: fu_tissue 60.5 PCFat, ktr 0.058 h−1, fe 0.09 KFec, Q3 1.91 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has cis-, the second reading Permethrin; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fat: blood (PCFat) | `Q413` · fu_tissue | 60.5 | PCFat |  |  | pcfat | llm (0.6) | T2:row7:col5 |
| Stomach–intestine transfer (Ksi) | `Q306` · ktr | 0.058 | h−1 | 1.611e-05 | 1/s | 1/h | pd_twin_relink (0.6) | T2:row33:col5 |
| Fecal excretion (KFec) | `Q44` · fe | 0.09 | KFec |  |  | kfec | llm_confirmed (0.6) | T2:row36:col5 |
| Dam to fetus (scKtrans1) | `Q308` · Q3 | 1.91 | L/h | 5.306e-07 | m3/s | L/h | llm (0.6) | T2:row44:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'PCFat' (fu_tissue)
- dropped unlinked row (NIL): 'Mammary gland: blood (PCMam)' — extend the ontology if this is a real PK parameter (source ['T2:row9:col5'])
- dropped unlinked row (NIL): 'Brain: blood (PCBrain)' — extend the ontology if this is a real PK parameter (source ['T2:row12:col5'])
- dropped unlinked row (NIL): 'Placenta: blood (PCPla)' — extend the ontology if this is a real PK parameter (source ['T2:row16:col5'])
- dropped unlinked row (NIL): 'Slowly perfused: blood (PCSp)' — extend the ontology if this is a real PK parameter (source ['T2:row17:col5'])
- dropped unlinked row (NIL): 'Fat (PSFat)' — extend the ontology if this is a real PK parameter (source ['T2:row25:col5'])
- dropped unlinked row (NIL): 'Mammary gland (PSMam)' — extend the ontology if this is a real PK parameter (source ['T2:row27:col5'])
- dropped unlinked row (NIL): 'Slowly perfused (PSSp)' — extend the ontology if this is a real PK parameter (source ['T2:row30:col5'])
- relinked 'Stomach–intestine transfer (Ksi)' Q338 → Q306 — same-named PK parameter preferred over the PD code in a popPK record
- unit_dimension_unknown: 'KFec' (fe)
- dropped unlinked row (NIL): 'Liver metabolism (CLLiv)' — extend the ontology if this is a real PK parameter (source ['T2:row41:col5'])
- unit_dimension_unknown: 'L/h/kg 0.75' (Q3)
- relinked 'Fetus to dam (scKtrans2)' Q338 → Q306 — same-named PK parameter preferred over the PD code in a popPK record
- unit_dimension_unknown: 'L/h/kg 0.75' (ktr)
- dropped duplicate Q306 ('Fetus to dam (scKtrans2)', value '2.52') — already have one for this compound
- dropped unlinked row (NIL): 'Liver: blood (PCLiv_F)' — extend the ontology if this is a real PK parameter (source ['T2:row48:col5'])
- dropped unlinked row (NIL): 'Brain: blood (PCBrain_F)' — extend the ontology if this is a real PK parameter (source ['T2:row49:col5'])
- dropped unlinked row (NIL): 'Rest of the body: blood (PCRB_F)' — extend the ontology if this is a real PK parameter (source ['T2:row50:col5'])
- dropped value-less row: 'Table 2. Distribution of the chemical specific parameters of the model for permethrin isomers in pregnant rats and fetuses.'
- implicit units: 'Dam to fetus (scKtrans1)' → L/h (from the popPK convention: "The parameter is an intercompartmental clearance (indicated by 'scK' in the text context regarding placental transfer ra")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cis-
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- population split: 'posterior distribution / trans-permethrin' subgroup of Personne_2021 (paper reports 10 populations: gd1 / aucest, gd1 / aucobs, gd15 / aucest, gd15 / aucobs, gd20 / aucest, gd20 / aucobs, posterior distribution / cis-permethrin, posterior distribution / trans-permethrin, prior distribution / cis-permethrin, prior distribution / trans-permethrin)
- review gap-fill skipped: this record measures 'cis-', not permethrin — the review values are the parent's

**Extraction notes:**
- table T2: missing_label
- table T2: unbound_uncertainty
- table T2: unparsed_numeric_cell
- table Personne_2021_table_4: units_need_context
- transposed table Personne_2021_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (48 record(s))
- table Personne_2021_table_5: units_need_context
- companion parameter table 5 transcribed (39 record(s))
- table Personne_2021_table_6: units_need_context
- table Personne_2021_table_6: unparsed_numeric_cell
- companion parameter table 6 transcribed (20 record(s))
- LLM selected parameter table(s) 3, 4, 5, 6

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (6/18 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[brain]` |  | 0.03 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cis-permethrin / gd1 / t1/2]` |  | 6.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cis-permethrin / gd1 / tmax]` |  | 24 | only_one_extracted |
| `gpt-oss-120b` | `parameters[dam to fetus].parameter_id` | Q308 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[fat: blood]` | 60.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fecal excretion].parameter_id` | Q44 | Q50 | mismatch |
| `gpt-oss-120b` | `parameters[liver metabolism]` |  | 19.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver: blood]` |  | 2.33 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver]` |  | 0.95 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rest of the body]` |  | 0.05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[stomach-intestine transfer].parameter_id` | Q306 | Q49 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | cis- | Permethrin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q306 | pass | 1 / [time] |  | ['T2:row33:col5'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['T2:row44:col5'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpermethrin%5D%20Permethrin_Personne2021_posterior_distribution_trans_permeth&amp;body=Drug%3A%20permethrin%0ARecord%3A%20Permethrin_Personne2021_posterior_distribution_trans_permeth%0APaper%3A%20Personne_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_permethrin%2FPermethrin_Personne2021_posterior_distribution_trans_permeth%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 17:20 UTC</sub>
