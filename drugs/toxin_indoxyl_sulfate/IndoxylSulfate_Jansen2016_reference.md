<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Indoxyl sulfate&quot;,&quot;href&quot;:&quot;drugs/toxin_indoxyl_sulfate/&quot;},{&quot;label&quot;:&quot;Jansen_2016 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Indoxyl sulfate — `IndoxylSulfate_Jansen2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span>

> Indoxyl sulfate clearance lacks a unit, preventing conversion, while the missing volume forces reliance on default values.

<div class="pk-model-meta" hidden drug="Indoxyl sulfate" model-id="IndoxylSulfate_Jansen2016_reference" status="needs_review" stale="false" population="human conditionally immortalized proximal tubule epithelial cells (ciPTEC)" measured-compound="indoxyl sulfate" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Jansen J, Fedecostante M, Wilmer MJ, Peters JG, Kreuser UM, van den Broek PH et al. Bioengineered kidney tubules efficiently excrete uremic toxins. Scientific reports 6:26715 (2016).
  ·  DOI: [10.1038/srep26715](https://doi.org/10.1038/srep26715)

## Population and dosing

**Population:** human conditionally immortalized proximal tubule epithelial cells (ciPTEC) · condition in vitro bioengineered renal tubules.

> **Species: in vitro.** This record comes from an in-vitro study (cells, tissue or microsomes), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 0.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_indoxyl_sulfate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| clearance of indoxyl sulfate | CL | 44 | μl.min−1.cm−2 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_indoxyl_sulfate/IndoxylSulfate_Jansen2016_reference/IndoxylSulfate_Jansen2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Indoxyl sulfate clearance lacks a unit, preventing conversion, while the missing volume forces reliance on default values.**

The clearance value of 44 is recorded without a unit, so it cannot be converted to standard units for modeling. No volume parameter was extracted for the drug, meaning the model lacks the necessary structural component to define the drug amount. The second reader disagreed on the presence of the self-clearance link and the specific value assignment. These gaps prevent the construction of a complete pharmacokinetic model. Extracted — indoxyl sulfate: CL 44 μl.min−1.cm−2.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has indoxyl sulfate → indoxyl sulfate (self), the second reading none; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| clearance of indoxyl sulfate | `Q22` · CL | 44 | μl.min−1.cm−2 | μl.min−1.cm−2 | boundary (0.8) | Jansen_2016:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'r square' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Indoxyl sulfate' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row0:col1', 'Jansen_2016_table_1:row0:col2', 'Jansen_2016_table_1:row0:col3', 'Jansen_2016_table_1:row0:col4', 'Jansen_2016_table_1:row0:col5'])
- dropped unlinked row (NIL): 'l-Kynurenine' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row1:col1', 'Jansen_2016_table_1:row1:col2', 'Jansen_2016_table_1:row1:col3', 'Jansen_2016_table_1:row1:col4', 'Jansen_2016_table_1:row1:col5'])
- dropped unlinked row (NIL): 'Kynurenic acid' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row2:col1', 'Jansen_2016_table_1:row2:col2', 'Jansen_2016_table_1:row2:col3', 'Jansen_2016_table_1:row2:col4', 'Jansen_2016_table_1:row2:col5'])
- dropped unlinked row (NIL): 'Indole-3-acetic acid' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row3:col1', 'Jansen_2016_table_1:row3:col2', 'Jansen_2016_table_1:row3:col3', 'Jansen_2016_table_1:row3:col4', 'Jansen_2016_table_1:row3:col5'])
- dropped unlinked row (NIL): 'Hippuric acid' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row4:col1', 'Jansen_2016_table_1:row4:col2', 'Jansen_2016_table_1:row4:col3', 'Jansen_2016_table_1:row4:col4', 'Jansen_2016_table_1:row4:col5'])
- dropped unlinked row (NIL): 'Indoxyl-β-glucuronide' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row5:col1', 'Jansen_2016_table_1:row5:col2', 'Jansen_2016_table_1:row5:col3', 'Jansen_2016_table_1:row5:col4', 'Jansen_2016_table_1:row5:col5'])
- dropped unlinked row (NIL): 'p-Cresylglucuronide' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row6:col1', 'Jansen_2016_table_1:row6:col2', 'Jansen_2016_table_1:row6:col3', 'Jansen_2016_table_1:row6:col4', 'Jansen_2016_table_1:row6:col5'])
- dropped unlinked row (NIL): 'p-Cresylsulfate' — extend the ontology if this is a real PK parameter (source ['Jansen_2016_table_1:row7:col1', 'Jansen_2016_table_1:row7:col2', 'Jansen_2016_table_1:row7:col3', 'Jansen_2016_table_1:row7:col4', 'Jansen_2016_table_1:row7:col5'])
- table mostly unlinked (8/8 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q22 ('clearance of indoxyl sulfate'=44) from results prose — parameter table was unreadable
- implicit units: 'clearance of indoxyl sulfate' — the LLM proposed 'µl/min/cm²', whose dimension does not fit Q22; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=indoxyl sulfate
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)

**Extraction notes:**
- toxin: the located table(s) gave no kinetic value — 12 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (3/6 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['indoxyl sulfate', 'indoxyl sulfate', 'self']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[clearance of indoxyl sulfate ... 44 ± 6 ul.min-1.cm-2]` |  | 44 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance of indoxyl sulfate]` | 44 |  | only_one_extracted |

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
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | μl.min−1.cm−2 | ['Jansen_2016:prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 44 | ['Jansen_2016:prose'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bindoxyl_sulfate%5D%20IndoxylSulfate_Jansen2016_reference&amp;body=Drug%3A%20indoxyl_sulfate%0ARecord%3A%20IndoxylSulfate_Jansen2016_reference%0APaper%3A%20Jansen_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_indoxyl_sulfate%2FIndoxylSulfate_Jansen2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 03:11 UTC</sub>
