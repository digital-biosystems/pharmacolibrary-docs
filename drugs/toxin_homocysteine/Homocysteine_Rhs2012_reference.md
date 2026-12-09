<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Homocysteine&quot;,&quot;href&quot;:&quot;drugs/toxin_homocysteine/&quot;},{&quot;label&quot;:&quot;R\u00fchs_2012 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Homocysteine_Guttormsen1993_reference&quot;,&quot;label&quot;:&quot;Guttormsen_1993_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_homocysteine/Homocysteine_Guttormsen1993_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Homocysteine — `Homocysteine_Rhs2012_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only volume was extracted — no clearance.

<div class="pk-model-meta" hidden drug="Homocysteine" model-id="Homocysteine_Rhs2012_reference" status="needs_review" stale="false" population="Children with acute lymphoblastic leukemia" measured-compound="Homocysteine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Rühs H, Becker A, Drescher A, Panetta JC, Pui CH, Relling MV et al. Population PK/PD model of homocysteine concentrations after high-dose methotrexate treatment in patients with acute lymphoblastic leukemia. PloS one 7(9):e46015 (2012).
  ·  DOI: [10.1371/journal.pone.0046015](https://doi.org/10.1371/journal.pone.0046015)

## Population and dosing

**Population:** Children with acute lymphoblastic leukemia · condition High-dose methotrexate treatment · age group child · n = 494.

**Dosing:** 2500 mg/m2, iv, single.

**Dosed compound ≠ measured compound:** dosed Methotrexate, measured Homocysteine.

## Model

**Structure:** 2-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_homocysteine q_homocysteine v2_homocysteine allometric_exponent_homocysteine cr_homocysteine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| θV1 [L/m2] | V1 | 18.6 | L/m2 |
| θQ [L/h/m2] | Q | 0.161 | L/h/m2 |
| θV2 [L/m2] | V2 | 3.09 | L/m2 |
| θBL,AGE [µM/year] | allometric_exponent | 0.116 | µM/year |
| θCR | θCR | 0.314 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_homocysteine/Homocysteine_Rhs2012_reference/Homocysteine_Rhs2012_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance.**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. A reported unit could not be converted (allometric_exponent), so that value has no SI equivalent. Extracted — homocysteine: V1 18.6 L/m2, Q 0.161 L/h/m2, V2 3.09 L/m2, allometric_exponent 0.116 µM/year.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has methotrexate → homocysteine (inhibition_of_elimination), the second reading none; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| θV1 [L/m2] | `Q63` · V1 | 18.6 | L/m2 | 0.03218 | m3 | l/m2 | llm_confirmed (0.6) | pone-0046015-t002:row3:col1, pone-0046015-t002:row3:col2 |
| θQ [L/h/m2] | `Q30` · Q | 0.161 | L/h/m2 | 7.737e-08 | m3/s | l/(h·m2) | llm (0.6) | pone-0046015-t002:row4:col1, pone-0046015-t002:row4:col2 |
| θV2 [L/m2] | `Q64` · V2 | 3.09 | L/m2 | 0.005346 | m3 | l/m2 | llm_confirmed (0.6) | pone-0046015-t002:row5:col1 |
| θBL,AGE [µM/year] | `Q319` · allometric_exponent | 0.116 | µM/year |  |  | (µM·ol)/(l·year) | llm (0.6) | pone-0046015-t002:row13:col1 |
| θCR | `Q900` · θCR | 0.314 |  |  |  |  |  |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'θCL [L/h/m2]' — extend the ontology if this is a real PK parameter (source ['pone-0046015-t002:row2:col1', 'pone-0046015-t002:row2:col2', 'pone-0046015-t002:row2:col3'])
- kept covariate coefficient θCR=0.314 (covariate CR) — not an ontology parameter
- dropped unlinked row (NIL): 'θBL [µM]' — extend the ontology if this is a real PK parameter (source ['pone-0046015-t002:row9:col1', 'pone-0046015-t002:row9:col2', 'pone-0046015-t002:row9:col3'])
- dropped PD-category row 'θkout [h−1]' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['pone-0046015-t002:row10:col1', 'pone-0046015-t002:row10:col2'])
- dropped PD-category row 'θEmax' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['pone-0046015-t002:row11:col1'])
- dropped PD-category row 'θEC50 [µM]' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['pone-0046015-t002:row12:col1', 'pone-0046015-t002:row12:col2'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Homocysteine
- topology: 1 first-order transfer(s) across 2 compounds → general_linear

**Extraction notes:**
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 11 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (5/10 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['methotrexate', 'homocysteine', 'inhibition_of_elimination']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[θbl,age [um/year]]` | 0.116 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θcl [l/h/m2]]` |  | 6.68 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θcr]` | 0.314 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θq [l/h/m2]]` | 0.161 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pone-0046015-t002:row4:col1', 'pone-0046015-t002:row4:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pone-0046015-t002:row3:col1', 'pone-0046015-t002:row3:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pone-0046015-t002:row5:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 32.2 L | ['pone-0046015-t002:row3:col1', 'pone-0046015-t002:row3:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 5.35 L | ['pone-0046015-t002:row5:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhomocysteine%5D%20Homocysteine_Rhs2012_reference&amp;body=Drug%3A%20homocysteine%0ARecord%3A%20Homocysteine_Rhs2012_reference%0APaper%3A%20R%C3%BChs_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_homocysteine%2FHomocysteine_Rhs2012_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 10:54 UTC</sub>
