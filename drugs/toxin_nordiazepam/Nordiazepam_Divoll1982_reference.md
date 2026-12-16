<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Nordiazepam&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/&quot;},{&quot;label&quot;:&quot;Divoll_1982 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nordiazepam_Greenblatt1988_reference&quot;,&quot;label&quot;:&quot;Greenblatt_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/Nordiazepam_Greenblatt1988_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nordiazepam_Malgorn2004_reference&quot;,&quot;label&quot;:&quot;Malgorn_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/Nordiazepam_Malgorn2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nordiazepam_Norman1981_reference&quot;,&quot;label&quot;:&quot;Norman_1981_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/Nordiazepam_Norman1981_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nordiazepam_Wang2022_nordiazepam&quot;,&quot;label&quot;:&quot;Wang_2022_nordiazepam&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/Nordiazepam_Wang2022_nordiazepam.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nordiazepam_Wang2022_og&quot;,&quot;label&quot;:&quot;Wang_2022_og&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/Nordiazepam_Wang2022_og.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nordiazepam_Wilensky1978_reference&quot;,&quot;label&quot;:&quot;Wilensky_1978_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nordiazepam/Nordiazepam_Wilensky1978_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nordiazepam — `Nordiazepam_Divoll1982_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume; cLmp and CLm/F have no unit.

<div class="pk-model-meta" hidden drug="Nordiazepam" model-id="Nordiazepam_Divoll1982_reference" status="needs_review" stale="false" population="young (21-40 years) and elderly (65-78 years) volunteers" measured-compound="desmethyldiazepam (nordiazepam)" parameterization="apparent" topology="1C"></div>

## Citation
Divoll M, Greenblatt DJ, Abernethy DR, Shader RI. Cimetidine impairs clearance of antipyrine and desmethyldiazepam in the elderly. Journal of the American Geriatrics Society 30(11):684–689 (1982).
  ·  DOI: [10.1111/j.1532-5415.1982.tb01980.x](https://doi.org/10.1111/j.1532-5415.1982.tb01980.x)

## Population and dosing

**Population:** young (21-40 years) and elderly (65-78 years) volunteers · condition healthy · age group mixed · n = 9.

**Dosed compound ≠ measured compound:** dosed clorazepate, measured desmethyldiazepam (nordiazepam).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CLm,norm/F, CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_desmethyldiazepam_nordiazepam clm_norm_f_desmethyldiazepam_nordiazepam cl_ratio_desmethyldiazepam_nordiazepam clmp_desmethyldiazepam_nordiazepam clm_f_desmethyldiazepam_nordiazepam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| antipyrine half-life, elderly | t1/2z | 16.4 | hours |
| metabolic clearance, elderly | CLm,norm/F | 0.48 | ml/min/kg |
| metabolic clearance with cimetidine, elderly | CL_ratio | 79 | per cent of control |
| metabolic clearance with cimetidine, young | CLmp | 69 | per cent of control |
| desmethyldiazepam metabolic clearance with cimetidine, elderly | CLm/F | 65 | per cent of control |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nordiazepam/Nordiazepam_Divoll1982_reference/Nordiazepam_Divoll1982_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.222). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; cLmp and CLm/F have no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is nordiazepam's own; they describe desmethyldiazepam (nordiazepam). Extracted — desmethyldiazepam (nordiazepam): t1/2z 16.4 hours, CLm,norm/F 0.48 ml/min/kg, CL_ratio 79 per cent of control, CLmp 69 per cent of control, CLm/F 65 per cent of control.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which molecule was measured: this record has desmethyldiazepam (nordiazepam), the second reading desmethyldiazepam; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| antipyrine half-life, elderly | `Q57` · t1/2z | 16.4 | hours | 5.904e+04 | s | h | llm (0.6) | Divoll_1982:abstract |
| metabolic clearance, elderly | `Q375` · CLm,norm/F | 0.48 | ml/min/kg | 5.6e-07 | m3/s | ml/(min·kg) | llm_corrected (0.6) | Divoll_1982:abstract |
| metabolic clearance with cimetidine, elderly | `Q31` · CL_ratio | 79 | per cent of control |  |  | 1/(cent·control·of) | llm_corrected (0.6) | Divoll_1982:abstract |
| metabolic clearance with cimetidine, young | `Q371` · CLmp | 69 | per cent of control |  |  | 1/(cent·control·of) | llm_corrected (0.6) | Divoll_1982:abstract |
| desmethyldiazepam metabolic clearance with cimetidine, elderly | `Q351` · CLm/F | 65 | per cent of control |  |  | 1/(cent·control·of) | llm_confirmed (0.6) | Divoll_1982:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q57 ('antipyrine half-life, young', value 11.0) — already have one for this compound
- dropped duplicate Q351 ('metabolic clearance, young', value 0.72) — already have one for this compound
- relinked 'antipyrine half-life with cimetidine, elderly' Q58 → Q57: a half-life by its label (the unit decides, not the label)
- unit_dimension_unknown: 'per cent of control' (t1/2z)
- dropped duplicate Q57 ('antipyrine half-life with cimetidine, elderly', value 150) — already have one for this compound
- relinked 'antipyrine half-life with cimetidine, young' Q58 → Q57: a half-life by its label (the unit decides, not the label)
- dropped duplicate Q57 ('antipyrine half-life with cimetidine, young', value 153) — already have one for this compound
- unit_dimension_unknown: 'per cent of control' (CL_ratio)
- unit_dimension_unknown: 'per cent of control' (CLmp)
- dropped duplicate Q57 ('desmethyldiazepam half-life with cimetidine, young', value 175) — already have one for this compound
- relinked 'desmethyldiazepam half-life with cimetidine, elderly' Q58 → Q57: a half-life by its label (the unit decides, not the label)
- dropped duplicate Q57 ('desmethyldiazepam half-life with cimetidine, elderly', value 164) — already have one for this compound
- unit_dimension_unknown: 'per cent of control' (CLm/F)
- dropped duplicate Q351 ('desmethyldiazepam metabolic clearance with cimetidine, young', value 51) — already have one for this compound
- unit_dimension_unknown: 'per cent of control' (CL)
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 259 (char 258)) — units left missing
- metabolite desmethyldiazepam (nordiazepam): Q351→Q375 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- metabolite desmethyldiazepam (nordiazepam): Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=desmethyldiazepam (nordiazepam)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 0/12 row label(s) assigned, 0 linked by role
- molar mass: none found for 'clorazepate' — its concentrations stay mass-only
- molar mass: none found for 'desmethyldiazepam (nordiazepam)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Divoll_1982_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model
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
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.222 (2/9 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss:120b` | `parameters[antipyrine half-life, elderly]` | 16.4 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[desmethyldiazepam metabolic clearance with cimetidine, elderly]` | 65 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[metabolic clearance with cimetidine, elderly]` | 79 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[metabolic clearance with cimetidine, young]` | 69 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[metabolic clearance, elderly]` | 0.48 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.primary_analyte` | desmethyldiazepam (nordiazepam) | desmethyldiazepam | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q375 | pass | [length] ** 3 / [time] |  | ['Divoll_1982:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Divoll_1982:abstract'] |
| C5_unit_missing_Q351 | fail | [length] ** 3 / [time] | per cent of control | ['Divoll_1982:abstract'] |
| C5_unit_missing_Q371 | fail | [length] ** 3 / [time] | per cent of control | ['Divoll_1982:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnordiazepam%5D%20Nordiazepam_Divoll1982_reference&amp;body=Drug%3A%20nordiazepam%0ARecord%3A%20Nordiazepam_Divoll1982_reference%0APaper%3A%20Divoll_1982%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nordiazepam%2FNordiazepam_Divoll1982_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 08:45 UTC</sub>
