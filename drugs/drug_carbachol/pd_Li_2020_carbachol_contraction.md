<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07A&quot;,&quot;href&quot;:&quot;atc/N07A.md&quot;},{&quot;label&quot;:&quot;carbachol&quot;,&quot;href&quot;:&quot;drugs/drug_carbachol/&quot;},{&quot;label&quot;:&quot;Li_2020 \u00b7 PD Carbachol-induced detrusor smooth muscle contraction&quot;}]"></div>
<div class="pk-tab-mark" data-tab="Information"></div>

# Carbachol-induced detrusor smooth muscle contraction — PD  <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.143). Primary extraction retained.">cross-check: disputed</span>

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

## Record summary

**As extracted:** Carbachol (measured concentrations) drives Carbachol-induced detrusor smooth muscle contraction (in % of KCl-induced contraction): direct sigmoid Emax (Hill) effect.

**Model:** No model was generated from this record.

> Carbachol concentration-dependently induces contraction of human detrusor smooth muscle (expressed as % of KCl-induced contraction), fitted with sigmoid Emax models; NSC23766 (100 µM) acts as a competitive muscarinic receptor antagonist, shifting curves rightward with reduced pEC50 (e.g. male 6.8±0.5 to 5.5±0.5) and unchanged or elevated Emax (122%±30% to 149%±36%), whereas EHT1864 (100 µM) inhibits noncompetitively, reducing Emax (e.g. male 120%±32% to 61%±32%) with modest pEC50 decreases (8.2±1.8 to 6.5±0.4).
>
> <sub>Source-based summary by glm-5.3-flash from the paper's text; not human-verified</sub>

- **paper:** `Li_2020`
- **model family:** `sigmoid_emax`
- **driver:** `conc_no_pk`
- **tier:** descriptive
- **effect:** unknown/unknown

## Citation
Li B et al., Inhibition of Female and Male Human Det…, Frontiers in pharmacology (2020)
  ·  DOI: [10.3389/fphar.2020.00409](https://doi.org/10.3389/fphar.2020.00409)

## Parameters
| role | label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|---|
| PD (effect) | Emax (female, DMSO control) | `Q320` ·  | 123% ± 65% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | Emax (female, NSC23766) | `Q320` ·  | 120% ± 44% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | Emax (male, DMSO control) | `Q320` ·  | 122% ± 30% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | Emax (male, NSC23766) | `Q320` ·  | 149% ± 36% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (female, DMSO control) | `Q321` ·  | 8.3 ± 3.3 | M | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (female, NSC23766) | `Q321` ·  | 5.7 ± 0.8 | M | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (male, DMSO control) | `Q321` ·  | 6.8 ± 0.5 | M | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (male, NSC23766) | `Q321` ·  | 5.5 ± 0.5 | M | llm | Li_2020:pdv3 |
| PD (effect) | Emax (female, water control) | `Q320` ·  | 81% ± 50% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | Emax (female, EHT1864) | `Q320` ·  | 36% ± 23% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | Emax (male, water control) | `Q320` ·  | 120% ± 32% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | Emax (male, EHT1864) | `Q320` ·  | 61% ± 32% | % of KCl-induced contraction | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (female, water control) | `Q321` ·  | 6.7 ± 1.1 | M | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (female, EHT1864) | `Q321` ·  | 5.8 ± 1.0 | M | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (male, water control) | `Q321` ·  | 8.2 ± 1.8 | M | llm | Li_2020:pdv3 |
| PD (effect) | pEC50 (male, EHT1864) | `Q321` ·  | 6.5 ± 0.4 | M | llm | Li_2020:pdv3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `ollama:glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.143 (1/7 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `effect_direction` | unknown | inhibition | mismatch |
| `gpt-oss-120b` | `effect_form` | unknown | additive | mismatch |
| `gpt-oss-120b` | `model_family` | sigmoid_emax | emax | mismatch |
| `gpt-oss-120b` | `parameters[Q320]` | 61% ± 32% |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[Q321]` | 6.5 ± 0.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[Q323]` |  | 123 | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcarbachol%5D%20pd_Li_2020_carbachol_contraction&amp;body=Drug%3A%20carbachol%0ARecord%3A%20pd_Li_2020_carbachol_contraction%0APaper%3A%20Li_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_carbachol%2Fpd_Li_2020_carbachol_contraction%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>← back to [carbachol](drugs/drug_carbachol/)</sub>
