<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Guanidoacetic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_guanidoacetic_acid/&quot;},{&quot;label&quot;:&quot;Tachikawa_2011 \u00b7 crt_hek293_cells_of_control&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Guanidoacetic acid — `GuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">rat</span>

> Only clearance was extracted — no volume; cL has no unit.

<div class="pk-model-meta" hidden drug="Guanidoacetic acid" model-id="GuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control" status="needs_review" stale="false" population="Rat/mouse brain endothelial cells and choroid plexus epithelial cells" measured-compound="Guanidinoacetic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Tachikawa M, Hosoya K. Transport characteristics of guanidino compounds at the blood-brain barrier and blood-cerebrospinal fluid barrier: relevance to neural disorders. Fluids and barriers of the CNS 8(1):13 (2011).
  ·  DOI: [10.1186/2045-8118-8-13](https://doi.org/10.1186/2045-8118-8-13)

## Population and dosing

**Population:** Rat/mouse brain endothelial cells and choroid plexus epithelial cells · condition in vitro transport characterization.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 0.90).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_guanidinoacetic_acid cl_guanidinoacetic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Guanidinoethansulfonate (GES) | equation variable | 23.1 | GES |
| influx transport clearance across the BBB | CL | 1.61 | μL/(min•g brain) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_guanidoacetic_acid/GuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control/GuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.286). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; cL has no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (equation variable and CL), so that value has no SI equivalent. Extracted — guanidoacetic acid: CL 1.61 μL/(min•g brain).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Guanidinoacetic acid, the second reading unknown; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| Guanidinoethansulfonate (GES) | `Q900` · equation variable | 23.1 | GES | g·es | llm (0.6) | Tachikawa_2011_table_1:row4:col1 |
| influx transport clearance across the BBB | `Q22` · CL | 1.61 | μL/(min•g brain) | μL/(min•g brain) | boundary (0.8) | Tachikawa_2011:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Control' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row0:col1'])
- dropped unlinked row (NIL): 'Guanidinoacetate (GAA)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row1:col1'])
- dropped unlinked row (NIL): 'β-Guanidinopropionate (GPA)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row2:col1'])
- dropped unlinked row (NIL): 'γ-Guanidinobutyrate (GBA)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row3:col1'])
- unit_dimension_unknown: 'GES' (equation variable)
- dropped unlinked row (NIL): 'Guanidinod succinate (GSA)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row5:col1'])
- dropped unlinked row (NIL): 'Creatine (CT)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row6:col1'])
- dropped unlinked row (NIL): 'Taurine' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row7:col1'])
- dropped unlinked row (NIL): 'γ-Aminobutyric acid (GABA)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row8:col1'])
- dropped unlinked row (NIL): 'Creatinine (CTN)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row9:col1'])
- dropped unlinked row (NIL): 'Methylguanidine (MG)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row10:col1'])
- dropped unlinked row (NIL): 'Creatine phosphate (PCT)' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row11:col1'])
- dropped unlinked row (NIL): 'Guanidine' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row12:col1'])
- dropped unlinked row (NIL): 'L-Arginine' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row13:col1'])
- dropped unlinked row (NIL): 'Glycine' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row14:col1'])
- dropped unlinked row (NIL): 'L-Alanine' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row15:col1'])
- dropped unlinked row (NIL): 'L-Aspartic acid' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row16:col1'])
- dropped unlinked row (NIL): 'Tetraethylammonium' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row17:col1'])
- dropped unlinked row (NIL): 'Benzylpenicillamine' — extend the ontology if this is a real PK parameter (source ['Tachikawa_2011_table_1:row18:col1'])
- table mostly unlinked (18/19 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q22 ('influx transport clearance across the BBB'=1.61) from results prose — parameter table was unreadable
- implicit units: 'influx transport clearance across the BBB' — the LLM proposed 'μL/(min•g)', whose dimension does not fit Q22; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Guanidinoacetic acid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- population split: 'crt/hek293 cells %of control' subgroup of Tachikawa_2011 (paper reports 4 populations: crt/hek293 cells %of control, crt/oocytes %of control, roct3/oocytes %of control, taut/oocytes %of control)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- toxin: the located table(s) gave no kinetic value — 36 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.286 (2/7 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[[14c]ct influx transport clearance across the bbb]` |  | 1.61 | only_one_extracted |
| `gpt-oss-120b` | `parameters[guanidinoethansulfonate]` | 23.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[influx transport clearance across the bbb]` | 1.61 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Guanidinoacetic acid | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Guanidinoacetic acid | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | μL/(min•g brain) | ['Tachikawa_2011:prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.61 | ['Tachikawa_2011:prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bguanidoacetic_acid%5D%20GuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control&amp;body=Drug%3A%20guanidoacetic_acid%0ARecord%3A%20GuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control%0APaper%3A%20Tachikawa_2011%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_guanidoacetic_acid%2FGuanidoaceticAcid_Tachikawa2011_crt_hek293_cells_of_control%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 04:20 UTC</sub>
