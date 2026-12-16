<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Bacterial toxins&quot;,&quot;href&quot;:&quot;toxins/BACT.md&quot;},{&quot;label&quot;:&quot;Microcystin-LR&quot;,&quot;href&quot;:&quot;drugs/toxin_microcystin_lr/&quot;},{&quot;label&quot;:&quot;Robinson_1991 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MicrocystinLr_Yokoyama2003_reference&quot;,&quot;label&quot;:&quot;Yokoyama_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_microcystin_lr/MicrocystinLr_Yokoyama2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Microcystin-LR — `MicrocystinLr_Robinson1991_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> Cmax and Ct have no unit; a value printed only as a range — the record carries its midpoint (+1 more).

<div class="pk-model-meta" hidden drug="Microcystin-LR" model-id="MicrocystinLr_Robinson1991_reference" status="needs_review" stale="false" population="mice" measured-compound="Microcystin-LR" parameterization="mechanistic" topology="retention"></div>

## Citation
Robinson NA, Pace JG, Matson CF, Miura GA, Lawrence WB. Tissue distribution, excretion and hepatic biotransformation of microcystin-LR in mice. The Journal of pharmacology and experimental therapeutics 256(1):176–182 (1991).

## Population and dosing

**Population:** mice · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed Microcystin-LR (radiolabeled [3H]microcystin-LR), measured Microcystin-LR.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 2 exponential pools (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_microcystin_lr t1_2_microcystin_lr_2 equation_variable_microcystin_lr cmax_microcystin_lr ct_microcystin_lr t1_2z_microcystin_lr"></div>

| label | parameter | value | unit |
|---|---|---|---|
| alpha-phase half-life | t1/2α | 0.8 | min |
| beta-phase half-life | t1/2β | 6.9 | min |
| insoluble or C18 Sep Pak-bound at 1 hr | equation variable | 35 |  |
| associated with a peak of retention time (rt) 6.6 min at 1 hr | Cmax | 43 |  |
| parent toxin (rt 9.4 min) at 1 hr | Ct | 16 |  |
| half-lives | t1/2z | 3.85 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_microcystin_lr/MicrocystinLr_Robinson1991_reference/MicrocystinLr_Robinson1991_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.462). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Cmax and Ct have no unit; a value printed only as a range — the record carries its midpoint (+1 more).**

Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — microcystin lr: t1/2α 0.8 min, t1/2β 6.9 min, Cmax 43, Ct 16, t1/2z 3.85 min.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has Microcystin-LR (radiolabeled [3H]microcystin-LR), the second reading Microcystin-LR; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| alpha-phase half-life | `Q59` · t1/2α | 0.8 | min | 48 | s | min | half_life_rule (0.95) | Robinson_1991:abstract |
| beta-phase half-life | `Q60` · t1/2β | 6.9 | min | 414 | s | min | half_life_rule (0.95) | Robinson_1991:abstract |
| insoluble or C18 Sep Pak-bound at 1 hr | `Q900` · equation variable | 35 |  | 35 |  |  | llm (0.6) | Robinson_1991:abstract |
| associated with a peak of retention time (rt) 6.6 min at 1 hr | `Q32` · Cmax | 43 |  |  |  |  | llm_confirmed (0.6) | Robinson_1991:abstract |
| parent toxin (rt 9.4 min) at 1 hr | `Q75` · Ct | 16 |  |  |  |  | llm (0.6) | Robinson_1991:abstract |
| half-lives | `Q57` · t1/2z | 3.85 | min | 231 | s | min | llm (0.6) | Robinson_1991:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'covalently bound isotope by day 6' — extend the ontology if this is a real PK parameter (source ['Robinson_1991:abstract'])
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 263 (char 262)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Microcystin-LR
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- toxin: half-lives printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Robinson_1991_metadata.yaml (7 record(s)); values are summary statistics, not a fitted model
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.462 (6/13 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[associated with a peak of retention time (rt) 6.6 min at 1 hr]` | 43 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[covalently bound isotope at day 6]` |  | 42 | only_one_extracted |
| `gpt-oss:120b` | `parameters[insoluble or c18 sep pak-bound at 1 hr]` | 35 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[parent toxin (rt 9.4 min) at 1 hr]` | 16 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[retention time (rt) of parent toxin]` |  | 9.4 | only_one_extracted |
| `gpt-oss:120b` | `parameters[retention time (rt) of peak]` |  | 6.6 | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | Microcystin-LR (radiolabeled [3H]microcystin-LR) | Microcystin-LR | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['Robinson_1991:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Robinson_1991:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Robinson_1991:abstract'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 |  | ['Robinson_1991:abstract'] |
| C5_unit_missing_Q75 | fail | [mass] / [length] ** 3 |  | ['Robinson_1991:abstract'] |
| C8_topology | pass |  |  |  |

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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_microcystin_lr/MicrocystinLr_Robinson1991_reference/MicrocystinLr_Robinson1991_reference_matlab.zip" download>MicrocystinLr_Robinson1991_reference_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_microcystin_lr/MicrocystinLr_Robinson1991_reference/MicrocystinLr_Robinson1991_reference_sbml.zip" download>MicrocystinLr_Robinson1991_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_microcystin_lr/MicrocystinLr_Robinson1991_reference/MicrocystinLr_Robinson1991_reference_cellml.zip" download>MicrocystinLr_Robinson1991_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Robinson NA, Pace JG, Matson CF, Miura GA, Lawrence WB. Tissue distribution, excretion and hepatic biotransformation of microcystin-LR in mice. The Journal of pharmacology and experimental therapeutics 256(1):176–182 (1991).

**This record:** Pharmacolibrary, model `MicrocystinLr_Robinson1991_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_microcystin_lr/MicrocystinLr_Robinson1991_reference>

```bibtex
@misc{pharmacolibrary_MicrocystinLrRobinson1991reference,
  title  = {{Pharmacolibrary model MicrocystinLr_Robinson1991_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_microcystin_lr/MicrocystinLr_Robinson1991_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmicrocystin_lr%5D%20MicrocystinLr_Robinson1991_reference&amp;body=Drug%3A%20microcystin_lr%0ARecord%3A%20MicrocystinLr_Robinson1991_reference%0APaper%3A%20Robinson_1991%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_microcystin_lr%2FMicrocystinLr_Robinson1991_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-11 10:35 UTC</sub>
