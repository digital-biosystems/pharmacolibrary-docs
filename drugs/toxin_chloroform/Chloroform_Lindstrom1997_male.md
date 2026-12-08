<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Cigarette toxins&quot;,&quot;href&quot;:&quot;toxins/CIG.md&quot;},{&quot;label&quot;:&quot;Chloroform&quot;,&quot;href&quot;:&quot;drugs/toxin_chloroform/&quot;},{&quot;label&quot;:&quot;Lindstrom_1997 \u00b7 male&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chloroform — `Chloroform_Lindstrom1997_male`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="Chloroform" model-id="Chloroform_Lindstrom1997_male" status="rejected" stale="false" population="elite college athletes" measured-compound="Chloroform" parameterization="mechanistic" topology="1C"></div>

## Citation
Lindstrom AB, Pleil JD, Berkoff DC. Alveolar breath sampling and analysis to assess trihalomethane exposures during competitive swimming training. Environmental health perspectives 105(6):636–642 (1997).
  ·  DOI: [10.1289/ehp.97105636](https://doi.org/10.1289/ehp.97105636)

## Population and dosing

**Population:** elite college athletes · condition occupational exposure · age group adult · n = 2.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_chloroform"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 75 | equation variable | 75.0 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chloroform/Chloroform_Lindstrom1997_male/Chloroform_Lindstrom1997_male_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | link | source |
|---|---|---|---|---|---|---|
| 75 | `Q900` · equation variable | 75.0 |  | 75 | llm (0.6) | Lindstrom_1997_table_1:row26:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'male' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '-10' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row2:col1'])
- dropped unlinked row (NIL): '-9' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row3:col1'])
- dropped unlinked row (NIL): '2' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row5:col1', 'Lindstrom_1997_table_1:row18:col1'])
- dropped unlinked row (NIL): '4' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row6:col1', 'Lindstrom_1997_table_1:row19:col1'])
- dropped unlinked row (NIL): '6' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row7:col1'])
- dropped unlinked row (NIL): '8' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row8:col1', 'Lindstrom_1997_table_1:row20:col1'])
- dropped unlinked row (NIL): '10' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row9:col1', 'Lindstrom_1997_table_1:row21:col1'])
- dropped unlinked row (NIL): '15' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row10:col1', 'Lindstrom_1997_table_1:row22:col1'])
- dropped unlinked row (NIL): '20' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row11:col1'])
- dropped unlinked row (NIL): '30' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row12:col1', 'Lindstrom_1997_table_1:row23:col1'])
- dropped unlinked row (NIL): '45' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row13:col1', 'Lindstrom_1997_table_1:row24:col1'])
- dropped unlinked row (NIL): '60' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row14:col1', 'Lindstrom_1997_table_1:row25:col1'])
- dropped unlinked row (NIL): '90' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row15:col1', 'Lindstrom_1997_table_1:row27:col1'])
- dropped unlinked row (NIL): '120' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row16:col1', 'Lindstrom_1997_table_1:row29:col1'])
- dropped unlinked row (NIL): 'Postexposure periodc 1 1.1' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row17:col1'])
- dropped unlinked row (NIL): '105' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row28:col1'])
- dropped unlinked row (NIL): '135' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row30:col1'])
- dropped unlinked row (NIL): '150' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row31:col1'])
- dropped unlinked row (NIL): '180' — extend the ontology if this is a real PK parameter (source ['Lindstrom_1997_table_1:row32:col1'])
- table mostly unlinked (19/20 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Chloroform
- status held at "Needs review" — not promoted
- population split: 'male' subgroup of Lindstrom_1997 (paper reports 2 populations: female, male)
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- table Lindstrom_1997_table_1: units_need_context
- table Lindstrom_1997_table_1: ragged_grid
- table Lindstrom_1997_table_1: unparsed_numeric_cell
- toxin: the located table(s) gave no kinetic value — 40 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | pass |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchloroform%5D%20Chloroform_Lindstrom1997_male&amp;body=Drug%3A%20chloroform%0ARecord%3A%20Chloroform_Lindstrom1997_male%0APaper%3A%20Lindstrom_1997%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chloroform%2FChloroform_Lindstrom1997_male%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 00:46 UTC</sub>
