<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Trimetrexate&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/&quot;},{&quot;label&quot;:&quot;Koda_1999 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Trimetrexate_Ho1987_reference&quot;,&quot;label&quot;:&quot;Ho_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/Trimetrexate_Ho1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimetrexate_Lin1987_reference&quot;,&quot;label&quot;:&quot;Lin_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/Trimetrexate_Lin1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimetrexate_Reece1987_reference&quot;,&quot;label&quot;:&quot;Reece_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/Trimetrexate_Reece1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimetrexate_Weir1982_reference&quot;,&quot;label&quot;:&quot;Weir_1982_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/Trimetrexate_Weir1982_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimetrexate_Balis1987_reference&quot;,&quot;label&quot;:&quot;Balis_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/Trimetrexate_Balis1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trimetrexate_Grochow1989v2_reference&quot;,&quot;label&quot;:&quot;Grochow_1989_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimetrexate/Trimetrexate_Grochow1989v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trimetrexate — `Trimetrexate_Koda1999_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="Trimetrexate" model-id="Trimetrexate_Koda1999_reference" status="needs_review" stale="false" population="AIDS patients with moderate to severe pneumocystis pneumonia" measured-compound="Trimetrexate" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Koda RT, Dubé MP, Li WY, Chatterjee DJ, Stansell JD, Sattler FR. Pharmacokinetics of trimetrexate and dapsone in AIDS patients with Pneumocystis carinii pneumonia. Journal of clinical pharmacology 39(3):268–274 (1999).

## Population and dosing

**Population:** AIDS patients with moderate to severe pneumocystis pneumonia · condition AIDS patients with moderate to severe pneumocystis pneumonia · age group adult.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_trimetrexate auc_trimetrexate cl_trimetrexate t1_2z_dapsone auc_dapsone cl_dapsone t1_2z_monoacetyldapsone auc_monoacetyldapsone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| trimetrexate: t1/2 | t1/2z | 8.29 | hr |
| trimetrexate: AUC | AUC | 16.85 | mg.hr/l |
| trimetrexate: CI | CL | 5.58 | l/hr |
| DDS: t1/2 | t1/2z | 14.99 | hr |
| DDS: AUC | AUC | 30.6 | mg.hr/l |
| DDS: CI | CL | 3.82 | l/hr |
| Monoacetyldapsone: t1/2 | t1/2z | 20.25 | hr |
| Monoacetyldapsone: AUC | AUC | 24.05 | mg.hr/l |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trimetrexate/Trimetrexate_Koda1999_reference/Trimetrexate_Koda1999_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — trimetrexate: t1/2z 8.29 hr, AUC 16.9 mg.hr/l, CL 5.58 l/hr; Dapsone: t1/2z 15 hr, AUC 30.6 mg.hr/l, CL 3.82 l/hr; Monoacetyldapsone: t1/2z 20.2 hr, AUC 24.1 mg.hr/l.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| trimetrexate: t1/2 | `Q57` · t1/2z | 8.29 | hr | 2.984e+04 | s | h | llm_confirmed (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| trimetrexate: AUC | `Q88` · AUC | 16.85 | mg.hr/l | 60.66 | kg*s/m3 | (h·mg)/l | llm_confirmed (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| trimetrexate: CI | `Q22` · CL | 5.58 | l/hr | 1.55e-06 | m3/s | l/h | llm (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| DDS: t1/2 | `Q57` · t1/2z | 14.99 | hr | 5.396e+04 | s | h | llm_confirmed (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| DDS: AUC | `Q88` · AUC | 30.6 | mg.hr/l | 110.2 | kg*s/m3 | (h·mg)/l | llm_confirmed (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| DDS: CI | `Q22` · CL | 3.82 | l/hr | 1.061e-06 | m3/s | l/h | llm (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| Monoacetyldapsone: t1/2 | `Q57` · t1/2z | 20.25 | hr | 7.29e+04 | s | h | llm_confirmed (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |
| Monoacetyldapsone: AUC | `Q88` · AUC | 24.05 | mg.hr/l | 86.58 | kg*s/m3 | (h·mg)/l | llm_confirmed (0.6) | Koda_1999:abstract, Koda_1999:abstract, Koda_1999:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Trimetrexate
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 8/8 row label(s) assigned, 0 linked by role; re-tagged Trimetrexate→parent ×9, Trimetrexate→Dapsone ×9, Trimetrexate→Monoacetyldapsone ×6
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Koda_1999_metadata.yaml (24 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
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
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.58 | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.58 L/h | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 3.82 L/h | ['Koda_1999:abstract', 'Koda_1999:abstract', 'Koda_1999:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimetrexate%5D%20Trimetrexate_Koda1999_reference&amp;body=Drug%3A%20trimetrexate%0ARecord%3A%20Trimetrexate_Koda1999_reference%0APaper%3A%20Koda_1999%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimetrexate%2FTrimetrexate_Koda1999_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 08:33 UTC</sub>
