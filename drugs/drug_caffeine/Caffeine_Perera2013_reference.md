<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;caffeine&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/&quot;},{&quot;label&quot;:&quot;Perera_2013_ACoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Caffeine_Guo2020_reference&quot;,&quot;label&quot;:&quot;Guo_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/Caffeine_Guo2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Caffeine_Thompson2025_reference&quot;,&quot;label&quot;:&quot;Thompson_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/Caffeine_Thompson2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Caffeine_Thomson2000_reference&quot;,&quot;label&quot;:&quot;Thomson_2000_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/Caffeine_Thomson2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_HOLFORD_2019_PAGE_AOP&quot;,&quot;label&quot;:&quot;HOLFORD_2019_PAGE \u00b7 AOP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/pd_HOLFORD_2019_PAGE_AOP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# caffeine — `Caffeine_Perera2013_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> parameter(s) whose unit cannot belong to their code left out: 'ka' 3.65 h ≠ Q49; 'k12' 1.71 h ≠ Q301; 'k21' 2.02 h ≠ Q302.

<div class="pk-model-meta" hidden drug="caffeine" model-id="Caffeine_Perera2013_reference" status="needs_review" stale="false" population="healthy non-smoking male volunteers" measured-compound="caffeine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Vidya Perera, Annette S Gross, Alan Forrest, Gauri Rao, Andrew J McLachlan. A Population Pharmacokinetic Model of Caffeine and Paraxanthine to Investigate Methylxanthine Abstinence and CYP1A2 Activity (2013).

## Population and dosing

**Population:** healthy non-smoking male volunteers · condition healthy · age group adult.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_caffeine v_paraxanthine tlag_caffeine cl_paraxanthine clfm_paraxanthine cl_caffeine equation_variable_paraxanthine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| V1 | V1 | 31.2 | L |
| V3 | V | 24.4 | L |
| Tlag | tlag | 0.15 | h |
| CLCAPX | CL | 2.73 | L/h |
| CLPX | CLfm | 3.81 | L/h |
| CLCAO | CL | 4.86 | L/h |
| SD2int | equation variable | 0.05 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_caffeine/Caffeine_Perera2013_reference/Caffeine_Perera2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**parameter(s) whose unit cannot belong to their code left out: 'ka' 3.65 h ≠ Q49; 'k12' 1.71 h ≠ Q301; 'k21' 2.02 h ≠ Q302.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — caffeine: V1 31.2 L, tlag 0.15 h, CL 4.86 L/h; paraxanthine: V 24.4 L, CL 2.73 L/h, CLfm 3.81 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has caffeine → paraxanthine (metabolism), the second reading none; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| V1 | `Q63` · V1 | 31.2 | L | 0.0312 | m3 | l | exact (1) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |
| V3 | `Q61` · V | 24.4 | L | 0.0244 | m3 | l | exact (1) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |
| Tlag | `Q83` · tlag | 0.15 | h | 540 | s | h | exact (1) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |
| CLCAPX | `Q22` · CL | 2.73 | L/h | 7.583e-07 | m3/s | l/h | exact (1) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |
| CLPX | `Q370` · CLfm | 3.81 | L/h | 1.058e-06 | m3/s | l/h | exact (1) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |
| CLCAO | `Q22` · CL | 4.86 | L/h | 1.35e-06 | m3/s | l/h | exact (1) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |
| SD2int | `Q900` · equation variable | 0.05 | L |  |  | l | llm (0.6) | Perera_2013_ACoP:abstract, Perera_2013_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'ka' → Q49 (unit '[time]' vs ontology '1 / [time]') — route to review
- 'ka' left out of the parameters: its unit 'h' cannot be Q49 (kabs) — see dimension_conflicts
- unit_dimension_mismatch: 'k12' → Q301 (unit '[time]' vs ontology '1 / [time]') — route to review
- 'k12' left out of the parameters: its unit 'h' cannot be Q301 (k12) — see dimension_conflicts
- unit_dimension_mismatch: 'k21' → Q302 (unit '[time]' vs ontology '1 / [time]') — route to review
- 'k21' left out of the parameters: its unit 'h' cannot be Q302 (k21) — see dimension_conflicts
- linked 'CLCAO' as 'CL' → Q22 (CL) for  — compound marker removed
- dropped unlinked row (NIL): 'IC(1)' — extend the ontology if this is a real PK parameter (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'IC(2)' — extend the ontology if this is a real PK parameter (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'IC(3)' — extend the ontology if this is a real PK parameter (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'IC(4)' — extend the ontology if this is a real PK parameter (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'SD1int' — extend the ontology if this is a real PK parameter (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'SD1Slope' — extend the ontology if this is a real PK parameter (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- dropped PD-category row 'SD2slope' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'])
- metabolite volume: 'V3' Q63→Q61 for paraxanthine — it is 1-compartment, so its central volume is its only volume
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q63 (V1); Q61 (V3); Q22 (CLCAPX); Q22 (CLCAO)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=caffeine
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [1]
- row roles (LLM): model_class=compartmental; 17/17 row label(s) assigned, 28 linked by role; re-tagged caffeine→parent ×34, caffeine→paraxanthine ×22
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Perera_2013_ACoP_metadata.yaml (56 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (6/18 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['caffeine', 'paraxanthine', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[clcao]` | 4.86 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clcapx].value` | 2.73 | 2.63 | mismatch |
| `gpt-oss-120b` | `parameters[clpx]` | 3.81 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ic(2)]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ic(3)]` |  | 4.06 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k12]` |  | 1.71 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k21]` |  | 2.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 3.65 | only_one_extracted |
| `gpt-oss-120b` | `parameters[sd1int]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[sd2int]` | 0.05 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3].parameter_id` | Q61 | Q77 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C5_dimension_Q370 | pass | [length] ** 3 / [time] |  | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 2.73 | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 2.73 L/h | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.86 L/h | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 24.4 L | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 31.2 L | ['Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract', 'Perera_2013_ACoP:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcaffeine%5D%20Caffeine_Perera2013_reference&amp;body=Drug%3A%20caffeine%0ARecord%3A%20Caffeine_Perera2013_reference%0APaper%3A%20Perera_2013_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_caffeine%2FCaffeine_Perera2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 16:26 UTC</sub>
