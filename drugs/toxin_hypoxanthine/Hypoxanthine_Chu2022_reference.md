<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Hypoxanthine&quot;,&quot;href&quot;:&quot;drugs/toxin_hypoxanthine/&quot;},{&quot;label&quot;:&quot;Chu_2022 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Hypoxanthine — `Hypoxanthine_Chu2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Hypoxanthine clearance and metabolism rate constants were excluded due to unconvertible units, while oxypurinol parameters lack a formation pathway from the parent drug.

<div class="pk-model-meta" hidden drug="Hypoxanthine" model-id="Hypoxanthine_Chu2022_reference" status="needs_review" stale="false" population="neonates with hypoxic-ischemic encephalopathy" measured-compound="Hypoxanthine" parameterization="apparent" topology="general_linear"></div>

## Citation
Chu WY, Allegaert K, Dorlo TPC, Huitema ADR, ALBINO Study Group. Semi-mechanistic Modeling of Hypoxanthine, Xanthine, and Uric Acid Metabolism in Asphyxiated Neonates. Clinical pharmacokinetics 61(11):1545-1558 (2022).
  ·  DOI: [10.1007/s40262-022-01164-9](https://doi.org/10.1007/s40262-022-01164-9)

## Population and dosing

**Population:** neonates with hypoxic-ischemic encephalopathy · condition hypoxic-ischemic encephalopathy · age group neonate · n = 37.

**Dosing:** 700, 1400 mg, oral, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed Allopurinol, measured Hypoxanthine.

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** CLm/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_hypoxanthine v1_hypoxanthine clm_f_oxypurinol vm_f_oxypurinol equation_variable_hypoxanthine equation_variable_xanthine equation_variable_uric_acid"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL1 | CL | 0.74 | L/h | 61 (None% RSE) |
| V1 | V1 | 2.8 | L | 21 (None% RSE) |
| CL2/fm | CLm/F | 0.3 | L/h | 42 (None% RSE) |
| V2/fm | Vm/F | 10.39 | L | 31 (None% RSE) |
| Init4D | equation variable | 0.45 | mg/L | 170 (None% RSE) |
| Init5D | equation variable | 0.59 | mg/L |  |
| Moderate-severe HIE—Init4D | equation variable | 2.9 | – |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.636). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Hypoxanthine clearance and metabolism rate constants were excluded due to unconvertible units, while oxypurinol parameters lack a formation pathway from the parent drug.**

The record lists hypoxanthine clearance and hypoxanthine-to-xanthine metabolism rate constants with units that the system could not convert to standard SI units, causing their exclusion. Additionally, oxypurinol has no defined metabolic link from hypoxanthine in the model structure, leaving the metabolite unreachable from the dose. A second reader disagreed on the topology, suggesting an allopurinol-to-oxypurinol conversion instead of the recorded hypoxanthine pathway. Extracted — hypoxanthine: CL 0.74 L/h, V1 2.8 L; Oxypurinol: CLm/F 0.3 L/h, Vm/F 10.4 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has hypoxanthine → xanthine (metabolism); xanthine → uric acid (metabolism); hypoxanthine → salvage pathway (clearance), the second reading allopurinol → oxypurinol (metabolic conversion); hypoxanthine → xanthine (degradation); xanthine → uric acid (degradation); it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL1 | `Q22` · CL | 0.74 | L/h | 2.056e-07 | m3/s | l/h | exact (1) | Chu_2022_table_p7_1:row1:col3 | 61 (None% RSE) |
| V1 | `Q63` · V1 | 2.8 | L | 0.0028 | m3 | l | exact (1) | Chu_2022_table_p7_1:row2:col3 | 21 (None% RSE) |
| CL2/fm | `Q351` · CLm/F | 0.3 | L/h | 8.333e-08 | m3/s | l/h | exact (1) | Chu_2022_table_p7_1:row3:col3 | 42 (None% RSE) |
| V2/fm | `Q367` · Vm/F | 10.39 | L | 0.01039 | m3 | l | exact (1) | Chu_2022_table_p7_1:row4:col3 | 31 (None% RSE) |
| Init4D | `Q900` · equation variable | 0.45 | mg/L |  |  | mg/l | llm (0.6) | Chu_2022_table_p7_1:row11:col3 | 170 (None% RSE) |
| Init5D | `Q900` · equation variable | 0.59 | mg/L |  |  | mg/l | llm (0.6) | Chu_2022_table_p7_1:row16:col3 |  |
| Moderate-severe HIE—Init4D | `Q900` · equation variable | 2.9 | – | 2.9 |  | - | llm (0.6) | Chu_2022_table_p7_1:row21:col3 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- table section iiv: 'CL1' routed out of structural estimates ('IIV (%)')
- table section iiv: 'V1' routed out of structural estimates ('IIV (%)')
- table section iiv: 'CL2/fm' routed out of structural estimates ('IIV (%)')
- table section iiv: 'V2/fm' routed out of structural estimates ('IIV (%)')
- table section iiv: 'Init4D' routed out of structural estimates ('IIV (%)')
- table section iiv: 'k40' routed out of structural estimates ('IIV (%)')
- table section iiv: 'k56' routed out of structural estimates ('IIV (%)')
- table section iiv: 'Init6D' routed out of structural estimates ('IIV (%)')
- table section iiv: 'k60' routed out of structural estimates ('IIV (%)')
- table representations disagree for 'CL1'; source reconciliation required
- table representations disagree for 'V1'; source reconciliation required
- table representations disagree for 'CL2/fm'; source reconciliation required
- table representations disagree for 'V2/fm'; source reconciliation required
- table representations disagree for 'IC50 auto'; source reconciliation required
- table representations disagree for 'IC50'; source reconciliation required
- table representations disagree for 'k30'; source reconciliation required
- table representations disagree for 'kin4'; source reconciliation required
- table representations disagree for 'Init4D'; source reconciliation required
- table representations disagree for 'k45'; source reconciliation required
- table representations disagree for 'k40'; source reconciliation required
- table representations disagree for 'kin5'; source reconciliation required
- table representations disagree for 'Init5D'; source reconciliation required
- table representations disagree for 'k56'; source reconciliation required
- table representations disagree for 'Init6D'; source reconciliation required
- table representations disagree for 'k60'; source reconciliation required
- table representations disagree for 'Moderate-severe HIE—Init4D'; source reconciliation required
- table representations disagree for 'Moderate-severe HIE—Init5D'; source reconciliation required
- table representations disagree for 'Proportional error'; source reconciliation required
- table representations disagree for 'Additive error'; source reconciliation required
- dropped PD-category row 'IC50 auto' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Chu_2022_table_p7_1:row5:col3'])
- dropped PD-category row 'IC50' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Chu_2022_table_p7_1:row7:col3'])
- 'k30' kept its own link Q373 (ki0) over the row role 'kel': the label names a specific parameter
- unit_dimension_mismatch: 'k30' → Q373 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'k30' left out of the parameters: its unit 'l/h' cannot be Q373 (ki0) — see dimension_conflicts
- dropped PD-category row 'kin4' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Chu_2022_table_p7_1:row9:col3'])
- 'k45' kept its own link Q48 (kcomp) over the row role 'formation rate constant': the label names a specific parameter
- unit_dimension_mismatch: 'k45' → Q48 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'k45' left out of the parameters: its unit 'l/h' cannot be Q48 (kcomp) — see dimension_conflicts
- 'k40' kept its own link Q373 (ki0) over the row role 'kel': the label names a specific parameter
- unit_dimension_mismatch: 'k40' → Q373 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'k40' left out of the parameters: its unit 'l/h' cannot be Q373 (ki0) — see dimension_conflicts
- dropped PD-category row 'kin5' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Chu_2022_table_p7_1:row14:col3'])
- 'k56' kept its own link Q48 (kcomp) over the row role 'formation rate constant': the label names a specific parameter
- unit_dimension_mismatch: 'k56' → Q48 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'k56' left out of the parameters: its unit 'l/h' cannot be Q48 (kcomp) — see dimension_conflicts
- unit_dimension_mismatch: 'Init6D' → Q310 (unit '[mass] / [length] ** 3' vs ontology '[time]') — route to review
- 'Init6D' left out of the parameters: its unit 'mg/L' cannot be Q310 (D1) — see dimension_conflicts
- 'k60' kept its own link Q373 (ki0) over the row role 'kel': the label names a specific parameter
- unit_dimension_mismatch: 'k60' → Q373 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- 'k60' left out of the parameters: its unit 'l/h' cannot be Q373 (ki0) — see dimension_conflicts
- unit_dimension_unknown: '–' (equation variable)
- dropped unlinked row (NIL): 'Moderate-severe HIE—Init5D' — extend the ontology if this is a real PK parameter (source ['Chu_2022_table_p7_1:row22:col3'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Hypoxanthine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 3 first-order transfer(s) across 5 compounds → general_linear
- template fit: none — turnover model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles: 4 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=turnover; 20/20 row label(s) assigned, 16 linked by role; re-tagged parent→Oxypurinol ×4, parent→Hypoxanthine ×5, parent→Xanthine ×3, parent→Uric acid ×8
- molar mass: none of 1 PubChem candidate(s) is 'Oxypurinol' (LLM) — left in mass units
- molar mass: none found for 'Oxypurinol' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (parameter(s) whose unit cannot belong to their code left out: 'k30' 0.0043 l/h ≠ Q373; 'k45' 0.2 l/h ≠ Q48; 'k40' 0.5 l/h ≠ Q373)

**Extraction notes:**
- table Chu_2022_table_p7_1: multiple_interval_summaries
- table Chu_2022_table_p7_1: missing_label
- table Chu_2022_table_p7_1: unparsed_numeric_cell
- table Tab2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 27 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.636 (7/11 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['hypoxanthine', 'xanthine', 'metabolism'], ['xanthine', 'uric acid', 'metabolism'], ['hypoxanthine', 'salvage pathway', 'clearance']] | [['allopurinol', 'oxypurinol', 'metabolic conversion'], ['hypoxanthine', 'xanthine', 'degradation'], ['xanthine', 'uric acid', 'degradation']] | mismatch |
| `gpt-oss-120b` | `parameters[init4d]` | 0.45 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[init5d]` | 0.59 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[moderate-severe hie—init4d]` | 2.9 |  | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Chu_2022_table_p7_1:row1:col3'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Chu_2022_table_p7_1:row3:col3'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['Chu_2022_table_p7_1:row4:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Chu_2022_table_p7_1:row2:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.74 L/h | ['Chu_2022_table_p7_1:row1:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.8 L | ['Chu_2022_table_p7_1:row2:col3'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_modelica.zip" download>Hypoxanthine_Chu2022_reference_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_matlab.zip" download>Hypoxanthine_Chu2022_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_matlab_simbio.zip" download>Hypoxanthine_Chu2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_sbml.zip" download>Hypoxanthine_Chu2022_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_cellml.zip" download>Hypoxanthine_Chu2022_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference/Hypoxanthine_Chu2022_reference_nlmixr2.zip" download>Hypoxanthine_Chu2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Chu WY, Allegaert K, Dorlo TPC, Huitema ADR, ALBINO Study Group. Semi-mechanistic Modeling of Hypoxanthine, Xanthine, and Uric Acid Metabolism in Asphyxiated Neonates. Clinical pharmacokinetics 61(11):1545-1558 (2022). [doi:10.1007/s40262-022-01164-9](https://doi.org/10.1007/s40262-022-01164-9)

**This record:** Pharmacolibrary, model `Hypoxanthine_Chu2022_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference>

```bibtex
@misc{pharmacolibrary_HypoxanthineChu2022reference,
  title  = {{Pharmacolibrary model Hypoxanthine_Chu2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference},
  note   = {Parameters from doi:10.1007/s40262-022-01164-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhypoxanthine%5D%20Hypoxanthine_Chu2022_reference&amp;body=Drug%3A%20hypoxanthine%0ARecord%3A%20Hypoxanthine_Chu2022_reference%0APaper%3A%20Chu_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hypoxanthine%2FHypoxanthine_Chu2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 11:31 UTC</sub>
