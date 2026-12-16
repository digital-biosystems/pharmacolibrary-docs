<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V08C&quot;,&quot;href&quot;:&quot;atc/V08C.md&quot;},{&quot;label&quot;:&quot;gadopentetic acid&quot;,&quot;href&quot;:&quot;drugs/drug_gadopentetic_acid/&quot;},{&quot;label&quot;:&quot;Steingoetter_2011 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# gadopentetic acid — `GadopenteticAcid_Steingoetter2011_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="gadopentetic acid" model-id="GadopenteticAcid_Steingoetter2011_reference" status="needs_review" stale="false" population="male buffalo rats with implanted hepatocellular carcinoma" measured-compound="Gd-DTPA (gadopentetic acid)" parameterization="mechanistic" topology="1C"></div>

## Citation
Steingoetter A, Menne D, Braren RF. Assessing antiangiogenic therapy response by DCE-MRI: development of a physiology driven multi-compartment model using population pharmacometrics. PloS one 6(10):e26366 (2011).
  ·  DOI: [10.1371/journal.pone.0026366](https://doi.org/10.1371/journal.pone.0026366)

## Population and dosing

**Population:** male buffalo rats with implanted hepatocellular carcinoma · condition hepatocellular carcinoma · n = 20.

**Dosing:** 0.2 mmol Gd/kg, iv, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_gd_dtpa_gadopentetic_acid k12_gd_dtpa_gadopentetic_acid k21_gd_dtpa_gadopentetic_acid kcomp_gd_dtpa_gadopentetic_acid equation_variable_gd_dtpa_gadopentetic_acid cl_gd_dtpa_gadopentetic_acid"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| k C0 = Cl / Vc | kel | 0.013 | 1/s | 4.3 |
| k CM1 | k12 | 0.3 | 1/s | 4.3 |
| k M1C | k21 | 0.012 | 1/s | 4.3 |
| k M2M3 | kcomp | 0.24 | 1/s | 4.3 |
| k T2T3 | equation variable | 3.7 |  | 4.3 |
| Cl | CL | 0.04 | ml s−1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_gadopentetic_acid/GadopenteticAcid_Steingoetter2011_reference/GadopenteticAcid_Steingoetter2011_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.353). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. None of the extracted parameters is gadopentetic acid's own; they describe Gd-DTPA (gadopentetic acid). Extracted — Gd-DTPA (gadopentetic acid): kel 0.013 1/s, k12 0.3 1/s, k21 0.012 1/s, kcomp 0.24 1/s, CL 0.04 ml s−1.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on which compound was dosed: this record has Gd-DTPA (gadopentetic acid), the second reading Gd-DTPA; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| k C0 = Cl / Vc | `Q47` · kel | 0.013 | 1/s | 0.013 | 1/s | 1/h | 4.3 | llm_corrected (0.6) | pone-0026366-t002:row1:col1, pone-0026366-t002:row1:col2, pone-0026366-t002:row1:col3, pone-0026366-t002:row1:col4, pone-0026366-t002:row1:col5, pone-0026366-t002:row1:col6, pone-0026366-t002:row1:col7 |
| k CM1 | `Q301` · k12 | 0.3 | 1/s | 0.3 | 1/s | 1/h | 4.3 | llm (0.6) | pone-0026366-t002:row2:col1, pone-0026366-t002:row2:col2, pone-0026366-t002:row2:col3, pone-0026366-t002:row2:col4, pone-0026366-t002:row2:col5, pone-0026366-t002:row2:col6, pone-0026366-t002:row2:col7 |
| k M1C | `Q302` · k21 | 0.012 | 1/s | 0.012 | 1/s | 1/h | 4.3 | llm (0.6) | pone-0026366-t002:row3:col1, pone-0026366-t002:row3:col2, pone-0026366-t002:row3:col3, pone-0026366-t002:row3:col4, pone-0026366-t002:row3:col5, pone-0026366-t002:row3:col6, pone-0026366-t002:row3:col7 |
| k M2M3 | `Q48` · kcomp | 0.24 | 1/s | 0.24 | 1/s | 1/h | 4.3 | llm (0.6) | pone-0026366-t002:row6:col1, pone-0026366-t002:row6:col2, pone-0026366-t002:row6:col3, pone-0026366-t002:row6:col4, pone-0026366-t002:row6:col5, pone-0026366-t002:row6:col6, pone-0026366-t002:row6:col7 |
| k T2T3 | `Q900` · equation variable | 3.7 |  |  |  |  | 4.3 | llm (0.6) | pone-0026366-t002:row12:col1, pone-0026366-t002:row12:col2, pone-0026366-t002:row12:col3, pone-0026366-t002:row12:col4, pone-0026366-t002:row12:col5, pone-0026366-t002:row12:col6, pone-0026366-t002:row12:col7 |
| Cl | `Q22` · CL | 0.04 | ml s−1 | 4e-08 | m3/s | L/h |  | exact (1) | Steingoetter_2011:discussion_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q301 ('k M1M2', value '3.6') — already have one for this compound
- dropped duplicate Q302 ('k M2M1', value '300') — already have one for this compound
- dropped duplicate Q48 ('k M3M2', value '0.0024') — already have one for this compound
- dropped duplicate Q47 ('k CL1', value '2.9') — already have one for this compound
- dropped duplicate Q48 ('k L1C', value '0.59') — already have one for this compound
- dropped duplicate Q301 ('k L1T2', value '0.03') — already have one for this compound
- dropped duplicate Q48 ('k T2L1', value '0.38') — already have one for this compound
- dropped duplicate Q900 ('k T3T2', value '0.33') — already have one for this compound
- dropped duplicate Q301 ('k L1L2', value '0.0045') — already have one for this compound
- dropped duplicate Q302 ('k L2L1', value '0.021') — already have one for this compound
- dropped duplicate Q48 ('k L2L3', value '0.027') — already have one for this compound
- dropped value-less row: 'k L3L2'
- salvaged Q22 ('Cl'=0.04) from results prose — parameter table was unreadable
- implicit units: 'k C0 = Cl / Vc' → 1/s (from the paper text: 'The paper states that the “computed model transfer constants” ranged from 3.5⋅10−5 s−1 to 3.2⋅102 s−1; k C0 is defined a')
- implicit units: 'k CM1' → 1/s (from the paper text: 'The paper states that the “computed model transfer constants” ranged from 3.5⋅10−5 s−1 to 3.2⋅102 s−1; Table 2 identifie')
- implicit units: 'k M1C' → 1/s (from the paper text: 'The paper states that the “computed model transfer constants” ranged from 3.5⋅10−5 s−1 to 3.2⋅102 s−1; Table 2 identifie')
- implicit units: 'k M2M3' → 1/s (from the paper text: 'The paper states that the “computed model transfer constants” ranged from 3.5⋅10−5 s−1 to 3.2⋅102 s−1; Table 2 identifie')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Gd-DTPA (gadopentetic acid)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell pone-0026366-t002:row17:col1 = '2.3e−05'
- unparsed cell pone-0026366-t002:row17:col2 = '5.2e−06'
- unparsed cell pone-0026366-t002:row17:col3 = '7.4e−05'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.353 (6/17 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[cl]` |  | 0.04 | only_one_extracted |
| `qwen3.8-27b` | `parameters[cl]` | 0.04 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[k c0 = cl / vc].parameter_id` | Q47 | Q900 | mismatch |
| `qwen3.8-27b` | `parameters[k cm1].parameter_id` | Q301 | Q306 | mismatch |
| `qwen3.8-27b` | `parameters[k l2l1]` |  | 0.021 | only_one_extracted |
| `qwen3.8-27b` | `parameters[k m1c]` | 0.012 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[k m2m3]` | 0.24 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[k t2t3]` | 3.7 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v d per catheter]` | 0.5 |  | only_one_extracted |
| `qwen3.8-27b` | `screen.dose_compound` | Gd-DTPA (gadopentetic acid) | Gd-DTPA | mismatch |
| `qwen3.8-27b` | `screen.primary_analyte` | Gd-DTPA (gadopentetic acid) | Gd-DTPA | mismatch |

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
| C5_dimension_Q301 | pass | 1 / [time] |  | ['pone-0026366-t002:row2:col1', 'pone-0026366-t002:row2:col2', 'pone-0026366-t002:row2:col3', 'pone-0026366-t002:row2:col4', 'pone-0026366-t002:row2:col5', 'pone-0026366-t002:row2:col6', 'pone-0026366-t002:row2:col7'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['pone-0026366-t002:row3:col1', 'pone-0026366-t002:row3:col2', 'pone-0026366-t002:row3:col3', 'pone-0026366-t002:row3:col4', 'pone-0026366-t002:row3:col5', 'pone-0026366-t002:row3:col6', 'pone-0026366-t002:row3:col7'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['pone-0026366-t002:row1:col1', 'pone-0026366-t002:row1:col2', 'pone-0026366-t002:row1:col3', 'pone-0026366-t002:row1:col4', 'pone-0026366-t002:row1:col5', 'pone-0026366-t002:row1:col6', 'pone-0026366-t002:row1:col7'] |
| C5_dimension_Q48 | pass | 1 / [time] |  | ['pone-0026366-t002:row6:col1', 'pone-0026366-t002:row6:col2', 'pone-0026366-t002:row6:col3', 'pone-0026366-t002:row6:col4', 'pone-0026366-t002:row6:col5', 'pone-0026366-t002:row6:col6', 'pone-0026366-t002:row6:col7'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.04 | ['Steingoetter_2011:discussion_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.144 L/h | ['Steingoetter_2011:discussion_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgadopentetic_acid%5D%20GadopenteticAcid_Steingoetter2011_reference&amp;body=Drug%3A%20gadopentetic_acid%0ARecord%3A%20GadopenteticAcid_Steingoetter2011_reference%0APaper%3A%20Steingoetter_2011%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gadopentetic_acid%2FGadopenteticAcid_Steingoetter2011_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 18:01 UTC</sub>
