<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Atrazine&quot;,&quot;href&quot;:&quot;drugs/toxin_atrazine/&quot;},{&quot;label&quot;:&quot;Campbell_2016 \u00b7 rat&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Atrazine — `Atrazine_Campbell2016_rat`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> Deisopropylatrazine is an orphan compartment, and the Michaelis constant unit for atrazine metabolism cannot be converted to SI.

<div class="pk-model-meta" hidden drug="Atrazine" model-id="Atrazine_Campbell2016_rat" status="rejected" stale="false" population="55-kg adult female; female SD rats" measured-compound="Atrazine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Campbell JL, Andersen ME, Hinderliter PM, Yi KD, Pastoor TP, Breckenridge CB et al. PBPK Model for Atrazine and Its Chlorotriazine Metabolites in Rat and Human. Toxicological sciences : an official journal of the Society of Toxicology 150(2):441–453 (2016).
  ·  DOI: [10.1093/toxsci/kfw014](https://doi.org/10.1093/toxsci/kfw014)

## Population and dosing

**Population:** 55-kg adult female; female SD rats · condition chronic dietary exposure · age group adult.

**Dosing:** 3, 10, 30, 50, 100, 500 mg/kg/day, oral, multiple.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 21 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_atrazine kfm_deisopropylatrazine kfm_deethylatrazine kabs_deisopropylatrazine kabs_deethylatrazine kabs_diaminochlorotriazine qh_atrazine vmax_deisopropylatrazine vmax_deethylatrazine km_atrazine qh_deisopropylatrazine vmax_diaminochlorotriazine km_deisopropylatrazine qh_deethylatrazine km_deethylatrazine t1_2ka_deisopropylatrazine q3_deethylatrazine qh_diaminochlorotriazine cl_deisopropylatrazine cl_deethylatrazine cl_diaminochlorotriazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KADUOATRAC | kabs | 0.09 | 1/h |
| KMETATRA_ISO_OR2C | kfm | 0.917 | 1/h |
| KMETATRA_ETHYL_OR2C | kfm | 0.393 | /h*BW0.25 |
| KADUOISOC | kabs | 0.8 | /h*BW0.25 |
| KADUOETHYLC | kabs | 0.6 | /h*BW0.25 |
| KADUODAC | kabs | 0.6 | /h*BW0.25 |
| KELIMATRAC | QH | 41.01 | L/h-kg Liver |
| VMAXCATRAI | Vmax | 202.5 | µmol/h/BW0.75 |
| VMAXCATRAE | Vmax | 236.3 | µmol/h/BW0.75 |
| KMATRA | Km | 30.0 | µmol/L |
| KELIMISOC | QH | 48.4 | L/h-kg Liver |
| VMAXCISO | Vmax | 13.5 | µmol/h/BW0.75 |
| KMISO | Km | 13.0 | µmol/L |
| KELIMETHYLC | QH | 7.07 | L/h-kg Liver |
| KMETHYL | Km | 13.0 | µmol/L |
| KDAALBC | t1/2ka | 0.016 | /h*BW0.25 |
| KALBC | Q3 | 0.01 | /h*BW0.25 |
| KELIMDAC | QH | 1.191 | L/h-kg Liver |
| CLRISOC | CL | 0.0016 | L/h*BW |
| CLRDEAC | CL | 0.0053 | L/h*BW |
| CLRDAC | CL | 0.0521 | L/h*BW |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_atrazine/Atrazine_Campbell2016_rat/Atrazine_Campbell2016_rat_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.556). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Deisopropylatrazine is an orphan compartment, and the Michaelis constant unit for atrazine metabolism cannot be converted to SI.**

The model structure lacks a defined path from the dose to the Deisopropylatrazine compartment, rendering it unreachable. The Michaelis constant parameter for atrazine is defined with molar units, which dimensionally conflicts with the mass-based volume units required for the structural calculation. A reported unit was also missing, preventing a valid SI value for the parameter. Extracted — atrazine: kabs 0.09 1/h, QH 41 L/h-kg Liver, Km 30 µmol/L; Deisopropylatrazine: kfm 0.917 1/h, kabs 0.8 /h*BW0.25, Vmax 202 µmol/h/BW0.75, QH 48.4 L/h-kg Liver, Km 13 µmol/L, t1/2ka 0.016 /h*BW0.25, CL 0.0016 L/h*BW; Deethylatrazine: kfm 0.393 /h*BW0.25, kabs 0.6 /h*BW0.25, Vmax 236 µmol/h/BW0.75, QH 7.07 L/h-kg Liver, Km 13 µmol/L, Q3 0.01 /h*BW0.25, CL 0.0053 L/h*BW; Diaminochlorotriazine: kabs 0.6 /h*BW0.25, Vmax 13.5 µmol/h/BW0.75, QH 1.19 L/h-kg Liver, CL 0.0521 L/h*BW.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has atrazine → deisopropylatrazine (metabolism); atrazine → deethylatrazine (metabolism); deisopropylatrazine → diaminochlorotriazine (metabolism) …, the second reading atrazine → deethylatrazine (metabolic_conversion); atrazine → deisopropylatrazine (metabolic_conversion); deethylatrazine → diaminochlorotriazine (metabolic_conversion) …; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KADUOATRAC | `Q49` · kabs | 0.09 | 1/h | 2.5e-05 | 1/s | 1/h | exact (1) | kfw014-T3:row2:col3 |
| KMETATRA_ISO_OR2C | `Q305` · kfm | 0.917 | 1/h | 0.0002547 | 1/s | 1/h | exact (1) | kfw014-T3:row4:col3 |
| KMETATRA_ETHYL_OR2C | `Q305` · kfm | 0.393 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | exact (1) | kfw014-T3:row5:col3 |
| KADUOISOC | `Q49` · kabs | 0.8 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | exact (1) | kfw014-T3:row6:col3 |
| KADUOETHYLC | `Q49` · kabs | 0.6 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | exact (1) | kfw014-T3:row7:col3 |
| KADUODAC | `Q49` · kabs | 0.6 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | exact (1) | kfw014-T3:row8:col3 |
| KELIMATRAC | `Q369` · QH | 41.01 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row10:col3 |
| VMAXCATRAI | `Q66` · Vmax | 202.5 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row11:col3 |
| VMAXCATRAE | `Q66` · Vmax | 236.3 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row12:col3 |
| KMATRA | `Q1` · Km | 30.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row13:col3 |
| KELIMISOC | `Q369` · QH | 48.4 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row14:col3 |
| VMAXCISO | `Q66` · Vmax | 13.5 | µmol/h/BW0.75 |  |  | (µM·ol)/(h·.75·bw0) | llm (0.6) | kfw014-T3:row15:col3 |
| KMISO | `Q1` · Km | 13.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row16:col3 |
| KELIMETHYLC | `Q369` · QH | 7.07 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row17:col3 |
| KMETHYL | `Q1` · Km | 13.0 | µmol/L |  |  | (µM·ol)/l | llm (0.6) | kfw014-T3:row19:col3 |
| KDAALBC | `Q95` · t1/2ka | 0.016 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | llm (0.6) | kfw014-T3:row20:col3 |
| KALBC | `Q308` · Q3 | 0.01 | /h*BW0.25 |  |  | 1/(h·.25·bw0) | llm (0.6) | kfw014-T3:row21:col3 |
| KELIMDAC | `Q369` · QH | 1.191 | L/h-kg Liver |  |  | 1/(h·kg·iver) | exact (1) | kfw014-T3:row22:col3 |
| CLRISOC | `Q22` · CL | 0.0016 | L/h*BW |  |  | l/(h·bw) | exact (1) | kfw014-T3:row24:col3 |
| CLRDEAC | `Q22` · CL | 0.0053 | L/h*BW |  |  | l/(h·bw) | exact (1) | kfw014-T3:row25:col3 |
| CLRDAC | `Q22` · CL | 0.0521 | L/h*BW |  |  | l/(h·bw) | exact (1) | kfw014-T3:row26:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'rat' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'DOINSOL' — extend the ontology if this is a real PK parameter (source ['kfw014-T3:row1:col3'])
- linked 'KADUOATRAC' as 'ka' → Q49 (kabs) for  — compound marker removed
- unit_dimension_unknown: '/h*BW0.25' (kabs)
- dropped unlinked row (NIL): 'KSTDUOATRAC' — extend the ontology if this is a real PK parameter (source ['kfw014-T3:row3:col3'])
- unit_dimension_unknown: '/h*BW0.25' (kfm)
- linked 'KELIMATRAC' as 'hepatic blood flow' → Q369 (QH) for  — compound marker removed
- unit_dimension_unknown: 'L/h-kg Liver' (QH)
- unit_dimension_unknown: 'µmol/h/BW0.75' (Vmax)
- unit_dimension_mismatch: 'KMATRA' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'KMISO' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q66 ('VMAXCETHYL', value '25.3') — already have one for this compound
- unit_dimension_mismatch: 'KMETHYL' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: '/h*BW0.25' (t1/2ka )
- unit_dimension_unknown: '/h*BW0.25' (Q3)
- unit_dimension_unknown: 'L/h*BW' (CL)
- implicit units: 'KADUOATRAC' → 1/h (from the popPK convention: 'Absorption rate constants (KADUO*) are first-order rate constants describing the fractional rate of drug absorption; the')
- implicit units: 'KMETATRA_ISO_OR2C' → 1/h (from the paper text: 'The text states: "The resulting rate constants were used in the PBPK model; the units were expressed as µmol/h/kg BW0.75')
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CLRISOC); Q22 (CLRDEAC); Q22 (CLRDAC)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Atrazine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q369)')
- status held at "Needs review" — not promoted
- population split: 'rat' subgroup of Campbell_2016 (paper reports 2 populations: human, rat)
- row roles (LLM): model_class=pbpk; 24/24 row label(s) assigned, 26 linked by role; re-tagged parent→Deisopropylatrazine ×13, parent→Deethylatrazine ×13, parent→Diaminochlorotriazine ×10
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 3
- toxin: the located table(s) gave no kinetic value — 5 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.556 (20/36 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['atrazine', 'deisopropylatrazine', 'metabolism'], ['atrazine', 'deethylatrazine', 'metabolism'], ['deisopropylatrazine', 'diaminochlorotriazine', 'metabolism'], ['deethylatrazine', 'diaminochlorotriazine', 'metabolism']] | [['atrazine', 'deethylatrazine', 'metabolic_conversion'], ['atrazine', 'deisopropylatrazine', 'metabolic_conversion'], ['deethylatrazine', 'diaminochlorotriazine', 'metabolic_conversion'], ['deisopropylatrazine', 'diaminochlorotriazine', 'metabolic_conversion']] | mismatch |
| `gpt-oss-120b` | `parameters[clrdac]` | 0.0521 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clrdeac]` | 0.0053 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clrisoc]` | 0.0016 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[doinsol]` |  | 2400 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kalbc].parameter_id` | Q308 | Q47 | mismatch |
| `gpt-oss-120b` | `parameters[kdaalbc].parameter_id` | Q95 | Q331 | mismatch |
| `gpt-oss-120b` | `parameters[kelimatrac].parameter_id` | Q369 | Q3 | mismatch |
| `gpt-oss-120b` | `parameters[kelimdac].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kelimethylc].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kelimisoc].parameter_id` | Q369 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[kmethyl]` | 13.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kstduoatrac]` |  | 0.181 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmaxcatrae].parameter_id` | Q66 | Q370 | mismatch |
| `gpt-oss-120b` | `parameters[vmaxcatrai].parameter_id` | Q66 | Q370 | mismatch |
| `gpt-oss-120b` | `parameters[vmaxciso].parameter_id` | Q66 | Q370 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 21 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row13:col3'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row16:col3'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µmol/L ([substance] / [length] ** 3) | ['kfw014-T3:row19:col3'] |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['kfw014-T3:row4:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['kfw014-T3:row2:col3'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | L/h*BW | ['kfw014-T3:row24:col3'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | L/h*BW | ['kfw014-T3:row25:col3'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | L/h*BW | ['kfw014-T3:row26:col3'] |
| C5_unit_missing_Q305 | fail | 1 / [time] | /h*BW0.25 | ['kfw014-T3:row5:col3'] |
| C5_unit_missing_Q308 | fail | [length] ** 3 / [time] | /h*BW0.25 | ['kfw014-T3:row21:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row10:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row14:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row17:col3'] |
| C5_unit_missing_Q369 | fail | [length] ** 3 / [time] | L/h-kg Liver | ['kfw014-T3:row22:col3'] |
| C5_unit_missing_Q49 | fail | 1 / [time] | /h*BW0.25 | ['kfw014-T3:row6:col3'] |
| C5_unit_missing_Q49 | fail | 1 / [time] | /h*BW0.25 | ['kfw014-T3:row7:col3'] |
| C5_unit_missing_Q49 | fail | 1 / [time] | /h*BW0.25 | ['kfw014-T3:row8:col3'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row11:col3'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row12:col3'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | µmol/h/BW0.75 | ['kfw014-T3:row15:col3'] |
| C5_unit_missing_Q95 | fail | [time] | /h*BW0.25 | ['kfw014-T3:row20:col3'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['rate constant', 'rate constant'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batrazine%5D%20Atrazine_Campbell2016_rat&amp;body=Drug%3A%20atrazine%0ARecord%3A%20Atrazine_Campbell2016_rat%0APaper%3A%20Campbell_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_atrazine%2FAtrazine_Campbell2016_rat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 08:44 UTC</sub>
