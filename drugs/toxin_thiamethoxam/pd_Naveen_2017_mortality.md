<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Thiamethoxam&quot;,&quot;href&quot;:&quot;drugs/toxin_thiamethoxam/&quot;},{&quot;label&quot;:&quot;Naveen_2017 \u00b7 PD mortality&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Thiamethoxam_Bednarska2013_reference&quot;,&quot;label&quot;:&quot;Bednarska_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_thiamethoxam/Thiamethoxam_Bednarska2013_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# mortality — PD  <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

> **Species: other animal.** This record comes from an animal study (other animal), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Record summary

**As extracted:** Thiamethoxam (the dose) drives mortality (in %): categorical (graded) response model.

**Model:** No model was generated from this record.

> Thiamethoxam concentrations (mg L−1) were related to mortality in B. tabaci populations using a log-dose probit model; the paper does not give an underlying pharmacodynamic mechanism. The LC50 values were PUSA 26 mg L−1, New Delhi 73 mg L−1, Ludhiana 109 mg L−1, Sriganganagar 194 mg L−1, Khandwa 23 mg L−1, Amravati 176 mg L−1, and Guntur 179 mg L−1.
>
> <sub>Source-based summary by gpt-6-luna from the paper's text; not human-verified</sub>

- **paper:** `Naveen_2017`
- **model family:** `categorical`
- **driver:** `dose_only`
- **tier:** descriptive
- **effect:** stimulation/unknown

## Citation
Naveen NC et al., Insecticide resistance status in the wh…, Scientific reports (2017)
  ·  DOI: [10.1038/srep40634](https://doi.org/10.1038/srep40634)

## Parameters
| role | label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|---|
| PD (effect) | PUSA slope | `Q335` ·  | 1.55 ± 0.17 |  | llm | Naveen_2017:pdv3 |
| — | PUSA LC50 | `Q100` ·  | 26 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | PUSA LC90 | `Q100` ·  | 233 | mg L–1 | nil | Naveen_2017:pdv3 |
| PD (effect) | New Delhi slope | `Q335` ·  | 1.83 ± 0.17 |  | llm | Naveen_2017:pdv3 |
| — | New Delhi LC50 | `Q100` ·  | 73 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | New Delhi LC90 | `Q100` ·  | 358 | mg L–1 | nil | Naveen_2017:pdv3 |
| PD (effect) | Ludhiana slope | `Q335` ·  | 1.50 ± 0.15 |  | llm | Naveen_2017:pdv3 |
| — | Ludhiana LC50 | `Q100` ·  | 109 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | Ludhiana LC90 | `Q100` ·  | 915 | mg L–1 | nil | Naveen_2017:pdv3 |
| PD (effect) | Sriganganagar slope | `Q335` ·  | 1.56 ± 0.15 |  | llm | Naveen_2017:pdv3 |
| — | Sriganganagar LC50 | `Q100` ·  | 194 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | Sriganganagar LC90 | `Q100` ·  | 2036 | mg L–1 | nil | Naveen_2017:pdv3 |
| PD (effect) | Khandwa slope | `Q335` ·  | 1.90 ± 0.25 |  | llm | Naveen_2017:pdv3 |
| — | Khandwa LC50 | `Q100` ·  | 23 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | Khandwa LC90 | `Q100` ·  | 111 | mg L–1 | nil | Naveen_2017:pdv3 |
| PD (effect) | Amravati slope | `Q335` ·  | 1.92 ± 0.13 |  | llm | Naveen_2017:pdv3 |
| — | Amravati LC50 | `Q100` ·  | 176 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | Amravati LC90 | `Q100` ·  | 1128 | mg L–1 | nil | Naveen_2017:pdv3 |
| PD (effect) | Guntur slope | `Q335` ·  | 2.60 ± 0.40 |  | llm | Naveen_2017:pdv3 |
| — | Guntur LC50 | `Q100` ·  | 179 | mg L–1 | nil | Naveen_2017:pdv3 |
| — | Guntur LC90 | `Q100` ·  | 559 | mg L–1 | nil | Naveen_2017:pdv3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthiamethoxam%5D%20pd_Naveen_2017_mortality&amp;body=Drug%3A%20thiamethoxam%0ARecord%3A%20pd_Naveen_2017_mortality%0APaper%3A%20Naveen_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_thiamethoxam%2Fpd_Naveen_2017_mortality%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [Thiamethoxam](drugs/toxin_thiamethoxam/)</sub>
