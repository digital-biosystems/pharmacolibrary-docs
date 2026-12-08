<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Industrial and workplace toxins&quot;,&quot;href&quot;:&quot;toxins/IND.md&quot;},{&quot;label&quot;:&quot;Silver sulfide&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_sulfide/&quot;},{&quot;label&quot;:&quot;Jeon_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SilverSulfide_Hsu2019_reference&quot;,&quot;label&quot;:&quot;Hsu_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_silver_sulfide/SilverSulfide_Hsu2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Silver sulfide — `SilverSulfide_Jeon2023_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The retention function lacks parameters A1 and A2, and the model relies solely on abstract summary statistics rather than fitted data.

<div class="pk-model-meta" hidden drug="Silver sulfide" model-id="SilverSulfide_Jeon2023_reference" status="needs_review" stale="false" population="mice" measured-compound="Silver nanoparticles (particulate form)" parameterization="mechanistic" topology="retention"></div>

## Citation
Jeon S, Lee WS, Song KS, Jeong J, Lee S, Kim S et al. Differential particle and ion kinetics of silver nanoparticles in the lungs and biotransformation to insoluble silver sulfide. Journal of hazardous materials 452:131223 (2023).
  ·  DOI: [10.1016/j.jhazmat.2023.131223](https://doi.org/10.1016/j.jhazmat.2023.131223)

## Population and dosing

**Population:** mice · condition acute pulmonary exposure.

**Dosed compound ≠ measured compound:** dosed Silver nanoparticles (AgNP-PEGs), measured Silver nanoparticles (particulate form).

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 2 exponential pools (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_silver_nanoparticles_particulate_form t1_2_silver_nanoparticles_particulate_form_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| fast-clearing early phase (0 -6 h; particle T1/2 | t1/2α | 4.8 | h |
| slow-clearing late phase (1 -14 days; particle T1/2 | t1/2β | 13.20 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_silver_sulfide/SilverSulfide_Jeon2023_reference/SilverSulfide_Jeon2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The retention function lacks parameters A1 and A2, and the model relies solely on abstract summary statistics rather than fitted data.**

The record attempts to describe the disposition of silver nanoparticles in mice using a retention structure, but the required amplitude parameters A1 and A2 are missing, preventing the calculation of the retention curve. The model builder substituted reported summary statistics from the paper's abstract for a fitted pharmacokinetic model. Consequently, the model is incomplete and cannot accurately represent the drug's disposition. Extracted — silver sulfide: t1/2α 4.8 h, t1/2β 13.2 days.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| fast-clearing early phase (0 -6 h; particle T1/2 | `Q59` · t1/2α | 4.8 | h | 1.728e+04 | s | h | toxin_unit_relink (0.85) | Jeon_2023:abstract |
| slow-clearing late phase (1 -14 days; particle T1/2 | `Q60` · t1/2β | 13.20 | days | 1.14e+06 | s | d | toxin_unit_relink (0.85) | Jeon_2023:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'AgNP-PEGs' — extend the ontology if this is a real PK parameter (source ['Jeon_2023:abstract'])
- dropped unlinked row (NIL): 'AuNP-PEGs' — extend the ontology if this is a real PK parameter (source ['Jeon_2023:abstract'])
- relinked 'fast-clearing early phase (0 -6 h; particle T1/2' Q47 → Q59: a half-life by its label (the unit decides, not the label)
- relinked 'slow-clearing late phase (1 -14 days; particle T1/2' Q47 → Q60: a half-life by its label (the unit decides, not the label)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Silver nanoparticles (particulate form)
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 4/4 row label(s) assigned, 2 linked by role; re-tagged Silver nanoparticles (particulate form)→parent ×3
- molar mass: no plausible PubChem entry for 'Silver nanoparticles (AgNP-PEGs)' ('Silver nanoparticles (AgNP-PEGs)') — left in mass units
- molar mass: no plausible PubChem entry for 'Silver sulfide (Ag2S)' ('Silver sulfide (Ag2S)') — left in mass units
- molar mass: no plausible PubChem entry for 'Silver nanoparticles (particulate form)' ('Silver nanoparticles (particulate form)') — left in mass units
- molar mass: none found for 'Silver nanoparticles (AgNP-PEGs)' — its concentrations stay mass-only
- molar mass: none found for 'Silver sulfide (Ag2S)' — its concentrations stay mass-only
- molar mass: none found for 'Silver nanoparticles (particulate form)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures 'Silver nanoparticles (particulate form)', not silver_sulfide — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Jeon_2023_metadata.yaml (4 record(s)); values are summary statistics, not a fitted model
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
| C5_dimension_Q59 | pass | [time] |  | ['Jeon_2023:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Jeon_2023:abstract'] |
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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_silver_sulfide/SilverSulfide_Jeon2023_reference/SilverSulfide_Jeon2023_reference_matlab.zip" download>SilverSulfide_Jeon2023_reference_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_silver_sulfide/SilverSulfide_Jeon2023_reference/SilverSulfide_Jeon2023_reference_sbml.zip" download>SilverSulfide_Jeon2023_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_silver_sulfide/SilverSulfide_Jeon2023_reference/SilverSulfide_Jeon2023_reference_cellml.zip" download>SilverSulfide_Jeon2023_reference_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Jeon S, Lee WS, Song KS, Jeong J, Lee S, Kim S et al. Differential particle and ion kinetics of silver nanoparticles in the lungs and biotransformation to insoluble silver sulfide. Journal of hazardous materials 452:131223 (2023). [doi:10.1016/j.jhazmat.2023.131223](https://doi.org/10.1016/j.jhazmat.2023.131223)

**This record:** Pharmacolibrary, model `SilverSulfide_Jeon2023_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_silver_sulfide/SilverSulfide_Jeon2023_reference>

```bibtex
@misc{pharmacolibrary_SilverSulfideJeon2023reference,
  title  = {{Pharmacolibrary model SilverSulfide_Jeon2023_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_silver_sulfide/SilverSulfide_Jeon2023_reference},
  note   = {Parameters from doi:10.1016/j.jhazmat.2023.131223},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsilver_sulfide%5D%20SilverSulfide_Jeon2023_reference&amp;body=Drug%3A%20silver_sulfide%0ARecord%3A%20SilverSulfide_Jeon2023_reference%0APaper%3A%20Jeon_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_silver_sulfide%2FSilverSulfide_Jeon2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 14:20 UTC</sub>
