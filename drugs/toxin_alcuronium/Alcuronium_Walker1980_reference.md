<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Alcuronium&quot;,&quot;href&quot;:&quot;drugs/toxin_alcuronium/&quot;},{&quot;label&quot;:&quot;Walker_1980 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Alcuronium_Walker1983_reference&quot;,&quot;label&quot;:&quot;Walker_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_alcuronium/Alcuronium_Walker1983_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Alcuronium — `Alcuronium_Walker1980_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Alcuronium’s reported 2C model lacks peripheral parameters: it reports CL 90.22 ml/min but no Q or Vp, so it was quarantined.

<div class="pk-model-meta" hidden drug="Alcuronium" model-id="Alcuronium_Walker1980_reference" status="model_quarantined" stale="false" population="nineteen patients undergoing anaesthesia for elective surgery" measured-compound="Alcuronium" parameterization="apparent" topology="2C"></div>

## Citation
Walker J, Shanks CA, Triggs EJ. Clinical pharmacokinetics of alcuronium chloride in man. European journal of clinical pharmacology 17(6):449–457 (1980).
  ·  DOI: [10.1007/BF00570163](https://doi.org/10.1007/BF00570163)

## Population and dosing

**Population:** nineteen patients undergoing anaesthesia for elective surgery · condition elective surgery under anaesthesia · n = 19.

**Dosed compound ≠ measured compound:** dosed Alcuronium chloride, measured Alcuronium.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_alcuronium v_f_alcuronium vss_alcuronium v1_alcuronium cl_alcuronium"></div>

| label | parameter | value | unit |
|---|---|---|---|
| half-life (t 1/2 beta) | t1/2z | 198.75 | min |
| apparent volume of distribution (Vd beta) | V/F | 24.261 | L |
| volume of distribution at steady-state (Vdss) | Vss | 20.891 | L |
| volume of the central compartment (Vc) | V1 | 8.181 | L |
| plasma clearance (Clp) | CL | 90.22 | ml/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_alcuronium/Alcuronium_Walker1980_reference/Alcuronium_Walker1980_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Alcuronium’s reported 2C model lacks peripheral parameters: it reports CL 90.22 ml/min but no Q or Vp, so it was quarantined.**

Although the structure is 2C, the reported parameters fill only 1 compartment; no peripheral Q or Vp is reported, and the model was built as 1C. The source was abstract-only, so summary statistics stood in for a fitted model; ka and Tlag were defaulted, and first-order depot absorption was assumed although ka was not reported. The builder also assumed F=1 and Fm=1, with no molar correction. Extracted — alcuronium: t1/2z 199 min, V/F 24.3 L, Vss 20.9 L, V1 8.18 L, CL 90.2 ml/min.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| half-life (t 1/2 beta) | `Q57` · t1/2z | 198.75 | min | 1.192e+04 | s | min | half_life_rule (0.95) | Walker_1980:abstract |
| apparent volume of distribution (Vd beta) | `Q76` · V/F | 24.261 | L | 0.02426 | m3 | L | exact (1) | Walker_1980:abstract |
| volume of distribution at steady-state (Vdss) | `Q65` · Vss | 20.891 | L | 0.02089 | m3 | L | llm_corrected (0.6) | Walker_1980:abstract |
| volume of the central compartment (Vc) | `Q63` · V1 | 8.181 | L | 0.008181 | m3 | L | exact (1) | Walker_1980:abstract |
| plasma clearance (Clp) | `Q22` · CL | 90.22 | ml/min | 1.504e-06 | m3/s | ml/min | llm_confirmed (0.6) | Walker_1980:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'Vd beta' (V/F)
- unit_dimension_unknown: 'Vdss' (Vss)
- implicit units: 'apparent volume of distribution (Vd beta)' → L (from the popPK convention: 'Apparent volume of distribution is a volume parameter; L is the common convention and is consistent with the estimate of')
- implicit units: 'volume of distribution at steady-state (Vdss)' → L (from the popPK convention: 'Volume of distribution at steady state is a volume parameter; L is the common convention and is consistent with the esti')
- implicit units: 'volume of the central compartment (Vc)' → L (from the popPK convention: 'Central compartment volume is a volume parameter; L is the common convention and is consistent with the estimate of 8.18')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Alcuronium
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Walker_1980_metadata.yaml (5 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Walker_1980:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Walker_1980:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Walker_1980:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Walker_1980:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Walker_1980:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.41 L/h | ['Walker_1980:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 8.18 L | ['Walker_1980:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 20.9 L | ['Walker_1980:abstract'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 24.3 L | ['Walker_1980:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_param_coverage | pass | 3 scholar param(s) emitted or defaulted | 3 covered | all structural parameters accounted for |
| T3_topology_template | fail | 2C → PK_2C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable | LLM adjudication → deterministic rule |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balcuronium%5D%20Alcuronium_Walker1980_reference&amp;body=Drug%3A%20alcuronium%0ARecord%3A%20Alcuronium_Walker1980_reference%0APaper%3A%20Walker_1980%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_alcuronium%2FAlcuronium_Walker1980_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 10:46 UTC</sub>
