<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Radotinib&quot;,&quot;href&quot;:&quot;drugs/drug_radotinib/&quot;},{&quot;label&quot;:&quot;Kang_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Radotinib — `Radotinib_Kang2026_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.35).">human + animal</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Radotinib" model-id="Radotinib_Kang2026_reference" status="needs_review" stale="false" population="healthy male volunteers" measured-compound="radotinib" parameterization="mechanistic" topology="1C"></div>

## Citation
Kang M, Kim NY, Shin JS, Park MS, Hong E, Lee JI. Physiologically Based Pharmacokinetic Modeling for Mechanistic Analysis of Food Effects: A Case Study with Radotinib. Pharmaceutical research 43(9):3159–3171 (2026).
  ·  DOI: [10.1007/s11095-026-04179-0](https://doi.org/10.1007/s11095-026-04179-0)

## Population and dosing

**Population:** healthy male volunteers · condition healthy · age group adult · n = 24.

**Dosing:** 400 mg, oral, single.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.35).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_radotinib fu_radotinib kp_radotinib tlag_radotinib vss_radotinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Molecular weight (g/mol) | MW | 530.5 | g/mol |
| fu p | fu | 0.01 |  |
| K sp | Kp | 0.0001 |  |
| Lag time of fine particles, fasted (h) | tlag | 0.14 | h |
| V ss (L/kg) | Vss | 2.9836 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_radotinib/Radotinib_Kang2026_reference/Radotinib_Kang2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.8). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.35).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of b/p: this record has none, the second reading 0.59; it also differs on 1 more field. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Molecular weight (g/mol) | `Q374` · MW | 530.5 | g/mol | 0.5305 |  | g/(m·ol) | exact (1) | tab_0:row2:col1 |
| fu p | `Q46` · fu | 0.01 |  | 0.01 |  |  | llm_confirmed (0.6) | tab_0:row8:col1 |
| K sp | `Q410` · Kp | 0.0001 |  |  |  |  | llm (0.6) | tab_0:row16:col1 |
| Lag time of fine particles, fasted (h) | `Q83` · tlag | 0.14 | h | 504 | s | h | llm_confirmed (0.6) | tab_0:row20:col1 |
| V ss (L/kg) | `Q65` · Vss | 2.9836 | L/kg | 0.2089 | m3 | l/kg | space_fold (0.95) | tab_0:row25:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Molecular weight (g/mol)'; source reconciliation required
- table representations disagree for 'Log P o:w'; source reconciliation required
- table representations disagree for 'pK a 1'; source reconciliation required
- table representations disagree for 'pK a 2'; source reconciliation required
- table representations disagree for 'B/P'; source reconciliation required
- table representations disagree for 'fu p'; source reconciliation required
- table representations disagree for 'fu gut'; source reconciliation required
- table representations disagree for 'P eff,man (× 10 -4 cm/s)'; source reconciliation required
- table representations disagree for 'Caco-2 permeability (10 -6 cm/sec)'; source reconciliation required
- table representations disagree for 'Scalar'; source reconciliation required
- table representations disagree for 'Intrinsic solubility (mg/mL)'; source reconciliation required
- table representations disagree for 'K sp'; source reconciliation required
- table representations disagree for 'LogK m:w, neutral'; source reconciliation required
- table representations disagree for 'LogK m:w, ion'; source reconciliation required
- table representations disagree for 'Lag time of fine particles, fasted (h)'; source reconciliation required
- table representations disagree for 'Lag time of fine particles, fed (h)'; source reconciliation required
- table representations disagree for 'V ss (L/kg)'; source reconciliation required
- table representations disagree for 'K p scalar'; source reconciliation required
- table representations disagree for 'V max (pmol/min/pmol)'; source reconciliation required
- table representations disagree for 'K m (μM)'; source reconciliation required
- table representations disagree for 'fu mic'; source reconciliation required
- table representations disagree for 'ISEF'; source reconciliation required
- dropped unlinked row (NIL): 'Log P o:w' — extend the ontology if this is a real PK parameter (source ['tab_0:row3:col1'])
- dropped unlinked row (NIL): 'pK a 1' — extend the ontology if this is a real PK parameter (source ['tab_0:row5:col1'])
- dropped unlinked row (NIL): 'pK a 2' — extend the ontology if this is a real PK parameter (source ['tab_0:row6:col1'])
- dropped unlinked row (NIL): 'B/P' — extend the ontology if this is a real PK parameter (source ['tab_0:row7:col1'])
- dropped duplicate Q46 ('fu gut', value '1.0') — already have one for this compound
- dropped unlinked row (NIL): 'P eff,man (× 10 -4 cm/s)' — extend the ontology if this is a real PK parameter (source ['tab_0:row12:col1'])
- dropped unlinked row (NIL): 'Caco-2 permeability (10 -6 cm/sec)' — extend the ontology if this is a real PK parameter (source ['tab_0:row13:col1'])
- dropped unlinked row (NIL): 'Scalar' — extend the ontology if this is a real PK parameter (source ['tab_0:row14:col1'])
- dropped unlinked row (NIL): 'Intrinsic solubility (mg/mL)' — extend the ontology if this is a real PK parameter (source ['tab_0:row15:col1'])
- dropped unlinked row (NIL): 'LogK m:w, neutral' — extend the ontology if this is a real PK parameter (source ['tab_0:row17:col1'])
- dropped unlinked row (NIL): 'LogK m:w, ion' — extend the ontology if this is a real PK parameter (source ['tab_0:row18:col1'])
- dropped duplicate Q83 ('Lag time of fine particles, fed (h)', value '1.30') — already have one for this compound
- dropped duplicate Q410 ('K p scalar', value '1.10') — already have one for this compound
- unit_dimension_mismatch: 'V max (pmol/min/pmol)' → Q66 (unit '1 / [time]' vs ontology '[mass] / [time]') — route to review
- 'V max (pmol/min/pmol)' left out of the parameters: its unit 'pmol/min/pmol' cannot be Q66 (Vmax) — see dimension_conflicts
- unit_dimension_mismatch: 'K m (μM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'K m (μM)' left out of the parameters: its unit 'μM' cannot be Q1 (Km) — see dimension_conflicts
- dropped duplicate Q46 ('fu mic', value '0.4') — already have one for this compound
- dropped unlinked row (NIL): 'ISEF' — extend the ontology if this is a real PK parameter (source ['tab_0:row38:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=radotinib
- status held at "Needs review" — not promoted

**Extraction notes:**
- table tab_0: unbound_uncertainty
- table tab_0: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.8 (8/10 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[b/p]` |  | 0.59 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k sp]` | 0.0001 |  | only_one_extracted |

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
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['tab_0:row2:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['tab_0:row25:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['tab_0:row20:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q65 | pass | volume within physiological range | 209 L | ['tab_0:row25:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bradotinib%5D%20Radotinib_Kang2026_reference&amp;body=Drug%3A%20radotinib%0ARecord%3A%20Radotinib_Kang2026_reference%0APaper%3A%20Kang_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_radotinib%2FRadotinib_Kang2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-16 12:21 UTC</sub>
