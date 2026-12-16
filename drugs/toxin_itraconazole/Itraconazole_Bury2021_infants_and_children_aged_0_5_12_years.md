<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Itraconazole&quot;,&quot;href&quot;:&quot;drugs/toxin_itraconazole/&quot;},{&quot;label&quot;:&quot;Bury_2021 \u00b7 infants_and_children_aged_0_5_12_years_with_hematological&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Itraconazole — `Itraconazole_Bury2021_infants_and_children_aged_0_5_12_years`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Itraconazole" model-id="Itraconazole_Bury2021_infants_and_children_aged_0_5_12_years" status="extracted" stale="false" population="pediatric patients (including those with CF, malignancies, or undergoing bone marrow transplantation)" measured-compound="Itraconazole" parameterization="mechanistic" topology="1C"></div>

## Citation
Bury D, Tissing WJE, Muilwijk EW, Wolfs TFW, Brüggemann RJ. Clinical Pharmacokinetics of Triazoles in Pediatric Patients. Clinical pharmacokinetics 60(9):1103-1147 (2021).
  ·  DOI: [10.1007/s40262-021-00994-3](https://doi.org/10.1007/s40262-021-00994-3)

## Population and dosing

**Population:** pediatric patients (including those with CF, malignancies, or undergoing bone marrow transplantation) · condition clinical therapeutic use · age group mixed · n = 82.

**Dosing:** 175, 280, 350, 420, 560, 630, 8400 mg, oral, iv, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
<div class="pk-prov-rows" hidden data-keys="v_itraconazole kabs_itraconazole mean_clearance_itraconazole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| volume of distribution (Vd) | V | 0.7 | L/kg |
| Ka for the solution | kabs | 0.96 | h-1 |
| Mean clearance | Mean clearance | 0.0138 | L/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_itraconazole/Itraconazole_Bury2021_infants_and_children_aged_0_5_12_years/Itraconazole_Bury2021_infants_and_children_aged_0_5_12_years_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.417). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc: this record has none, the second reading none; it also differs on 6 more fields. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| volume of distribution (Vd) | `Q61` · V | 0.7 | L/kg | 0.049 | m3 | L | exact (1) | Bury_2021:prose |
| Ka for the solution | `Q49` · kabs | 0.96 | h-1 | 0.0002667 | 1/s | 1/h | boundary (0.8) | Bury_2021:prose |
| Mean clearance | `Q900` · Mean clearance | 0.0138 | L/h/kg | 2.683e-07 | m3/s |  |  | Bury_2021:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Cmax | Q32 | exact |
| AUC | Q88 | exact |
| Cmin | Q36 | exact |
| Mean clearance (CL) | Q22 | boundary |

## Departures & gaps

**Interpretation flags:**
- column 'infants and children aged 0.5–12 years with hematological malignancy or liver transplantation with mucosal fungal infection or at risk for ifd' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- salvaged Q61 ('volume of distribution (Vd)'=0.7) from results prose — parameter table was unreadable
- salvaged Q22 ('Mean clearance (CL)'=0.0138) from results prose — parameter table was unreadable
- salvaged Q49 ('Ka for the solution'=0.96) from results prose — parameter table was unreadable
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q61 (volume of distribution (Vd)); Q22 (Mean clearance (CL))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Itraconazole
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- bound model equation to Q22 (CL): CL = 6.02 * (WT/70)^0.75
- Q22 (CL) is equation-defined: value moved to equation-variable 'Mean clearance (CL)'; equation kept verbatim
- status held at "Needs review" — not promoted
- population split: 'infants and children aged 0.5–12 years with hematological malignancy or liver transplantation with mucosal fungal infection or at risk for ifd' subgroup of Bury_2021 (paper reports 6 populations: cancer patients at risk for ifd aged 2–12 years, cf patients
aged &lt; 16
years, geometric mean (grse%) 0.43 l/kg/h (246) 0.68 l/kg/h (191), infants and children aged 0.5–12 years with hematological malignancy or liver transplantation with mucosal fungal infection or at risk for ifd, value (rse%) 0.609 l/h/kg (1.3), value (rse%) 21.9 l/h/70kg (19.7))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Bury_2021_table_28: ragged_grid
- transposed table Bury_2021_table_28: logical view retains original source coordinates
- table Bury_2021_table_14: missing_label
- companion parameter table 14 transcribed (9 record(s))
- transposed table Bury_2021_table_15: logical view retains original source coordinates
- companion parameter table 15 transcribed (9 record(s))
- table Bury_2021_table_16: unparsed_numeric_cell
- transposed table Bury_2021_table_16: logical view retains original source coordinates
- companion parameter table 16 transcribed (11 record(s))
- transposed table Bury_2021_table_17: logical view retains original source coordinates
- companion parameter table 17 transcribed (7 record(s))
- LLM selected parameter table(s) 14, 15, 16, 17
- captured model equation CL = 6.02 * (WT/70)^0.75
- toxin: the located table(s) gave no kinetic value — 13 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.417 (5/12 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmin]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean clearance (cl) of fluconazole]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean clearance]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution (vd) of fluconazole]` |  | 0.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution]` | 0.7 |  | only_one_extracted |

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
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 49 L | ['Bury_2021:prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bitraconazole%5D%20Itraconazole_Bury2021_infants_and_children_aged_0_5_12_years&amp;body=Drug%3A%20itraconazole%0ARecord%3A%20Itraconazole_Bury2021_infants_and_children_aged_0_5_12_years%0APaper%3A%20Bury_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_itraconazole%2FItraconazole_Bury2021_infants_and_children_aged_0_5_12_years%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 03:32 UTC</sub>
