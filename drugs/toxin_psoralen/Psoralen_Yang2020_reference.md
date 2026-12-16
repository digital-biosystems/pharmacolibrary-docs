<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Psoralen&quot;,&quot;href&quot;:&quot;drugs/toxin_psoralen/&quot;},{&quot;label&quot;:&quot;Yang_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Psoralen_Feng2010_reference&quot;,&quot;label&quot;:&quot;Feng_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_psoralen/Psoralen_Feng2010_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Psoralen — `Psoralen_Yang2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> AUC, MRT, t1/2z, tmax, V/F, CL/F and Cmax have no unit.

<div class="pk-model-meta" hidden drug="Psoralen" model-id="Psoralen_Yang2020_reference" status="needs_review" stale="false" population="female rats" measured-compound="Psoralen" parameterization="apparent" topology="1C"></div>

## Citation
Yang L, Yu YL, Cheng LY, Zhang PY, Zhang Y, Zhou K. The Accumulation of Psoralen Contributes to Its Hepatotoxicity Revealed by Pharmacokinetic and Toxicokinetic Study after Repeated Administration. ACS omega 5(13):7307–7315 (2020).
  ·  DOI: [10.1021/acsomega.9b04153](https://doi.org/10.1021/acsomega.9b04153)

## Population and dosing

**Population:** female rats · condition healthy · age group adult.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_psoralen mrt_psoralen t1_2z_psoralen tmax_psoralen v_f_psoralen cl_f_psoralen cmax_psoralen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC(0-t) | AUC | 22.75 | 0-t |
| MRT(0-t) | MRT | 5.67 | 0-t |
| t1/2 | t1/2z | 6.44 |  |
| Tmax | tmax | 6.25 |  |
| VZ/F | V/F | 3.91 |  |
| CLZ/F | CL/F | 0.54 |  |
| Cmax | Cmax | 3.15 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_psoralen/Psoralen_Yang2020_reference/Psoralen_Yang2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUC, MRT, t1/2z, tmax, V/F, CL/F and Cmax have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (AUC and MRT), so that value has no SI equivalent. Extracted — psoralen: AUC 22.8 0-t, MRT 5.67 0-t, t1/2z 6.44, tmax 6.25, V/F 3.91, CL/F 0.54, Cmax 3.15.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| AUC(0-t) | `Q88` · AUC | 22.75 | 0-t | 0-·t | exact (1) | tbl4:row2:col2, tbl4:row2:col3, tbl4:row2:col4, Yang_2020_table_3:row1:col2, Yang_2020_table_3:row1:col3, Yang_2020_table_3:row1:col4 |
| MRT(0-t) | `Q53` · MRT | 5.67 | 0-t | 0-·t | exact (1) | tbl4:row4:col2, tbl4:row4:col3, tbl4:row4:col4, Yang_2020_table_3:row3:col2, Yang_2020_table_3:row3:col3, Yang_2020_table_3:row3:col4 |
| t1/2 | `Q57` · t1/2z | 6.44 |  |  | half_life_rule (0.95) | tbl4:row6:col2, tbl4:row6:col3, tbl4:row6:col4, Yang_2020_table_3:row5:col2, Yang_2020_table_3:row5:col3, Yang_2020_table_3:row5:col4 |
| Tmax | `Q56` · tmax | 6.25 |  |  | exact (1) | tbl4:row7:col2, tbl4:row7:col3, tbl4:row7:col4, Yang_2020_table_3:row6:col2, Yang_2020_table_3:row6:col3, Yang_2020_table_3:row6:col4 |
| VZ/F | `Q76` · V/F | 3.91 |  |  | exact (1) | tbl4:row8:col2, tbl4:row8:col3, tbl4:row8:col4, Yang_2020_table_3:row7:col2, Yang_2020_table_3:row7:col3, Yang_2020_table_3:row7:col4 |
| CLZ/F | `Q27` · CL/F | 0.54 |  |  | llm (0.6) | tbl4:row9:col2, tbl4:row9:col3, tbl4:row9:col4, Yang_2020_table_3:row8:col2, Yang_2020_table_3:row8:col3, Yang_2020_table_3:row8:col4 |
| Cmax | `Q32` · Cmax | 3.15 |  |  | exact (1) | tbl4:row10:col2, tbl4:row10:col3, tbl4:row10:col4, Yang_2020_table_3:row9:col2, Yang_2020_table_3:row9:col3, Yang_2020_table_3:row9:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'parameter'; source reconciliation required
- table representations disagree for 'AUC(0-t)'; source reconciliation required
- table representations disagree for 'AUC(0-∞)'; source reconciliation required
- table representations disagree for 'MRT(0-t)'; source reconciliation required
- table representations disagree for 'MRT(0-∞)'; source reconciliation required
- table representations disagree for 't1/2'; source reconciliation required
- table representations disagree for 'Tmax'; source reconciliation required
- table representations disagree for 'VZ/F'; source reconciliation required
- table representations disagree for 'CLZ/F'; source reconciliation required
- table representations disagree for 'Cmax'; source reconciliation required
- dropped unlinked row (NIL): 'parameter' — extend the ontology if this is a real PK parameter (source ['tbl4:row1:col2', 'tbl4:row1:col3', 'tbl4:row1:col4', 'Yang_2020_table_3:row0:col2', 'Yang_2020_table_3:row0:col3', 'Yang_2020_table_3:row0:col4'])
- unit_dimension_unknown: '0-t' (AUC)
- dropped duplicate Q88 ('AUC(0-∞)', value '42.53') — already have one for this compound
- unit_dimension_unknown: '0-t' (MRT)
- dropped duplicate Q53 ('MRT(0-∞)', value '12.09') — already have one for this compound
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 6 (source ['tbl4:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.05 (source ['tbl4:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.01 (source ['tbl4:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.001 (source ['tbl4:footnote']); the table cell was unparseable — needs review
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 278 (char 277)) — units left missing
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Psoralen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table tbl4: representations disagree; selected evidence retained, not merged
- companion parameter table 3 transcribed (30 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (11/11 fields) | none |

_All readers agree on the compared fields of this record._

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
| C5_unit_missing_Q27 | fail | [length] ** 3 / [time] |  | ['tbl4:row9:col2', 'tbl4:row9:col3', 'tbl4:row9:col4', 'Yang_2020_table_3:row8:col2', 'Yang_2020_table_3:row8:col3', 'Yang_2020_table_3:row8:col4'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 |  | ['tbl4:row10:col2', 'tbl4:row10:col3', 'tbl4:row10:col4', 'Yang_2020_table_3:row9:col2', 'Yang_2020_table_3:row9:col3', 'Yang_2020_table_3:row9:col4'] |
| C5_unit_missing_Q53 | fail | [time] | 0-t | ['tbl4:row4:col2', 'tbl4:row4:col3', 'tbl4:row4:col4', 'Yang_2020_table_3:row3:col2', 'Yang_2020_table_3:row3:col3', 'Yang_2020_table_3:row3:col4'] |
| C5_unit_missing_Q56 | fail | [time] |  | ['tbl4:row7:col2', 'tbl4:row7:col3', 'tbl4:row7:col4', 'Yang_2020_table_3:row6:col2', 'Yang_2020_table_3:row6:col3', 'Yang_2020_table_3:row6:col4'] |
| C5_unit_missing_Q57 | fail | [time] |  | ['tbl4:row6:col2', 'tbl4:row6:col3', 'tbl4:row6:col4', 'Yang_2020_table_3:row5:col2', 'Yang_2020_table_3:row5:col3', 'Yang_2020_table_3:row5:col4'] |
| C5_unit_missing_Q76 | fail | [length] ** 3 |  | ['tbl4:row8:col2', 'tbl4:row8:col3', 'tbl4:row8:col4', 'Yang_2020_table_3:row7:col2', 'Yang_2020_table_3:row7:col3', 'Yang_2020_table_3:row7:col4'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | 0-t | ['tbl4:row2:col2', 'tbl4:row2:col3', 'tbl4:row2:col4', 'Yang_2020_table_3:row1:col2', 'Yang_2020_table_3:row1:col3', 'Yang_2020_table_3:row1:col4'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpsoralen%5D%20Psoralen_Yang2020_reference&amp;body=Drug%3A%20psoralen%0ARecord%3A%20Psoralen_Yang2020_reference%0APaper%3A%20Yang_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_psoralen%2FPsoralen_Yang2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 02:25 UTC</sub>
