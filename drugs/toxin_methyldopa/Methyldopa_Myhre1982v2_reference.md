<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Methyldopa&quot;,&quot;href&quot;:&quot;drugs/toxin_methyldopa/&quot;},{&quot;label&quot;:&quot;Myhre_1982_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Methyldopa_AdamiakGiera2021_reference&quot;,&quot;label&quot;:&quot;Adamiak-Giera_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_methyldopa/Methyldopa_AdamiakGiera2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methyldopa_Campbell1992_reference&quot;,&quot;label&quot;:&quot;Campbell_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_methyldopa/Methyldopa_Campbell1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methyldopa_Skerjanec1995_reference&quot;,&quot;label&quot;:&quot;Skerjanec_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_methyldopa/Methyldopa_Skerjanec1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methyldopa_van2022_haas_et_al_64&quot;,&quot;label&quot;:&quot;van_2022_haas_et_al_64&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_methyldopa/Methyldopa_van2022_haas_et_al_64.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Methyldopa — `Methyldopa_Myhre1982v2_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> model_quarantined: the record is a 2C model but reports no peripheral parameter (Q, Vp): its parameters fill 1 compartment(s); core parameter(s) left to base-class default: Cl; t3_topology_template (+1 more).

<div class="pk-model-meta" hidden drug="Methyldopa" model-id="Methyldopa_Myhre1982v2_reference" status="model_quarantined" stale="false" population="healthy volunteers" measured-compound="Methyldopa" parameterization="apparent" topology="2C"></div>

## Citation
Myhre E, Rugstad HE, Hansen T. Clinical pharmacokinetics of methyldopa. Clinical pharmacokinetics 7(3):221–233 (1982).
  ·  DOI: [10.2165/00003088-198207030-00003](https://doi.org/10.2165/00003088-198207030-00003)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_methyldopa t1_2_methyldopa t1_2_methyldopa_2 v1_f_methyldopa v_methyldopa clr_methyldopa clnr_methyldopa kabs_methyldopa tlag_methyldopa"></div>

| label | parameter | value | unit |
|---|---|---|---|
| bioavailability after oral administration | Fab | 25 |  |
| half-life of the alpha-phase | t1/2α | 0.21 | hours |
| half-life of the beta-phase | t1/2β | 1.28 | hours |
| apparent volume of distribution in the central compartment | V1/F | 0.23 | L/kg |
| total volume of distribution | V | 0.6 | L/kg |
| renal clearance of methyldopa | CLR | 95 | ml/min/m2 |
| Extrarenal elimination | CLNR | 50 | L/h |
| ka | kabs | 0.18 | min−1 |
| lag time | tlag | 9.97 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_methyldopa/Methyldopa_Myhre1982v2_reference/Methyldopa_Myhre1982v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**model_quarantined: the record is a 2C model but reports no peripheral parameter (Q, Vp): its parameters fill 1 compartment(s); core parameter(s) left to base-class default: Cl; t3_topology_template (+1 more).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — methyldopa: Fab 25, t1/2α 0.21 hours, t1/2β 1.28 hours, V1/F 0.23 L/kg, V 0.6 L/kg, CLR 95 ml/min/m2, CLNR 50 L/h, kabs 0.18 min−1, … (+1).

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| bioavailability after oral administration | `Q40` · Fab | 25 |  |  |  |  | llm_confirmed (0.6) | Myhre_1982_2:abstract |
| half-life of the alpha-phase | `Q59` · t1/2α | 0.21 | hours | 756 | s | h | half_life_rule (0.95) | Myhre_1982_2:abstract |
| half-life of the beta-phase | `Q60` · t1/2β | 1.28 | hours | 4608 | s | h | half_life_rule (0.95) | Myhre_1982_2:abstract |
| apparent volume of distribution in the central compartment | `Q290` · V1/F | 0.23 | L/kg | 0.0161 | m3 | l/kg | boundary_compartment (0.9) | Myhre_1982_2:abstract |
| total volume of distribution | `Q61` · V | 0.6 | L/kg | 0.042 | m3 | l/kg | llm_confirmed (0.6) | Myhre_1982_2:abstract |
| renal clearance of methyldopa | `Q26` · CLR | 95 | ml/min/m2 | 2.739e-06 | m3/s | ml/(min·m2) | llm_confirmed (0.6) | Myhre_1982_2:abstract |
| Extrarenal elimination | `Q79` · CLNR | 50 | L/h | 1.389e-05 | m3/s | L/h | llm (0.6) | Myhre_1982_2:abstract |
| ka | `Q49` · kabs | 0.18 | min−1 | 0.003 | 1/s | 1/h | review_gapfill (0.7) | Adamiak-Giera_2021:review |
| lag time | `Q83` · tlag | 9.97 | min | 598.2 | s | h | review_gapfill (0.7) | Adamiak-Giera_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- implicit units: 'Extrarenal elimination' → L/h (from the popPK convention: 'The parameter represents clearance (Extrarenal elimination/CLNR). No unit is stated in the text or table captions. By po')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Methyldopa
- toxin: 3 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 7/7 row label(s) assigned, 3 linked by role; re-tagged Methyldopa→parent ×7
- molar mass: no plausible PubChem entry for 'O-sulphate' ('Alpha-methyldopa-mono-O-sulfate') — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'glucuronide of dihydroxyphenylacetone' (LLM) — left in mass units
- molar mass: none found for 'O-sulphate' — its concentrations stay mass-only
- molar mass: none found for 'glucuronide of dihydroxyphenylacetone' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q49 (kabs) from Adamiak-Giera_2021's review values (primary lacked it)
- gap-filled Q83 (tlag) from Adamiak-Giera_2021's review values (primary lacked it)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Myhre_1982_2_metadata.yaml (7 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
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
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Myhre_1982_2:abstract'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Myhre_1982_2:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Adamiak-Giera_2021:review'] |
| C5_dimension_Q59 | pass | [time] |  | ['Myhre_1982_2:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Myhre_1982_2:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Myhre_1982_2:abstract'] |
| C5_dimension_Q79 | pass | [length] ** 3 / [time] |  | ['Myhre_1982_2:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Adamiak-Giera_2021:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q290 | pass | volume within physiological range | 16.1 L | ['Myhre_1982_2:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 42 L | ['Myhre_1982_2:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template | fail | 2C → PK_2C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable; topology_from_parameters: not acceptable; not_a_result: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check | skipped |  |  | no second reading of this record |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethyldopa%5D%20Methyldopa_Myhre1982v2_reference&amp;body=Drug%3A%20methyldopa%0ARecord%3A%20Methyldopa_Myhre1982v2_reference%0APaper%3A%20Myhre_1982_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_methyldopa%2FMethyldopa_Myhre1982v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 17:41 UTC</sub>
