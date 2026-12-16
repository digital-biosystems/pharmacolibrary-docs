<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Phenylacetic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/&quot;},{&quot;label&quot;:&quot;van_2017 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m&quot;,&quot;label&quot;:&quot;Wang_2021_steady_state_paa_concentration_g_ml_child_pugh_a&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m&quot;,&quot;label&quot;:&quot;Wang_2021_steady_state_paa_concentration_g_ml_child_pugh_b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/PhenylaceticAcid_Wang2021_steady_state_paa_concentration_g_m.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PhenylaceticAcid_van2017_reference&quot;,&quot;label&quot;:&quot;van_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Phenylacetic acid — `PhenylaceticAcid_van2017_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

> The terminal half-life and volume of distribution for phenylacetic acid are uncertain due to conflicting reader extractions and a rejected AUC parameter.

<div class="pk-model-meta" hidden drug="Phenylacetic acid" model-id="PhenylaceticAcid_van2017_reference" status="needs_review" stale="false" population="healthy dogs" measured-compound="Phenylacetic acid" parameterization="mechanistic" topology="1C"></div>

## Citation
van Straten G, de Sain-van der Velden MGM, van Geijlswijk IM, Favier RP, Mesu SJ, Holwerda-Loof NE et al. Saline is as effective as nitrogen scavengers for treatment of hyperammonemia. Scientific reports 7(1):13112 (2017).
  ·  DOI: [10.1038/s41598-017-12686-9](https://doi.org/10.1038/s41598-017-12686-9)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy dogs · condition healthy · n = 12.

**Dosing:** 17500 mg, iv, single.

**Dosed compound ≠ measured compound:** dosed Sodium phenylacetate, measured Phenylacetic acid.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference.svg" alt="PhenylaceticAcid_van2017_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_phenylacetic_acid v_phenylacetic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| T ½ (hours) | t1/2z | 2.4 | hours |
| Vd (L/kg) | V | 0.76 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The terminal half-life and volume of distribution for phenylacetic acid are uncertain due to conflicting reader extractions and a rejected AUC parameter.**

The recorded half-life of 2.4 hours and volume of distribution of 0.76 L/kg are disputed, with one reader missing the half-life value and another citing 0.80 L/kg for volume. Additionally, a pharmacokinetic area under the curve parameter of 15.0 mM/h was excluded because its units were incompatible with its defined code. Extracted — phenylacetic acid: t1/2z 2.4 hours, V 0.76 L/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of t 1⁄2: this record has 2.4, the second reading none; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| T ½ (hours) | `Q57` · t1/2z | 2.4 | hours | 8640 | s | h | half_life_rule (0.95) | van_2017_table_p5_1:row2:col4, van_2017_table_p5_1:row3:col4 |
| Vd (L/kg) | `Q61` · V | 0.76 | L/kg | 0.0532 | m3 | l/kg | exact (1) | van_2017_table_p5_1:row2:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'paa' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'T ½ (hours)'; source reconciliation required
- table representations disagree for 'AUC (mM/h)'; source reconciliation required
- table representations disagree for 'Vd (L/kg)'; source reconciliation required
- unit_dimension_mismatch: 'AUC (mM/h)' → Q88 (unit '[substance] / [length] ** 3 / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'AUC (mM/h)' left out of the parameters: its unit 'mM/h' cannot be Q88 (AUC) — see dimension_conflicts
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Phenylacetic acid
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- molar mass: none of 1 PubChem candidate(s) is 'Phenylacetic acid' (LLM) — left in mass units
- molar mass: none found for 'Phenylacetic acid' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (parameter(s) whose unit cannot belong to their code left out: 'AUC (mM/h)' 15.0 mM/h ≠ Q88)
- derived CL=15.3648 L/h from ln2/t½z × V = CL (Q57 × Q61); not separately reported

**Extraction notes:**
- table van_2017_table_p5_1: ambiguous_numeric_format
- transposed table van_2017_table_p5_1: logical view retains original source coordinates
- table Tab1: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (4/7 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[t 1⁄2]` | 2.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1⁄2]` |  | 2.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd].value` | 0.76 | 0.80 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['van_2017_table_p5_1:row2:col4', 'van_2017_table_p5_1:row3:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['van_2017_table_p5_1:row2:col6'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 53.2 L | ['van_2017_table_p5_1:row2:col6'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_modelica.zip" download>PhenylaceticAcid_van2017_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_fmi.zip" download>PhenylaceticAcid_van2017_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_matlab.zip" download>PhenylaceticAcid_van2017_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_matlab_simbio.zip" download>PhenylaceticAcid_van2017_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_sbml.zip" download>PhenylaceticAcid_van2017_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_cellml.zip" download>PhenylaceticAcid_van2017_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_nlmixr2.zip" download>PhenylaceticAcid_van2017_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0175 | kg |
| input | model | `Cl` | 4.268e-06 | m3/s |
| input | model | `VdPerKg` | 0.00076 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): van Straten G, de Sain-van der Velden MGM, van Geijlswijk IM, Favier RP, Mesu SJ, Holwerda-Loof NE et al. Saline is as effective as nitrogen scavengers for treatment of hyperammonemia. Scientific reports 7(1):13112 (2017). [doi:10.1038/s41598-017-12686-9](https://doi.org/10.1038/s41598-017-12686-9)

**This record:** Pharmacolibrary, model `PhenylaceticAcid_van2017_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference>

```bibtex
@misc{pharmacolibrary_PhenylaceticAcidvan2017reference,
  title  = {{Pharmacolibrary model PhenylaceticAcid_van2017_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference},
  note   = {Parameters from doi:10.1038/s41598-017-12686-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

**Administration: intravenous** — 17500 mg infusion over 10 min, single dose. Dose in the paper: 17500 mg.

<dbs-fmusim paramsurl="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_phenylacetic_acid/PhenylaceticAcid_van2017_reference/PhenylaceticAcid_van2017_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `PhenylaceticAcid_van2017_reference_params.json` · controls `PhenylaceticAcid_van2017_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenylacetic_acid%5D%20PhenylaceticAcid_van2017_reference&amp;body=Drug%3A%20phenylacetic_acid%0ARecord%3A%20PhenylaceticAcid_van2017_reference%0APaper%3A%20van_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phenylacetic_acid%2FPhenylaceticAcid_van2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 17:31 UTC</sub>
