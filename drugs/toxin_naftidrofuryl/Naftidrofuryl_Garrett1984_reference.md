<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Naftidrofuryl&quot;,&quot;href&quot;:&quot;drugs/toxin_naftidrofuryl/&quot;},{&quot;label&quot;:&quot;Garrett_1984 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Naftidrofuryl_Garrett1984_reference&quot;,&quot;label&quot;:&quot;Garrett_1984_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Naftidrofuryl_Hulot1998_reference&quot;,&quot;label&quot;:&quot;Hulot_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_naftidrofuryl/Naftidrofuryl_Hulot1998_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Naftidrofuryl — `Naftidrofuryl_Garrett1984_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

> a value printed only as a range — the record carries its midpoint.

<div class="pk-model-meta" hidden drug="Naftidrofuryl" model-id="Naftidrofuryl_Garrett1984_reference" status="needs_review" stale="false" population="dogs (beagle, bile-cannulated in part)" measured-compound="Naftidrofuryl (nafronyl)" parameterization="apparent" topology="2C"></div>

## Citation
Garrett ER. Bioanalyses and pharmacokinetics of nafronyl in the dog. Journal of pharmaceutical sciences 73(5):635–649 (1984).
  ·  DOI: [10.1002/jps.2600730514](https://doi.org/10.1002/jps.2600730514)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** dogs (beagle, bile-cannulated in part) · condition healthy · age group adult.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** V/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference.svg" alt="Naftidrofuryl_Garrett1984_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_naftidrofuryl_nafronyl t1_2_naftidrofuryl_nafronyl t1_2_naftidrofuryl_nafronyl_2 clr_naftidrofuryl_nafronyl t1_2_naftidrofuryl_nafronyl_3 vm_f_naftidrofuryl_nafronyl v_f_naftidrofuryl_nafronyl v_naftidrofuryl_nafronyl t1_2z_naftidrofuryl_nafronyl"></div>

| label | parameter | value | unit |
|---|---|---|---|
| total body clearance of nafronyl (I) referenced to total plasma concentration | CL | 1295 | mL/min |
| plasma half-lives (intravenous) of I, first phase | t1/2α | 12 | min |
| plasma half-lives (intravenous) of I, second phase | t1/2β | 100 | min |
| renal clearance of II referenced to total plasma concentration | CLR | 0.057 | mL/min |
| plasma half-lives of II (intravenous), third | t1/2γ | 225 | min |
| apparent volume of distribution referenced to total plasma concentration | Vm/F | 2.2 | L |
| apparent volume of distribution referenced to plasma water concentration | V/F | 9.1 | L |
| apparent overall volume of distribution referenced to plasma concentration | V | 73 | L |
| plasma half-lives | t1/2z | 56 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.118). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**a value printed only as a range — the record carries its midpoint.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is naftidrofuryl's own; they describe Naftidrofuryl (nafronyl). Extracted — Naftidrofuryl (nafronyl): CL 1.3e+03 mL/min, t1/2α 12 min, t1/2β 100 min, CLR 0.057 mL/min, t1/2γ 225 min, Vm/F 2.2 L, V/F 9.1 L, V 73 L, … (+1).

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has Naftidrofuryl (nafronyl), the second reading Naftidrofuryl (I); it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| total body clearance of nafronyl (I) referenced to total plasma concentration | `Q22` · CL | 1295 | mL/min | 2.158e-05 | m3/s | ml/min | llm_confirmed (0.6) | Garrett_1984:abstract |
| plasma half-lives (intravenous) of I, first phase | `Q59` · t1/2α | 12 | min | 720 | s | min | llm (0.6) | Garrett_1984:abstract |
| plasma half-lives (intravenous) of I, second phase | `Q60` · t1/2β | 100 | min | 6000 | s | min | llm (0.6) | Garrett_1984:abstract |
| renal clearance of II referenced to total plasma concentration | `Q26` · CLR | 0.057 | mL/min | 9.5e-10 | m3/s | ml/min | llm_confirmed (0.6) | Garrett_1984:abstract |
| plasma half-lives of II (intravenous), third | `Q89` · t1/2γ | 225 | min | 1.35e+04 | s | min | llm (0.6) | Garrett_1984:abstract |
| apparent volume of distribution referenced to total plasma concentration | `Q367` · Vm/F | 2.2 | L | 0.0022 | m3 | l | llm_corrected (0.6) | Garrett_1984:abstract |
| apparent volume of distribution referenced to plasma water concentration | `Q76` · V/F | 9.1 | L | 0.0091 | m3 | l | llm_confirmed (0.6) | Garrett_1984:abstract |
| apparent overall volume of distribution referenced to plasma concentration | `Q61` · V | 73 | L | 0.073 | m3 | l | llm_confirmed (0.6) | Garrett_1984:abstract |
| plasma half-lives | `Q57` · t1/2z | 56 | min | 3360 | s | min | llm (0.6) | Garrett_1984:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag', 'k12', 'k21']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- covariate category for Kp from footnote/prose kept as documentation only (['Garrett_1984:abstract'])
- covariate renal for CLR from footnote/prose kept as documentation only (['Garrett_1984:abstract'])
- dropped duplicate Q22 ('total body clearance of intravenously administered II', value 225) — already have one for this compound
- dropped duplicate Q59 ('plasma half-lives of II (intravenous), first', value 2.5) — already have one for this compound
- dropped duplicate Q60 ('plasma half-lives of II (intravenous), second', value 10.9) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Naftidrofuryl (nafronyl)
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- toxin: plasma half-lives printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 0/17 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'Naftidrofuryl (nafronyl, I)' — its concentrations stay mass-only
- molar mass: none found for 'Naftidrofuryl acidic metabolite (hydrolysis product, II)' — its concentrations stay mass-only
- molar mass: none found for 'Naftidrofuryl (nafronyl)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (a value printed only as a range — the record carries its midpoint)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Garrett_1984_metadata.yaml (17 record(s)); values are summary statistics, not a fitted model
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.118 (2/17 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[apparent overall volume of distribution referenced to plasma concentration]` | 73 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[apparent volume of distribution referenced to plasma water concentration]` | 9.1 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[apparent volume of distribution referenced to total plasma concentration]` |  | 2.2 | only_one_extracted |
| `gpt-oss:120b` | `parameters[apparent volume of distribution referenced to total plasma concentration]` | 2.2 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[plasma half-life (intravenous) of i]` |  | 12 | only_one_extracted |
| `gpt-oss:120b` | `parameters[plasma half-lives (intravenous) of i, first phase]` | 12 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[plasma half-lives (intravenous) of i, second phase]` | 100 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[plasma half-lives of ii (intravenous), third]` | 225 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[plasma half-lives]` | 56 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[renal clearance of ii referenced to total plasma concentration]` |  | 0.057 | only_one_extracted |
| `gpt-oss:120b` | `parameters[renal clearance of ii referenced to total plasma concentration]` | 0.057 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[total body clearance of nafronyl (i) referenced to total plasma concentration]` |  | 1295 | only_one_extracted |
| `gpt-oss:120b` | `parameters[total body clearance of nafronyl (i) referenced to total plasma concentration]` | 1295 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | Naftidrofuryl (nafronyl) | Naftidrofuryl (I) | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | Naftidrofuryl (nafronyl) | Naftidrofuryl (I) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Garrett_1984:abstract'] |
| C5_dimension_Q89 | pass | [time] |  | ['Garrett_1984:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 77.7 L/h | ['Garrett_1984:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 73 L | ['Garrett_1984:abstract'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 9.1 L | ['Garrett_1984:abstract'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_modelica.zip" download>Naftidrofuryl_Garrett1984_reference_modelica.zip</a> <span class="pk-size">(5.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_fmi.zip" download>Naftidrofuryl_Garrett1984_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_matlab.zip" download>Naftidrofuryl_Garrett1984_reference_matlab.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_matlab_simbio.zip" download>Naftidrofuryl_Garrett1984_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_sbml.zip" download>Naftidrofuryl_Garrett1984_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_cellml.zip" download>Naftidrofuryl_Garrett1984_reference_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0006 | kg |
| input | model | `Cl` | 2.158e-05 | m3/s |
| input | model | `VdPerKg` | 3.143e-05 | m3/kg |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Garrett ER. Bioanalyses and pharmacokinetics of nafronyl in the dog. Journal of pharmaceutical sciences 73(5):635–649 (1984). [doi:10.1002/jps.2600730514](https://doi.org/10.1002/jps.2600730514)

**This record:** Pharmacolibrary, model `Naftidrofuryl_Garrett1984_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference>

```bibtex
@misc{pharmacolibrary_NaftidrofurylGarrett1984reference,
  title  = {{Pharmacolibrary model Naftidrofuryl_Garrett1984_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference},
  note   = {Parameters from doi:10.1002/jps.2600730514},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: oral** — 600 mg, single dose, first-order absorption (ka 0.5 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 600 mg oral (C04AX21) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/toxin_naftidrofuryl/Naftidrofuryl_Garrett1984_reference/Naftidrofuryl_Garrett1984_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Naftidrofuryl_Garrett1984_reference_params.json` · controls `Naftidrofuryl_Garrett1984_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnaftidrofuryl%5D%20Naftidrofuryl_Garrett1984_reference&amp;body=Drug%3A%20naftidrofuryl%0ARecord%3A%20Naftidrofuryl_Garrett1984_reference%0APaper%3A%20Garrett_1984%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_naftidrofuryl%2FNaftidrofuryl_Garrett1984_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 05:48 UTC</sub>
