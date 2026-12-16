<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;6-Deisopropylatrazine&quot;,&quot;href&quot;:&quot;drugs/toxin_6_deisopropylatrazine/&quot;},{&quot;label&quot;:&quot;Campbell_2016 \u00b7 human&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 6-Deisopropylatrazine — `D_6Deisopropylatrazine_Campbell2016_human`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record was rejected due to a dimension mismatch on Km parameters and an unreachable metabolite compartment.

<div class="pk-model-meta" hidden drug="6-Deisopropylatrazine" model-id="D_6Deisopropylatrazine_Campbell2016_human" status="rejected" stale="false" population="female Sprague-Dawley rats and humans" measured-compound="6-Deisopropylatrazine" parameterization="apparent" topology="general_linear"></div>

## Citation
Campbell JL, Andersen ME, Hinderliter PM, Yi KD, Pastoor TP, Breckenridge CB et al. PBPK Model for Atrazine and Its Chlorotriazine Metabolites in Rat and Human. Toxicological sciences : an official journal of the Society of Toxicology 150(2):441–453 (2016).
  ·  DOI: [10.1093/toxsci/kfw014](https://doi.org/10.1093/toxsci/kfw014)

## Population and dosing

**Population:** female Sprague-Dawley rats and humans · condition experimental oral exposure · age group adult.

**Dosing:** 70 mg, oral, multiple, every 0.1 h.

**Dosed compound ≠ measured compound:** dosed Atrazine, measured 6-Deisopropylatrazine.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 18 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_6_deisopropylatrazine clm_f_6_deisopropylatrazine kel_6_deisopropylatrazine kel_deethylatrazine kel_diaminochlorotriazine kel_6_deisopropylatrazine_2 vmax_6_deisopropylatrazine km_6_deisopropylatrazine qh_6_deisopropylatrazine vmax_6_deisopropylatrazine_2 km_6_deisopropylatrazine_2 qh_deethylatrazine vmax_deethylatrazine km_deethylatrazine qh_diaminochlorotriazine clm_f_6_deisopropylatrazine_2 cl_deethylatrazine cl_diaminochlorotriazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KADUOATRAC | kabs | 0.09 | 1/h |
| KMETATRA_ISO_OR2C | CLm/F | 1.05 | L/h |
| KADUOISOC | kel | 0.8 | 1/h |
| KADUOETHYLC | kel | 0.6 | 1/h |
| KADUODAC | kel | 0.6 | 1/h |
| KELIMATRAC | kel | 41.01 | 1/h |
| VMAXCATRAI | Vmax | 188.2 | µmol/h/BW0.75 |
| KMATRA | Km | 30.0 | µmol/L |
| KELIMISOC | QH | 48.4 | L/h |
| VMAXCISO | Vmax | 25.1 | µmol/h/BW0.75 |
| KMISO | Km | 13.0 | µmol/L |
| KELIMETHYLC | QH | 7.07 | L/h |
| VMAXCETHYL | Vmax | 25.1 | µmol/h/BW0.75 |
| KMETHYL | Km | 13.0 | µmol/L |
| KELIMDAC | QH | 20.6 | L/h |
| CLRISOC | CLm/F | 0.2 | L/h |
| CLRDEAC | CL | 0.2 | L/h |
| CLRDAC | CL | 0.069 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_6_deisopropylatrazine/D_6Deisopropylatrazine_Campbell2016_human/D_6Deisopropylatrazine_Campbell2016_human_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.4). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected due to a dimension mismatch on Km parameters and an unreachable metabolite compartment.**

The Km parameters for Atrazine, 6-Deisopropylatrazine, and Deethylatrazine were recorded with units of µmol/L, which conflicted with the required mass concentration dimension. Additionally, the model structure included an orphan compartment or unlinked metabolite, making the dose path incomplete. The second reader also disagreed on the primary analyte, identifying Atrazine instead of 6-Deisopropylatrazine. Extracted — 6 deisopropylatrazine: kabs 0.09 1/h, CLm/F 1.05 L/h, kel 0.8 1/h, kel 41 1/h, Vmax 188 µmol/h/BW0.75, Km 30 µmol/L, QH 48.4 L/h, Vmax 25.1 µmol/h/BW0.75, … (+2); Deethylatrazine: kel 0.6 1/h, QH 7.07 L/h, Vmax 25.1 µmol/h/BW0.75, Km 13 µmol/L, CL 0.2 L/h; Diaminochlorotriazine: kel 0.6 1/h, QH 20.6 L/h, CL 0.069 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has 6-Deisopropylatrazine, the second reading Atrazine; it also differs on 20 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KADUOATRAC | `Q49` · kabs | 0.09 | 1/h | 2.5e-05 | 1/s | 1/h | exact (1) | kfw014-T3:row2:col4 |
| KMETATRA_ISO_OR2C | `Q351` · CLm/F | 1.05 | L/h | 2.917e-07 | m3/s | L/h | exact (1) | kfw014-T3:row4:col4 |
| KADUOISOC | `Q47` · kel | 0.8 | 1/h | 0.0002222 | 1/s | 1/h | exact (1) | kfw014-T3:row6:col4 |
| KADUOETHYLC | `Q47` · kel | 0.6 | 1/h | 0.0001667 | 1/s | 1/h | exact (1) | kfw014-T3:row7:col4 |
| KADUODAC | `Q47` · kel | 0.6 | 1/h | 0.0001667 | 1/s | 1/h | exact (1) | kfw014-T3:row8:col4 |
| KELIMATRAC | `Q47` · kel | 41.01 | 1/h | 0.01139 | 1/s | 1/h | llm (0.6) | kfw014-T3:row10:col4 |
| VMAXCATRAI | `Q66` · Vmax | 188.2 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row11:col4 |
| KMATRA | `Q1` · Km | 30.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row13:col4 |
| KELIMISOC | `Q369` · QH | 48.4 | L/h | 1.344e-05 | m3/s | L/h | exact (1) | kfw014-T3:row14:col4 |
| VMAXCISO | `Q66` · Vmax | 25.1 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row15:col4 |
| KMISO | `Q1` · Km | 13.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row16:col4 |
| KELIMETHYLC | `Q369` · QH | 7.07 | L/h | 1.964e-06 | m3/s | L/h | exact (1) | kfw014-T3:row17:col4 |
| VMAXCETHYL | `Q66` · Vmax | 25.1 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row18:col4 |
| KMETHYL | `Q1` · Km | 13.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row19:col4 |
| KELIMDAC | `Q369` · QH | 20.6 | L/h | 5.722e-06 | m3/s | L/h | exact (1) | kfw014-T3:row22:col4 |
| CLRISOC | `Q351` · CLm/F | 0.2 | L/h | 5.556e-08 | m3/s | L/h | exact (1) | kfw014-T3:row24:col4 |
| CLRDEAC | `Q22` · CL | 0.2 | L/h | 5.556e-08 | m3/s | L/h | exact (1) | kfw014-T3:row25:col4 |
| CLRDAC | `Q22` · CL | 0.069 | L/h | 1.917e-08 | m3/s | L/h | exact (1) | kfw014-T3:row26:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- linked 'KADUOATRAC' as 'ka' → Q49 (kabs) for  — compound marker removed
- unit_dimension_unknown: '/h*BW0.25' (kabs)
- dropped unlinked row (NIL): 'KSTDUOATRAC' — extend the ontology if this is a real PK parameter (source ['kfw014-T3:row3:col4'])
- unit_dimension_unknown: '/h*BW0.25' (CL)
- dropped duplicate Q22 ('KMETATRA_ETHYL_OR2C', value '0.26') — already have one for this compound
- unit_dimension_unknown: '/h*BW0.25' (kel)
- unit_dimension_unknown: 'L/h-kg Liver' (kel)
- unit_dimension_unknown: 'µmol/h/BW0.75' (Vmax)
- dropped duplicate Q66 ('VMAXCATRAE', value '752.6') — already have one for this compound
- unit_dimension_mismatch: 'KMATRA' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'L/h-kg Liver' (QH)
- unit_dimension_mismatch: 'KMISO' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'KMETHYL' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'L/h*BW' (CL)
- implicit units: 'KADUOATRAC' → 1/h (from the popPK convention: 'First-order rate constants for absorption are conventionally expressed in 1/h.')
- implicit units: 'KMETATRA_ISO_OR2C' → L/h (from the popPK convention: 'Clearance parameters are conventionally expressed in L/h.')
- implicit units: 'KADUOISOC' → 1/h (from the popPK convention: 'First-order elimination rate constants are conventionally expressed in 1/h.')
- implicit units: 'KADUOETHYLC' → 1/h (from the popPK convention: 'First-order elimination rate constants are conventionally expressed in 1/h.')
- implicit units: 'KADUODAC' → 1/h (from the popPK convention: 'First-order elimination rate constants are conventionally expressed in 1/h.')
- implicit units: 'KELIMATRAC' → 1/h (from the popPK convention: 'First-order elimination rate constants are conventionally expressed in 1/h.')
- implicit units: 'VMAXCATRAI' — the LLM proposed 'µmol/h/kg', whose dimension does not fit Q66; left unset
- implicit units: 'KELIMISOC' → L/h (from the popPK convention: 'Hepatic clearance (CL_H) is conventionally expressed in L/h.')
- implicit units: 'VMAXCISO' — the LLM proposed 'µmol/h/kg', whose dimension does not fit Q66; left unset
- implicit units: 'KELIMETHYLC' → L/h (from the popPK convention: 'Hepatic clearance (CL_H) is conventionally expressed in L/h.')
- implicit units: 'VMAXCETHYL' — the LLM proposed 'µmol/h/kg', whose dimension does not fit Q66; left unset
- implicit units: 'KELIMDAC' → L/h (from the popPK convention: 'Hepatic clearance (CL_H) is conventionally expressed in L/h.')
- implicit units: 'CLRISOC' → L/h (from the popPK convention: 'Clearance parameters are conventionally expressed in L/h.')
- implicit units: 'CLRDEAC' → L/h (from the popPK convention: 'Clearance parameters are conventionally expressed in L/h.')
- implicit units: 'CLRDAC' → L/h (from the popPK convention: 'Clearance parameters are conventionally expressed in L/h.')
- metabolite 6-deisopropylatrazine: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=6-Deisopropylatrazine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q369)')
- status held at "Needs review" — not promoted
- population split: 'human' subgroup of Campbell_2016 (paper reports 2 populations: human, rat)
- row roles (LLM): model_class=pbpk; 24/24 row label(s) assigned, 26 linked by role; re-tagged parent→6-Deisopropylatrazine ×10, parent→Deethylatrazine ×10, parent→Diaminochlorotriazine ×6
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 3
- toxin: the located table(s) gave no kinetic value — 5 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.4 (14/35 fields) | 21 |

<details><summary>21 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['atrazine', '6-deisopropylatrazine', 'metabolism'], ['atrazine', 'deethylatrazine', 'metabolism'], ['6-deisopropylatrazine', 'diaminochlorotriazine', 'metabolism'], ['deethylatrazine', 'diaminochlorotriazine', 'metabolism']] | [['atrazine', 'dia', 'metabolism'], ['atrazine', 'dea', 'metabolism'], ['dia', 'dact', 'metabolism'], ['dea', 'dact', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[clrdac]` | 0.069 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clrdeac]` | 0.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clrisoc]` | 0.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kaduodac].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kaduoethylc].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kaduoisoc].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kelimatrac].parameter_id` | Q47 | Q3 | mismatch |
| `gpt-oss-120b` | `parameters[kelimdac].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kelimethylc].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kelimisoc].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kmetatra_ethyl_or2c]` |  | 0.26 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kmetatra_iso_or2c].parameter_id` | Q351 | Q370 | mismatch |
| `gpt-oss-120b` | `parameters[kmethyl]` | 13.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kstduoatrac]` |  | 0.181 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmaxcatrae]` |  | 752.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmaxcatrai].parameter_id` | Q66 | Q305 | mismatch |
| `gpt-oss-120b` | `parameters[vmaxcethyl]` | 25.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmaxciso].parameter_id` | Q66 | Q305 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | 6-Deisopropylatrazine | Atrazine | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 18 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row13:col4'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row16:col4'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row19:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row25:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row26:col4'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row4:col4'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row24:col4'] |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row14:col4'] |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row17:col4'] |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row22:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row6:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row7:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row8:col4'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row10:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['kfw014-T3:row2:col4'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row11:col4'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row15:col4'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row18:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['yes', 'yes', 'yes', 'yes'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.2 L/h | ['kfw014-T3:row25:col4'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.069 L/h | ['kfw014-T3:row26:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B6_deisopropylatrazine%5D%20D_6Deisopropylatrazine_Campbell2016_human&amp;body=Drug%3A%206_deisopropylatrazine%0ARecord%3A%20D_6Deisopropylatrazine_Campbell2016_human%0APaper%3A%20Campbell_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_6_deisopropylatrazine%2FD_6Deisopropylatrazine_Campbell2016_human%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 02:11 UTC</sub>
