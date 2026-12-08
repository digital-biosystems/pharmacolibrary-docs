<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Levomethadyl Acetate&quot;,&quot;href&quot;:&quot;drugs/toxin_levomethadyl_acetate/&quot;},{&quot;label&quot;:&quot;Ingabire_2024 \u00b7 nor_laam_solution&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;LevomethadylAcetate_Ingabire2024_no_laam_solution&quot;,&quot;label&quot;:&quot;Ingabire_2024_no_laam_solution&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_no_laam_solution.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;LevomethadylAcetate_Ingabire2024_nor_laam_mps&quot;,&quot;label&quot;:&quot;Ingabire_2024_nor_laam_mps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_mps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Levomethadyl Acetate — `LevomethadylAcetate_Ingabire2024_nor_laam_solution`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="Levomethadyl Acetate" model-id="LevomethadylAcetate_Ingabire2024_nor_laam_solution" status="needs_review" stale="false" population="rabbits" measured-compound="Nor-Levo-α-acetylmethadol (nor-LAAM)" parameterization="mechanistic" topology="1C"></div>

## Citation
Ingabire D, Qin C, Meng T, Raynold AAM, Sudarjat H, Townsend EA et al. Nor-LAAM loaded PLGA microparticles for treating opioid use disorder. Journal of controlled release : official journal of the Controlled Release Society 373:93–104 (2024).
  ·  DOI: [10.1016/j.jconrel.2024.06.071](https://doi.org/10.1016/j.jconrel.2024.06.071)

## Population and dosing

**Population:** rabbits · condition healthy · n = 3.

**Dosing:** 7, 70, 350 mg, multiple, single.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_nor_levo_acetylmethadol auct_nor_levo_acetylmethadol cmax_nor_levo_acetylmethadol t1_2z_nor_levo_acetylmethadol cl_nor_levo_acetylmethadol vss_nor_levo_acetylmethadol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUCinf (h×ng/mL) | AUC∞ | 124.5 | h×ng/mL |
| AUC0→t (h×ng/mL) | AUCt | 96.5 | h×ng/mL |
| Cmax or C0 (ng/mL) | Cmax | 54.0 | ng/mL |
| t1/2 (h) | t1/2z | 3.9 | h |
| CL (mL/h/kg) | CL | 866.5 | mL/h/kg |
| Vss (mL/kg) | Vss | 4726.5 | mL/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution/LevomethadylAcetate_Ingabire2024_nor_laam_solution_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. None of the extracted parameters is levomethadyl acetate's own; they describe Nor-Levo-α-acetylmethadol. Extracted — Nor-Levo-α-acetylmethadol: AUC∞ 124 h×ng/mL, AUCt 96.5 h×ng/mL, Cmax 54 ng/mL, t1/2z 3.9 h, CL 866 mL/h/kg, Vss 4.73e+03 mL/kg.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUCinf (h×ng/mL) | `Q17` · AUC∞ | 124.5 | h×ng/mL | 0.4482 | m3/s | (h·ng)/ml | exact (1) | T2:row2:col1 |
| AUC0→t (h×ng/mL) | `Q19` · AUCt | 96.5 | h×ng/mL | 0.3474 | m3/s | (h·ng)/ml | exact (1) | T2:row3:col1 |
| Cmax or C0 (ng/mL) | `Q32` · Cmax | 54.0 | ng/mL | 5.4e-05 | kg/m3 | ng/ml | llm_confirmed (0.6) | T2:row4:col1 |
| t1/2 (h) | `Q57` · t1/2z | 3.9 | h | 1.404e+04 | s | h | half_life_rule (0.95) | T2:row6:col1 |
| CL (mL/h/kg) | `Q22` · CL | 866.5 | mL/h/kg | 1.685e-05 | m3/s | ml/(h·kg) | exact (1) | T2:row7:col1 |
| Vss (mL/kg) | `Q65` · Vss | 4726.5 | mL/kg | 0.3309 | m3 | ml/kg | exact (1) | T2:row8:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Route of administration' — extend the ontology if this is a real PK parameter (source ['T2:row1:col1'])
- unit_dimension_unknown: 'h×ng/mL' (AUC∞)
- unit_dimension_unknown: 'h×ng/mL' (AUCt)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Nor-Levo-α-acetylmethadol (nor-LAAM)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'nor-laam solution' subgroup of Ingabire_2024 (paper reports 3 populations: no-laam solution, nor-laam solution, nor-laam-mps)
- molar mass: no plausible PubChem entry for 'Nor-Levo-α-acetylmethadol (nor-LAAM)' ('Nor-Levo-α-acetylmethadol (nor-LAAM)') — left in mass units
- molar mass: none found for 'Nor-Levo-α-acetylmethadol (nor-LAAM)' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 3.3 | 3.781 | 1.146 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['T2:row7:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['T2:row4:col1'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['T2:row6:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  |  |  | ['T2:row8:col1'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 866.5 |  |  | ['T2:row7:col1'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 60.7 L/h |  |  | ['T2:row7:col1'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 331 L |  |  | ['T2:row8:col1'] |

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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution/LevomethadylAcetate_Ingabire2024_nor_laam_solution_matlab.zip" download>LevomethadylAcetate_Ingabire2024_nor_laam_solution_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution/LevomethadylAcetate_Ingabire2024_nor_laam_solution_matlab_simbio.zip" download>LevomethadylAcetate_Ingabire2024_nor_laam_solution_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution/LevomethadylAcetate_Ingabire2024_nor_laam_solution_sbml.zip" download>LevomethadylAcetate_Ingabire2024_nor_laam_solution_sbml.zip</a> <span class="pk-size">(2.5 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution/LevomethadylAcetate_Ingabire2024_nor_laam_solution_cellml.zip" download>LevomethadylAcetate_Ingabire2024_nor_laam_solution_cellml.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Ingabire D, Qin C, Meng T, Raynold AAM, Sudarjat H, Townsend EA et al. Nor-LAAM loaded PLGA microparticles for treating opioid use disorder. Journal of controlled release : official journal of the Controlled Release Society 373:93–104 (2024). [doi:10.1016/j.jconrel.2024.06.071](https://doi.org/10.1016/j.jconrel.2024.06.071)

**This record:** Pharmacolibrary, model `LevomethadylAcetate_Ingabire2024_nor_laam_solution`. <https://pharmacolibrary.github.io/#/drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution>

```bibtex
@misc{pharmacolibrary_LevomethadylAcetateIngabire2024norlaamsolution,
  title  = {{Pharmacolibrary model LevomethadylAcetate_Ingabire2024_nor_laam_solution}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_levomethadyl_acetate/LevomethadylAcetate_Ingabire2024_nor_laam_solution},
  note   = {Parameters from doi:10.1016/j.jconrel.2024.06.071},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevomethadyl_acetate%5D%20LevomethadylAcetate_Ingabire2024_nor_laam_solution&amp;body=Drug%3A%20levomethadyl_acetate%0ARecord%3A%20LevomethadylAcetate_Ingabire2024_nor_laam_solution%0APaper%3A%20Ingabire_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_levomethadyl_acetate%2FLevomethadylAcetate_Ingabire2024_nor_laam_solution%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 08:13 UTC</sub>
