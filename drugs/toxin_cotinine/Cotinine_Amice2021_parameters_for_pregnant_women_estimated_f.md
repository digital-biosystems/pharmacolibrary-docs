<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Animal toxins&quot;,&quot;href&quot;:&quot;toxins/ANIM.md&quot;},{&quot;label&quot;:&quot;Cotinine&quot;,&quot;href&quot;:&quot;drugs/toxin_cotinine/&quot;},{&quot;label&quot;:&quot;Amice_2021 \u00b7 parameters_for_pregnant_women_estimated_from_dempsey_et_al&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cotinine_Dempsey2013_reference&quot;,&quot;label&quot;:&quot;Dempsey_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cotinine/Cotinine_Dempsey2013_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cotinine_Kovar2020_reference&quot;,&quot;label&quot;:&quot;Kovar_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cotinine/Cotinine_Kovar2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cotinine_Yamazaki2010_reference&quot;,&quot;label&quot;:&quot;Yamazaki_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cotinine/Cotinine_Yamazaki2010_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cotinine — `Cotinine_Amice2021_parameters_for_pregnant_women_estimated_f`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Cotinine lacks kinetic quantities because no half-life, rate constant, volume, or clearance was extracted for this exposure paper.

<div class="pk-model-meta" hidden drug="Cotinine" model-id="Cotinine_Amice2021_parameters_for_pregnant_women_estimated_f" status="rejected" stale="false" population="Pregnant women" measured-compound="Cotinine" parameterization="mechanistic" topology="1C"></div>

## Citation
Amice B, Ho H, Zhang E, Bullen C. Physiologically Based Pharmacokinetic Modelling for Nicotine and Cotinine Clearance in Pregnant Women. Frontiers in pharmacology 12:688597 (2021).
  ·  DOI: [10.3389/fphar.2021.688597](https://doi.org/10.3389/fphar.2021.688597)

## Population and dosing

**Population:** Pregnant women · condition Pregnancy (week 30) · age group adult.

**Dosed compound ≠ measured compound:** dosed Nicotine and Cotinine, measured Cotinine.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clh_cotinine clr_cotinine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Nicotine hepatic clearance | CLH | 26.6 | mL/h/kg |
| Nicotine renal clearance | CLR | 0.3 | mL/min/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_cotinine/Cotinine_Amice2021_parameters_for_pregnant_women_estimated_f/Cotinine_Amice2021_parameters_for_pregnant_women_estimated_f_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Cotinine lacks kinetic quantities because no half-life, rate constant, volume, or clearance was extracted for this exposure paper.**

The record lists nicotine parameters like CLH (26.6 mL/h/kg) but omits all kinetic descriptors for cotinine itself. This absence aligns with the finding that the paper provides no fitted half-life, rate constant, volume, or clearance for the measured compound. Consequently, the model was rejected for failing to define the pharmacokinetic behavior of cotinine. Extracted — cotinine: CLH 26.6 mL/h/kg, CLR 0.3 mL/min/kg.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Nicotine hepatic clearance | `Q25` · CLH | 26.6 | mL/h/kg | 5.172e-07 | m3/s | L/h | llm_confirmed (0.6) | T1:row1:col3 |
| Nicotine renal clearance | `Q26` · CLR | 0.3 | mL/min/kg | 3.5e-07 | m3/s | L/h | llm_confirmed (0.6) | T1:row2:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q25 ('Cotinine hepatic clearance', value '1.2') — already have one for this compound
- dropped duplicate Q26 ('Cotinine renal clearance', value '0.3') — already have one for this compound
- implicit units: 'Nicotine hepatic clearance' → mL/h/kg (from the paper text: "Table 1 footnote a states 'Unit: ml/h/kg.' for hepatic clearance parameters.")
- implicit units: 'Nicotine renal clearance' → mL/min/kg (from the paper text: "Table 1 footnote b states 'Unit: ml/min/kg.' for renal clearance parameters.")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Cotinine
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'The NIC and COT models are connected from the liver compartment, representing the biotransformation from nicotine to cot')
- population split: 'parameters for pregnant women, estimated from dempsey et al. (2002), taghavi et al. (2018), b' subgroup of Amice_2021 (paper reports 3 populations: parameter for men curvall et al. (1990), a, parameters for pregnant women, estimated from dempsey et al. (2002), taghavi et al. (2018), b, parameters for women dempsey et al. (2002), b)
- row roles (LLM): model_class=pbpk; 4/4 row label(s) assigned, 12 linked by role
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 1

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['T1:row1:col3'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['T1:row2:col3'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcotinine%5D%20Cotinine_Amice2021_parameters_for_pregnant_women_estimated_f&amp;body=Drug%3A%20cotinine%0ARecord%3A%20Cotinine_Amice2021_parameters_for_pregnant_women_estimated_f%0APaper%3A%20Amice_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cotinine%2FCotinine_Amice2021_parameters_for_pregnant_women_estimated_f%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-10 09:15 UTC</sub>
