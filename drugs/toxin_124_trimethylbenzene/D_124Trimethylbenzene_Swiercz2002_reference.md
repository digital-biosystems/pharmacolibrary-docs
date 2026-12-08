<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;1,2,4-Trimethylbenzene&quot;,&quot;href&quot;:&quot;drugs/toxin_124_trimethylbenzene/&quot;},{&quot;label&quot;:&quot;Swiercz_2002 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 1,2,4-Trimethylbenzene — `D_124Trimethylbenzene_Swiercz2002_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The 1,2,4-trimethylbenzene record was held back because volume of distribution is missing; its 3,4-DMBA pathway reports Km 28 mg/l and Vmax 96 mg/h/kg.

<div class="pk-model-meta" hidden drug="1,2,4-Trimethylbenzene" model-id="D_124Trimethylbenzene_Swiercz2002_reference" status="needs_review" stale="false" population="male Wistar rats" measured-compound="1" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Swiercz R, Rydzyński K, Wasowicz W, Majcherek W, Wesołowski W. Toxicokinetics and metabolism of pseudocumene (1,2,4-trimethylbenzene) after inhalation exposure in rats. International journal of occupational medicine and environmental health 15(1):37–42 (2002).

## Population and dosing

**Population:** male Wistar rats · condition acute inhalation exposure.

**Dosed compound ≠ measured compound:** dosed 1,2,4-Trimethylbenzene (pseudocumene), measured 1.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_3_4_dimethylbenzoic_acid_3_4_dmba vmax_3_4_dimethylbenzoic_acid_3_4_dmba km_2_4_dimethylbenzoic_acid_2_4_dmba vmax_2_4_dimethylbenzoic_acid_2_4_dmba km_2_5_dimethylbenzoic_acid_2_5_dmba vmax_2_5_dimethylbenzoic_acid_2_5_dmba"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 3,4-DMBA - Km | Km | 28 | mg/l |
| 3,4-DMBA - Vmax | Vmax | 96 | mg/h/kg |
| 2,4-DMBA - Km | Km | 7 | mg/l |
| 2,4-DMBA - Vmax | Vmax | 25 | mg/h/kg |
| 2,5-DMBA - Km | Km | 7 | mg/l |
| 2,5-DMBA - Vmax | Vmax | 23 | mg/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_124_trimethylbenzene/D_124Trimethylbenzene_Swiercz2002_reference/D_124Trimethylbenzene_Swiercz2002_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The 1,2,4-trimethylbenzene record was held back because volume of distribution is missing; its 3,4-DMBA pathway reports Km 28 mg/l and Vmax 96 mg/h/kg.**

Only clearance was extracted for 1,2,4-trimethylbenzene—no volume. A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. The metabolite pathways are enzyme-mediated and nonlinear, with Km/Vmax values of 28 mg/l and 96 mg/h/kg for 3,4-DMBA, 7 mg/l and 25 mg/h/kg for 2,4-DMBA, and 7 mg/l and 23 mg/h/kg for 2,5-DMBA. Only the abstract was read, so its summary statistics stood in for a fitted model. Extracted — 3,4-dimethylbenzoic acid (3,4-DMBA): Km 28 mg/l, Vmax 96 mg/h/kg; 2,4-dimethylbenzoic acid (2,4-DMBA): Km 7 mg/l, Vmax 25 mg/h/kg; 2,5-dimethylbenzoic acid (2,5-DMBA): Km 7 mg/l, Vmax 23 mg/h/kg.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 3,4-DMBA - Km | `Q1` · Km | 28 | mg/l | 0.028 | kg/m3 | mg/l | llm_confirmed (0.6) | Swiercz_2002:abstract |
| 3,4-DMBA - Vmax | `Q66` · Vmax | 96 | mg/h/kg | 1.867e-06 | kg/s | mg/(h·kg) | llm_confirmed (0.6) | Swiercz_2002:abstract |
| 2,4-DMBA - Km | `Q1` · Km | 7 | mg/l | 0.007 | kg/m3 | mg/l | llm_confirmed (0.6) | Swiercz_2002:abstract |
| 2,4-DMBA - Vmax | `Q66` · Vmax | 25 | mg/h/kg | 4.861e-07 | kg/s | mg/(h·kg) | llm_confirmed (0.6) | Swiercz_2002:abstract |
| 2,5-DMBA - Km | `Q1` · Km | 7 | mg/l | 0.007 | kg/m3 | mg/l | llm_confirmed (0.6) | Swiercz_2002:abstract |
| 2,5-DMBA - Vmax | `Q66` · Vmax | 23 | mg/h/kg | 4.472e-07 | kg/s | mg/(h·kg) | llm_confirmed (0.6) | Swiercz_2002:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=1
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 6/6 row label(s) assigned, 0 linked by role; re-tagged 1→3,4-dimethylbenzoic acid (3,4-DMBA) ×2, 1→2,4-dimethylbenzoic acid (2,4-DMBA) ×2, 1→2,5-dimethylbenzoic acid (2,5-DMBA) ×2
- molar mass: no plausible PubChem entry for '2,5-dimethylbenzoic acid (2,5-DMBA)' ('2,5-dimethylbenzoic acid') — left in mass units
- molar mass: no plausible PubChem entry for '1' ('no full name in the paper') — left in mass units
- molar mass: none found for '2,5-dimethylbenzoic acid (2,5-DMBA)' — its concentrations stay mass-only
- molar mass: none found for '1' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Swiercz_2002_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Swiercz_2002:abstract'] |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Swiercz_2002:abstract'] |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Swiercz_2002:abstract'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Swiercz_2002:abstract'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Swiercz_2002:abstract'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Swiercz_2002:abstract'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B124_trimethylbenzene%5D%20D_124Trimethylbenzene_Swiercz2002_reference&amp;body=Drug%3A%20124_trimethylbenzene%0ARecord%3A%20D_124Trimethylbenzene_Swiercz2002_reference%0APaper%3A%20Swiercz_2002%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_124_trimethylbenzene%2FD_124Trimethylbenzene_Swiercz2002_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 07:02 UTC</sub>
