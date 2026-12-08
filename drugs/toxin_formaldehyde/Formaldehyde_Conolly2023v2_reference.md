<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Cigarette toxins&quot;,&quot;href&quot;:&quot;toxins/CIG.md&quot;},{&quot;label&quot;:&quot;Formaldehyde&quot;,&quot;href&quot;:&quot;drugs/toxin_formaldehyde/&quot;},{&quot;label&quot;:&quot;Conolly_2023_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Formaldehyde_Dziubina2026_reference&quot;,&quot;label&quot;:&quot;Dziubina_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_formaldehyde/Formaldehyde_Dziubina2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Formaldehyde — `Formaldehyde_Conolly2023v2_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Only clearance was extracted — no volume; vmax and Km have no unit.

<div class="pk-model-meta" hidden drug="Formaldehyde" model-id="Formaldehyde_Conolly2023v2_reference" status="needs_review" stale="false" population="male F344 rats" measured-compound="Formaldehyde" parameterization="mechanistic" topology="1C"></div>

## Citation
Conolly RB, Campbell JL, Clewell HJ, Schroeter J, Kimbell JS, Gentry PR. Relative contributions of endogenous and exogenous formaldehyde to formation of deoxyguanosine monoadducts and DNA-protein crosslink adducts of DNA in rat nasal mucosa. Toxicological sciences : an official journal of the Society of Toxicology 191(1):15-24 (2023).
  ·  DOI: [10.1093/toxsci/kfac119](https://doi.org/10.1093/toxsci/kfac119)

## Population and dosing

**Population:** male F344 rats · condition inhalation exposure · age group adult.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="k21_formaldehyde kcomp_formaldehyde equation_variable_formaldehyde kel_formaldehyde vmax_formaldehyde km_formaldehyde"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k21 | k21 | 16.57 | 1/h |
| k23 | kcomp | 0.35 | 1/h |
| kDNA_DG | equation variable | 9.5183e-8 | 1/h |
| kDNA_DPX | kel | 1.8183e-4 | 1/h |
| Vmax | Vmax | 74156 | pmol/mm3/h |
| Km | Km | 1935 | pmol/mm3 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_formaldehyde/Formaldehyde_Conolly2023v2_reference/Formaldehyde_Conolly2023v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; vmax and Km have no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (equation variable, Vmax and Km), so that value has no SI equivalent. Extracted — formaldehyde: k21 16.6 1/h, kcomp 0.35 1/h, kel 0.000182 1/h, Vmax 7.42e+04 pmol/mm3/h, Km 1.94e+03 pmol/mm3.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k21 | `Q302` · k21 | 16.57 | 1/h | 0.004603 | 1/s | 1/h | exact (1) | kfac119-T2:row2:col2 |
| k23 | `Q48` · kcomp | 0.35 | 1/h | 9.722e-05 | 1/s | 1/h | exact (1) | kfac119-T2:row3:col2 |
| kDNA_DG | `Q900` · equation variable | 9.5183e-8 | 1/h |  |  | 1/h | llm (0.6) | kfac119-T2:row5:col2 |
| kDNA_DPX | `Q47` · kel | 1.8183e-4 | 1/h | 5.051e-08 | 1/s | 1/h | llm (0.6) | kfac119-T2:row6:col2 |
| Vmax | `Q66` · Vmax | 74156 | pmol/mm3/h |  |  | pM/(h·mm3) | special_case (0.95) | kfac119-T2:row9:col2 |
| Km | `Q1` · Km | 1935 | pmol/mm3 |  |  | pM/mm3 | exact (1) | kfac119-T2:row10:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'k21'; source reconciliation required
- table representations disagree for 'k23'; source reconciliation required
- table representations disagree for 'K32'; source reconciliation required
- table representations disagree for 'kDNA_DG'; source reconciliation required
- table representations disagree for 'kDNA_DPX'; source reconciliation required
- table representations disagree for 'krep_DG'; source reconciliation required
- table representations disagree for 'krep_DPX'; source reconciliation required
- table representations disagree for 'Vmax'; source reconciliation required
- table representations disagree for 'Km'; source reconciliation required
- table representations disagree for 'thick'; source reconciliation required
- table representations disagree for 'endoF_init'; source reconciliation required
- table representations disagree for 'GSH_init'; source reconciliation required
- table representations disagree for 'endoDG_init'; source reconciliation required
- table representations disagree for 'endoDPX_init'; source reconciliation required
- table representations disagree for 'flux_DPX'; source reconciliation required
- table representations disagree for 'flux_DG'; source reconciliation required
- unit_dimension_unknown: '1/pmol/mm3/h' (kcomp)
- dropped duplicate Q48 ('K32', value '200') — already have one for this compound
- dropped unlinked row (NIL): 'krep_DG' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row7:col2'])
- dropped duplicate Q47 ('krep_DPX', value '0.39') — already have one for this compound
- unit_dimension_unknown: 'pmol/mm3/h' (Vmax)
- unit_dimension_unknown: 'pmol/mm3' (Km)
- dropped unlinked row (NIL): 'thick' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row11:col2'])
- dropped unlinked row (NIL): 'endoF_init' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row12:col2'])
- dropped unlinked row (NIL): 'GSH_init' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row13:col2'])
- dropped unlinked row (NIL): 'endoDG_init' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row15:col2'])
- dropped unlinked row (NIL): 'endoDPX_init' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row16:col2'])
- dropped unlinked row (NIL): 'flux_DPX' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row17:col2'])
- dropped unlinked row (NIL): 'flux_DG' — extend the ontology if this is a real PK parameter (source ['kfac119-T2:row18:col2'])
- implicit units: 'k23' → 1/h (from the popPK convention: 'The paper does not state a unit for k23. Based on Priority 2, k23 is a micro-rate constant governing drug distribution b')
- implicit units: 'Vmax' — the LLM proposed 'pmol/mm3/h', whose dimension does not fit Q66; left unset
- implicit units: 'Km' — the LLM proposed 'pmol/mm3', whose dimension does not fit Q1; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Formaldehyde
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table kfac119-T2: unparsed_numeric_cell
- table kfac119-T2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['kfac119-T2:row2:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['kfac119-T2:row6:col2'] |
| C5_dimension_Q48 | pass | 1 / [time] |  | ['kfac119-T2:row3:col2'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 | pmol/mm3 | ['kfac119-T2:row10:col2'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | pmol/mm3/h | ['kfac119-T2:row9:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bformaldehyde%5D%20Formaldehyde_Conolly2023v2_reference&amp;body=Drug%3A%20formaldehyde%0ARecord%3A%20Formaldehyde_Conolly2023v2_reference%0APaper%3A%20Conolly_2023_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_formaldehyde%2FFormaldehyde_Conolly2023v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 09:39 UTC</sub>
