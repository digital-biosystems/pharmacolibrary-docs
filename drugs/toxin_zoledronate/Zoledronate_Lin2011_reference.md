<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Zoledronate&quot;,&quot;href&quot;:&quot;drugs/toxin_zoledronate/&quot;},{&quot;label&quot;:&quot;Lin_2011 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Zoledronate_Chen2002_reference&quot;,&quot;label&quot;:&quot;Chen_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_zoledronate/Zoledronate_Chen2002_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Zoledronate — `Zoledronate_Lin2011_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The record is held for review because the retention function lacks coefficients A1 and A2, and parameters were extracted only from the abstract.

<div class="pk-model-meta" hidden drug="Zoledronate" model-id="Zoledronate_Lin2011_reference" status="needs_review" stale="false" population="normal mice and rabbits" measured-compound="Technetium-99m-labeled zoledronic acid" parameterization="mechanistic" topology="retention"></div>

## Citation
Lin J, Qiu L, Cheng W, Luo S, Ye W. Preparation and in vivo biological investigations on a novel radioligand for bone scanning: technetium-99m-labeled zoledronic acid derivative. Nuclear medicine and biology 38(5):619–629 (2011).
  ·  DOI: [10.1016/j.nucmedbio.2010.12.005](https://doi.org/10.1016/j.nucmedbio.2010.12.005)

## Population and dosing

**Population:** normal mice and rabbits · condition healthy.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 2 exponential pools (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_technetium_99m_labeled_zoledronic_acid t1_2_technetium_99m_labeled_zoledronic_acid_2 cl_technetium_99m_labeled_zoledronic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| T(1/2α) of (99m)Tc-IPrDP | t1/2α | 1.47 | min |
| T(1/2β) of (99m)Tc-IPrDP | t1/2β | 46.47 | min |
| creatinine clearance (CrCl) | CL | 30.0 | mL/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_zoledronate/Zoledronate_Lin2011_reference/Zoledronate_Lin2011_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record is held for review because the retention function lacks coefficients A1 and A2, and parameters were extracted only from the abstract.**

The model structure is defined as retention, but the required coefficients A1 and A2 are absent from the parameter list. Additionally, the record was constructed solely from the paper's abstract, meaning the listed half-lives and clearance values are reported summary statistics rather than fitted parameters for Technetium-99m-labeled zoledronic acid. Extracted — Technetium-99m-labeled zoledronic acid: t1/2α 1.47 min, t1/2β 46.5 min, CL 30 mL/min.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| T(1/2α) of (99m)Tc-IPrDP | `Q59` · t1/2α | 1.47 | min | 88.2 | s | min | llm (0.6) | Lin_2011:abstract |
| T(1/2β) of (99m)Tc-IPrDP | `Q60` · t1/2β | 46.47 | min | 2788 | s | min | llm (0.6) | Lin_2011:abstract |
| creatinine clearance (CrCl) | `Q22` · CL | 30.0 | mL/min | 5e-07 | m3/s | L/h | review_gapfill (0.7) | Hadji_2012:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q59 ('those [T(1/2α)] of (99m)Tc-ZL', value 2.28) — already have one for this compound
- dropped duplicate Q60 ('those [T(1/2β)] of (99m)Tc-ZL', value 52.63) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Technetium-99m-labeled zoledronic acid
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- molar mass: no plausible PubChem entry for 'Technetium-99m-labeled zoledronic acid' ('technetium-99m-labeled zoledronic acid') — left in mass units
- molar mass: none found for 'Technetium-99m-labeled zoledronic acid' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q22 (CL) from Hadji_2012's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Lin_2011_metadata.yaml (4 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Hadji_2012:review'] |
| C5_dimension_Q59 | pass | [time] |  | ['Lin_2011:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Lin_2011:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 30 | ['Hadji_2012:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.8 L/h | ['Hadji_2012:review'] |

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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_zoledronate/Zoledronate_Lin2011_reference/Zoledronate_Lin2011_reference_matlab.zip" download>Zoledronate_Lin2011_reference_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_zoledronate/Zoledronate_Lin2011_reference/Zoledronate_Lin2011_reference_sbml.zip" download>Zoledronate_Lin2011_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_zoledronate/Zoledronate_Lin2011_reference/Zoledronate_Lin2011_reference_cellml.zip" download>Zoledronate_Lin2011_reference_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Lin J, Qiu L, Cheng W, Luo S, Ye W. Preparation and in vivo biological investigations on a novel radioligand for bone scanning: technetium-99m-labeled zoledronic acid derivative. Nuclear medicine and biology 38(5):619–629 (2011). [doi:10.1016/j.nucmedbio.2010.12.005](https://doi.org/10.1016/j.nucmedbio.2010.12.005)

**This record:** Pharmacolibrary, model `Zoledronate_Lin2011_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_zoledronate/Zoledronate_Lin2011_reference>

```bibtex
@misc{pharmacolibrary_ZoledronateLin2011reference,
  title  = {{Pharmacolibrary model Zoledronate_Lin2011_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_zoledronate/Zoledronate_Lin2011_reference},
  note   = {Parameters from doi:10.1016/j.nucmedbio.2010.12.005},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzoledronate%5D%20Zoledronate_Lin2011_reference&amp;body=Drug%3A%20zoledronate%0ARecord%3A%20Zoledronate_Lin2011_reference%0APaper%3A%20Lin_2011%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_zoledronate%2FZoledronate_Lin2011_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 18:37 UTC</sub>
