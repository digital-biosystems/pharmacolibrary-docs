<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;Deng_2025 \u00b7 lmsns&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_Deng2025_lmsns`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> T1/2α, t1/2β, V, k21, kel, k12, AUC/dose and CLnorm have no unit.

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_Deng2025_lmsns" status="needs_review" stale="false" population="mice" measured-compound="Paclitaxel" parameterization="mechanistic" topology="1C"></div>

## Citation
Deng Y, Zhang T, Zhou J, Su Z, Cao Y, Luo J et al. Lipid-Coated Mesoporous Silica Particles for pH-Sensitive Tumor-Targeted Paclitaxel: Development, Characterization. Journal of Cancer 16(13):3842–3850 (2025).
  ·  DOI: [10.7150/jca.117433](https://doi.org/10.7150/jca.117433)

## Population and dosing

**Population:** mice · condition healthy (tumor-bearing, drug delivery study) · n = 5.

**Dosed compound ≠ measured compound:** dosed Paclitaxel-loaded lipid-coated mesoporous silica nanoparticles (PTX-LMSNs), measured Paclitaxel.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_paclitaxel t1_2_paclitaxel_2 v_paclitaxel k21_paclitaxel kel_paclitaxel k12_paclitaxel auc_dose_paclitaxel clnorm_paclitaxel"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2α/h | t1/2α | 0.069 |  |
| t1/2β/h | t1/2β | 0.287 |  |
| Vd/L*Kg-1 | V | 155.146 |  |
| K21/h-1 | k21 | 5.109 |  |
| K10/h-1 | kel | 3.241 |  |
| K12/h-1 | k12 | 4.157 |  |
| AUC/mg·L-1·h | AUC/dose | 51.707 |  |
| CL/L·h-1·kg | CLnorm | 502.835 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_Deng2025_lmsns/Paclitaxel_Deng2025_lmsns_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.846). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T1/2α, t1/2β, V, k21, kel, k12, AUC/dose and CLnorm have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — paclitaxel: t1/2α 0.069, t1/2β 0.287, V 155, k21 5.11, kel 3.24, k12 4.16, AUC/dose 51.7, CLnorm 503.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Paclitaxel-loaded lipid-coated mesoporous silica nanoparticles (PTX-LMSNs), the second reading Paclitaxel; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | link | source |
|---|---|---|---|---|---|
| t1/2α/h | `Q59` · t1/2α | 0.069 |  | half_life_rule (0.95) | T2:row1:col2 |
| t1/2β/h | `Q60` · t1/2β | 0.287 |  | half_life_rule (0.95) | T2:row2:col2 |
| Vd/L*Kg-1 | `Q61` · V | 155.146 |  | llm (0.6) | T2:row3:col2 |
| K21/h-1 | `Q302` · k21 | 5.109 |  | llm (0.6) | T2:row4:col2 |
| K10/h-1 | `Q47` · kel | 3.241 |  | llm (0.6) | T2:row5:col2 |
| K12/h-1 | `Q301` · k12 | 4.157 |  | llm (0.6) | T2:row6:col2 |
| AUC/mg·L-1·h | `Q189` · AUC/dose | 51.707 |  | llm (0.6) | T2:row7:col2 |
| CL/L·h-1·kg | `Q354` · CLnorm | 502.835 |  | llm (0.6) | T2:row8:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 't1/2α/h'; source reconciliation required
- table representations disagree for 't1/2β/h'; source reconciliation required
- table representations disagree for 'Vd/L*Kg-1'; source reconciliation required
- table representations disagree for 'K21/h-1'; source reconciliation required
- table representations disagree for 'K10/h-1'; source reconciliation required
- table representations disagree for 'K12/h-1'; source reconciliation required
- table representations disagree for 'AUC/mg·L-1·h'; source reconciliation required
- table representations disagree for 'CL/L·h-1·kg'; source reconciliation required
- dropped value-less row: 'Table 2. Pharmacokinetic parameters in mice (n=5).'
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 243 (char 242)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'lmsns' subgroup of Deng_2025 (paper reports 2 populations: lmsns, taxol)
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table T2: units_need_context
- table T2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.846 (11/13 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/l h-1 kg].parameter_id` | Q354 | Q22 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | Paclitaxel-loaded lipid-coated mesoporous silica nanoparticles (PTX-LMSNs) | Paclitaxel | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_unit_missing_Q189 | fail | [mass] * [time] / [length] ** 3 |  | ['T2:row7:col2'] |
| C5_unit_missing_Q301 | fail | 1 / [time] |  | ['T2:row6:col2'] |
| C5_unit_missing_Q302 | fail | 1 / [time] |  | ['T2:row4:col2'] |
| C5_unit_missing_Q354 | fail | [length] ** 3 / [time] |  | ['T2:row8:col2'] |
| C5_unit_missing_Q47 | fail | 1 / [time] |  | ['T2:row5:col2'] |
| C5_unit_missing_Q59 | fail | [time] |  | ['T2:row1:col2'] |
| C5_unit_missing_Q60 | fail | [time] |  | ['T2:row2:col2'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 |  | ['T2:row3:col2'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Deng2025_lmsns&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Deng2025_lmsns%0APaper%3A%20Deng_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_Deng2025_lmsns%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:01 UTC</sub>
