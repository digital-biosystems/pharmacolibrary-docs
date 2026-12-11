<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Ethyl loflazepate&quot;,&quot;href&quot;:&quot;drugs/toxin_ethyl_loflazepate/&quot;},{&quot;label&quot;:&quot;Kamijo_2005 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EthylLoflazepate_Ito1986_reference&quot;,&quot;label&quot;:&quot;Ito_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Ito1986_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;EthylLoflazepate_Kamijo2005_reference&quot;,&quot;label&quot;:&quot;Kamijo_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Ethyl loflazepate — `EthylLoflazepate_Kamijo2005_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> a value printed only as a range — the record carries its midpoint.

<div class="pk-model-meta" hidden drug="Ethyl loflazepate" model-id="EthylLoflazepate_Kamijo2005_reference" status="needs_review" stale="false" population="elderly patients who died of asphyxia associated with benzodiazepine-related toxicity" measured-compound="N-desethyllorazepam" parameterization="mechanistic" topology="retention"></div>

## Citation
Kamijo Y, Hayashi I, Nishikawa T, Yoshimura K, Soma K. Pharmacokinetics of the active metabolites of ethyl loflazepate in elderly patients who died of asphyxia associated with benzodiazepine-related toxicity. Journal of analytical toxicology 29(2):140–144 (2005).
  ·  DOI: [10.1093/jat/29.2.140](https://doi.org/10.1093/jat/29.2.140)

## Population and dosing

**Population:** elderly patients who died of asphyxia associated with benzodiazepine-related toxicity · condition acute poisoning · age group elderly · n = 3.

**Dosed compound ≠ measured compound:** dosed Ethyl loflazepate, measured N-desethyllorazepam.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_n_desethyllorazepam t1_2_benzodiazepine_receptor_binding_equivalents t1_2z_n_desethyllorazepam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| T1/2(beta) of [Lof] in cases 1 | t1/2β | 124 | h |
| T1/2(beta) of [Bz] in cases 1 | t1/2β | 75 | h |
| T1/2 | t1/2z | 81 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**a value printed only as a range — the record carries its midpoint.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — ethyl loflazepate: t1/2β 124 h; Benzodiazepine receptor binding equivalents: t1/2β 75 h; N-desethyllorazepam: t1/2z 81 h.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| T1/2(beta) of [Lof] in cases 1 | `Q60` · t1/2β | 124 | h | 4.464e+05 | s | h | half_life_rule (0.95) | Kamijo_2005:abstract |
| T1/2(beta) of [Bz] in cases 1 | `Q60` · t1/2β | 75 | h | 2.7e+05 | s | h | half_life_rule (0.95) | Kamijo_2005:abstract |
| T1/2 | `Q57` · t1/2z | 81 | h | 2.916e+05 | s | h | half_life_rule (0.95) | Kamijo_2005:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / T1/2(beta) of [Lof] in cases 1 (Q60)

**Interpretation flags:**
- dropped duplicate Q60 ('T1/2(beta) of [Lof] in cases 2', value 121) — already have one for this compound
- dropped duplicate Q60 ('T1/2(beta) of [Bz] in cases 2', value 87) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=N-desethyllorazepam
- toxin: 3 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- toxin: T1/2 printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- row roles: 2 per-group rows of Ethyl loflazepate summary_statistic but 0 reference group(s) — kept as printed
- row roles: 2 per-group rows of Benzodiazepine receptor binding equivalents summary_statistic but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=noncompartmental; 5/5 row label(s) assigned, 0 linked by role; re-tagged N-desethyllorazepam→parent ×2, N-desethyllorazepam→Benzodiazepine receptor binding equivalents ×2
- molar mass: no plausible PubChem entry for 'N-desethyllorazepam' ('N-desethyllorazepam') — left in mass units
- molar mass: no plausible PubChem entry for 'Desmethyllorazepam' ('Desmethyllorazepam') — left in mass units
- molar mass: none found for 'N-desethyllorazepam' — its concentrations stay mass-only
- molar mass: none found for 'Desmethyllorazepam' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (a value printed only as a range — the record carries its midpoint)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kamijo_2005_metadata.yaml (5 record(s)); values are summary statistics, not a fitted model
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q57 | pass | [time] |  | ['Kamijo_2005:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Kamijo_2005:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Kamijo_2005:abstract'] |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_modelica.zip" download>EthylLoflazepate_Kamijo2005_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_fmi.zip" download>EthylLoflazepate_Kamijo2005_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_matlab.zip" download>EthylLoflazepate_Kamijo2005_reference_matlab.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_sbml.zip" download>EthylLoflazepate_Kamijo2005_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_cellml.zip" download>EthylLoflazepate_Kamijo2005_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 4.464e+05 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kamijo Y, Hayashi I, Nishikawa T, Yoshimura K, Soma K. Pharmacokinetics of the active metabolites of ethyl loflazepate in elderly patients who died of asphyxia associated with benzodiazepine-related toxicity. Journal of analytical toxicology 29(2):140–144 (2005). [doi:10.1093/jat/29.2.140](https://doi.org/10.1093/jat/29.2.140)

**This record:** Pharmacolibrary, model `EthylLoflazepate_Kamijo2005_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference>

```bibtex
@misc{pharmacolibrary_EthylLoflazepateKamijo2005reference,
  title  = {{Pharmacolibrary model EthylLoflazepate_Kamijo2005_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference},
  note   = {Parameters from doi:10.1093/jat/29.2.140},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<span class="pk-missing">This model was built from a record that validation left at <b>needs review</b>: its values are not yet confirmed. See the record's blocking checks before relying on the curve.</span>

<dbs-fmusim paramsurl="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_ethyl_loflazepate/EthylLoflazepate_Kamijo2005_reference/EthylLoflazepate_Kamijo2005_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `EthylLoflazepate_Kamijo2005_reference_params.json` · controls `EthylLoflazepate_Kamijo2005_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethyl_loflazepate%5D%20EthylLoflazepate_Kamijo2005_reference&amp;body=Drug%3A%20ethyl_loflazepate%0ARecord%3A%20EthylLoflazepate_Kamijo2005_reference%0APaper%3A%20Kamijo_2005%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ethyl_loflazepate%2FEthylLoflazepate_Kamijo2005_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 16:20 UTC</sub>
