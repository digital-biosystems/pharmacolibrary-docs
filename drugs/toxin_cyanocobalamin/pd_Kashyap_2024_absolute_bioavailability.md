<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Cyanocobalamin&quot;,&quot;href&quot;:&quot;drugs/toxin_cyanocobalamin/&quot;},{&quot;label&quot;:&quot;Kashyap_2024 \u00b7 PD absolute bioavailability&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cyanocobalamin_NavaOcampo2005_reference&quot;,&quot;label&quot;:&quot;Nava-Ocampo_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyanocobalamin/Cyanocobalamin_NavaOcampo2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kashyap_2024_absolute_bioavailability&quot;,&quot;label&quot;:&quot;Kashyap_2024 \u00b7 absolute bioavailability&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_cyanocobalamin/pd_Kashyap_2024_absolute_bioavailability.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# absolute bioavailability — PD  <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

## Record summary

**As extracted:** Cyanocobalamin (the dose) drives absolute bioavailability (in µg): direct linear effect.

**Model:** Model and browser simulation available in **Models** and **Simulation**.

> A piecewise linear model describes absolute bioavailability (µg) as a function of oral cyanocobalamin dose (µg), where the mechanism consists of an initial active absorption phase up to a break-point and a subsequent passive absorption phase. The model defines a break-point at 2.56 µg dose (maximum bioavailability 1.2 µg), with a slope of 0.43 and intercept of 0.097 below the break-point, and a slope of 0.01 and intercept of 1.163 above the break-point.
>
> <sub>Source-based summary by qwen3.8-27b from the paper's text; not human-verified</sub>

- **paper:** `Kashyap_2024`
- **model family:** `linear`
- **driver:** `dose_only`
- **tier:** descriptive
- **effect:** unknown/additive

## Citation
Kashyap S et al., The Oral Bioavailability of Vitamin B&lt;s…, Nutrients (2024)
  ·  DOI: [10.3390/nu16234157](https://doi.org/10.3390/nu16234157)

## Parameters
| role | label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|---|
| PD (effect) | Slope (Line 1) | `Q335` ·  | 0.43 |  | llm | Kashyap_2024:pdv3 |
| model term | Intercept (Line 1) | `Q900` ·  | 0.097 |  | llm | Kashyap_2024:pdv3 |
| PD (effect) | Slope (Line 2) | `Q335` ·  | 0.01 |  | llm | Kashyap_2024:pdv3 |
| model term | Intercept (Line 2) | `Q900` ·  | 1.163 |  | llm | Kashyap_2024:pdv3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


## Exposure-response model

`Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability` — linear, `response = E0 + slope*exposure`

| parameter | value (paper units) | SI |
|---|---|---|
| E0 | 0 | — |
| slope | 0.43 | 4.3e+08 (1)/(kg) |

Closed-form check points (response, SI): `at_0` = 0, `per_exposure_unit` = 4.3e+08

Deviations:

- `defaulted_parameters` — E0
- `pd_binding_slope_unit_assumed` — slope unit '(none)' read as response per µg

## Review

Verdict <span class="pk-badge pk-badge--orange">Needs review</span> · route to `scholar`

| check | status | note |
|---|---|---|
| `T0_driver` | pass | driver is the drug, a synonym or one of its metabolites (or unnamed) |
| `T1_closed_form` | pass | engineer's check points reproduced from the bound parameters |
| `T1b_fmu` | skipped | template FMU / fmpy not available — advisory only |
| `T2_direction` | skipped | a line has no plateau to compare |
| `T3_plausibility` | pass | EC50, gamma, Imax and baseline in range |
| `T4_defaults` | fail | a core parameter took a library default: E0 |

Advisory:

- defaulted: E0 — a row the paper has and the record lacks


<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_modelica.zip" download>Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_modelica.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_fmi.zip" download>Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_fmi.zip</a> <span class="pk-size">(4.6 kB)</span><br><a href="models/fmu/PD_LinearSweep.fmu" download>PD_LinearSweep.fmu</a> <span class="pk-size">(1.2 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_matlab.zip" download>Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_sbml.zip" download>Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_cellml.zip" download>Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_cellml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PD_LinearSweep.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | model | `E0` | 0 |  |
| input | model | `exposure_per_s` | 1e-09 |  |
| input | model | `slope` | 4.3e+08 |  |
| output | concentration | `response` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacodynamic.LinearSweep`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**This record:** Pharmacolibrary, model `Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability`. <https://pharmacolibrary.github.io/#/drugs/toxin_cyanocobalamin/pd_Kashyap_2024_absolute_bioavailability>

```bibtex
@misc{pharmacolibrary_CyanocobalaminKashyap2024PDabsolutebioavailability,
  title  = {{Pharmacolibrary model Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_cyanocobalamin/pd_Kashyap_2024_absolute_bioavailability},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_params.json" metaurl="assets/fmu/PD_LinearSweep.vr.json" wasmurl="assets/fmu/PD_LinearSweep.js" controlsurl="drugs/toxin_cyanocobalamin/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability/Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PD_LinearSweep` · parameters `Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_params.json` · controls `Cyanocobalamin_Kashyap2024_PD_absolute_bioavailability_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyanocobalamin%5D%20pd_Kashyap_2024_absolute_bioavailability&amp;body=Drug%3A%20cyanocobalamin%0ARecord%3A%20pd_Kashyap_2024_absolute_bioavailability%0APaper%3A%20Kashyap_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyanocobalamin%2Fpd_Kashyap_2024_absolute_bioavailability%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [Cyanocobalamin](drugs/toxin_cyanocobalamin/)</sub>
