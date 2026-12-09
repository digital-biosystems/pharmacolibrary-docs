<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;fidanacogene elaparvovec&quot;,&quot;href&quot;:&quot;drugs/drug_fidanacogene_elaparvovec/&quot;},{&quot;label&quot;:&quot;Wojciechowski_2025 \u00b7 PD FIX activity&quot;}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# FIX activity — PD  <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.125). Primary extraction retained.">cross-check: disputed</span>

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

## Record summary

**As extracted:** Fidanacogene elaparvovec (the dose) drives FIX activity (in IU/dL): direct linear effect.

**Model:** No model was generated from this record.

> The model describes FIX activity (IU/dL) as a function of the fidanacogene elaparvovec dose (vg/kg) using a Hargrove-Schmidt compartmental model where the dose drives transgene translation to FIX protein via a first-order process, while transgene degradation is described by a separate first-order rate constant. Key parameters include a FIX synthesis half-life (ksyn) of 34.9 days, a transgene degradation half-life (kdeg) of 423 weeks, and a translation constant (kτ) of 24.0 IU/vg×10−13 h−1.
>
> <sub>Source-based summary by qwen3.8:27b-mtp-q8_0 from the paper's text; not human-verified</sub>

- **paper:** `Wojciechowski_2025`
- **model family:** `linear`
- **driver:** `dose_only`
- **tier:** population
- **effect:** unknown/unknown

## Citation
Wojciechowski J et al., Population Modeling of Factor IX Activi…, Clinical pharmacokinetics (2025)
  ·  DOI: [10.1007/s40262-025-01535-y](https://doi.org/10.1007/s40262-025-01535-y)

## Parameters
| role | label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|---|
| PD (effect) | Baseline (BASE) | `Q324` ·  | {"value": 1.83, "unit": "IU/dL", "ci": [1.64, 2.03]} | IU/dL | exact | Wojciechowski_2025:pdv3 |
| PD (effect) | Half-life of FIX synthesis (ksyn) | `Q327` ·  | 34.9 | d | exact | Wojciechowski_2025:pdv3 |
| — | Translation constant (kτ) | `Q100` ·  | 24.0 | IU/vg×10−13 h−1 | nil | Wojciechowski_2025:pdv3 |
| PD (effect) | Half-life of transgene degradation (kdeg) | `Q328` ·  | 423 | weeks | exact | Wojciechowski_2025:pdv3 |
| — | Box-Cox transformation parameter on kτ (BXCXK) | `Q100` ·  | -0.631 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Log-odds of being assigned to constant FIX production (PNRSt) | `Q100` ·  | 0.945 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Effect of C037 studies on RUVADD | `Q100` ·  | 0.305 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Effect of B1821002 study on BASE | `Q100` ·  | 0.788 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Effect of B1821034 study on BASE | `Q100` ·  | 0.994 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Effect of B1821010 study on FIXA | `Q100` ·  | 0.252 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Effect of B1821036 study on FIXA | `Q100` ·  | 0.173 | unknown | nil | Wojciechowski_2025:pdv3 |
| PD (effect) | Effect of age on ksyn (referenced to 35 years) | `Q327` ·  | -0.704 | unknown | boundary | Wojciechowski_2025:pdv3 |
| PD (effect) | Effect of age on kdeg (referenced to 35 years) | `Q328` ·  | -1.57 | unknown | boundary | Wojciechowski_2025:pdv3 |
| — | Effect of age on FIXA (referenced to 35 years) | `Q100` ·  | 0.0395 | unknown | nil | Wojciechowski_2025:pdv3 |
| PD (effect) | Effect of manufacturing process 1 on ksyn | `Q327` ·  | 0.356 | unknown | boundary | Wojciechowski_2025:pdv3 |
| PD (effect) | Effect of manufacturing process 2 on ksyn | `Q327` ·  | 0.658 | unknown | boundary | Wojciechowski_2025:pdv3 |
| — | Effect of body weight on kτ (referenced to 70 kg) | `Q100` ·  | 1.08 | unknown | nil | Wojciechowski_2025:pdv3 |
| — | Random unexplained variability σres2(SD) | `Q100` ·  | 1.00 | unknown | nil | Wojciechowski_2025:pdv3 |
| variability | Effect of B1821002 study on RUV | `Q315` ·  | 1.32 | unknown | boundary | Wojciechowski_2025:pdv3 |
| variability | Effect of B1821010 study on RUV | `Q315` ·  | 0.545 | unknown | boundary | Wojciechowski_2025:pdv3 |
| variability | Effect of B1821034 study on RUV | `Q315` ·  | 0.843 | unknown | boundary | Wojciechowski_2025:pdv3 |
| variability | Effect of B1821036 study on RUV | `Q315` ·  | -0.245 | unknown | boundary | Wojciechowski_2025:pdv3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `ollama:qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.125 (1/8 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `effect_direction` | unknown | stimulation | mismatch |
| `gpt-oss-120b` | `effect_form` | unknown | additive | mismatch |
| `gpt-oss-120b` | `model_family` | linear | indirect_response_iii | mismatch |
| `gpt-oss-120b` | `parameters[Q100].value` | 1.00 | 0.945 | mismatch |
| `gpt-oss-120b` | `parameters[Q324].value` | {"value": 1.83, "unit": "IU/dL", "ci": [1.64, 2.03]} | 1.83 | mismatch |
| `gpt-oss-120b` | `parameters[Q327].value` | 0.658 | 34.9 | mismatch |
| `gpt-oss-120b` | `parameters[Q328].value` | -1.57 | 423 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfidanacogene_elaparvovec%5D%20pd_Wojciechowski_2025_FIX&amp;body=Drug%3A%20fidanacogene_elaparvovec%0ARecord%3A%20pd_Wojciechowski_2025_FIX%0APaper%3A%20Wojciechowski_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fidanacogene_elaparvovec%2Fpd_Wojciechowski_2025_FIX%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [fidanacogene elaparvovec](drugs/drug_fidanacogene_elaparvovec/)</sub>
