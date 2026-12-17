<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dichloroacetic acid&quot;,&quot;href&quot;:&quot;drugs/drug_dichloroacetic_acid/&quot;},{&quot;label&quot;:&quot;Chiu_2014 \u00b7 human_inter_individual_variability_chiu_et_al_2009&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dichloroacetic acid — `DichloroaceticAcid_Chiu2014_human_inter_individual_variabili`

> ## <span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<div class="pk-model-meta" hidden drug="Dichloroacetic acid" model-id="DichloroaceticAcid_Chiu2014_human_inter_individual_variabili" status="" stale="false" population="genetically diverse mouse strains" measured-compound="trichloroethylene" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Chiu WA, Campbell JL, Clewell HJ, Zhou YH, Wright FA, Guyton KZ et al. Physiologically based pharmacokinetic (PBPK) modeling of interstrain variability in trichloroethylene metabolism in the mouse. Environmental health perspectives 122(5):456–463 (2014).
  ·  DOI: [10.1289/ehp.1307623](https://doi.org/10.1289/ehp.1307623)

## Population and dosing

**Population:** genetically diverse mouse strains · condition healthy.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "not captured": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (primary re-run, agreement 0.286). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has trichloroethylene, the second reading dichloroacetic_acid; it also differs on 4 more fields. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'TCE oxidized by P450' — extend the ontology if this is a real PK parameter (source ['t3:row1:col1'])
- dropped unlinked row (NIL): 'Total TCA produced' — extend the ontology if this is a real PK parameter (source ['t3:row2:col1'])
- dropped unlinked row (NIL): 'TCE conjugated with glutathione' — extend the ontology if this is a real PK parameter (source ['t3:row3:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=trichloroethylene
- topology: 5 first-order transfer(s) across 5 compounds → general_linear
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- population split: 'human inter­individual variability (chiu et al. 2009)' subgroup of Chiu_2014 (paper reports 3 populations: human inter­individual variability (chiu et al. 2009), mouse interstrain variability (present analysis), value)
- row roles (LLM): model_class=pbpk; 13/13 row label(s) assigned, 0 linked by role; re-tagged parent→trichloroacetic acid ×3, parent→dichloroacetic acid ×1

**Extraction notes:**
- table Chiu_2014_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (10 record(s))
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | primary re-run | 0.286 (2/7 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['trichloroethylene', 'dichloroacetic acid', 'metabolism'], ['trichloroacetic acid', 'dichloroacetic acid', 'metabolism'], ['trichloroethylene', 'trichloroacetic acid', 'metabolism'], ['trichloroethylene', 'dichlorovinylglycine', 'metabolism'], ['dichlorovinylglycine', 'dichlorovinyl chloride', 'metabolism']] | [['trichloroethylene', 'dichloroacetic_acid', 'metabolism'], ['trichloroethylene', 'trichloroacetic_acid', 'metabolism'], ['trichloroethylene', 'dcvg', 'metabolism'], ['dcvg', 'dcvc', 'metabolism'], ['trichloroacetic_acid', 'dichloroacetic_acid', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[tce conjugated with glutathione]` |  | 6.61 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tce oxidized by p450]` |  | 1.11 | only_one_extracted |
| `gpt-oss-120b` | `parameters[total tca produced]` |  | 2.09 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | trichloroethylene | dichloroacetic_acid | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdichloroacetic_acid%5D%20DichloroaceticAcid_Chiu2014_human_inter_individual_variabili&amp;body=Drug%3A%20dichloroacetic_acid%0ARecord%3A%20DichloroaceticAcid_Chiu2014_human_inter_individual_variabili%0APaper%3A%20Chiu_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dichloroacetic_acid%2FDichloroaceticAcid_Chiu2014_human_inter_individual_variabili%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 12:11 UTC</sub>
