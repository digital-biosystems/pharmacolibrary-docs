<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Bacterial toxins&quot;,&quot;href&quot;:&quot;toxins/BACT.md&quot;},{&quot;label&quot;:&quot;Lipopolysaccharide&quot;,&quot;href&quot;:&quot;drugs/toxin_lipopolysaccharide/&quot;},{&quot;label&quot;:&quot;Thorsted_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lipopolysaccharide_Grether2024_reference&quot;,&quot;label&quot;:&quot;Grether_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Grether2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Lipopolysaccharide_Han2025_reference&quot;,&quot;label&quot;:&quot;Han_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Han2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Lipopolysaccharide_Jantarawong2025_reference&quot;,&quot;label&quot;:&quot;Jantarawong_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Jantarawong2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Lipopolysaccharide — `Lipopolysaccharide_Thorsted2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span>

> T1/2γ has no unit; disposition incomplete — retention function missing λ1 or its half-life — TK_Retention cannot be filled; only a later phase was reported — the earlier, faster phase is not modelled.

<div class="pk-model-meta" hidden drug="Lipopolysaccharide" model-id="Lipopolysaccharide_Thorsted2020_reference" status="needs_review" stale="false" population="in vitro static and dynamic time-kill cultures of Escherichia coli exposed to cefuroxime" measured-compound="Lipopolysaccharide (endotoxin, EU)" parameterization="mechanistic" topology="retention"></div>

## Citation
Thorsted A, Tano E, Kaivonen K, Sjölin J, Friberg LE, Nielsen EI. Extension of Pharmacokinetic/Pharmacodynamic Time-Kill Studies To Include Lipopolysaccharide/Endotoxin Release from Escherichia coli Exposed to Cefuroxime. Antimicrobial agents and chemotherapy 64(4):e02070-19 (2020).
  ·  DOI: [10.1128/aac.02070-19](https://doi.org/10.1128/aac.02070-19)

## Population and dosing

**Population:** in vitro static and dynamic time-kill cultures of Escherichia coli exposed to cefuroxime · condition in vitro antibiotic-induced bacterial killing and endotoxin release.

**Dosing:** 60 mg/liter, iv, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed cefuroxime, measured Lipopolysaccharide (endotoxin, EU).

> **Species: in vitro.** This record comes from an in-vitro study (cells, tissue or microsomes), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kfm_lipopolysaccharide_endotoxin_eu t1_2_lipopolysaccharide_endotoxin_eu kel_lipopolysaccharide_endotoxin_eu v_lipopolysaccharide_endotoxin_eu kabs_lipopolysaccharide_endotoxin_eu"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| kgrowth (h−1) | kfm | 1.45 | h−1 | 5.1 |
| γ | t1/2γ | 3.37 |  | 25 |
| kel (h−1) | kel | 0.462 | h−1 |  |
| Vd (mL/kg) | V | 135.9 | mL/kg |  |
| pH 1.2 k | kabs | 0.0583 | h-1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Thorsted2020_reference/Lipopolysaccharide_Thorsted2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.273). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T1/2γ has no unit; disposition incomplete — retention function missing λ1 or its half-life — TK_Retention cannot be filled; only a later phase was reported — the earlier, faster phase is not modelled.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — lipopolysaccharide: kfm 1.45 h−1, t1/2γ 3.37, kel 0.462 h−1; Lipopolysaccharide (endotoxin, EU): V 136 mL/kg, kabs 0.0583 h-1.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which molecule was measured: this record has Lipopolysaccharide (endotoxin, EU), the second reading lipopolysaccharide; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| kgrowth (h−1) | `Q305` · kfm | 1.45 | h−1 | 0.0004028 | 1/s | 1/h | 5.1 | llm (0.6) | Thorsted_2020_table_p5_1:row0:col2 |
| γ | `Q89` · t1/2γ | 3.37 |  |  |  |  | 25 | llm (0.6) | Thorsted_2020_table_p5_1:row8:col2 |
| kel (h−1) | `Q47` · kel | 0.462 | h−1 | 0.0001283 | 1/s | 1/h |  | exact (1) | Thorsted_2020_table_p5_1:row10:col2 |
| Vd (mL/kg) | `Q61` · V | 135.9 | mL/kg | 0.009513 | m3 | L |  | review_gapfill (0.7) | Han_2025:review |
| pH 1.2 k | `Q49` · kabs | 0.0583 | h-1 | 1.619e-05 | 1/s | 1/h |  | review_gapfill (0.7) | Jithavech_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'kgrowth (h−1)'; source reconciliation required
- table representations disagree for 'kdeath (h−1)'; source reconciliation required
- table representations disagree for 'Emax (h−1)'; source reconciliation required
- table representations disagree for 'EC50 (mg/liter)'; source reconciliation required
- table representations disagree for 'γ'; source reconciliation required
- table representations disagree for 'kdeg (h−1)'; source reconciliation required
- table representations disagree for 'kel (h−1)'; source reconciliation required
- table representations disagree for 'Mix'; source reconciliation required
- table representations disagree for 'Offset'; source reconciliation required
- table representations disagree for 'kG,ETX (EU/CFU)'; source reconciliation required
- table representations disagree for 'kA,ETX (EU/CFU)'; source reconciliation required
- table representations disagree for 'kFK,ETX (EU/CFU)'; source reconciliation required
- table representations disagree for 'kF,ETX (h−1)'; source reconciliation required
- table representations disagree for 'θMIC,F'; source reconciliation required
- table representations disagree for 'ω2'; source reconciliation required
- table representations disagree for 'ωrep2'; source reconciliation required
- dropped unlinked row (NIL): 'kdeath (h−1)' — extend the ontology if this is a real PK parameter (source ['Thorsted_2020_table_p5_1:row1:col2'])
- dropped PD-category row 'Emax (h−1)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Thorsted_2020_table_p5_1:row4:col2'])
- dropped PD-category row 'EC50 (mg/liter)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Thorsted_2020_table_p5_1:row6:col2', 'Thorsted_2020_table_p5_1:row7:col2'])
- dropped PD-category row 'kdeg (h−1)' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Thorsted_2020_table_p5_1:row9:col2'])
- dropped unlinked row (NIL): 'Mix' — extend the ontology if this is a real PK parameter (source ['Thorsted_2020_table_p5_1:row11:col2'])
- routed 'Offset' → Q317 (add_error) to residual_error — variability estimate, not a structural parameter
- dropped PD-category row 'kG,ETX (EU/CFU)' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Thorsted_2020_table_p5_1:row13:col2'])
- dropped unlinked row (NIL): 'kA,ETX (EU/CFU)' — extend the ontology if this is a real PK parameter (source ['Thorsted_2020_table_p5_1:row14:col2'])
- 'kFK,ETX (EU/CFU)': unit 'F' is a parameter symbol — dropped
- dropped PD-category row 'kFK,ETX (EU/CFU)' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Thorsted_2020_table_p5_1:row15:col2'])
- dropped unlinked row (NIL): 'kF,ETX (h−1)' — extend the ontology if this is a real PK parameter (source ['Thorsted_2020_table_p5_1:row16:col2'])
- 'θMIC,F': unit 'F' is a parameter symbol — dropped
- dropped unlinked row (NIL): 'θMIC,F' — extend the ontology if this is a real PK parameter (source ['Thorsted_2020_table_p5_1:row17:col2'])
- dropped value-less row: 'aEU, endotoxin units; F, filament biomass state; R, resting state; RSE, relative standard error; S, susceptible state.'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Lipopolysaccharide (endotoxin, EU)
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- molar mass: none found for 'Lipopolysaccharide (endotoxin, EU)' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- gap-filled Q61 (V) from Han_2025's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- gap-filled Q49 (kabs) from Jithavech_2022's review values (primary lacked it)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Thorsted_2020_table_p5_1: unparsed_numeric_cell
- table T1: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.273 (3/11 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[ka,etx]` |  | 0.00636 | only_one_extracted |
| `gpt-oss:120b` | `parameters[kdeath]` |  | 0.179 | only_one_extracted |
| `gpt-oss:120b` | `parameters[kel]` | 0.462 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[kg,etx]` |  | 0.000292 | only_one_extracted |
| `gpt-oss:120b` | `parameters[kgrowth]` | 1.45 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[offset]` |  | 1.36 | only_one_extracted |
| `gpt-oss:120b` | `parameters[γ]` | 3.37 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.primary_analyte` | Lipopolysaccharide (endotoxin, EU) | lipopolysaccharide | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q305 | pass | 1 / [time] |  | ['Thorsted_2020_table_p5_1:row0:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Thorsted_2020_table_p5_1:row10:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Jithavech_2022:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Han_2025:review'] |
| C5_unit_missing_Q89 | fail | [time] |  | ['Thorsted_2020_table_p5_1:row8:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 9.51 L | ['Han_2025:review'] |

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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Thorsted2020_reference/Lipopolysaccharide_Thorsted2020_reference_matlab.zip" download>Lipopolysaccharide_Thorsted2020_reference_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Thorsted2020_reference/Lipopolysaccharide_Thorsted2020_reference_sbml.zip" download>Lipopolysaccharide_Thorsted2020_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Thorsted2020_reference/Lipopolysaccharide_Thorsted2020_reference_cellml.zip" download>Lipopolysaccharide_Thorsted2020_reference_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Thorsted A, Tano E, Kaivonen K, Sjölin J, Friberg LE, Nielsen EI. Extension of Pharmacokinetic/Pharmacodynamic Time-Kill Studies To Include Lipopolysaccharide/Endotoxin Release from Escherichia coli Exposed to Cefuroxime. Antimicrobial agents and chemotherapy 64(4):e02070-19 (2020). [doi:10.1128/aac.02070-19](https://doi.org/10.1128/aac.02070-19)

**This record:** Pharmacolibrary, model `Lipopolysaccharide_Thorsted2020_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Thorsted2020_reference>

```bibtex
@misc{pharmacolibrary_LipopolysaccharideThorsted2020reference,
  title  = {{Pharmacolibrary model Lipopolysaccharide_Thorsted2020_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_lipopolysaccharide/Lipopolysaccharide_Thorsted2020_reference},
  note   = {Parameters from doi:10.1128/aac.02070-19},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blipopolysaccharide%5D%20Lipopolysaccharide_Thorsted2020_reference&amp;body=Drug%3A%20lipopolysaccharide%0ARecord%3A%20Lipopolysaccharide_Thorsted2020_reference%0APaper%3A%20Thorsted_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_lipopolysaccharide%2FLipopolysaccharide_Thorsted2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-11 09:10 UTC</sub>
