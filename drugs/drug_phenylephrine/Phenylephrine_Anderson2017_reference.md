<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01C&quot;,&quot;href&quot;:&quot;atc/C01C.md&quot;},{&quot;label&quot;:&quot;phenylephrine&quot;,&quot;href&quot;:&quot;drugs/drug_phenylephrine/&quot;},{&quot;label&quot;:&quot;Anderson_2017 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# phenylephrine — `Phenylephrine_Anderson2017_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="phenylephrine" model-id="Phenylephrine_Anderson2017_reference" status="needs_review" stale="false" population="children and adults" measured-compound="phenylephrine" parameterization="mechanistic" topology="2C"></div>

## Citation
Anderson BJ, Christensen LK, Armstead VE, Bilyeu DP, Johnson KE, Friesen RH. The phenylephrine concentration-response relationship for blood pressure after nasal delivery in children. Paediatric anaesthesia 27(10):1050–1055 (2017).
  ·  DOI: [10.1111/pan.13221](https://doi.org/10.1111/pan.13221)

## Population and dosing

**Population:** children and adults · condition healthy · age group mixed.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_phenylephrine v1_phenylephrine q_phenylephrine v2_phenylephrine t1_2ka_phenylephrine tlag_phenylephrine fab_phenylephrine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| clearance (CL) | CL | 160 | L h-1 |
| central volume of distribution (V1) | V1 | 13.3 | L |
| intercompartment clearance (Q) | Q | 25.3 | L h-1 |
| peripheral volume of distribution (V2) | V2 | 225 | L |
| absorption half-time (Tabs) | t1/2ka | 6.2 | minutes |
| absorption lag time (Tlag) | tlag | 1.5 | minutes |
| bioavailability (F) | Fab | 0.183 | Allometry, scaled to a 70-kg person, was used for PK size standardization. |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_phenylephrine/Phenylephrine_Anderson2017_reference/Phenylephrine_Anderson2017_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.158). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. Extracted — phenylephrine: CL 160 L h-1, V1 13.3 L, Q 25.3 L h-1, V2 225 L, t1/2ka 6.2 minutes, tlag 1.5 minutes, Fab 0.183 Allometry, scaled to a 70-kg person, was used for PK size standardization..

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has phenylephrine, the second reading unknown; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| clearance (CL) | `Q22` · CL | 160 | L h-1 | 4.444e-05 | m3/s | l/h | exact (1) | Anderson_2017:abstract |
| central volume of distribution (V1) | `Q63` · V1 | 13.3 | L | 0.0133 | m3 | l | boundary_compartment (0.9) | Anderson_2017:abstract |
| intercompartment clearance (Q) | `Q30` · Q | 25.3 | L h-1 | 7.028e-06 | m3/s | l/h | llm_corrected (0.6) | Anderson_2017:abstract |
| peripheral volume of distribution (V2) | `Q64` · V2 | 225 | L | 0.225 | m3 | l | boundary_compartment (0.9) | Anderson_2017:abstract |
| absorption half-time (Tabs) | `Q95` · t1/2ka | 6.2 | minutes | 372 | s | min | llm_corrected (0.6) | Anderson_2017:abstract |
| absorption lag time (Tlag) | `Q83` · tlag | 1.5 | minutes | 90 | s | min | exact (1) | Anderson_2017:abstract |
| bioavailability (F) | `Q40` · Fab | 0.183 | Allometry, scaled to a 70-kg person, was used for PK size standardization. |  |  |  | exact (1) | Anderson_2017:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Tabs' — extend the ontology if this is a real PK parameter (source ['Anderson_2017:abstract', 'Anderson_2017:abstract', 'Anderson_2017:abstract'])
- dropped unlinked row (NIL): 'baseline mean arterial pressure' — extend the ontology if this is a real PK parameter (source ['Anderson_2017:abstract'])
- dropped PD-category row 'maximum effect (EMAX )' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Anderson_2017:abstract'])
- dropped PD-category row 'EC50' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Anderson_2017:abstract'])
- dropped PD-category row 'EMAX' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Anderson_2017:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=phenylephrine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Anderson_2017_metadata.yaml (17 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.158 (3/19 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption half-time]` | 6.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption half-time]` |  | 6.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption lag time]` | 1.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption lag time]` |  | 1.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability]` | 0.183 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability]` |  | 0.183 | only_one_extracted |
| `gpt-oss-120b` | `parameters[central volume of distribution]` | 13.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[central volume of distribution]` |  | 13.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` | 160 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` |  | 160 | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartment clearance]` | 25.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartment clearance]` |  | 25.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution]` | 225 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution]` |  | 225 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | phenylephrine | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | phenylephrine | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Anderson_2017:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Anderson_2017:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Anderson_2017:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Anderson_2017:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Anderson_2017:abstract'] |
| C5_dimension_Q95 | pass | [time] |  | ['Anderson_2017:abstract'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 160 | ['Anderson_2017:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 160 L/h | ['Anderson_2017:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 13.3 L | ['Anderson_2017:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 225 L | ['Anderson_2017:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenylephrine%5D%20Phenylephrine_Anderson2017_reference&amp;body=Drug%3A%20phenylephrine%0ARecord%3A%20Phenylephrine_Anderson2017_reference%0APaper%3A%20Anderson_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phenylephrine%2FPhenylephrine_Anderson2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 10:05 UTC</sub>
