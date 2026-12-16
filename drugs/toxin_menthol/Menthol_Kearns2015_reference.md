<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Menthol&quot;,&quot;href&quot;:&quot;drugs/toxin_menthol/&quot;},{&quot;label&quot;:&quot;Kearns_2015 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Menthol_Shulman2022_reference&quot;,&quot;label&quot;:&quot;Shulman_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_menthol/Menthol_Shulman2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Menthol — `Menthol_Kearns2015_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Menthol record is an exposure summary lacking clearance, volume, or half-life, and Cmax unit ng/mL per mg/kg is unrecognized.

<div class="pk-model-meta" hidden drug="Menthol" model-id="Menthol_Kearns2015_reference" status="rejected" stale="false" population="paediatric patients with irritable bowel syndrome" measured-compound="Menthol" parameterization="mechanistic" topology="1C"></div>

## Citation
Kearns GL, Chumpitazi BP, Abdel-Rahman SM, Garg U, Shulman RJ. Systemic exposure to menthol following administration of peppermint oil to paediatric patients. BMJ open 5(8):e008375 (2015).
  ·  DOI: [10.1136/bmjopen-2015-008375](https://doi.org/10.1136/bmjopen-2015-008375)

## Population and dosing

**Population:** paediatric patients with irritable bowel syndrome · condition irritable bowel syndrome · age group child · n = 6.

**Dosing:** 187 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Peppermint oil, measured Menthol.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_menthol tmax_menthol tlag_menthol auclast_menthol auc_menthol auc_dose_menthol auc_ext_menthol mrt_menthol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng/mL) | Cmax | 698.2 | ng/mL |
| Tmax (h) | tmax | 5.3 | h |
| Tlag (h) | tlag | 2.0 | h |
| AUClast (ng/mL×h) | AUClast | 3562.0 | ng/mL×h |
| AUCtot (ng/mL×h) | AUC∞ | 4039.7 | ng/mL×h |
| AUC total (ng/mL×h per mg/kg dose) | AUC/dose | 2207.8 | ng/mL×h per mg/kg dose |
| %AUC extrapolated | AUC%ext | 12.1 |  |
| MRT (h) | MRT | 7.8 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_menthol/Menthol_Kearns2015_reference/Menthol_Kearns2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.917). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Menthol record is an exposure summary lacking clearance, volume, or half-life, and Cmax unit ng/mL per mg/kg is unrecognized.**

The parameters are summary statistics like Cmax 698.2 ng/mL and AUC∞ 4039.7 ng/mL×h, containing no kinetic quantities such as clearance or half-life. Additionally, the dose-normalized Cmax of 361.8 ng/mL per mg/kg uses a unit that could not be converted to standard SI units. Consequently, the model lacks the rate and volume parameters required for pharmacokinetic simulation. Extracted — menthol: Cmax 698 ng/mL, tmax 5.3 h, tlag 2 h, AUClast 3.56e+03 ng/mL×h, AUC∞ 4.04e+03 ng/mL×h, AUC/dose 2.21e+03 ng/mL×h per mg/kg dose, AUC%ext 12.1, MRT 7.8 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Peppermint oil, the second reading peppermint oil (containing menthol). That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng/mL) | `Q32` · Cmax | 698.2 | ng/mL | 0.0006982 | kg/m3 | ng/ml | exact (1) | BMJOPEN2015008375TB2:row1:col1 |
| Tmax (h) | `Q56` · tmax | 5.3 | h | 1.908e+04 | s | h | exact (1) | BMJOPEN2015008375TB2:row3:col1 |
| Tlag (h) | `Q83` · tlag | 2.0 | h | 7200 | s | h | exact (1) | BMJOPEN2015008375TB2:row4:col1 |
| AUClast (ng/mL×h) | `Q74` · AUClast | 3562.0 | ng/mL×h | 12.82 | m3/s | ng/(h·ml) | exact (1) | BMJOPEN2015008375TB2:row5:col1 |
| AUCtot (ng/mL×h) | `Q17` · AUC∞ | 4039.7 | ng/mL×h | 14.54 | m3/s | ng/(h·ml) | exact (1) | BMJOPEN2015008375TB2:row7:col1 |
| AUC total (ng/mL×h per mg/kg dose) | `Q189` · AUC/dose | 2207.8 | ng/mL×h per mg/kg dose |  |  | (h·ng·ml)/(mg·kg·dose) | llm_corrected (0.6) | BMJOPEN2015008375TB2:row8:col1 |
| %AUC extrapolated | `Q84` · AUC%ext | 12.1 |  | 12.1 |  |  | llm_corrected (0.6) | BMJOPEN2015008375TB2:row9:col1 |
| MRT (h) | `Q53` · MRT | 7.8 | h | 2.808e+04 | s | h | exact (1) | BMJOPEN2015008375TB2:row10:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'mean±sd' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- unit_dimension_mismatch: 'Cmax (ng/mL per mg/kg)' → Q32 (unit '1 / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Cmax (ng/mL per mg/kg)' left out of the parameters: its unit 'ng/mL per mg/kg' cannot be Q32 (Cmax) — see dimension_conflicts
- unit_dimension_unknown: 'ng/mL×h' (AUClast)
- unit_dimension_unknown: 'ng/mL×h per mg/kg dose' (AUClast)
- dropped duplicate Q74 ('AUC last (ng/mL×h per mg/kg dose)', value '1951.3') — already have one for this compound
- unit_dimension_unknown: 'ng/mL×h' (AUC∞)
- unit_dimension_unknown: 'ng/mL×h per mg/kg dose' (AUC/dose)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Menthol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 19 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.917 (11/12 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Peppermint oil | peppermint oil (containing menthol) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['BMJOPEN2015008375TB2:row1:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['BMJOPEN2015008375TB2:row10:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['BMJOPEN2015008375TB2:row3:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['BMJOPEN2015008375TB2:row4:col1'] |
| C5_unit_missing_Q189 | fail | [mass] * [time] / [length] ** 3 | ng/mL×h per mg/kg dose | ['BMJOPEN2015008375TB2:row8:col1'] |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmenthol%5D%20Menthol_Kearns2015_reference&amp;body=Drug%3A%20menthol%0ARecord%3A%20Menthol_Kearns2015_reference%0APaper%3A%20Kearns_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_menthol%2FMenthol_Kearns2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 23:37 UTC</sub>
