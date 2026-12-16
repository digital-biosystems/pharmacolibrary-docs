<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Pentamidine&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/&quot;},{&quot;label&quot;:&quot;Conte_1986 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pentamidine_Bernard1985_reference&quot;,&quot;label&quot;:&quot;Bernard_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Bernard1985_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pentamidine_Conte1987_reference&quot;,&quot;label&quot;:&quot;Conte_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Conte1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pentamidine_Bronner1995_reference&quot;,&quot;label&quot;:&quot;Bronner_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Bronner1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pentamidine_Conte1986_reference&quot;,&quot;label&quot;:&quot;Conte_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Conte1986_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Pentamidine_Conte1991_reference&quot;,&quot;label&quot;:&quot;Conte_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Conte1991_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pentamidine_Navin1987_reference&quot;,&quot;label&quot;:&quot;Navin_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Navin1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pentamidine_Poola2002_reference&quot;,&quot;label&quot;:&quot;Poola_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pentamidine/Pentamidine_Poola2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Pentamidine — `Pentamidine_Conte1986_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> CLR has no unit.

<div class="pk-model-meta" hidden drug="Pentamidine" model-id="Pentamidine_Conte1986_reference" status="needs_review" stale="false" population="patients with AIDS" measured-compound="pentamidine" parameterization="apparent" topology="1C"></div>

## Citation
Conte JE, Upton RA, Phelps RT, Wofsy CB, Zurlinden E, Lin ET. Use of a specific and sensitive assay to determine pentamidine pharmacokinetics in patients with AIDS. The Journal of infectious diseases 154(6):923–929 (1986).
  ·  DOI: [10.1093/infdis/154.6.923](https://doi.org/10.1093/infdis/154.6.923)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with AIDS · condition AIDS · age group adult · n = 12.

**Dosed compound ≠ measured compound:** dosed pentamidine isethionate, measured pentamidine.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference.svg" alt="Pentamidine_Conte1986_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_pentamidine t1_2z_pentamidine v_f_pentamidine vss_pentamidine clr_pentamidine kabs_pentamidine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| mean plasma clearance (intramuscularly treated patients) | CL | 305 | liters/hr |
| elimination half-life (intramuscularly treated patients) | t1/2z | 9.36 | hr |
| apparent volume of distribution (intramuscularly treated patients) | V/F | 924 | liters |
| apparent volume at steady state (intramuscularly treated patients) | Vss | 2724 | liters |
| Renal clearance of pentamidine (intramuscularly treated patients) | CLR | 5.0 | intramuscularly treated patients |
| k a (12 mg/kg dosing) | kabs | 6.27 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss:120b (partly confirmed, agreement 0.308). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CLR has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — pentamidine: CL 305 liters/hr, t1/2z 9.36 hr, V/F 924 liters, Vss 2.72e+03 liters, CLR 5 intramuscularly treated patients, kabs 6.27 h−1.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of apparent volume of distribution: this record has none, the second reading 924; it also differs on 8 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| mean plasma clearance (intramuscularly treated patients) | `Q22` · CL | 305 | liters/hr | 8.472e-05 | m3/s | l/h | llm_confirmed (0.6) | Conte_1986:abstract |
| elimination half-life (intramuscularly treated patients) | `Q57` · t1/2z | 9.36 | hr | 3.37e+04 | s | h | half_life_rule (0.95) | Conte_1986:abstract |
| apparent volume of distribution (intramuscularly treated patients) | `Q76` · V/F | 924 | liters | 0.924 | m3 | l | exact (1) | Conte_1986:abstract |
| apparent volume at steady state (intramuscularly treated patients) | `Q65` · Vss | 2724 | liters | 2.724 | m3 | l | llm_confirmed (0.6) | Conte_1986:abstract |
| Renal clearance of pentamidine (intramuscularly treated patients) | `Q26` · CLR | 5.0 | intramuscularly treated patients |  |  | intramuscularly·patients·treated | llm_confirmed (0.6) | Conte_1986:abstract |
| k a (12 mg/kg dosing) | `Q49` · kabs | 6.27 | h−1 | 0.001742 | 1/s | 1/h | review_gapfill (0.7) | Kip_2018:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped duplicate Q22 ('plasma clearance (intravenously treated patients)', value 248) — already have one for this compound
- dropped duplicate Q57 ('elimination half-life (intravenously treated patients)', value 6.4) — already have one for this compound
- dropped duplicate Q76 ('apparent volume of distribution (intravenously treated patients)', value 140) — already have one for this compound
- dropped duplicate Q65 ('apparent volume at steady state (intravenously treated patients)', value 821) — already have one for this compound
- unit_dimension_unknown: 'intramuscularly treated patients' (CLR)
- unit_dimension_unknown: 'intravenously treated patients' (CLR)
- dropped duplicate Q26 ('Renal clearance of pentamidine (intravenously treated patients)', value 2.5) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=pentamidine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Kip_2018's review values (primary lacked it)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (C5 dimensioned parameter(s) without a unit: Q26 — no SI value to build from)
- derived CL/F=68.4261 L/h from ln2/t½z × V/F = CL/F (Q57 × Q76); not separately reported

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Conte_1986_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | partly confirmed | 0.308 (4/13 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[apparent volume at steady state]` | 2724 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[apparent volume of distribution]` |  | 924 | only_one_extracted |
| `gpt-oss:120b` | `parameters[apparent volume of distribution]` | 924 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[elimination half-life]` |  | 9.36 | only_one_extracted |
| `gpt-oss:120b` | `parameters[elimination half-life]` | 9.36 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[mean plasma clearance]` |  | 305 | only_one_extracted |
| `gpt-oss:120b` | `parameters[mean plasma clearance]` | 305 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[renal clearance of pentamidine]` |  | 5.0 | only_one_extracted |
| `gpt-oss:120b` | `parameters[renal clearance of pentamidine]` | 5.0 |  | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Conte_1986:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Kip_2018:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['Conte_1986:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Conte_1986:abstract'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Conte_1986:abstract'] |
| C5_unit_missing_Q26 | fail | [length] ** 3 / [time] | intramuscularly treated patients | ['Conte_1986:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 305 L/h | ['Conte_1986:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 2.72e+03 L | ['Conte_1986:abstract'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 924 L | ['Conte_1986:abstract'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_modelica.zip" download>Pentamidine_Conte1986_reference_modelica.zip</a> <span class="pk-size">(5.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_fmi.zip" download>Pentamidine_Conte1986_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_matlab.zip" download>Pentamidine_Conte1986_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_matlab_simbio.zip" download>Pentamidine_Conte1986_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_sbml.zip" download>Pentamidine_Conte1986_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_cellml.zip" download>Pentamidine_Conte1986_reference_cellml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3404 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.901e-05 | m3/s |
| input | model | `VdPerKg` | 0.0132 | m3/kg |
| input | model | `ka` | 0.001742 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Conte JE, Upton RA, Phelps RT, Wofsy CB, Zurlinden E, Lin ET. Use of a specific and sensitive assay to determine pentamidine pharmacokinetics in patients with AIDS. The Journal of infectious diseases 154(6):923–929 (1986). [doi:10.1093/infdis/154.6.923](https://doi.org/10.1093/infdis/154.6.923)

**This record:** Pharmacolibrary, model `Pentamidine_Conte1986_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_pentamidine/Pentamidine_Conte1986_reference>

```bibtex
@misc{pharmacolibrary_PentamidineConte1986reference,
  title  = {{Pharmacolibrary model Pentamidine_Conte1986_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_pentamidine/Pentamidine_Conte1986_reference},
  note   = {Parameters from doi:10.1093/infdis/154.6.923},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 6.27 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_pentamidine/Pentamidine_Conte1986_reference/Pentamidine_Conte1986_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Pentamidine_Conte1986_reference_params.json` · controls `Pentamidine_Conte1986_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpentamidine%5D%20Pentamidine_Conte1986_reference&amp;body=Drug%3A%20pentamidine%0ARecord%3A%20Pentamidine_Conte1986_reference%0APaper%3A%20Conte_1986%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pentamidine%2FPentamidine_Conte1986_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 14:39 UTC</sub>
