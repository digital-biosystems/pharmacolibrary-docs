<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Animal toxins&quot;,&quot;href&quot;:&quot;toxins/ANIM.md&quot;},{&quot;label&quot;:&quot;Ciguatoxin 1&quot;,&quot;href&quot;:&quot;drugs/toxin_ciguatoxin_1/&quot;},{&quot;label&quot;:&quot;Ledreux_2013 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ciguatoxin1_Bennett2021_average_kg_10_3_d_1&quot;,&quot;label&quot;:&quot;Bennett_2021_average_kg_10_3_d_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ciguatoxin_1/Ciguatoxin1_Bennett2021_average_kg_10_3_d_1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ciguatoxin1_Bennett2021_bioaccumulation&quot;,&quot;label&quot;:&quot;Bennett_2021_bioaccumulation&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ciguatoxin_1/Ciguatoxin1_Bennett2021_bioaccumulation.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ciguatoxin1_Bennett2021_depuration&quot;,&quot;label&quot;:&quot;Bennett_2021_depuration&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ciguatoxin_1/Ciguatoxin1_Bennett2021_depuration.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ciguatoxin1_Bennett2021_trial&quot;,&quot;label&quot;:&quot;Bennett_2021_trial&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ciguatoxin_1/Ciguatoxin1_Bennett2021_trial.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Ciguatoxin 1 — `Ciguatoxin1_Ledreux2013_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record for ciguatoxin 1 was held back because the retention function lacks coefficients A1 and A2, preventing the model from being completed.

<div class="pk-model-meta" hidden drug="Ciguatoxin 1" model-id="Ciguatoxin1_Ledreux2013_reference" status="needs_review" stale="false" population="rats" measured-compound="Ciguatoxin activity (P-CTX-1)" parameterization="mechanistic" topology="retention"></div>

## Citation
Ledreux A, Ramsdell JS. Bioavailability and intravenous toxicokinetic parameters for Pacific ciguatoxin P-CTX-1 in rats. Toxicon : official journal of the International Society on Toxinology 64:81–86 (2013).
  ·  DOI: [10.1016/j.toxicon.2012.12.026](https://doi.org/10.1016/j.toxicon.2012.12.026)

## Population and dosing

**Population:** rats · condition acute exposure.

**Dosed compound ≠ measured compound:** dosed Pacific ciguatoxin P-CTX-1, measured Ciguatoxin activity (P-CTX-1).

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 2 exponential pools (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_ciguatoxin_activity_p_ctx_1 vss_ciguatoxin_activity_p_ctx_1 t1_2_ciguatoxin_activity_p_ctx_1_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| alpha half-life | t1/2α | 6 | min |
| apparent steady state volume of distribution | Vss | 7.8 | L |
| beta half-life | t1/2β | 35.5 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_ciguatoxin_1/Ciguatoxin1_Ledreux2013_reference/Ciguatoxin1_Ledreux2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for ciguatoxin 1 was held back because the retention function lacks coefficients A1 and A2, preventing the model from being completed.**

Although the abstract reported an alpha half-life of 6 minutes, a volume of distribution of 7.8 L, and a terminal half-life of 35.5 hours, these summary statistics do not provide the specific coefficients required for the retention function. Consequently, the retention function remains unfilled, leaving the model incomplete for publication. Since the record was built solely from the abstract, these reported values stand in for a fully fitted model. Extracted — Ciguatoxin activity (P-CTX-1): t1/2α 6 min, Vss 7.8 L, t1/2β 35.5 h.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| alpha half-life | `Q59` · t1/2α | 6 | min | 360 | s | min | half_life_rule (0.95) | Ledreux_2013:abstract |
| apparent steady state volume of distribution | `Q65` · Vss | 7.8 | L | 0.0078 | m3 | l | llm_corrected (0.6) | Ledreux_2013:abstract |
| beta half-life | `Q60` · t1/2β | 35.5 | h | 1.278e+05 | s | h | half_life_rule (0.95) | Ledreux_2013:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'intravenous (iv) dose' — extend the ontology if this is a real PK parameter (source ['Ledreux_2013:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Ciguatoxin activity (P-CTX-1)
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Ledreux_2013_metadata.yaml (4 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q59 | pass | [time] |  | ['Ledreux_2013:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Ledreux_2013:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Ledreux_2013:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q65 | pass | volume within physiological range | 7.8 L | ['Ledreux_2013:abstract'] |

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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_ciguatoxin_1/Ciguatoxin1_Ledreux2013_reference/Ciguatoxin1_Ledreux2013_reference_matlab.zip" download>Ciguatoxin1_Ledreux2013_reference_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_ciguatoxin_1/Ciguatoxin1_Ledreux2013_reference/Ciguatoxin1_Ledreux2013_reference_sbml.zip" download>Ciguatoxin1_Ledreux2013_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_ciguatoxin_1/Ciguatoxin1_Ledreux2013_reference/Ciguatoxin1_Ledreux2013_reference_cellml.zip" download>Ciguatoxin1_Ledreux2013_reference_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Ledreux A, Ramsdell JS. Bioavailability and intravenous toxicokinetic parameters for Pacific ciguatoxin P-CTX-1 in rats. Toxicon : official journal of the International Society on Toxinology 64:81–86 (2013). [doi:10.1016/j.toxicon.2012.12.026](https://doi.org/10.1016/j.toxicon.2012.12.026)

**This record:** Pharmacolibrary, model `Ciguatoxin1_Ledreux2013_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_ciguatoxin_1/Ciguatoxin1_Ledreux2013_reference>

```bibtex
@misc{pharmacolibrary_Ciguatoxin1Ledreux2013reference,
  title  = {{Pharmacolibrary model Ciguatoxin1_Ledreux2013_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_ciguatoxin_1/Ciguatoxin1_Ledreux2013_reference},
  note   = {Parameters from doi:10.1016/j.toxicon.2012.12.026},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bciguatoxin_1%5D%20Ciguatoxin1_Ledreux2013_reference&amp;body=Drug%3A%20ciguatoxin_1%0ARecord%3A%20Ciguatoxin1_Ledreux2013_reference%0APaper%3A%20Ledreux_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ciguatoxin_1%2FCiguatoxin1_Ledreux2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-10 05:53 UTC</sub>
