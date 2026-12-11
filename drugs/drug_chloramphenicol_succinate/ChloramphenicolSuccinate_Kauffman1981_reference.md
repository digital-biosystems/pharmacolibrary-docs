<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chloramphenicol succinate&quot;,&quot;href&quot;:&quot;drugs/drug_chloramphenicol_succinate/&quot;},{&quot;label&quot;:&quot;Kauffman_1981 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ChloramphenicolSuccinate_Sisodia1975_reference&quot;,&quot;label&quot;:&quot;Sisodia_1975_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_chloramphenicol_succinate/ChloramphenicolSuccinate_Sisodia1975_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chloramphenicol succinate — `ChloramphenicolSuccinate_Kauffman1981_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Chloramphenicol succinate record refused because no volume parameter was extracted, leaving the model structurally incomplete.

<div class="pk-model-meta" hidden drug="Chloramphenicol succinate" model-id="ChloramphenicolSuccinate_Kauffman1981_reference" status="needs_review" stale="false" population="infants and children" measured-compound="chloramphenicol" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Kauffman RE, Miceli JN, Strebel L, Buckley JA, Done AK, Dajani AS. Pharmacokinetics of chloramphenicol and chloramphenicol succinate in infants and children. The Journal of pediatrics 98(2):315–320 (1981).
  ·  DOI: [10.1016/s0022-3476(81)80670-1](https://doi.org/10.1016/s0022-3476(81)80670-1)

## Population and dosing

**Population:** infants and children · age group mixed.

**Dosed compound ≠ measured compound:** dosed chloramphenicol_succinate, measured chloramphenicol.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_chloramphenicol t1_2_chloramphenicol fe_chloramphenicol clr_chloramphenicol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| apparent half-life of chloramphenicol | t1/2z | 5.1 | hours |
| estimated mean initial half-life | t1/2α | 0.7 | hours |
| fraction of the administered chloramphenicol-S dose... excreted in the urine unchanged | fe | 33 |  |
| Mean renal clearance of chloramphenicol-S | CLR | 259.5 | mL/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_chloramphenicol_succinate/ChloramphenicolSuccinate_Kauffman1981_reference/ChloramphenicolSuccinate_Kauffman1981_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.364). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Chloramphenicol succinate record refused because no volume parameter was extracted, leaving the model structurally incomplete.**

The abstract provided clearance and half-life values but lacked any volume of distribution metric, which is essential for calculating steady-state concentrations. Consequently, the model relies on a library default for volume rather than paper-derived data. This omission, combined with the abstract-only source, prevents the construction of a fully defined pharmacokinetic model. Extracted — chloramphenicol succinate: t1/2z 5.1 hours, t1/2α 0.7 hours, fe 33, CLR 260 mL/min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has chloramphenicol, the second reading chloramphenicol_succinate; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| apparent half-life of chloramphenicol | `Q57` · t1/2z | 5.1 | hours | 1.836e+04 | s | h | llm (0.6) | Kauffman_1981:abstract, Kauffman_1981:abstract |
| estimated mean initial half-life | `Q59` · t1/2α | 0.7 | hours | 2520 | s | h | llm (0.6) | Kauffman_1981:abstract |
| fraction of the administered chloramphenicol-S dose... excreted in the urine unchanged | `Q44` · fe | 33 |  | 0.33 |  |  | llm (0.6) | Kauffman_1981:abstract |
| Mean renal clearance of chloramphenicol-S | `Q26` · CLR | 259.5 | mL/min | 4.325e-06 | m3/s | L/h | llm_confirmed (0.6) | Kauffman_1981:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q57 ('subsequent longer mean half-life', value 2.2) — already have one for this compound
- 'fraction of the administered chloramphenicol-S dose... excreted in the urine unchanged' → Q44: printed without a unit and above 1 — read as a percentage
- unit_dimension_unknown: 'ml/minute/1.73 M2' (CLR)
- implicit units: 'Mean renal clearance of chloramphenicol-S' → mL/min (from the popPK convention: 'Chloramphenicol is a low-clearance drug. A value of 259.5 is consistent with the unit mL/min (approx. 4.3 L/h), whereas ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=chloramphenicol
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 5/5 row label(s) assigned, 1 linked by role; re-tagged chloramphenicol→parent ×1
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 3 PubChem candidate(s) is 'chloramphenicol' (LLM) — left in mass units
- molar mass: none found for 'chloramphenicol' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kauffman_1981_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.364 (4/11 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[apparent half-life of chloramphenicol].value` | 5.1 |  | mismatch |
| `gpt-oss-120b` | `parameters[estimated mean initial half-life]` | 0.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction of the administered chloramphenicol-s dose excreted in the urine unchanged]` |  | 33 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction of the administered chloramphenicol-s dose... excreted in the urine unchanged]` | 33 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[initial half-life]` |  | 0.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[subsequent longer mean half-life]` |  | 2.2 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | chloramphenicol | chloramphenicol_succinate | mismatch |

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
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Kauffman_1981:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kauffman_1981:abstract', 'Kauffman_1981:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Kauffman_1981:abstract'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchloramphenicol_succinate%5D%20ChloramphenicolSuccinate_Kauffman1981_reference&amp;body=Drug%3A%20chloramphenicol_succinate%0ARecord%3A%20ChloramphenicolSuccinate_Kauffman1981_reference%0APaper%3A%20Kauffman_1981%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chloramphenicol_succinate%2FChloramphenicolSuccinate_Kauffman1981_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-09 18:01 UTC</sub>
