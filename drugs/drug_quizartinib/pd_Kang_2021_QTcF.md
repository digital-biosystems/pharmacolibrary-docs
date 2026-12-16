<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;quizartinib&quot;,&quot;href&quot;:&quot;drugs/drug_quizartinib/&quot;},{&quot;label&quot;:&quot;Kang_2021 \u00b7 PD QTcF&quot;}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# QTcF — PD  <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.444). Primary extraction retained.">cross-check: disputed</span>

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

## Record summary

**As extracted:** Quizartinib and AC886 (measured concentrations) drive QTcF (in ms): direct sigmoid Emax (Hill) effect.

**Model:** No model was generated from this record.

> Quizartinib and AC886 concentrations directly and additively increase QTcF through separate sigmoid Emax effects, with no consistent hysteresis; the paper describes a direct concentration–response relationship, not an effect on response production or elimination. For quizartinib, Emax was 31.2 ms, EC50 315 ng/mL, and Hill coefficient 1.52; for AC886, Emax was 2.69 ms, EC50 60.5 ng/mL, and Hill coefficient 16.9.
>
> <sub>Source-based summary by gpt-6-luna from the paper's text; not human-verified</sub>

- **paper:** `Kang_2021`
- **model family:** `sigmoid_emax`
- **driver:** `conc_no_pk`
- **tier:** population
- **effect:** stimulation/additive

## Citation
Kang D et al., Concentration-QTc analysis of quizartin…, Cancer chemotherapy and pha… (2021)
  ·  DOI: [10.1007/s00280-020-04204-y](https://doi.org/10.1007/s00280-020-04204-y)

## Parameters
| role | label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|---|
| PD (effect) | Baseline QTcF | `Q324` ·  | 413 | ms | llm | Kang_2021:pdv3 |
| PD (effect) | Maximum effect of parent drug | `Q320` ·  | 31.2 | ms | llm | Kang_2021:pdv3 |
| PD (effect) | Concentration at 50% of maximum parent effect | `Q321` ·  | 315 | ng/mL | llm | Kang_2021:pdv3 |
| PD (effect) | Hill coefficient for parent drug | `Q325` ·  | 1.52 |  | llm | Kang_2021:pdv3 |
| PD (effect) | Maximum effect of drug metabolite | `Q320` ·  | 2.69 | ms | llm | Kang_2021:pdv3 |
| PD (effect) | Concentration at 50% of maximum metabolite effect | `Q321` ·  | 60.5 | ng/mL | llm | Kang_2021:pdv3 |
| PD (effect) | Hill coefficient for drug metabolite | `Q325` ·  | 16.9 |  | llm | Kang_2021:pdv3 |
| model term | Fractional change in baseline for hypokalemia | `Q900` ·  | 0.0149 |  | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 1st decile of clock time | `Q900` ·  | 1.46 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 2nd decile of clock time | `Q900` ·  | − 0.853 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 4th decile of clock time | `Q900` ·  | 1.89 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 5th decile of clock time | `Q900` ·  | 3.06 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 6th decile of clock time | `Q900` ·  | 4.12 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 7th decile of clock time | `Q900` ·  | 5.06 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 8th decile of clock time | `Q900` ·  | 3.56 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 9th decile of clock time | `Q900` ·  | 3.20 | ms | llm | Kang_2021:pdv3 |
| model term | Fixed time effect for 10th decile of clock time | `Q900` ·  | 1.56 | ms | llm | Kang_2021:pdv3 |
| variability | Interindividual variability in baseline QTcF | `Q312` ·  | 4.42% CV | % CV | llm | Kang_2021:pdv3 |
| variability | Interindividual variability in maximum effect of parent drug | `Q312` ·  | 21.6 (SD) | SD | llm | Kang_2021:pdv3 |
| variability | Interindividual variability in maximum effect of drug metabolite | `Q312` ·  | 12.3 (SD) | SD | llm | Kang_2021:pdv3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `openai:gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.444 (4/9 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `driver_compound` | quizartinib and AC886 | quizartinib | mismatch |
| `qwen3.8-27b` | `parameters[Q320].value` | 2.69 | 31.2 | mismatch |
| `qwen3.8-27b` | `parameters[Q321].value` | 60.5 | 315 | mismatch |
| `qwen3.8-27b` | `parameters[Q325].value` | 16.9 | 1.52 | mismatch |
| `qwen3.8-27b` | `parameters[Q900]` | 1.56 |  | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquizartinib%5D%20pd_Kang_2021_QTcF&amp;body=Drug%3A%20quizartinib%0ARecord%3A%20pd_Kang_2021_QTcF%0APaper%3A%20Kang_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_quizartinib%2Fpd_Kang_2021_QTcF%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [quizartinib](drugs/drug_quizartinib/)</sub>
