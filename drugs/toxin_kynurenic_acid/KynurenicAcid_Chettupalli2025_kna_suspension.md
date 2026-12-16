<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Kynurenic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/&quot;},{&quot;label&quot;:&quot;Chettupalli_2025 \u00b7 kna_suspension&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_kna_suspension&quot;,&quot;label&quot;:&quot;Chettupalli_2025_kna_suspension&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;KynurenicAcid_Chettupalli2025_reference&quot;,&quot;label&quot;:&quot;Chettupalli_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;KynurenicAcid_Ma2023_reference&quot;,&quot;label&quot;:&quot;Ma_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_kynurenic_acid/KynurenicAcid_Ma2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Kynurenic acid — `KynurenicAcid_Chettupalli2025_kna_suspension`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model was held for review because Cmax was recorded in area units and Tmax in clearance units.

<div class="pk-model-meta" hidden drug="Kynurenic acid" model-id="KynurenicAcid_Chettupalli2025_kna_suspension" status="needs_review" stale="false" population="male Wistar rats" measured-compound="Kynurenic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Chettupalli AK, Bukke SPN, Abdul Rahaman S, Bodige M, Kanakaraju VK, Kavitha M et al. Design, optimization of Niosomal gel capability for solubility and bioavailability enhancement of Kynurenic acid after intranasal administration: In Vitro and In Vivo Evaluation. BMC biotechnology 25(1):134 (2025).
  ·  DOI: [10.1186/s12896-025-01069-y](https://doi.org/10.1186/s12896-025-01069-y)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** male Wistar rats · condition healthy · age group adult.

**Dosing:** 175 mg, oral, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension.svg" alt="KynurenicAcid_Chettupalli2025_kna_suspension diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_kynurenic_acid v_kynurenic_acid t1_2z_kynurenic_acid cl_kynurenic_acid auct_kynurenic_acid auc_kynurenic_acid auc_kynurenic_acid_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| K (h-1) | kel | 0.047951 | h-1 |
| Vd (mL) | V | 1176.757 | mL |
| t1/2 (h) | t1/2z | 14.45232 | h |
| Cl (L/h) | CL | 56.4264 | L/h |
| AUC− o−t (µg.h/mL) | AUCt | 5.436209 | µg.h/mL |
| AUC 1−inf(µg.h/mL) | AUC∞ | 530.9611 | µg.h/mL |
| AUC total (µg.h/mL) | AUC | 1668.005 | µg.h/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.333). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model was held for review because Cmax was recorded in area units and Tmax in clearance units.**

The record lists Cmax as 48.35 µg.h/mL, an area-under-the-curve unit, which cannot represent peak concentration. It also assigns Tmax a value of 3.52 mL/min, a clearance unit incompatible with a time measurement. These unit-value mismatches caused the record to be refused. Extracted — kynurenic acid: kel 0.048 h-1, V 1.18e+03 mL, t1/2z 14.5 h, CL 56.4 L/h, AUCt 5.44 µg.h/mL, AUC∞ 531 µg.h/mL, AUC 1.67e+03 µg.h/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc 1-inf: this record has 530.9611, the second reading none; it also differs on 7 more fields. That field does not shape the model.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| K (h-1) | `Q47` · kel | 0.047951 | h-1 | 1.332e-05 | 1/s | 1/h | exact (1) | Chettupalli_2025_table_7:row3:col1 |
| Vd (mL) | `Q61` · V | 1176.757 | mL | 0.001177 | m3 | ml | exact (1) | Chettupalli_2025_table_7:row6:col1 |
| t1/2 (h) | `Q57` · t1/2z | 14.45232 | h | 5.203e+04 | s | h | half_life_rule (0.95) | Chettupalli_2025_table_7:row8:col1 |
| Cl (L/h) | `Q22` · CL | 56.4264 | L/h | 1.567e-05 | m3/s | l/h | exact (1) | Chettupalli_2025_table_7:row9:col1 |
| AUC− o−t (µg.h/mL) | `Q19` · AUCt | 5.436209 | µg.h/mL | 19.57 | kg*s/m3 | (h·µg)/ml | llm_corrected (0.6) | Chettupalli_2025_table_7:row10:col1 |
| AUC 1−inf(µg.h/mL) | `Q17` · AUC∞ | 530.9611 | µg.h/mL | 1911 | kg*s/m3 | (h·µg)/ml | llm_corrected (0.6) | Chettupalli_2025_table_7:row12:col1 |
| AUC total (µg.h/mL) | `Q88` · AUC | 1668.005 | µg.h/mL | 6005 | kg*s/m3 | (h·µg)/ml | llm_confirmed (0.6) | Chettupalli_2025_table_7:row13:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Intercept' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row0:col1'])
- dropped PD-category row 'Slope' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Chettupalli_2025_table_7:row1:col1'])
- dropped unlinked row (NIL): 'Co (µg/mL)' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row2:col1'])
- dropped unlinked row (NIL): 'Dose (mg)' — extend the ontology if this is a real PK parameter (source ['Chettupalli_2025_table_7:row4:col1'])
- dropped duplicate Q61 ('Vd (L)', value '1.176757') — already have one for this compound
- dropped duplicate Q19 ('AUC 1−t (µg.h/mL)', value '1131.608') — already have one for this compound
- unit_dimension_mismatch: 'Cmax (µg.h/mL)' → Q32 (unit '[mass] * [time] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Cmax (µg.h/mL)' left out of the parameters: its unit 'µg.h/mL' cannot be Q32 (Cmax) — see dimension_conflicts
- unit_dimension_mismatch: 'Tmax (mL/min)' → Q56 (unit '[length] ** 3 / [time]' vs ontology '[time]') — route to review
- 'Tmax (mL/min)' left out of the parameters: its unit 'mL/min' cannot be Q56 (tmax) — see dimension_conflicts
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Kynurenic acid
- population split: 'kna- suspension' subgroup of Chettupalli_2025 (paper reports 3 populations: kna niosomal gel, kna niosomes, kna- suspension)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (parameter(s) whose unit cannot belong to their code left out: 'Cmax (µg.h/mL)' 48.35 µg.h/mL ≠ Q32; 'Tmax (mL/min)' 3.52 mL/min ≠ Q56)

**Extraction notes:**
- table Chettupalli_2025_table_7: ambiguous_numeric_format
- companion parameter table 7 transcribed (48 record(s))
- LLM selected parameter table(s) 7

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.333 (4/12 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc 1-inf]` | 530.9611 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc total]` | 1668.005 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc- o-t]` | 5.436209 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 56.4264 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k]` | 0.047951 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` | 14.45232 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[total amount of permeation]` |  | 623 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd]` | 1176.757 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Chettupalli_2025_table_7:row12:col1'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Chettupalli_2025_table_7:row10:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Chettupalli_2025_table_7:row9:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Chettupalli_2025_table_7:row3:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Chettupalli_2025_table_7:row8:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Chettupalli_2025_table_7:row6:col1'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Chettupalli_2025_table_7:row13:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 56.43 | ['Chettupalli_2025_table_7:row9:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 56.4 L/h | ['Chettupalli_2025_table_7:row9:col1'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.18 L | ['Chettupalli_2025_table_7:row6:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_modelica.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_fmi.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_matlab.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_matlab_simbio.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_sbml.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_cellml.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_nlmixr2.zip" download>KynurenicAcid_Chettupalli2025_kna_suspension_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1892 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.000175 | kg |
| input | model | `Cl` | 1.567e-05 | m3/s |
| input | model | `VdPerKg` | 1.681e-05 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Chettupalli AK, Bukke SPN, Abdul Rahaman S, Bodige M, Kanakaraju VK, Kavitha M et al. Design, optimization of Niosomal gel capability for solubility and bioavailability enhancement of Kynurenic acid after intranasal administration: In Vitro and In Vivo Evaluation. BMC biotechnology 25(1):134 (2025). [doi:10.1186/s12896-025-01069-y](https://doi.org/10.1186/s12896-025-01069-y)

**This record:** Pharmacolibrary, model `KynurenicAcid_Chettupalli2025_kna_suspension`. <https://pharmacolibrary.github.io/#/drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension>

```bibtex
@misc{pharmacolibrary_KynurenicAcidChettupalli2025knasuspension,
  title  = {{Pharmacolibrary model KynurenicAcid_Chettupalli2025_kna_suspension}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension},
  note   = {Parameters from doi:10.1186/s12896-025-01069-y},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: intravenous** — 175 mg infusion over 10 min, single dose. Dose in the paper: 175 mg.

<dbs-fmusim paramsurl="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_kynurenic_acid/KynurenicAcid_Chettupalli2025_kna_suspension/KynurenicAcid_Chettupalli2025_kna_suspension_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `KynurenicAcid_Chettupalli2025_kna_suspension_params.json` · controls `KynurenicAcid_Chettupalli2025_kna_suspension_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkynurenic_acid%5D%20KynurenicAcid_Chettupalli2025_kna_suspension&amp;body=Drug%3A%20kynurenic_acid%0ARecord%3A%20KynurenicAcid_Chettupalli2025_kna_suspension%0APaper%3A%20Chettupalli_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_kynurenic_acid%2FKynurenicAcid_Chettupalli2025_kna_suspension%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 09:34 UTC</sub>
