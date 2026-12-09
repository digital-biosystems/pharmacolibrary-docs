<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;antithymocyte immunoglobulin (rabbit)&quot;,&quot;href&quot;:&quot;drugs/drug_antithymocyte_immunoglobulin_rabbit/&quot;},{&quot;label&quot;:&quot;Admiraal_2014_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AntithymocyteImmunoglobulinRabbit_Admiraal2015v2_reference&quot;,&quot;label&quot;:&quot;Admiraal_2015_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_antithymocyte_immunoglobulin_rabbit/AntithymocyteImmunoglobulinRabbit_Admiraal2015v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# antithymocyte immunoglobulin (rabbit) — `AntithymocyteImmunoglobulinRabbit_Admiraal2014_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> parameter(s) whose unit cannot belong to their code left out: 'Tmax' 155 AU/day ≠ Q56; 'Tm' 7.1 AU/L ≠ Q56; 'Vmax' 1.7 AU/day ≠ Q66.

<div class="pk-model-meta" hidden drug="antithymocyte immunoglobulin (rabbit)" model-id="AntithymocyteImmunoglobulinRabbit_Admiraal2014_reference" status="needs_review" stale="false" population="pediatric HCT patients" measured-compound="active Thymoglobulin" parameterization="mechanistic" topology="1C"></div>

## Citation
Rick Admiraal, Charlotte van Kesteren, Cornelia M Jol van der Zijde, Maarten JD van Tol, Imke H. Bartelink, Robbert GM Bredius et al. Population pharmacokinetic modeling of Thymoglobulin in children receiving allogeneic-hematopoietic cell transplantation (HCT): towards individualized dosing to improve survival. PAGE 23 (2014) (2014).

## Population and dosing

**Population:** pediatric HCT patients · condition allogeneic hematopoietic cell transplantation · age group child.

**Dosed compound ≠ measured compound:** dosed Thymoglobulin, measured active Thymoglobulin.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_active_thymoglobulin v_active_thymoglobulin k21_active_thymoglobulin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cl | CL | 2.1 | L/day |
| V1 | V | 7.9 | L |
| K21 | k21 | 1.3 | day-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_antithymocyte_immunoglobulin_rabbit/AntithymocyteImmunoglobulinRabbit_Admiraal2014_reference/AntithymocyteImmunoglobulinRabbit_Admiraal2014_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**parameter(s) whose unit cannot belong to their code left out: 'Tmax' 155 AU/day ≠ Q56; 'Tm' 7.1 AU/L ≠ Q56; 'Vmax' 1.7 AU/day ≠ Q66.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is antithymocyte immunoglobulin rabbit's own; they describe active Thymoglobulin. Extracted — active Thymoglobulin: CL 2.1 L/day, V 7.9 L, k21 1.3 day-1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Thymoglobulin, the second reading antithymocyte_immunoglobulin_rabbit; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cl | `Q22` · CL | 2.1 | L/day | 2.431e-08 | m3/s | l/d | exact (1) | Admiraal_2014_PAGE:abstract |
| V1 | `Q61` · V | 7.9 | L | 0.0079 | m3 | l | exact (1) | Admiraal_2014_PAGE:abstract |
| K21 | `Q302` · k21 | 1.3 | day-1 | 1.505e-05 | 1/s | 1/d | exact (1) | Admiraal_2014_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Tmax' → Q56 (unit '[length] / [time]' vs ontology '[time]') — route to review
- 'Tmax' left out of the parameters: its unit 'AU/day' cannot be Q56 (tmax) — see dimension_conflicts
- unit_dimension_mismatch: 'Tm' → Q56 (unit '1 / [length] ** 2' vs ontology '[time]') — route to review
- 'Tm' left out of the parameters: its unit 'AU/L' cannot be Q56 (tmax) — see dimension_conflicts
- unit_dimension_mismatch: 'Vmax' → Q66 (unit '[length] / [time]' vs ontology '[mass] / [time]') — route to review
- 'Vmax' left out of the parameters: its unit 'AU/day' cannot be Q66 (Vmax) — see dimension_conflicts
- unit_dimension_mismatch: 'Km' → Q1 (unit '1 / [length] ** 2' vs ontology '[mass] / [length] ** 3') — route to review
- 'Km' left out of the parameters: its unit 'AU/L' cannot be Q1 (Km) — see dimension_conflicts
- covariate weight for allometric_exponent from footnote/prose kept as documentation only (['Admiraal_2014_PAGE:abstract', 'Admiraal_2014_PAGE:abstract'])
- dropped unlinked row (NIL): 'increase' — extend the ontology if this is a real PK parameter (source ['Admiraal_2014_PAGE:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=active Thymoglobulin
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'V1' is the general volume)
- molar mass: no plausible PubChem entry for 'active Thymoglobulin' ('active Thymoglobulin') — left in mass units
- molar mass: none found for 'antithymocyte_immunoglobulin_rabbit' — its concentrations stay mass-only
- molar mass: none found for 'active Thymoglobulin' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Admiraal_2014_PAGE_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (5/7 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Thymoglobulin | antithymocyte_immunoglobulin_rabbit | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | active Thymoglobulin | antithymocyte_immunoglobulin_rabbit | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Admiraal_2014_PAGE:abstract'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Admiraal_2014_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Admiraal_2014_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 2.1 | ['Admiraal_2014_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0875 L/h | ['Admiraal_2014_PAGE:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 7.9 L | ['Admiraal_2014_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bantithymocyte_immunoglobulin_rabbit%5D%20AntithymocyteImmunoglobulinRabbit_Admiraal2014_reference&amp;body=Drug%3A%20antithymocyte_immunoglobulin_rabbit%0ARecord%3A%20AntithymocyteImmunoglobulinRabbit_Admiraal2014_reference%0APaper%3A%20Admiraal_2014_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_antithymocyte_immunoglobulin_rabbit%2FAntithymocyteImmunoglobulinRabbit_Admiraal2014_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 21:58 UTC</sub>
