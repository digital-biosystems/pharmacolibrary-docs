<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;6-Deisopropylatrazine&quot;,&quot;href&quot;:&quot;drugs/toxin_6_deisopropylatrazine/&quot;},{&quot;label&quot;:&quot;Campbell_2016 \u00b7 rat&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 6-Deisopropylatrazine — `D_6Deisopropylatrazine_Campbell2016_rat`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Rejected because the model has an unreachable metabolite compartment and a dimension mismatch in the substrate concentration parameter for 6-deisopropylatrazine.

<div class="pk-model-meta" hidden drug="6-Deisopropylatrazine" model-id="D_6Deisopropylatrazine_Campbell2016_rat" status="rejected" stale="false" population="female Sprague-Dawley rats and humans" measured-compound="6-Deisopropylatrazine" parameterization="apparent" topology="general_linear"></div>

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

<div class="pk-prov-rows" hidden data-keys="fg_6_deisopropylatrazine clm_f_6_deisopropylatrazine kel_6_deisopropylatrazine kel_deethylatrazine kel_diaminochlorotriazine kel_6_deisopropylatrazine_2 vmax_6_deisopropylatrazine km_6_deisopropylatrazine qh_6_deisopropylatrazine vmax_6_deisopropylatrazine_2 km_6_deisopropylatrazine_2 qh_deethylatrazine vmax_deethylatrazine km_deethylatrazine equation_variable_6_deisopropylatrazine qh_diaminochlorotriazine clm_f_6_deisopropylatrazine_2 cl_deethylatrazine cl_diaminochlorotriazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KADUOATRAC | FG | 0.09 | /h*BW0.25 |
| KMETATRA_ISO_OR2C | CLm/F | 0.917 | /h*BW0.25 |
| KADUOISOC | kel | 0.8 | 1/h |
| KADUOETHYLC | kel | 0.6 | 1/h |
| KADUODAC | kel | 0.6 | 1/h |
| KELIMATRAC | kel | 41.01 | 1/h |
| VMAXCATRAI | Vmax | 202.5 | µmol/h/BW0.75 |
| KMATRA | Km | 30.0 | µmol/L |
| KELIMISOC | QH | 48.4 | L/h-kg Liver |
| VMAXCISO | Vmax | 13.5 | µmol/h/BW0.75 |
| KMISO | Km | 13.0 | µmol/L |
| KELIMETHYLC | QH | 7.07 | L/h-kg Liver |
| VMAXCETHYL | Vmax | 25.3 | µmol/h/BW0.75 |
| KMETHYL | Km | 13.0 | µmol/L |
| KALBC | equation variable | 0.01 | /h*BW0.25 |
| KELIMDAC | QH | 1.191 | L/h-kg Liver |
| CLRISOC | CLm/F | 0.0016 | L/h*BW |
| CLRDEAC | CL | 0.0053 | L/h |
| CLRDAC | CL | 0.0521 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_6_deisopropylatrazine/D_6Deisopropylatrazine_Campbell2016_rat/D_6Deisopropylatrazine_Campbell2016_rat_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.359). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Rejected because the model has an unreachable metabolite compartment and a dimension mismatch in the substrate concentration parameter for 6-deisopropylatrazine.**

The model structure defines 6-deisopropylatrazine and deethylatrazine as metabolites formed in a hepatic compartment, but the review identified them as unreachable or orphaned entities lacking a valid path from the dose. Additionally, a dimensionality check failed for a parameter with units of micromoles per liter, finding a conflict with expected mass per volume dimensions. The record was also held back because a reported unit could not be converted to the International System of Units, preventing a standard value from being calculated for a specific parameter. Extracted — 6 deisopropylatrazine: FG 0.09 /h*BW0.25, CLm/F 0.917 /h*BW0.25, kel 0.8 1/h, kel 41 1/h, Vmax 202 µmol/h/BW0.75, Km 30 µmol/L, QH 48.4 L/h-kg Liver, Vmax 13.5 µmol/h/BW0.75, … (+2); Deethylatrazine: kel 0.6 1/h, QH 7.07 L/h-kg Liver, Vmax 25.3 µmol/h/BW0.75, Km 13 µmol/L, CL 0.0053 L/h; Diaminochlorotriazine: kel 0.6 1/h, QH 1.19 L/h-kg Liver, CL 0.0521 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has 6-Deisopropylatrazine, the second reading Atrazine; it also differs on 24 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KADUOATRAC | `Q41` · FG | 0.09 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | llm (0.6) | kfw014-T3:row2:col3 |
| KMETATRA_ISO_OR2C | `Q351` · CLm/F | 0.917 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | exact (1) | kfw014-T3:row4:col3 |
| KADUOISOC | `Q47` · kel | 0.8 | 1/h | 0.0002222 | 1/s | 1/h | exact (1) | kfw014-T3:row6:col3 |
| KADUOETHYLC | `Q47` · kel | 0.6 | 1/h | 0.0001667 | 1/s | 1/h | exact (1) | kfw014-T3:row7:col3 |
| KADUODAC | `Q47` · kel | 0.6 | 1/h | 0.0001667 | 1/s | 1/h | exact (1) | kfw014-T3:row8:col3 |
| KELIMATRAC | `Q47` · kel | 41.01 | 1/h | 0.01139 | 1/s | 1/h | llm (0.6) | kfw014-T3:row10:col3 |
| VMAXCATRAI | `Q66` · Vmax | 202.5 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row11:col3 |
| KMATRA | `Q1` · Km | 30.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row13:col3 |
| KELIMISOC | `Q369` · QH | 48.4 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row14:col3 |
| VMAXCISO | `Q66` · Vmax | 13.5 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row15:col3 |
| KMISO | `Q1` · Km | 13.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row16:col3 |
| KELIMETHYLC | `Q369` · QH | 7.07 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row17:col3 |
| VMAXCETHYL | `Q66` · Vmax | 25.3 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row18:col3 |
| KMETHYL | `Q1` · Km | 13.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row19:col3 |
| KALBC | `Q900` · equation variable | 0.01 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | llm (0.6) | kfw014-T3:row21:col3 |
| KELIMDAC | `Q369` · QH | 1.191 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row22:col3 |
| CLRISOC | `Q351` · CLm/F | 0.0016 | L/h*BW |  |  | l/(h·bw) | exact (1) | kfw014-T3:row24:col3 |
| CLRDEAC | `Q22` · CL | 0.0053 | L/h | 1.472e-09 | m3/s | L/h | exact (1) | kfw014-T3:row25:col3 |
| CLRDAC | `Q22` · CL | 0.0521 | L/h | 1.447e-08 | m3/s | L/h | exact (1) | kfw014-T3:row26:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'DOINSOL' — extend the ontology if this is a real PK parameter (source ['kfw014-T3:row1:col3'])
- unit_dimension_unknown: '/h*BW0.25' (FG)
- dropped unlinked row (NIL): 'KSTDUOATRAC' — extend the ontology if this is a real PK parameter (source ['kfw014-T3:row3:col3'])
- unit_dimension_unknown: '/h*BW0.25' (CL)
- dropped duplicate Q22 ('KMETATRA_ETHYL_OR2C', value '0.393') — already have one for this compound
- unit_dimension_unknown: '/h*BW0.25' (kel)
- unit_dimension_unknown: 'L/h-kg Liver' (kel)
- unit_dimension_unknown: 'µmol/h/BW0.75' (Vmax)
- dropped duplicate Q66 ('VMAXCATRAE', value '236.3') — already have one for this compound
- unit_dimension_mismatch: 'KMATRA' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'L/h-kg Liver' (QH)
- unit_dimension_mismatch: 'KMISO' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'KMETHYL' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'KDAALBC' — extend the ontology if this is a real PK parameter (source ['kfw014-T3:row20:col3'])
- unit_dimension_unknown: '/h*BW0.25' (equation variable)
- unit_dimension_unknown: 'L/h*BW' (CL)
- implicit units: 'KMETATRA_ISO_OR2C' — the LLM proposed 'µmol/h/kg BW0.75', whose dimension does not fit Q22; left unset
- implicit units: 'KADUOISOC' → 1/h (from the popPK convention: 'First-order elimination rate constants (kel) are conventionally expressed in reciprocal time units (1/h) in population P')
- implicit units: 'KADUOETHYLC' → 1/h (from the popPK convention: 'First-order elimination rate constants (kel) are conventionally expressed in reciprocal time units (1/h). The value 0.6 ')
- implicit units: 'KADUODAC' → 1/h (from the popPK convention: 'First-order elimination rate constants (kel) are conventionally expressed in reciprocal time units (1/h). The value 0.6 ')
- implicit units: 'KELIMATRAC' → 1/h (from the popPK convention: 'First-order elimination rate constants (kel) are conventionally expressed in reciprocal time units (1/h). The value 41.0')
- implicit units: 'VMAXCATRAI' — the LLM proposed 'µmol/h/kg BW0.75', whose dimension does not fit Q66; left unset
- implicit units: 'KELIMISOC' — the LLM proposed '1/h', whose dimension does not fit Q369; left unset
- implicit units: 'VMAXCISO' — the LLM proposed 'µmol/h/kg BW0.75', whose dimension does not fit Q66; left unset
- implicit units: 'KELIMETHYLC' — the LLM proposed '1/h', whose dimension does not fit Q369; left unset
- implicit units: 'VMAXCETHYL' — the LLM proposed 'µmol/h/kg BW0.75', whose dimension does not fit Q66; left unset
- implicit units: 'KELIMDAC' — the LLM proposed '1/h', whose dimension does not fit Q369; left unset
- implicit units: 'CLRISOC' — the LLM proposed '1/h', whose dimension does not fit Q22; left unset
- implicit units: 'CLRDEAC' → L/h (from the popPK convention: 'The parameter name CLRDEAC indicates Clearance. The standard unit for clearance in population PK is L/h.')
- implicit units: 'CLRDAC' → L/h (from the popPK convention: 'The parameter name CLRDAC indicates Clearance. The standard unit for clearance in population PK is L/h.')
- metabolite 6-deisopropylatrazine: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=6-Deisopropylatrazine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q369)')
- status held at "Needs review" — not promoted
- population split: 'rat' subgroup of Campbell_2016 (paper reports 2 populations: human, rat)
- row roles (LLM): model_class=pbpk; 24/24 row label(s) assigned, 26 linked by role; re-tagged parent→6-Deisopropylatrazine ×10, parent→Deethylatrazine ×10, parent→Diaminochlorotriazine ×6
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 3
- toxin: the located table(s) gave no kinetic value — 5 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.359 (14/39 fields) | 25 |

<details><summary>25 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['atrazine', '6-deisopropylatrazine', 'metabolism'], ['atrazine', 'deethylatrazine', 'metabolism'], ['6-deisopropylatrazine', 'diaminochlorotriazine', 'metabolism'], ['deethylatrazine', 'diaminochlorotriazine', 'metabolism']] | [['atrazine', 'dia', 'metabolism'], ['atrazine', 'dea', 'metabolism'], ['dia', 'dact', 'metabolism'], ['dea', 'dact', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[clrdac]` | 0.0521 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clrdeac]` | 0.0053 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clrisoc]` | 0.0016 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[doinsol]` |  | 2400 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kaduoatrac].parameter_id` | Q41 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kaduodac].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kaduoethylc].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kaduoisoc].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[kalbc].parameter_id` | Q900 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kdaalbc]` |  | 0.016 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kelimatrac].parameter_id` | Q47 | Q3 | mismatch |
| `gpt-oss-120b` | `parameters[kelimdac]` | 1.191 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kelimethylc].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kelimisoc].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kmetatra_ethyl_or2c]` |  | 0.393 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kmetatra_iso_or2c].parameter_id` | Q351 | Q370 | mismatch |
| `gpt-oss-120b` | `parameters[kmethyl]` | 13.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kstduoatrac]` |  | 0.181 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmaxcatrae]` |  | 236.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmaxcatrai].parameter_id` | Q66 | Q305 | mismatch |
| `gpt-oss-120b` | `parameters[vmaxcethyl]` | 25.3 |  | only_one_extracted |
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
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row13:col3'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row16:col3'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row19:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row25:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['kfw014-T3:row26:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row6:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row7:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row8:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfw014-T3:row10:col3'] |
| C5_unit_missing_Q351 | fail | [length] ** 3 / [time] | /h*BW0.25 | ['kfw014-T3:row4:col3'] |
| C5_unit_missing_Q351 | fail | [length] ** 3 / [time] | L/h*BW | ['kfw014-T3:row24:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row14:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row17:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row22:col3'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row11:col3'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row15:col3'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row18:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['yes', 'yes', 'yes', 'yes'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0053 L/h | ['kfw014-T3:row25:col3'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0521 L/h | ['kfw014-T3:row26:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B6_deisopropylatrazine%5D%20D_6Deisopropylatrazine_Campbell2016_rat&amp;body=Drug%3A%206_deisopropylatrazine%0ARecord%3A%20D_6Deisopropylatrazine_Campbell2016_rat%0APaper%3A%20Campbell_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_6_deisopropylatrazine%2FD_6Deisopropylatrazine_Campbell2016_rat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 02:11 UTC</sub>
