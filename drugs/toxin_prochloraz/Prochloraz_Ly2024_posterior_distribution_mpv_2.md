<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Prochloraz&quot;,&quot;href&quot;:&quot;drugs/toxin_prochloraz/&quot;},{&quot;label&quot;:&quot;Ly_2024 \u00b7 posterior_distribution_mpv_2&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Prochloraz — `Prochloraz_Ly2024_posterior_distribution_mpv_2`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="Prochloraz" model-id="Prochloraz_Ly2024_posterior_distribution_mpv_2" status="needs_review" stale="false" population="zebrafish, rainbow trout" measured-compound="Prochloraz" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Ly TK, De Oliveira J, Chadili E, Le Menach K, Budzinski H, James A et al. Imazalil and prochloraz toxicokinetics in fish probed by a physiologically based kinetic (PBK) model. Environmental science and pollution research international 31(40):52758–52773 (2024).
  ·  DOI: [10.1007/s11356-024-34642-7](https://doi.org/10.1007/s11356-024-34642-7)

## Population and dosing

**Population:** zebrafish, rainbow trout · condition environmental exposure · age group mixed.

**Dosing:** 0.03, 0.3 µg/mL, waterborne, multiple, every 24 h.

> **Species: fish.** This record comes from an animal study (fish), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kp_prochloraz fu_prochloraz fab_imazalil km_prochloraz vmax_prochloraz kel_prochloraz kel_prochloraz_glucuronate_conjugates"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Blood:water partition coefficient | Kp | 698.3 | No unit |
| Unbound fraction | fu | 0.99 | No unit |
| Branchial bioavailability factor | Fab | 0.06 | No unit |
| Km | Km | 0.99 | µg/mL |
| Vmax | Vmax | 225.4 | µg/d |
| Feces elimination rate | kel | 0.25 | 1/d |
| Bile elimination rate | kel | 2.3 | 1/d |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_prochloraz/Prochloraz_Ly2024_posterior_distribution_mpv_2/Prochloraz_Ly2024_posterior_distribution_mpv_2_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. A reported unit could not be converted (Kp, fu, Fab and Vmax), so that value has no SI equivalent. Extracted — prochloraz: Kp 698 No unit, fu 0.99 No unit, Km 0.99 µg/mL, Vmax 225 µg/d, kel 0.25 1/d; Imazalil: Fab 0.06 No unit; Prochloraz glucuronate conjugates: kel 2.3 1/d.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has prochloraz → prochloraz glucuronate conjugates (metabolism), the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Blood:water partition coefficient | `Q410` · Kp | 698.3 | No unit |  |  | no·unit | llm_confirmed (0.6) | Ly_2024_table_2:row0:col5, Ly_2024_table_2:row18:col5 |
| Unbound fraction | `Q46` · fu | 0.99 | No unit |  |  | no·unit | llm_confirmed (0.6) | Ly_2024_table_2:row1:col5 |
| Branchial bioavailability factor | `Q40` · Fab | 0.06 | No unit |  |  |  | llm_confirmed (0.6) | Ly_2024_table_2:row2:col5 |
| Km | `Q1` · Km | 0.99 | µg/mL | 0.00099 | kg/m3 | µg/ml | exact (1) | Ly_2024_table_2:row3:col5 |
| Vmax | `Q66` · Vmax | 225.4 | µg/d |  |  | µg/d | special_case (0.95) | Ly_2024_table_2:row4:col5 |
| Feces elimination rate | `Q47` · kel | 0.25 | 1/d | 2.894e-06 | 1/s | 1/d | exact (1) | Ly_2024_table_2:row15:col5 |
| Bile elimination rate | `Q47` · kel | 2.3 | 1/d | 2.662e-05 | 1/s | 1/d | exact (1) | Ly_2024_table_2:row16:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'No unit' (Kp)
- unit_dimension_unknown: 'No unit' (fu)
- unit_dimension_unknown: 'µg/d/mL liver' (Vmax)
- dropped duplicate Q410 ('Kidney:blood on partition coefficient', value '51.5') — already have one for this compound
- dropped duplicate Q410 ('Poorly perfused:blood partition coefficient', value '0.64') — already have one for this compound
- dropped duplicate Q410 ('GIT:blood on partition coefficient', value '2.9') — already have one for this compound
- dropped duplicate Q410 ('Richly perfused:blood partition coefficient', value '0.25') — already have one for this compound
- dropped duplicate Q410 ('Gonads:blood corrective factor on partition coefficient with a low certainty', value '0.31') — already have one for this compound
- dropped duplicate Q410 ('Gonads:blood corrective factor on partition coefficient with a high certainty', value '0.54') — already have one for this compound
- dropped duplicate Q410 ('Liver:blood corrective factor on partition coefficient with a low certainty', value '1.2') — already have one for this compound
- dropped duplicate Q410 ('Liver:blood corrective factor on partition coefficient with a high certainty', value '1.8') — already have one for this compound
- dropped unlinked row (NIL): 'Fat fraction in juvenile fish fillet' — extend the ontology if this is a real PK parameter (source ['Ly_2024_table_2:row13:col5'])
- dropped unlinked row (NIL): 'Fat fraction in adult fish fillet' — extend the ontology if this is a real PK parameter (source ['Ly_2024_table_2:row14:col5'])
- linked 'Feces elimination rate' as 'kel' → Q47 (kel) for  — compound marker removed
- dropped duplicate Q47 ('Urine elimination rate', value '7894.9') — already have one for this compound
- implicit units: 'Vmax' → µg/d (from the popPK convention: "The paper does not explicitly state the unit for Vmax. However, the model tracks mass in µg (e.g., 'Qadmin, gills is the")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Prochloraz
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'posterior distribution** mpv**' subgroup of Ly_2024 (paper reports 2 populations: posterior distribution** / mpv**, posterior distribution** mpv**)
- row roles (LLM): model_class=pbpk; 19/19 row label(s) assigned, 3 linked by role; re-tagged parent→Imazalil ×1, parent→Prochloraz glucuronate conjugates ×2
- molar mass: no plausible PubChem entry for 'Prochloraz glucuronate conjugates' ('Prochloraz glucuronide') — left in mass units
- molar mass: none found for 'Prochloraz glucuronate conjugates' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table tab_2: unparsed_numeric_cell
- table Ly_2024_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (19 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (8/14 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['prochloraz', 'prochloraz glucuronate conjugates', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[bile elimination rate]` | 2.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[blood:water partition coefficient].value` | 698.3 | 9.4E-3 | mismatch |
| `gpt-oss-120b` | `parameters[branchial bioavailability factor]` | 0.06 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[branchial biodisponibility factor]` |  | 0.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmax].parameter_id` | Q66 | Q305 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Ly_2024_table_2:row3:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Ly_2024_table_2:row15:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Ly_2024_table_2:row16:col5'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Ly_2024_table_2:row4:col5'] |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprochloraz%5D%20Prochloraz_Ly2024_posterior_distribution_mpv_2&amp;body=Drug%3A%20prochloraz%0ARecord%3A%20Prochloraz_Ly2024_posterior_distribution_mpv_2%0APaper%3A%20Ly_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_prochloraz%2FProchloraz_Ly2024_posterior_distribution_mpv_2%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 22:25 UTC</sub>
