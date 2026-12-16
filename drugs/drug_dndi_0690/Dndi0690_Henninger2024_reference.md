<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;dndi-0690&quot;,&quot;href&quot;:&quot;drugs/drug_dndi_0690/&quot;},{&quot;label&quot;:&quot;Henninger_2024_PAGE \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# dndi-0690 — `Dndi0690_Henninger2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract; parameter(s) whose unit cannot belong to their code left out: 'maximum elimination rate (Vmax/F)' 108.59 L/hr ≠ Q32.

<div class="pk-model-meta" hidden drug="dndi-0690" model-id="Dndi0690_Henninger2024_reference" status="needs_review" stale="false" population="L. major infected BALB/c mice" measured-compound="DNDI-0690" parameterization="apparent" topology="2C"></div>

## Citation
Rasmus Henninger, Katrien Van Bocxlaer, Wietse Schouten, Jadel Müller Kratz, Thomas P.C. Dorlo. Preclinical population pharmacokinetic modelling of skin target site exposure of DNDI-0690 and DNDI-6148 in the treatment of cutaneous leishmaniasis. PAGE 32 (2024) (2024).

## Population and dosing

**Population:** L. major infected BALB/c mice · condition cutaneous leishmaniasis.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_dndi_0690 v_dndi_0690 km_dndi_0690 2_dndi_0690 tlag_dndi_0690 cl_dndi_0690 v_f_dndi_0690"></div>

| label | parameter | value | unit |
|---|---|---|---|
| absorption rate constant (ka) | kabs | 2.46 | hr-1 |
| volume of distribution (V/F) | V | 0.0028 | L |
| Michaelis-Menten constant (Km) | Km | 13.2 | mg/L |
| ka2 | λ2 | 0.4 | hr-1 |
| difference in lag-time (∆tlag) on the two absorption rate constants | tlag | 3.32 | hr |
| clearance (Cl/F) | CL | 0.002 | L/hr |
| V/F | V/F | 0.015 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dndi_0690/Dndi0690_Henninger2024_reference/Dndi0690_Henninger2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.222). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract; parameter(s) whose unit cannot belong to their code left out: 'maximum elimination rate (Vmax/F)' 108.59 L/hr ≠ Q32.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — dndi 0690: kabs 2.46 hr-1, V 0.0028 L, Km 13.2 mg/L, λ2 0.4 hr-1, tlag 3.32 hr, CL 0.002 L/hr, V/F 0.015 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of absorption rate constant: this record has 2.46, the second reading none; it also differs on 13 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| absorption rate constant (ka) | `Q49` · kabs | 2.46 | hr-1 | 0.0006833 | 1/s | 1/h | exact (1) | Henninger_2024_PAGE:abstract |
| volume of distribution (V/F) | `Q61` · V | 0.0028 | L | 2.8e-06 | m3 | l | exact (1) | Henninger_2024_PAGE:abstract |
| Michaelis-Menten constant (Km) | `Q1` · Km | 13.2 | mg/L | 0.0132 | kg/m3 | mg/l | llm_confirmed (0.6) | Henninger_2024_PAGE:abstract |
| ka2 | `Q68` · λ2 | 0.4 | hr-1 | 0.0001111 | 1/s | 1/h | llm (0.6) | Henninger_2024_PAGE:abstract, Henninger_2024_PAGE:abstract |
| difference in lag-time (∆tlag) on the two absorption rate constants | `Q83` · tlag | 3.32 | hr | 1.195e+04 | s | h | llm_corrected (0.6) | Henninger_2024_PAGE:abstract |
| clearance (Cl/F) | `Q22` · CL | 0.002 | L/hr | 5.556e-10 | m3/s | l/h | exact (1) | Henninger_2024_PAGE:abstract |
| V/F | `Q76` · V/F | 0.015 | L | 1.5e-05 | m3 | l | exact (1) | Henninger_2024_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'maximum elimination rate (Vmax/F)' → Q32 (unit '[length] ** 3 / [time]' vs ontology '[mass] / [length] ** 3') — route to review
- 'maximum elimination rate (Vmax/F)' left out of the parameters: its unit 'L/hr' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped duplicate Q49 ('ka1', value 2.34) — already have one for this compound
- dropped unlinked row (NIL): 'difference in lag-time (∆tlag)' — extend the ontology if this is a real PK parameter (source ['Henninger_2024_PAGE:abstract'])
- dropped unlinked row (NIL): 'fraction of drug absorbed with the first absorption rate constant (F1)' — extend the ontology if this is a real PK parameter (source ['Henninger_2024_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=DNDI-0690
- structure disagreement: deterministic 2C vs LLM 1C — review compartment count
- molar mass: none found for 'dndi_0690' — its concentrations stay mass-only
- molar mass: none found for 'DNDI-0690' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Henninger_2024_PAGE_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.222 (4/18 fields) | 14 |

<details><summary>14 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption rate constant]` | 2.46 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 0.002 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` | 0.002 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[difference in lag-time (∆tlag) on the two absorption rate constants]` | 3.32 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f1]` |  | 0.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka1]` | 2.34 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 2.46 | only_one_extracted |
| `gpt-oss-120b` | `parameters[km]` |  | 13.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[maximum elimination rate]` | 108.59 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[michaelis-menten constant]` | 13.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f].value` | 0.015 | 0.0028 | mismatch |
| `gpt-oss-120b` | `parameters[vmax/f]` |  | 108.59 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution]` | 0.0028 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[∆tlag]` |  | 3.32 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Henninger_2024_PAGE:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Henninger_2024_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Henninger_2024_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Henninger_2024_PAGE:abstract'] |
| C5_dimension_Q68 | pass | 1 / [time] |  | ['Henninger_2024_PAGE:abstract', 'Henninger_2024_PAGE:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Henninger_2024_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Henninger_2024_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.002 L/h | ['Henninger_2024_PAGE:abstract'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.0028 L | ['Henninger_2024_PAGE:abstract'] |
| C9_phys_window_Q76 | fail | volume within physiological range | 0.015 L | ['Henninger_2024_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdndi_0690%5D%20Dndi0690_Henninger2024_reference&amp;body=Drug%3A%20dndi_0690%0ARecord%3A%20Dndi0690_Henninger2024_reference%0APaper%3A%20Henninger_2024_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dndi_0690%2FDndi0690_Henninger2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 06:03 UTC</sub>
