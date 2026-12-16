<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Levonorgestrel&quot;,&quot;href&quot;:&quot;drugs/toxin_levonorgestrel/&quot;},{&quot;label&quot;:&quot;Cole_2024 \u00b7 PD Pearl Index&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levonorgestrel_Carten2012_reference&quot;,&quot;label&quot;:&quot;Carten_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_levonorgestrel/Levonorgestrel_Carten2012_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Levonorgestrel_Adeojo2024_reference&quot;,&quot;label&quot;:&quot;Adeojo_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_levonorgestrel/Levonorgestrel_Adeojo2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# Pearl Index — PD  <span class="pk-badge pk-badge--blue">Simulated</span>

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

## Record summary

**As extracted:** Levonorgestrel (concentrations from the PK model of Adeojo_2024) drives Pearl Index (in %): indirect response — drug inhibits the loss of Pearl Index.

**Model:** Model available in **Models**; browser simulation unavailable.

> Levonorgestrel plasma concentrations (pg/mL) inhibit the Pearl Index (percentage) via an indirect response model where the drug reduces the rate of appearance of pregnancies (proportional inhibition of response production), defined by the equation PI = E0 * (1 - (Imax * conc)/(IC50 + conc)) with a fixed baseline E0 of 84%. The fitted inhibition parameters are Imax of 101% (IC50 5 pg/mL), 117% (IC50 45 pg/mL), and 103% (IC50 12 pg/mL) for Norplant, Sino-Implant, and Jadelle, respectively.
>
> <sub>Source-based summary by qwen3.8-27b from the paper's text; not human-verified</sub>

- **paper:** `Cole_2024`
- **model family:** `indirect_response_ii`
- **driver:** `cited_pk`
- **tier:** descriptive
- **effect:** inhibition/proportional

## Citation
Cole S et al., Exploring the Feasibility of a Bracketi…, Pharmaceuticals (Basel, Swi… (2024)
  ·  DOI: [10.3390/ph17121640](https://doi.org/10.3390/ph17121640)

## Parameters
| role | label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|---|
| PD (effect) | E0 | `Q324` ·  | 84 | % | llm | Cole_2024:pdv3 |
| PD (effect) | Imax (Norplant) | `Q323` ·  | 101 | % | llm | Cole_2024:pdv3 |
| PD (effect) | IC50 (Norplant) | `Q322` ·  | 5 | pg/mL | llm | Cole_2024:pdv3 |
| PD (effect) | Imax (Sino-Implant) | `Q323` ·  | 117 | % | llm | Cole_2024:pdv3 |
| PD (effect) | IC50 (Sino-Implant) | `Q322` ·  | 45 | pg/mL | llm | Cole_2024:pdv3 |
| PD (effect) | Imax (Jadelle) | `Q323` ·  | 103 | % | llm | Cole_2024:pdv3 |
| PD (effect) | IC50 (Jadelle) | `Q322` ·  | 12 | pg/mL | llm | Cole_2024:pdv3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


## Exposure-response model

`Levonorgestrel_Cole2024_PD_pi` — turnover (indirect response type IV), `response = E0/(1 + Emax*frac)`

| parameter | value (paper units) | SI |
|---|---|---|
| E0 | 84 % | 0.84 1 |
| Emax | 101 | — |
| EC50 | 5 pg/mL | 5e-09 kg/m3 |
| gamma | 1 | — |

Closed-form check points (response, SI): `at_0` = 0.84, `at_EC50` = 0.01631, `at_inf` = 0.008235

Deviations:

- `defaulted_parameters` — gamma
- `pd_binding_emax_not_a_fraction` — type II needs Imax ≤ 1 but the record has 101; bound as the reciprocal stimulation form (IV) the paper fitted

## Review

Verdict <span class="pk-badge pk-badge--blue">Simulated</span>

| check | status | note |
|---|---|---|
| `T0_driver` | pass | driver is the drug, a synonym or one of its metabolites (or unnamed) |
| `T1_closed_form` | pass | engineer's check points reproduced from the bound parameters |
| `T1b_fmu` | skipped | template FMU / fmpy not available — advisory only |
| `T2_direction` | pass | the response falls, as IDR-IV predicts |
| `T3_plausibility` | pass | EC50, gamma, Imax and baseline in range |
| `T4_defaults` | advisory | only convention defaults (gamma = 1) |

Advisory:

- defaulted: gamma (convention)


<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_levonorgestrel/Levonorgestrel_Cole2024_PD_pi/Levonorgestrel_Cole2024_PD_pi_modelica.zip" download>Levonorgestrel_Cole2024_PD_pi_modelica.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_levonorgestrel/Levonorgestrel_Cole2024_PD_pi/Levonorgestrel_Cole2024_PD_pi_matlab.zip" download>Levonorgestrel_Cole2024_PD_pi_matlab.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_levonorgestrel/Levonorgestrel_Cole2024_PD_pi/Levonorgestrel_Cole2024_PD_pi_sbml.zip" download>Levonorgestrel_Cole2024_PD_pi_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_levonorgestrel/Levonorgestrel_Cole2024_PD_pi/Levonorgestrel_Cole2024_PD_pi_cellml.zip" download>Levonorgestrel_Cole2024_PD_pi_cellml.zip</a> <span class="pk-size">(2.5 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**This record:** Pharmacolibrary, model `Levonorgestrel_Cole2024_PD_pi`. <https://pharmacolibrary.github.io/#/drugs/toxin_levonorgestrel/pd_Cole_2024_PI>

```bibtex
@misc{pharmacolibrary_LevonorgestrelCole2024PDpi,
  title  = {{Pharmacolibrary model Levonorgestrel_Cole2024_PD_pi}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_levonorgestrel/pd_Cole_2024_PI},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: this PD model family has no browser template yet. The **Models** tab provides the model in Modelica, SBML, CellML and MATLAB._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevonorgestrel%5D%20pd_Cole_2024_PI&amp;body=Drug%3A%20levonorgestrel%0ARecord%3A%20pd_Cole_2024_PI%0APaper%3A%20Cole_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_levonorgestrel%2Fpd_Cole_2024_PI%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [Levonorgestrel](drugs/toxin_levonorgestrel/)</sub>
